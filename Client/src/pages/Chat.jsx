
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Send,
  Trash2,
  Bot,
  Sparkles,
  Paperclip,
  FileText,
  X,
} from "lucide-react";

import {
  sendMessage,
  sendMessageWithPDF,
  clearChat,
} from "../features/chat/chatSlice";

import Message from "../components/Message";

function Chat() {
  const dispatch = useDispatch();

  const { messages, loading, error, documentId } = useSelector(
    (state) => state.chat
  );

  const [prompt, setPrompt] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const bottomRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Select PDF
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      alert("Please select a PDF file.");
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
    e.target.value = "";
  };

  // Remove PDF
  const removeFile = () => {
    setSelectedFile(null);
  };

  // Send message or PDF + message
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!prompt.trim() || loading) return;

    if (selectedFile) {
      const formData = new FormData();

      formData.append("file", selectedFile);
      formData.append("prompt", prompt);

      dispatch(sendMessageWithPDF(formData));

      setSelectedFile(null);
    } else {
      dispatch(
        sendMessage({
          prompt,
          documentId,
        })
      );
    }

    setPrompt("");
  };

  const handleClearChat = () => {
    dispatch(clearChat());
    setSelectedFile(null);
    setPrompt("");
  };

  const suggestions = [
    "Explain RAG in simple terms",
    "What is LangGraph?",
    "Explain React hooks",
  ];

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-950 text-white px-4 py-8">
      <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-130px)]">

        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-800 pb-5 mb-5">
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 p-3 rounded-xl">
              <Bot size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold">
                AI Assistant
              </h1>
              <p className="text-sm text-gray-400">
                Chat with your AI assistant
              </p>
            </div>
          </div>

          <button
            onClick={handleClearChat}
            className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition"
          >
            <Trash2 size={18} />
            <span className="hidden sm:inline">Clear Chat</span>
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto py-4">

          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="bg-purple-600/20 p-5 rounded-2xl mb-5">
                <Sparkles
                  size={40}
                  className="text-purple-400"
                />
              </div>

              <h2 className="text-2xl font-bold mb-2">
                How can I help you today?
              </h2>

              <p className="text-gray-400 mb-8">
                Ask a question or attach a PDF to discuss its content.
              </p>

              <div className="grid gap-3 w-full sm:grid-cols-3">
                {suggestions.map((text) => (
                  <button
                    key={text}
                    onClick={() => setPrompt(text)}
                    className="p-4 rounded-xl border border-gray-800 bg-gray-900 hover:border-purple-500 transition text-sm text-gray-300"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <Message key={index} message={message} />
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-purple-400 mb-5">
              <Bot size={22} />
              <span className="animate-pulse">
                AI is thinking...
              </span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm mb-3">
            {error}
          </p>
        )}

        {/* Chat Input */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 border border-gray-700 rounded-2xl p-3 mt-4"
        >

          {/* PDF Attachment Preview */}
          {selectedFile && (
            <div className="flex items-center gap-3 bg-gray-800 rounded-xl p-3 mb-3">
              <div className="bg-red-500/20 p-2 rounded-lg">
                <FileText className="text-red-400" size={24} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {selectedFile.name}
                </p>

                <p className="text-xs text-gray-400">
                  PDF · {(selectedFile.size / 1024).toFixed(1)} KB
                </p>
              </div>

              <button
                type="button"
                onClick={removeFile}
                className="text-gray-400 hover:text-red-400"
                aria-label="Remove PDF"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {/* Input Row */}
          <div className="flex items-center gap-3">

            {/* Attach PDF */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
              className="text-gray-400 hover:text-purple-400 disabled:opacity-40"
              title="Attach PDF"
            >
              <Paperclip size={23} />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              hidden
              onChange={handleFileChange}
            />

            {/* Prompt */}
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                selectedFile
                  ? "Ask a question about this PDF..."
                  : documentId
                    ? "Ask another question about your PDF..."
                    : "Ask anything..."
              }
              disabled={loading}
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-500"
            />

            {/* Send */}
            <button
              type="submit"
              disabled={!prompt.trim() || loading}
              className="bg-purple-600 hover:bg-purple-700 disabled:opacity-40 p-3 rounded-xl transition"
            >
              <Send size={20} />
            </button>
          </div>
        </form>

        <p className="text-center text-gray-500 text-xs mt-3">
          Attach a PDF and ask questions about its content.
        </p>

      </div>
    </div>
  );
}

export default Chat;
