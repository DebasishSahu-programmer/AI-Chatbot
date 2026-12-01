import { Link, NavLink } from "react-router";
import { Bot } from "lucide-react";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    `transition-colors ${
      isActive
        ? "text-purple-400 font-semibold"
        : "text-gray-300 hover:text-white"
    }`;

  return (
    <nav className="bg-gray-950 border-b border-gray-800 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <Bot size={30} className="text-purple-500" />
          <span className="text-xl font-bold text-white">
            GenAI Chatbot
          </span>
        </Link>

        <div className="flex items-center gap-7">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/chat" className={linkStyle}>
            Chat
          </NavLink>

          <NavLink to="/about" className={linkStyle}>
            About
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;