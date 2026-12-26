
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Send, Trash2, Bot, Sparkles } from "lucide-react";
import { sendMessage, clearChat } from "../store/slices/chatSlice";
import Message from "../components/Message";

function Chat() {
  const dispatch = useDispatch();

  const { messages, loading, error } = useSelector(
    (state) => state.chat
  );

  const [prompt, setPrompt] = useState("");
  const bottomRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!prompt.trim() || loading) return;

    dispatch(sendMessage(prompt));
    setPrompt("");
  };

  const handleSuggestion = (text) => {
    if (loading) return;

    dispatch(sendMessage(text));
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
        <div className="flex items-center justify-between border-b border-gray-800 pb-5 mb-5">
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 p-3 rounded-xl">
              <Bot size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold">AI Assistant</h1>
              <p className="text-sm text-gray-400">
                Ask anything and start a conversation
              </p>
            </div>
          </div>

          <button
            onClick={() => dispatch(clearChat())}
            className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition"
            title="Clear chat"
          >
            <Trash2 size={18} />
            <span className="hidden sm:inline">Clear Chat</span>
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto py-4">

          {/* Empty State */}
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="bg-purple-600/20 p-5 rounded-2xl mb-5">
                <Sparkles size={40} className="text-purple-400" />
              </div>

              <h2 className="text-2xl font-bold mb-2">
                How can I help you today?
              </h2>

              <p className="text-gray-400 mb-8">
                Ask a question to get started with your AI assistant.
              </p>

              <div className="grid gap-3 w-full sm:grid-cols-3">
                {suggestions.map((text, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestion(text)}
                    disabled={loading}
                    className="p-4 rounded-xl border border-gray-800 bg-gray-900 hover:border-purple-500 hover:bg-gray-800 transition text-sm text-gray-300"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Render Messages using Message.jsx */}
          {messages.map((message, index) => (
            <Message key={index} message={message} />
          ))}

          {/* Loading Indicator */}
          {loading && (
            <div className="flex items-center gap-3 text-purple-400 mb-5">
              <div className="bg-purple-600 p-2 rounded-full">
                <Bot size={20} />
              </div>
              <span className="animate-pulse">
                AI is thinking...
              </span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-red-400 text-sm mb-3">
            {error}
          </p>
        )}

        {/* Message Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 bg-gray-900 border border-gray-700 rounded-2xl p-3 mt-4"
        >
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask anything..."
            disabled={loading}
            className="flex-1 bg-transparent outline-none text-white placeholder-gray-500 px-2"
          />

          <button
            type="submit"
            disabled={!prompt.trim() || loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed p-3 rounded-xl transition"
          >
            <Send size={20} />
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-3">
          AI responses may not always be accurate. Verify important information.
        </p>

      </div>
    </div>
  );
}

export default Chat;
