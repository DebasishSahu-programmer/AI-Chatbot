# 🤖 AI Chatbot Using JavaScript | Generative AI, Agentic AI & RAG

An AI-powered chatbot built with **React.js**, **Node.js** and **Generative AI**. Users can chat with a Large Language Model (LLM), search the web, and upload PDF documents to get context-based answers using **Retrieval-Augmented Generation (RAG)**.

## 🌐 Live Demo

👉 **[Try the AI Chatbot](https://chatbot-client-j3nn.onrender.com/)**

---

## 🚀 Features

- 💬 **AI conversations** powered by a Large Language Model
- 🧠 **Agentic AI workflow** built with LangGraph
- 🔍 **Web search** integration using Tavily Search
- 📄 **Multiple PDF uploads** with document-based question answering
- 🧩 **RAG pipeline** using text chunking, embeddings and vector search
- 💾 **Conversation memory** using MongoDB Checkpointer
- 🔐 **Duplicate PDF detection** using SHA-256 hashing
- 📱 **Responsive**, user-friendly interface

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| **Frontend** | React.js, JavaScript (ES6+), Tailwind CSS, Redux Toolkit, React Router DOM, Axios |
| **Backend** | Node.js, Express.js, REST APIs, Multer |
| **Generative & Agentic AI** | LangChain, LangGraph, Groq LLM, Tavily Search |
| **RAG** | PDF-Parse, Recursive Character Text Splitter, Google Gemini Embeddings (`gemini-embedding-001`) |
| **Database** | MongoDB Atlas Vector Search, MongoDB Checkpointer |

---

## ⚙️ How It Works

1. Users interact with the chatbot through the **React** interface.
2. **Express.js** handles requests and communicates with the AI backend.
3. **LangGraph** manages the agent workflow and tool calling.
4. **Tavily Search** retrieves relevant web information when needed.
5. Uploaded PDFs are processed and their text is split into smaller chunks.
6. **Gemini Embeddings** converts the chunks into vector embeddings.
7. **MongoDB Atlas Vector Search** retrieves relevant content for RAG-based responses.
8. **MongoDB Checkpointer** maintains conversation state and memory.

```mermaid
flowchart LR
    U[User] --> C[React Client]
    C --> S[Express Server]
    S --> A[LangGraph Agent]
    A --> L[Groq LLM]
    A --> T[Tavily Search]
    A --> V[(MongoDB Vector Search)]
    A --> M[(MongoDB Checkpointer)]
    S --> P[PDF Processing] --> E[Gemini Embeddings] --> V
```

---

## 📁 Project Structure

```text
AI-Chatbot-Using-JavaScript-Generative-AI/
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
├── Server/
│   ├── middlewares/
│   │   └── multer.middleware.js
│   ├── public/
│   │   └── temp/
│   ├── index.js
│   └── package.json
└── README.md
```

---

## 🧑‍💻 Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB Atlas cluster with a Vector Search index
- API keys for Groq, Tavily and Google Gemini

### 1. Set up the server

```bash
cd Server
npm install
```

Create a `.env` file inside `Server/`:

```env
PORT=8000
CORS_ORIGIN=http://localhost:5173
GOOGLE_API_KEY=your_google_api_key
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
MONGO_URI_MEMORY=your_mongodb_uri_for_chat_memory
MONGODB_ATLAS_URI=your_mongodb_atlas_uri
MONGODB_ATLAS_DB_NAME=your_database_name
MONGODB_ATLAS_COLLECTION_NAME=your_collection_name
```

Start the server:

```bash
node index.js
```

### 2. Set up the client

In a new terminal, from the project root:

```bash
cd Client
npm install
npm run dev
```

---

## 🎯 Project Purpose

This project explores **Generative AI**, **Agentic AI** and **RAG** by integrating LLMs, AI agents, external tools, PDF processing, embeddings and vector databases into a full-stack JavaScript application.

---

## 👨‍💻 Author

**Debasish Sahu**
