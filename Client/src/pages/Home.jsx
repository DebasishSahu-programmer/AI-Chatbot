import { Link } from "react-router";
import { Bot, Search, Zap } from "lucide-react";

function Home() {
  return (
    <main className="min-h-[85vh] flex items-center justify-center px-5 text-white">

      <div className="max-w-3xl text-center">

        <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 px-4 py-2 rounded-full text-purple-400 mb-7">
          <Zap size={16} />
          Powered by Generative AI
        </div>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Your Intelligent
          <span className="text-purple-500"> AI Assistant</span>
        </h1>

        <p className="text-gray-400 text-lg mt-6 leading-relaxed">
          Ask questions, explore ideas, and get intelligent answers
          powered by Large Language Models and AI-powered search.
        </p>

        <Link
          to="/chat"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-7 py-3 rounded-xl mt-9 font-semibold transition"
        >
          <Bot size={20} />
          Start Chatting
        </Link>

        <div className="grid md:grid-cols-2 gap-5 mt-16 text-left">

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
            <Bot className="text-purple-400 mb-4" size={28} />
            <h3 className="font-semibold text-lg">AI Conversations</h3>
            <p className="text-gray-400 text-sm mt-2">
              Interact with an LLM to get helpful responses.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
            <Search className="text-purple-400 mb-4" size={28} />
            <h3 className="font-semibold text-lg">Web Search</h3>
            <p className="text-gray-400 text-sm mt-2">
              Get information using the Tavily search tool.
            </p>
          </div>

        </div>

      </div>

    </main>
  );
}

export default Home;