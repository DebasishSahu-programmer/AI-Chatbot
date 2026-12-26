
import {
  Bot,
  Code,
  Search,
  Database,
  Server,
  Layers,
  Route,
  Palette,
  Globe,
  Zap,
  BrainCircuit,
  FileText,
  ShieldCheck,
} from "lucide-react";

function About() {
  const technologies = [
    {
      name: "React.js",
      description: "Building interactive and reusable UI components.",
      icon: Code,
      category: "Frontend",
    },
    {
      name: "JavaScript ES6+",
      description: "Managing application logic and functionality.",
      icon: Zap,
      category: "Frontend",
    },
    {
      name: "Tailwind CSS",
      description: "Creating responsive and modern user interfaces.",
      icon: Palette,
      category: "Frontend",
    },
    {
      name: "React Router",
      description: "Handling client-side navigation.",
      icon: Route,
      category: "Frontend",
    },
    {
      name: "Redux Toolkit",
      description: "Managing global application and chat state.",
      icon: Layers,
      category: "Frontend",
    },
    {
      name: "Axios",
      description: "Handling asynchronous REST API requests.",
      icon: Globe,
      category: "Frontend",
    },
    {
      name: "Node.js",
      description: "Running JavaScript on the backend.",
      icon: Server,
      category: "Backend",
    },
    {
      name: "Express.js",
      description: "Building backend REST APIs and middleware.",
      icon: Database,
      category: "Backend",
    },
    {
      name: "LangChain",
      description: "Integrating LLMs and external tools.",
      icon: Bot,
      category: "AI",
    },
    {
      name: "LangGraph",
      description: "Building stateful AI agent workflows.",
      icon: BrainCircuit,
      category: "AI",
    },
    {
      name: "Groq LLM",
      description: "Generating AI-powered responses.",
      icon: Zap,
      category: "AI",
    },
    {
      name: "Tavily Search",
      description: "Providing web search capabilities to AI agents.",
      icon: Search,
      category: "AI",
    },
    {
      name: "Google Embeddings",
      description: "Converting document chunks into vector embeddings.",
      icon: BrainCircuit,
      category: "RAG",
    },
    {
      name: "MongoDB Atlas",
      description: "Storing application data and vector embeddings.",
      icon: Database,
      category: "Database",
    },
    {
      name: "PDF Parse",
      description: "Extracting text from uploaded PDF documents.",
      icon: FileText,
      category: "RAG",
    },
  ];

  const features = [
    {
      icon: Bot,
      title: "AI Conversations",
      description:
        "Interact with an LLM through a conversational interface.",
    },
    {
      icon: Search,
      title: "Web Search Integration",
      description:
        "Use Tavily Search to retrieve relevant information from the web.",
    },
    {
      icon: FileText,
      title: "Document-Based Q&A",
      description:
        "Upload documents, extract content, split text into chunks, and store embeddings for retrieval.",
    },
    {
      icon: BrainCircuit,
      title: "RAG Architecture",
      description:
        "Retrieve relevant document chunks from MongoDB Atlas Vector Search to provide contextual answers.",
    },
    {
      icon: Layers,
      title: "Stateful Agent Workflow",
      description:
        "Use LangGraph to manage agent execution and tool interactions.",
    },
    {
      icon: ShieldCheck,
      title: "Duplicate File Detection",
      description:
        "Use SHA-256 hashing to identify duplicate uploaded documents.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#09090f] text-white px-5 py-16">

      <div className="max-w-6xl mx-auto">

        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto mb-20">

          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 border border-violet-500/20 mb-7">
            <Bot size={34} className="text-violet-400" />
          </div>

          <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase">
            About the project
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold mt-4 tracking-tight">
            Generative AI
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
              Assistant
            </span>
          </h1>

          <p className="text-gray-400 leading-relaxed mt-6 text-sm sm:text-base">
            A full-stack Generative AI application that combines
            Large Language Models, AI agents, web search, and
            Retrieval-Augmented Generation (RAG). Users can interact
            with an AI assistant, search the web, and ask questions
            based on uploaded documents.
          </p>

        </section>

        {/* Features */}
        <section className="mb-20">

          <div className="mb-9">
            <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase">
              What it offers
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold mt-2">
              Key Features
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="bg-[#12121c] border border-white/[0.07] rounded-2xl p-6 hover:border-violet-500/30 transition"
                >
                  <div className="h-11 w-11 rounded-xl bg-violet-500/10 flex items-center justify-center mb-5">
                    <Icon size={23} className="text-violet-400" />
                  </div>

                  <h3 className="font-semibold text-base">
                    {feature.title}
                  </h3>

                  <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}

          </div>
        </section>

        {/* Technologies */}
        <section>

          <div className="mb-9">
            <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase">
              Built with
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold mt-2">
              Technology Stack
            </h2>

            <p className="text-gray-500 text-sm mt-3">
              Tools and technologies used to build the application.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {technologies.map((tech) => {
              const Icon = tech.icon;

              return (
                <div
                  key={tech.name}
                  className="bg-[#12121c] border border-white/[0.07] rounded-xl p-5 hover:border-violet-500/30 transition"
                >
                  <div className="flex items-center justify-between mb-5">

                    <div className="h-10 w-10 rounded-lg bg-violet-500/10 flex items-center justify-center">
                      <Icon size={21} className="text-violet-400" />
                    </div>

                    <span className="text-[10px] text-violet-300 bg-violet-500/10 px-2.5 py-1 rounded-full">
                      {tech.category}
                    </span>

                  </div>

                  <h3 className="font-semibold text-sm">
                    {tech.name}
                  </h3>

                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              );
            })}

          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/[0.07] mt-20 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            Built with React.js, Node.js, LangChain, LangGraph and Generative AI.
          </p>
        </footer>

      </div>
    </main>
  );
}

export default About;
