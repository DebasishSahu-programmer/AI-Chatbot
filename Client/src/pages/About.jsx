import { Bot, Code, Search, Database } from "lucide-react";

function About() {
  const technologies = [
    {
      name: "React.js",
      description: "Building the user interface",
      icon: Code,
    },
    {
      name: "LangChain",
      description: "Building AI agents",
      icon: Bot,
    },
    {
      name: "Groq LLM",
      description: "Generating AI responses",
      icon: Database,
    },
    {
      name: "Tavily",
      description: "Searching the web through an AI tool",
      icon: Search,
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-5 py-16 text-white">

      <div className="text-center mb-12">

        <Bot size={55} className="text-purple-500 mx-auto mb-5" />

        <h1 className="text-4xl font-bold">
          About GenAI Chatbot
        </h1>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          A Generative AI-powered chatbot that allows users
          to interact with an LLM and receive intelligent
          responses through a conversational interface.
        </p>

      </div>

      <h2 className="text-2xl font-semibold mb-6">
        Technologies Used
      </h2>

      <div className="grid sm:grid-cols-2 gap-5">

        {technologies.map((tech) => {
          const Icon = tech.icon;

          return (
            <div
              key={tech.name}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
            >
              <Icon size={30} className="text-purple-400 mb-4" />

              <h3 className="font-semibold text-lg">
                {tech.name}
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                {tech.description}
              </p>
            </div>
          );
        })}

      </div>

    </main>
  );
}

export default About;