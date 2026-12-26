
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { unlink, mkdir, readFile } from "fs/promises";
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


// Collection for uploaded file tracking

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
          },
          {
            type: "filter",
            path: "metadata.documentId"
          }
        ]
      }
    });

    console.log("Vector index creation requested");

  } catch (error) {

    console.log(
      "Vector index:",
      error.message
    );

    console.log(
      "If the index already exists, verify that it contains the metadata.documentId filter field."
    );

  }

};


// ========================================
// 9. PDF PROCESSING FUNCTION
// ========================================

const processPdfFile = async (file) => {

  let fileHash;
  let documentId;
  let fileReserved = false;
  let pdfParser;

  try {

    // Read uploaded file

    const buffer = await readFile(file.path);


    // Validate PDF

    if (
      file.mimetype !== "application/pdf" &&
      !file.originalname.toLowerCase().endsWith(".pdf")
    ) {

      throw new Error("Only PDF files are supported");

    }


    // Generate SHA-256 hash

    fileHash = crypto
      .createHash("sha256")
      .update(buffer)
      .digest("hex");


    // Check for an existing upload

    const existingFile = await uploadCollection.findOne({
      fileHash
    });


    if (existingFile) {

      if (existingFile.status !== "completed") {

        throw new Error(
          "This PDF is already being processed. Please try again later."
        );

      }

      return {
        documentId: existingFile.documentId,
        fileName: existingFile.fileName,
        totalChunks: existingFile.totalChunks,
        duplicate: true
      };

    }


    // Generate unique document ID

    documentId = crypto.randomUUID();


    // Reserve the file in MongoDB

    await uploadCollection.insertOne({

      fileHash,
      documentId,
      fileName: file.originalname,
      status: "processing",
      uploadedAt: new Date()

    });

    fileReserved = true;


    // =================================
    // EXTRACT PDF TEXT
    // =================================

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
        fileHash,
        documentId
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


    return {

      documentId,
      fileName: file.originalname,
      totalChunks: docs.length,
      duplicate: false

    };


  } catch (error) {

    // Remove failed reservation

    if (fileReserved && fileHash) {

      await uploadCollection.deleteOne({

        fileHash,
        documentId,
        status: "processing"

      }).catch(err => {
        console.error("Reservation cleanup error:", err);
      });

    }

    throw error;


  } finally {

    // Destroy PDF parser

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

};


// ========================================
// 10. MULTIPLE PDF UPLOAD API
// ========================================

app.post(
  "/upload",
  upload.array("files", 10),

  async (req, res) => {

    if (!req.files || req.files.length === 0) {

      return res.status(400).json({

        success: false,
        message: "Please upload at least one PDF file"

      });

    }

    const results = [];

    for (const file of req.files) {

      try {

        const result = await processPdfFile(file);

        results.push({

          fileName: result.fileName,
          documentId: result.documentId,
          totalChunks: result.totalChunks,
          success: true,
          duplicate: result.duplicate,
          message: result.duplicate
            ? "File already uploaded. Existing document returned."
            : "File stored successfully in vector database"

        });

      } catch (error) {

        console.error(
          "File processing error:",
          error.message
        );

        results.push({

          fileName: file.originalname,
          success: false,
          message: error.message

        });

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
// 11. PDF-SPECIFIC RAG RETRIEVAL
// ========================================

const retrievePdfContext = async (prompt, documentId) => {

  // No PDF selected: don't search all uploaded PDFs

  if (!documentId) {
    return [];
  }


  // Check whether the document exists and is ready

  const uploadedFile = await uploadCollection.findOne({

    documentId,
    status: "completed"

  });


  if (!uploadedFile) {

    throw new Error(
      "PDF not found or PDF processing is not completed"
    );

  }


  // Search only chunks belonging to this document

  const docs = await vectorStore.similaritySearch(

    prompt,

    3,

    {
      preFilter: {
        "metadata.documentId": documentId
      }
    }

  );


  return docs;

};


// ========================================
// 12. RAG CHAT API
// ========================================

// Supports:
// 1. FormData: file + prompt (first PDF question)
// 2. JSON: prompt + documentId + conversationId (follow-up)

app.post(
  "/chat",
  upload.single("file"),

  async (req, res) => {

    let documentId = req.body.documentId;

    try {

      const { prompt } = req.body;

      if (!prompt || !prompt.trim()) {

        return res.status(400).json({

          success: false,
          message: "Prompt is required"

        });

      }


      // =================================
      // PROCESS NEW PDF IF PROVIDED
      // =================================

      if (req.file) {

        const uploadResult = await processPdfFile(req.file);

        documentId = uploadResult.documentId;

      }


      // =================================
      // RETRIEVE PDF-SPECIFIC CONTEXT
      // =================================

      const docs = await retrievePdfContext(

        prompt,
        documentId

      );


      const context = docs

        .map((doc, index) => {

          return `Document chunk ${index + 1}:\n${doc.pageContent}`;

        })

        .join("\n\n");


      // =================================
      // SYSTEM PROMPT
      // =================================

      const systemPrompt = documentId

        ? `You are a helpful AI assistant that answers questions about an uploaded PDF.

Use the following retrieved PDF context to answer the user's question:

${context}

Instructions:
- Answer using the provided PDF context.
- Do not use information from other uploaded PDFs.
- Do not invent information that is not present in the context.
- If the answer is not available in the retrieved context, clearly say that you could not find the answer in the uploaded PDF.
- Do not call web search tools for questions about this uploaded PDF.`

        : `You are a helpful AI assistant.

Answer the user's question accurately and clearly.
You may use your available web search tool when useful.`;


      // =================================
      // CONVERSATION MEMORY
      // =================================

      // Use the same conversationId for all messages
      // in one conversation.

      const conversationId =
        req.body.conversationId ||
        documentId ||
        crypto.randomUUID();


      // =================================
      // INVOKE LANGGRAPH
      // =================================

      const result = await graph.invoke(

        {

          messages: [

            {
              role: "system",
              content: systemPrompt
            },

            {
              role: "user",
              content: prompt
            }

          ]

        },

        {

          configurable: {

            thread_id: conversationId

          }

        }

      );


      const lastMessage =
        result.messages[result.messages.length - 1];


      return res.status(200).json({

        success: true,

        answer: lastMessage.content,

        documentId: documentId || null,

        conversationId

      });


    } catch (error) {

      console.error("Chat Error:", error);

      // If a file was attached but processing failed
      // processPdfFile handles its own temporary cleanup.

      return res.status(500).json({

        success: false,
        message: error.message

      });

    } finally {

      // If the request contained a file but processing
      // failed before processPdfFile was called, clean it.

      if (req.file) {

        // processPdfFile already deletes its file.
        // unlink is safe to attempt again.

        await unlink(req.file.path).catch(() => {});

      }

    }

  }

);


// ========================================
// 13. START SERVER
// ========================================

const startServer = async () => {

  try {

    await client1.connect();

    console.log("Memory MongoDB connected");


    await client2.connect();

    console.log("Atlas MongoDB connected");


    // Unique hash prevents duplicate PDF uploads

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
