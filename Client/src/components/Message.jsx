
import { Bot, User, FileText } from "lucide-react";

function Message({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 mb-6 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="bg-purple-600 p-2 rounded-full h-fit">
          <Bot size={20} className="text-white" />
        </div>
      )}

      <div
        className={`max-w-[85%] md:max-w-[75%] p-4 rounded-2xl whitespace-pre-wrap break-words ${
          isUser
            ? "bg-purple-600 text-white rounded-br-none"
            : "bg-gray-800 text-gray-100 rounded-bl-none"
        }`}
      >
        {message.fileName && (
          <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-black/20">
            <FileText size={20} />
            <span className="text-sm break-all">
              {message.fileName}
            </span>
          </div>
        )}

        {message.content}
      </div>

      {isUser && (
        <div className="bg-gray-700 p-2 rounded-full h-fit">
          <User size={20} className="text-white" />
        </div>
      )}
    </div>
  );
}

export default Message;
