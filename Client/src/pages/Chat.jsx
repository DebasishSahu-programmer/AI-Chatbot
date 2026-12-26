
import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Send,
  Trash2,
  Bot,
  LoaderCircle,
  Paperclip,
  FileText,
  X,
  Sparkles,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Plus,
  User,
} from "lucide-react";

import {
  sendMessage,
  clearChat,
  uploadFiles,
  clearUploadResult,
} from "../features/chat/chatSlice";

function Chat() {
  const [prompt, setPrompt] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);

  const dispatch = useDispatch();

  const {
    messages,
    loading,
    error,
    uploadLoading,
    uploadResult,
    uploadError,
  } = useSelector((state) => state.chat);

  const bottomRef = useRef(null);
  const fileInputRef = useRef(null);
  const promptRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!prompt.trim() || loading) return;

    dispatch(sendMessage(prompt.trim()));
    setPrompt("");
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);

    if (files.length > 10) {
      alert("You can upload a maximum of 10 files at once.");
      e.target.value = "";
      return;
    }

    setSelectedFiles((prev) => [...prev, ...files].slice(0, 10));
    e.target.value = "";
  };

  const removeFile = (index) => {
    setSelectedFiles((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const handleUpload = async () => {
    if (!selectedFiles.length || uploadLoading) return;

    const result = await dispatch(uploadFiles(selectedFiles));

    if (uploadFiles.fulfilled.match(result)) {
      setSelectedFiles([]);
    }
  };

  const handleClear = () => {
    dispatch(clearChat());
    dispatch(clearUploadResult());
  };

  const suggestions = [
    {
      title: "Understand a topic",
      prompt: "Explain Generative AI in simple words.",
    },
    {
      title: "Explore AI agents",
      prompt: "What are AI agents and how do they work?",
    },
    {
      title: "Ask about documents",
      prompt: "Summarize the uploaded document.",
    },
    {
      title: "Search the web",
      prompt: "What are the latest developments in AI?",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-73px)] bg-[#09090f] text-white flex flex-col">

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-white/[0.07] bg-[#09090f]/90 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Bot size={22} />
            </div>

            <div>
              <h1 className="font-semibold text-sm sm:text-base">
                AI Assistant
              </h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="text-xs text-gray-500">
                  Powered by Generative AI
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleClear}
            disabled={loading || messages.length === 0}
            className="flex items-center gap-2 px-3 py-2 text-xs sm:text-sm text-gray-400 hover:text-white hover:bg-white/[0.06] rounded-lg transition disabled:opacity-30"
          >
            <Trash2 size={16} />
            <span className="hidden sm:inline">Clear chat</span>
          </button>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-8">

        <div className="max-w-3xl mx-auto">

          {/* Empty State */}
          {messages.length === 0 && (
            <div className="min-h-[50vh] flex flex-col items-center justify-center text-center py-12">

              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-400/20 flex items-center justify-center mb-6">
                <Sparkles size={32} className="text-violet-400" />
              </div>

              <p className="text-violet-400 text-sm font-medium mb-3">
                YOUR AI WORKSPACE
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                What can I help you
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
                  explore today?
                </span>
              </h2>

              <p className="text-gray-500 text-sm sm:text-base max-w-md mt-4 leading-relaxed">
                Ask questions, explore ideas, search the web,
                or upload documents to get AI-powered answers.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 w-full mt-10">

                {suggestions.map((item) => (
                  <button
                    key={item.title}
                    onClick={() => {
                      setPrompt(item.prompt);
                      promptRef.current?.focus();
                    }}
                    className="text-left p-4 rounded-xl border border-white/[0.08] bg-white/[0.025] hover:bg-violet-500/[0.07] hover:border-violet-400/30 transition group"
                  >
                    <h3 className="text-sm font-medium text-gray-200 group-hover:text-violet-300">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                      {item.prompt}
                    </p>
                  </button>
                ))}

              </div>
            </div>
          )}

          {/* Conversation */}
          <div className="space-y-7">

            {messages.map((message, index) => {
              const isUser = message.role === "user";

              return (
                <div
                  key={index}
                  className={`flex gap-3 sm:gap-4 ${
                    isUser ? "flex-row-reverse" : "flex-row"
                  }`}
                >

                  <div
                    className={`shrink-0 h-9 w-9 rounded-xl flex items-center justify-center ${
                      isUser
                        ? "bg-indigo-500/20 text-indigo-300"
                        : "bg-violet-500/20 text-violet-300"
                    }`}
                  >
                    {isUser ? <User size={18} /> : <Bot size={19} />}
                  </div>

                  <div
                    className={`max-w-[85%] sm:max-w-[80%] rounded-2xl px-4 py-3.5 ${
                      isUser
                        ? "bg-indigo-600/90 text-white rounded-tr-sm"
                        : "bg-[#15151f] border border-white/[0.06] text-gray-200 rounded-tl-sm"
                    }`}
                  >
                    <p className="text-xs font-medium mb-2 opacity-60">
                      {isUser ? "You" : "AI Assistant"}
                    </p>

                    <div className="text-sm leading-7 whitespace-pre-wrap break-words">
                      {typeof message.content === "string"
                        ? message.content
                        : JSON.stringify(message.content)}
                    </div>
                  </div>

                </div>
              );
            })}

            {/* Loading */}
            {loading && (
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-violet-500/20 text-violet-300 flex items-center justify-center">
                  <Bot size={19} />
                </div>

                <div className="bg-[#15151f] border border-white/[0.06] px-4 py-3 rounded-xl flex items-center gap-3">
                  <LoaderCircle size={17} className="animate-spin text-violet-400" />
                  <span className="text-sm text-gray-400">
                    Generating response...
                  </span>
                </div>
              </div>
            )}

            {error && (
              <p className="text-sm text-red-400 ml-12">
                {error}
              </p>
            )}

            <div ref={bottomRef} />
          </div>
        </div>
      </main>

      {/* Upload Result */}
      {(uploadResult || uploadError) && (
        <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pb-3">

          <div className="bg-[#15151f] border border-white/[0.08] rounded-xl p-4 flex gap-3 items-start">

            {uploadError ? (
              <AlertCircle className="text-red-400 shrink-0" size={19} />
            ) : (
              <CheckCircle2 className="text-emerald-400 shrink-0" size={19} />
            )}

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">
                {uploadError ? "Upload failed" : "Upload processing completed"}
              </p>

              {uploadError ? (
                <p className="text-xs text-red-400 mt-1">{uploadError}</p>
              ) : (
                <div className="mt-2 space-y-1">
                  {uploadResult.results?.map((file, index) => (
                    <p key={index} className="text-xs text-gray-400">
                      {file.success ? "✓" : "✕"} {file.fileName} — {file.message}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => dispatch(clearUploadResult())}
              className="text-gray-500 hover:text-white"
            >
              <X size={17} />
            </button>
          </div>
        </div>
      )}

      {/* Selected Files */}
      {selectedFiles.length > 0 && (
        <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pb-3">

          <div className="bg-[#15151f] border border-white/[0.08] rounded-xl p-3">

            <div className="flex justify-between items-center mb-3">
              <p className="text-xs font-medium text-gray-300">
                Selected documents ({selectedFiles.length}/10)
              </p>

              <button
                onClick={() => setSelectedFiles([])}
                className="text-xs text-gray-500 hover:text-red-400"
              >
                Remove all
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedFiles.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-2 bg-white/[0.05] rounded-lg px-3 py-2 max-w-full"
                >
                  <FileText size={15} className="text-violet-400 shrink-0" />

                  <span className="text-xs text-gray-300 truncate max-w-36">
                    {file.name}
                  </span>

                  <button onClick={() => removeFile(index)}>
                    <X size={14} className="text-gray-500 hover:text-white" />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={handleUpload}
              disabled={uploadLoading}
              className="mt-3 flex items-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 px-4 py-2 rounded-lg text-xs font-medium transition"
            >
              {uploadLoading ? (
                <LoaderCircle size={15} className="animate-spin" />
              ) : (
                <UploadCloud size={15} />
              )}

              {uploadLoading ? "Uploading..." : "Upload documents"}
            </button>
          </div>
        </div>
      )}

      {/* Input Area */}
      <footer className="sticky bottom-0 border-t border-white/[0.07] bg-[#09090f]/95 backdrop-blur-xl px-4 sm:px-6 py-4">

        <div className="max-w-3xl mx-auto">

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 bg-[#15151f] border border-white/[0.1] rounded-2xl p-2 focus-within:border-violet-500/50 transition"
          >

            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadLoading || selectedFiles.length >= 10}
              title="Attach documents"
              className="h-10 w-10 shrink-0 flex items-center justify-center rounded-xl text-gray-400 hover:text-violet-300 hover:bg-white/[0.05] disabled:opacity-30 transition"
            >
              <Paperclip size={19} />
            </button>

            <input
              ref={promptRef}
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Message your AI assistant..."
              disabled={loading}
              className="flex-1 min-w-0 bg-transparent text-sm text-white placeholder:text-gray-600 outline-none px-2 py-2"
            />

            <button
              type="submit"
              disabled={!prompt.trim() || loading}
              className="h-10 w-10 shrink-0 flex items-center justify-center bg-violet-600 hover:bg-violet-700 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl transition shadow-lg shadow-violet-600/10"
            >
              <Send size={18} />
            </button>

          </form>

          <p className="text-center text-[11px] text-gray-600 mt-3">
            Attach documents to ask questions about their content.
            AI can make mistakes. Verify important information.
          </p>

        </div>
      </footer>
    </div>
  );
}

export default Chat;
