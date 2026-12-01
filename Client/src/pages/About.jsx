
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
} from "lucide-react";

function About() {
  const technologies = [
    {
      name: "React.js",
      description: "Building interactive user interfaces.",
      icon: Code,
    },
    {
      name: "JavaScript (ES6+)",
      description: "Handling application logic and functionality.",
      icon: Zap,
    },
    {
      name: "Tailwind CSS",
      description: "Creating responsive and modern UI designs.",
      icon: Palette,
    },
    {
      name: "React Router ",
      description: "Managing navigation between application pages.",
      icon: Route,
    },
    {
      name: "Redux Toolkit",
      description: "Managing global chat state.",
      icon: Layers,
    },
    {
      name: "Axios & createAsyncThunk",
      description: "Handling asynchronous API communication.",
      icon: Globe,
    },
    {
      name: "Node.js",
      description: "Running JavaScript on the backend.",
      icon: Server,
    },
    {
      name: "Express.js",
      description: "Building backend REST APIs.",
      icon: Database,
    },
    {
      name: "LangChain",
      description: "Creating AI agents and integrating tools.",
      icon: Bot,
    },
    {
      name: "Groq LLM",
      description: "Generating AI-powered responses.",
      icon: Zap,
    },
    {
      name: "Tavily Search",
      description: "Providing web search capabilities to the AI agent.",
      icon: Search,
    },
  ];

  return (
    <main className="max-w-6xl mx-auto px-5 py-16 text-white">

      {/* Heading */}
      <div className="text-center mb-16">

        <div className="inline-flex bg-purple-600/20 p-5 rounded-2xl mb-6">
          <Bot size={50} className="text-purple-400" />
        </div>

        <h1 className="text-3xl md:text-5xl font-bold">
          About GenAI Chatbot
        </h1>

        <p className="text-gray-400 mt-5 max-w-3xl mx-auto leading-relaxed">
          A Generative AI-powered chatbot that allows users
          to interact with Large Language Models (LLMs) and
          receive intelligent responses through a conversational
          interface. It uses LangChain agents and Tavily Search
          to provide AI-powered answers with web search capabilities.
        </p>

      </div>

      {/* Features */}
      <section className="mb-16">

        <h2 className="text-2xl font-bold mb-7 text-center">
          Key Features
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <Bot className="text-purple-400 mb-4" size={30} />

            <h3 className="text-lg font-semibold">
              AI Conversations
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Interact with an LLM and receive AI-generated responses.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <Search className="text-purple-400 mb-4" size={30} />

            <h3 className="text-lg font-semibold">
              Web Search Integration
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Uses the Tavily Search tool through a LangChain agent
              to retrieve relevant web information.
            </p>
          </div>

        </div>
      </section>

      {/* Tech Stack */}
      <section>

        <h2 className="text-2xl font-bold mb-3 text-center">
          Technologies Used
        </h2>

        <p className="text-gray-400 text-center mb-8">
          Technologies and tools used to build this application.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.name}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-purple-500 transition duration-300"
              >
                <Icon
                  size={30}
                  className="text-purple-400 mb-4"
                />

                <h3 className="font-semibold text-lg">
                  {tech.name}
                </h3>

                <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                  {tech.description}
                </p>
              </div>
            );
          })}

        </div>

      </section>

      {/* Footer */}
      <div className="text-center mt-16 border-t border-gray-800 pt-8">

        <p className="text-gray-400 text-sm">
          Built with React.js, Node.js and Generative AI.
        </p>

      </div>

    </main>
  );
}

export default About;
