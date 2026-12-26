
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import fs from "fs";
import { unlink, mkdir } from "fs/promises";
import crypto from "crypto";

import { ChatGroq } from "@langchain/groq";
import { TavilySearch } from "@langchain/tavily";

import {
  StateGraph,
  MessagesAnnotation
} from "@langchain/langgraph";

import { ToolNode } from "@langchain/langgraph/prebuilt";

import { MongoClient } from "mongodb";
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";

import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";

import { PDFParse } from "pdf-parse";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

import { upload } from "./middlewares/multer.middleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));


// ========================================
// 1. TEMPORARY UPLOAD DIRECTORY
// ========================================

await mkdir("./public/temp", { recursive: true });


// ========================================
// 2. MONGODB MEMORY CONNECTION
// ========================================

const client1 = new MongoClient(process.env.MONGO_URI_MEMORY);

const checkpointer = new MongoDBSaver({
  client: client1
});


// ========================================
// 3. TAVILY SEARCH TOOL
// ========================================

const tool = new TavilySearch({
  maxResults: 5,
  topic: "general"
});

const toolNode = new ToolNode([tool]);


// ========================================
// 4. GROQ MODEL
// ========================================

const model = new ChatGroq({
  model: "openai/gpt-oss-120b"
});

const modelWithTools = model.bindTools([tool]);


// ========================================
// 5. LANGGRAPH AGENT
// ========================================

const agent = async (state) => {

  const result = await modelWithTools.invoke(
    state.messages
  );

  return {
    messages: [result]
  };

};


const shouldContinue = (state) => {

  const lastMessage =
    state.messages[state.messages.length - 1];

  if (lastMessage?.tool_calls?.length > 0) {
    return "tool_node";
  }

  return "end";
};


const graph = new StateGraph(MessagesAnnotation)

  .addNode("agent", agent)

  .addNode("tool_node", toolNode)

  .addEdge("__start__", "agent")

  .addConditionalEdges("agent", shouldContinue, {
    tool_node: "tool_node",
    end: "__end__"
  })

  .addEdge("tool_node", "agent")

  .compile({
    checkpointer
  });


// ========================================
// 6. GOOGLE EMBEDDINGS
// ========================================

const embeddings = new GoogleGenerativeAIEmbeddings({
  model: "gemini-embedding-001"
});


// ========================================
// 7. MONGODB ATLAS VECTOR DATABASE
// ========================================

const client2 = new MongoClient(
  process.env.MONGODB_ATLAS_URI
);

const db = client2.db(
  process.env.MONGODB_ATLAS_DB_NAME
);

const collection = db.collection(
  process.env.MONGODB_ATLAS_COLLECTION_NAME
);


// Separate collection for uploaded file tracking

const uploadCollection = db.collection("uploaded_files");


const vectorStore = new MongoDBAtlasVectorSearch(
  embeddings,
  {
    collection: collection,
    indexName: "vector_index",
    textKey: "text",
    embeddingKey: "embedding"
  }
);


// ========================================
// 8. CREATE VECTOR SEARCH INDEX
// ========================================

const createVectorIndex = async () => {

  try {

    await collection.createSearchIndex({
      name: "vector_index",
      type: "vectorSearch",
      definition: {
        fields: [
          {
            type: "vector",
            path: "embedding",
            numDimensions: 3072,
            similarity: "cosine"
          }
        ]
      }
    });

    console.log("Vector index created");

  } catch (error) {

    console.log(
      "Vector index:",
      error.message
    );

  }

};


// ========================================
// 9. PDF UPLOAD API
// ========================================

