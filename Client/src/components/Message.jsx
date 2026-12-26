
import { Bot, User, Sparkles } from "lucide-react";

function Message({ message }) {
  const isUser = message.role === "user";

  const content =
    typeof message.content === "string"
      ? message.content
      : JSON.stringify(message.content, null, 2);

  return (
    <div
      className={`flex items-start gap-3 sm:gap-4 mb-7 animate-in fade-in slide-in-from-bottom-2 duration-300 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >

      {/* Avatar */}
      <div
        className={`shrink-0 h-9 w-9 rounded-xl flex items-center justify-center ${
          isUser
            ? "bg-indigo-500/20 border border-indigo-400/10"
            : "bg-violet-500/20 border border-violet-400/10"
        }`}
      >
        {isUser ? (
          <User size={19} className="text-indigo-300" />
        ) : (
          <Bot size={20} className="text-violet-300" />
        )}
      </div>

      {/* Message Content */}
      <div
        className={`flex flex-col min-w-0 max-w-[85%] sm:max-w-[78%] ${
          isUser ? "items-end" : "items-start"
        }`}
      >

        {/* Name and Role */}
        <div
          className={`flex items-center gap-2 mb-2 ${
            isUser ? "flex-row-reverse" : ""
          }`}
        >
          <span className="text-xs font-semibold text-gray-300">
            {isUser ? "You" : "AI Assistant"}
          </span>

          {!isUser && (
            <Sparkles size={12} className="text-violet-400" />
          )}
        </div>

        {/* Bubble */}
        <div
          className={`px-4 py-3.5 rounded-2xl text-sm leading-7 whitespace-pre-wrap break-words overflow-hidden ${
            isUser
              ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-tr-sm shadow-lg shadow-violet-900/10"
              : "bg-[#15151f] border border-white/[0.07] text-gray-200 rounded-tl-sm"
          }`}
        >
          {content}
        </div>

      </div>

    </div>
  );
}

export default Message;
