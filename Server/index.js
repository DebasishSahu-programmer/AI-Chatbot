import express from "express";
import dotenv from "dotenv";

dotenv.config();

import { ChatGroq } from "@langchain/groq";
import { TavilySearch } from "@langchain/tavily";
import { createAgent, tool } from "langchain";
import cors from "cors";




const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}));


const tool1= new TavilySearch({
  maxResults: 5,
  topic: "general",

});



const model = new ChatGroq("openai/gpt-oss-120b")

app.post("/chat", async (req, res) => {
  const { prompt } = req.body
  const agent = createAgent({
    model,
    tools: [tool1]
  })
  const result = await agent.invoke({
    messages: [
      {
        role: "user",
        content: prompt
      }
    ]
  })
  
  res.json(result.messages[result.messages.length - 1].content)
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