app.post(
  "/upload",
  upload.array("files", 10),

  async (req, res) => {

    if (!req.files || req.files.length === 0) {

      return res.status(400).json({
        success: false,
        message: "Please upload at least one file"
      });

    }

    const results = [];

    // Process files one by one

    for (const file of req.files) {

      let fileHash;
      let fileReserved = false;
      let pdfParser;

      try {

        const filePath = file.path;

        // Read uploaded file
        const buffer = fs.readFileSync(filePath);


        // =================================
        // GENERATE FILE HASH
        // =================================

        fileHash = crypto
          .createHash("sha256")
          .update(buffer)
          .digest("hex");


        // =================================
        // CHECK FILE DUPLICATION
        // =================================

        try {

          await uploadCollection.insertOne({

            fileHash,

            fileName: file.originalname,

            status: "processing",

            uploadedAt: new Date()

          });

          fileReserved = true;

        } catch (error) {

          if (error.code === 11000) {

            results.push({

              fileName: file.originalname,

              success: false,

              message: "File already uploaded"

            });

            continue;

          }

          throw error;

        }


        // =================================
        // EXTRACT PDF TEXT
        // =================================

        if (
          file.mimetype !== "application/pdf" &&
          !file.originalname.toLowerCase().endsWith(".pdf")
        ) {

          throw new Error(
            "File uploaded, but only PDF processing is currently supported"
          );

        }

        pdfParser = new PDFParse({
          data: buffer
        });

        const pdfResult = await pdfParser.getText();

        const extractedText = pdfResult.text;

        if (!extractedText || !extractedText.trim()) {

          throw new Error("No readable text found in PDF");

        }


        // =================================
        // SPLIT TEXT INTO CHUNKS
        // =================================

        const splitter = new RecursiveCharacterTextSplitter({

          chunkSize: 1000,

          chunkOverlap: 100

        });

        const docs = await splitter.createDocuments(

          [extractedText],

          [{
            fileName: file.originalname,
            fileHash: fileHash
          }]

        );


        // =================================
        // STORE CHUNKS IN VECTOR DATABASE
        // =================================

        await vectorStore.addDocuments(docs);


        // =================================
        // UPDATE UPLOAD COLLECTION
        // =================================

        await uploadCollection.updateOne(

          { fileHash },

          {
            $set: {

              status: "completed",

              totalChunks: docs.length,

              completedAt: new Date()

            }
          }

        );


        results.push({

          fileName: file.originalname,

          success: true,

          totalChunks: docs.length,

          message: "File stored successfully in vector database"

        });


      } catch (error) {

        console.error(
          "File processing error:",
          error.message
        );


        // Delete failed reservation to allow retry

        if (fileReserved && fileHash) {

          await uploadCollection.deleteOne({

            fileHash,

            status: "processing"

          }).catch(err => {
            console.error("Reservation cleanup error:", err);
          });

        }


        results.push({

          fileName: file.originalname,

          success: false,

          message: error.message

        });


      } finally {

        // Destroy PDF parser resources

        if (pdfParser) {

          try {
            await pdfParser.destroy();
          } catch (error) {
            console.error("PDF cleanup error:", error.message);
          }

        }

        // Delete temporary file

        try {

          await unlink(file.path);

          console.log(
            `${file.originalname} temporary file deleted`
          );

        } catch (error) {

          console.error(
            "Temporary file deletion error:",
            error.message
          );

        }

      }

    }


    return res.status(200).json({

      success: true,

      message: "File processing completed",

      results

    });

  }

);


// ========================================
// 10. RAG CHAT API
// ========================================

app.post("/chat", async (req, res) => {

  try {

    const { prompt } = req.body;

    if (!prompt) {

      return res.status(400).json({
        message: "Prompt is required"
      });

    }


    // Search relevant chunks

    const docs = await vectorStore.similaritySearch(
      prompt,
      3
    );


    const context = docs
      .map(doc => doc.pageContent)
      .join("\n");


    // Invoke LangGraph

    const result = await graph.invoke({

      messages: [

        {
          role: "system",

          content: `You are a RAG agent.

Use the following context to answer the user's question:

${context}

If the answer is not available in the context,
clearly say that you don't know based on the provided documents.`
        },

        {
          role: "user",
          content: prompt
        }

      ]

    }, {

      configurable: {
        thread_id: "user-123"
      }

    });


    res.status(200).json({

      answer: result.messages[
        result.messages.length - 1
      ].content

    });


  } catch (error) {

    console.error("Chat Error:", error);

    res.status(500).json({
      message: error.message
    });

  }

});


// ========================================
// 11. START SERVER
// ========================================

const startServer = async () => {

  try {

    await client1.connect();

    console.log("Memory MongoDB connected");


    await client2.connect();

    console.log("Atlas MongoDB connected");


    // Unique hash prevents duplicate uploads
    await uploadCollection.createIndex(
      { fileHash: 1 },
      { unique: true }
    );


    await createVectorIndex();


    app.listen(PORT, () => {

      console.log(
        `Server running on port ${PORT}`
      );

    });

  } catch (error) {

    console.error("Server startup error:", error);

    process.exit(1);

  }

};

startServer();
