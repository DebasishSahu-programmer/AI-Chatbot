import { useState, useEffect, useRef } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  Send,
  Trash2,
  Bot,
  LoaderCircle,
} from "lucide-react";

import {
  sendMessage,
  clearChat,
} from "../features/chat/chatSlice";

import Message from "../components/Message";

function ChatPage() {
  const [prompt, setPrompt] = useState("");

  const dispatch = useDispatch();

  const { messages, loading, error } = useSelector(
    (state) => state.chat
  );

  const bottomRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Send message
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!prompt.trim() || loading) return;

    dispatch(sendMessage(prompt.trim()));

    setPrompt("");
  };

  return (
    <div className="h-[calc(100vh-73px)] flex flex-col text-white">

      {/* Chat Header */}
      <div className="flex justify-between items-center px-5 md:px-8 py-4 border-b border-gray-800">

        <div className="flex items-center gap-3">
          <div className="bg-purple-600 p-2 rounded-xl">
            <Bot size={23} />
          </div>

          <div>
            <h2 className="font-semibold">AI Assistant</h2>
            <p className="text-xs text-green-400">
              Ready to help you
            </p>
          </div>
        </div>

        <button
          onClick={() => dispatch(clearChat())}
          disabled={loading || messages.length === 0}
          className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 disabled:opacity-40"
        >
          <Trash2 size={17} />
          <span className="hidden sm:inline">Clear Chat</span>
        </button>

      </div>

      {/* Chat Messages */}
      <main className="flex-1 overflow-y-auto px-4 py-6">

        <div className="max-w-3xl mx-auto">

          {messages.length === 0 && (
            <div className="text-center mt-24">

              <div className="inline-flex bg-purple-600/20 p-5 rounded-2xl mb-5">
                <Bot size={45} className="text-purple-400" />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold">
                How can I help you today?
              </h2>

              <p className="text-gray-400 mt-3">
                Ask anything and explore the power of Generative AI.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mt-8 text-left">

                <button
                  onClick={() =>
                    setPrompt("Explain Generative AI in simple words")
                  }
                  className="p-4 bg-gray-900 border border-gray-800 rounded-xl hover:border-purple-500"
                >
                  <p className="font-medium">Learn AI</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Explain Generative AI
                  </p>
                </button>

                <button
                  onClick={() =>
                    setPrompt("What are AI agents and how do they work?")
                  }
                  className="p-4 bg-gray-900 border border-gray-800 rounded-xl hover:border-purple-500"
                >
                  <p className="font-medium">Explore AI Agents</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Understand agentic AI
                  </p>
                </button>

              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <Message key={index} message={message} />
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-purple-400 mb-6">
              <LoaderCircle className="animate-spin" size={20} />
              <span>AI is thinking...</span>
            </div>
          )}

          {error && (
            <p className="text-red-400 text-sm mb-4">
              {error}
            </p>
          )}

          <div ref={bottomRef} />

        </div>

      </main>

      {/* Message Input */}
      <footer className="border-t border-gray-800 p-4">

        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto flex items-center gap-3"
        >

          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask anything..."
            disabled={loading}
            className="flex-1 min-w-0 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
          />

          <button
            type="submit"
            disabled={!prompt.trim() || loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-40 p-3 rounded-xl transition"
          >
            <Send size={20} />
          </button>

        </form>

        <p className="text-center text-gray-500 text-xs mt-3">
          AI can make mistakes. Verify important information.
        </p>

      </footer>

    </div>
  );
}

export default ChatPage;