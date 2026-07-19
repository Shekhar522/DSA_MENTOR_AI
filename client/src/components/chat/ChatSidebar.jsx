import { MessageSquarePlus, MessageSquare, X } from "lucide-react";
import { useChat } from "../../context/ChatContext";

const ChatSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const {
    chatHistory,
    createNewChat,
    setCurrentChat,
    currentChat,
  } = useChat();

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static top-0 left-0 z-50
          h-screen w-72
          bg-[#171717]
          border-r border-slate-800
          flex flex-col
          transform transition-transform duration-300
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        {/* Logo */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h1 className="text-white text-xl font-bold">
            DSA <span className="text-blue-500">Mentor AI</span>
          </h1>

          <button
            className="md:hidden text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        {/* New Chat */}
        <div className="p-3">
          <button
            onClick={createNewChat}
            className="w-full flex items-center justify-center gap-2 rounded-lg border border-slate-700 hover:bg-slate-800 text-white py-3 transition"
          >
            <MessageSquarePlus size={18} />
            New Chat
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-2">
          <p className="text-xs text-slate-500 uppercase px-2 mb-2">
            Recent Chats
          </p>

          {chatHistory.length === 0 ? (
            <p className="text-slate-500 text-sm px-2">
              No chats yet
            </p>
          ) : (
            chatHistory.map((chat) => (
              <button
                key={chat.id}
                onClick={() => {
                  setCurrentChat(chat.messages);
                  setSidebarOpen(false); // Mobile par chat select hote hi sidebar close
                }}
                className={`w-full flex items-center gap-3 rounded-lg px-3 py-3 text-left transition ${
                  JSON.stringify(currentChat) ===
                  JSON.stringify(chat.messages)
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <MessageSquare size={18} />

                <span className="truncate text-sm">
                  {chat.title}
                </span>
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800 p-4 text-center text-xs text-slate-500">
          DSA Mentor AI v1.0
        </div>
      </aside>
    </>
  );
};

export default ChatSidebar;