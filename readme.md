🤖 AI Chatbot Using JavaScript | Generative AI, Agentic AI & RAG
An AI-powered chatbot built using React.js, Node.js, and Generative AI. It allows users to interact with an LLM, search the web, and upload PDF documents to get context-based answers using Retrieval-Augmented Generation (RAG).

🌐 Live Demo
[Try the AI Chatbot](https://chatbot-client-j3nn.onrender.com)

🚀 Features
AI-powered conversations using a Large Language Model (LLM).

Agentic AI workflow using LangGraph.

Web search integration using Tavily Search.

Multiple PDF uploads and document-based question answering.

RAG pipeline using text chunking, embeddings, and vector search.

Conversation memory using MongoDB Checkpointer.

Duplicate PDF detection using SHA-256 hashing.

Responsive and user-friendly interface.

🛠️ Tech Stack
Frontend
React.js

JavaScript (ES6+)

Tailwind CSS

Redux Toolkit

React Router DOM

Axios

Backend
Node.js

Express.js

REST APIs

Multer

Generative AI & Agentic AI
LangChain

LangGraph

Groq LLM

Tavily Search

RAG & Database
PDF-Parse

Recursive Character Text Splitter

Google Gemini Embeddings (gemini-embedding-001)

MongoDB Atlas Vector Search

MongoDB Checkpointer

⚙️ How It Works
Users interact with the chatbot through the React interface.

Express.js handles requests and communicates with the AI backend.

LangGraph manages the agent workflow and tool calling.

Tavily Search retrieves relevant web information when needed.

Uploaded PDFs are processed, and their text is split into smaller chunks.

Gemini Embeddings converts text chunks into vector embeddings.

MongoDB Atlas Vector Search retrieves relevant document content for RAG-based responses.

MongoDB Checkpointer maintains conversation state and memory.

📁 Project Structure
AI-Chatbot-Using-JavaScript-Generative-AI/
│
├── Client/
│   ├── src/
│   │   ├── app/
│   │   ├── features/
│   │   ├── services/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── Server/
│   ├── middlewares/
│   │   └── multer.middleware.js
│   ├── public/
│   │   └── temp/
│   ├── index.js
│   └── package.json
│
└── README.md
🎯 Project Purpose
The goal of this project is to explore Generative AI, Agentic AI, and RAG by integrating LLMs, AI agents, external tools, PDF processing, embeddings, and vector databases into a full-stack JavaScript application.

👨‍💻 Author
Debasish Sahu