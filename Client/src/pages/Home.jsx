
import { Link } from "react-router";
import {
  Bot,
  Search,
  Sparkles,
  FileText,
  ArrowRight,
  Zap,
  ShieldCheck,
  BrainCircuit,
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: BrainCircuit,
      title: "Intelligent AI",
      description:
        "Interact with powerful Large Language Models and get intelligent responses.",
    },
    {
      icon: Search,
      title: "Web Search",
      description:
        "Retrieve relevant information from the web using Tavily Search.",
    },
    {
      icon: FileText,
      title: "Document Assistant",
      description:
        "Upload documents and explore their content using Retrieval-Augmented Generation.",
    },
  ];

  return (
    <main className="min-h-[calc(100vh-73px)] bg-[#09090f] text-white overflow-hidden">

      {/* Hero */}
      <section className="relative px-5 pt-24 pb-20">

        <div className="absolute w-96 h-96 bg-violet-600/10 blur-[120px] rounded-full top-0 left-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/[0.08] text-violet-300 text-xs font-medium mb-8">
            <Sparkles size={15} />
            Your Intelligent AI Workspace
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight">
            Think smarter.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400">
              Explore further.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-7 text-gray-400 text-base sm:text-lg leading-relaxed">
            Your AI-powered assistant for conversations, web
            research, and document-based question answering.
            Explore the possibilities of Generative AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

            <Link
              to="/chat"
              className="group w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-violet-600 hover:bg-violet-700 px-7 py-3.5 rounded-xl font-semibold text-sm transition shadow-lg shadow-violet-600/20"
            >
              Start a conversation
              <ArrowRight size={17} className="group-hover:translate-x-1 transition" />
            </Link>

            <Link
              to="/about"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 hover:bg-white/[0.05] text-gray-300 font-medium text-sm transition"
            >
              Explore technologies
            </Link>

          </div>

          {/* Preview */}
          <div className="max-w-2xl mx-auto mt-20 bg-[#12121c] border border-white/[0.08] rounded-2xl p-5 sm:p-7 text-left shadow-2xl shadow-black/30">

            <div className="flex items-center gap-3 border-b border-white/[0.07] pb-4">
              <div className="h-9 w-9 rounded-xl bg-violet-500/20 flex items-center justify-center">
                <Bot className="text-violet-400" size={20} />
              </div>

              <div>
                <p className="text-sm font-semibold">AI Assistant</p>
                <p className="text-xs text-gray-500">Ready to help</p>
              </div>

              <span className="ml-auto text-xs text-emerald-400">
                ● Online
              </span>
            </div>

            <div className="py-7 space-y-5">
              <div className="flex justify-end">
                <div className="bg-indigo-600/90 rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-[85%]">
                  Explain how RAG works in simple terms.
                </div>
              </div>

              <div className="flex gap-3">
                <div className="h-8 w-8 shrink-0 rounded-lg bg-violet-500/20 flex items-center justify-center">
                  <Bot size={17} className="text-violet-400" />
                </div>

                <div className="bg-white/[0.04] border border-white/[0.06] rounded-2xl rounded-tl-sm p-4 text-sm text-gray-300 leading-relaxed">
                  RAG combines information retrieval with an AI model.
                  It retrieves relevant information from your documents
                  and uses that context to generate accurate answers.
                  <div className="flex items-center gap-2 mt-4 text-violet-400 text-xs">
                    <Sparkles size={14} />
                    AI-generated response
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-5 py-20 border-t border-white/[0.06]">

        <div className="text-center mb-12">
          <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase">
            Capabilities
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            Everything you need in one place
          </h2>

          <p className="text-gray-500 mt-4 text-sm">
            Powerful AI capabilities designed for a smarter workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group bg-[#12121c] border border-white/[0.07] rounded-2xl p-7 hover:border-violet-500/30 hover:-translate-y-1 transition duration-300"
              >
                <div className="h-12 w-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-6">
                  <Icon size={25} className="text-violet-400" />
                </div>

                <h3 className="text-lg font-semibold">
                  {feature.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed mt-3">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-5xl mx-auto px-5 pb-20">
        <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-indigo-500/[0.04] p-8 sm:p-12 text-center">

          <Zap size={28} className="text-violet-400 mx-auto mb-5" />

          <h2 className="text-2xl sm:text-3xl font-bold">
            Ready to explore Generative AI?
          </h2>

          <p className="text-gray-400 text-sm mt-3">
            Start a conversation and discover what your AI assistant can do.
          </p>

          <Link
            to="/chat"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-xl text-sm font-semibold mt-7 transition"
          >
            Get Started <ArrowRight size={16} />
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Home;
