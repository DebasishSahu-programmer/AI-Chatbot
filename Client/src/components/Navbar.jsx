
import { useState } from "react";
import { Link, NavLink } from "react-router";
import {
  Bot,
  Menu,
  X,
  Sparkles,
  MessageSquare,
  Home,
  Info,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    {
      name: "Home",
      path: "/",
      icon: Home,
      end: true,
    },
    {
      name: "Chat",
      path: "/chat",
      icon: MessageSquare,
      end: false,
    },
    {
      name: "About",
      path: "/about",
      icon: Info,
      end: false,
    },
  ];

  const linkStyle = ({ isActive }) =>
    `relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? "text-violet-300 bg-violet-500/10"
        : "text-gray-400 hover:text-white hover:bg-white/[0.05]"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#09090f]/90 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-[72px] flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform">
              <Bot size={23} className="text-white" />
            </div>

            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white">
                GenAI
                <span className="text-violet-400"> Assistant</span>
              </h1>

              <div className="flex items-center gap-1.5 mt-0.5">
                <Sparkles size={10} className="text-violet-400" />
                <span className="text-[10px] text-gray-500 tracking-wide">
                  INTELLIGENT AI WORKSPACE
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">

            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  className={linkStyle}
                >
                  <Icon size={16} />
                  {item.name}
                </NavLink>
              );
            })}

          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">

            <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-white/[0.07] bg-white/[0.025]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />

              <span className="text-xs text-gray-400">
                AI Workspace
              </span>
            </div>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="md:hidden h-10 w-10 flex items-center justify-center rounded-xl border border-white/[0.08] text-gray-300 hover:bg-white/[0.06] transition"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/[0.07] py-4 space-y-2">

            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  onClick={closeMenu}
                  className={linkStyle}
                >
                  <Icon size={18} />
                  {item.name}
                </NavLink>
              );
            })}

            <div className="flex items-center gap-2 px-3 pt-4 border-t border-white/[0.06] mt-3">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs text-gray-500">
                AI Workspace
              </span>
            </div>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
