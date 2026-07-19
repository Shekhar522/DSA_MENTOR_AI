import { Bot , Menu } from "lucide-react";

const ChatHeader = (setSidebarOpen) => {
  return (
    <header className="h-16 border-b border-slate-800 flex items-center px-4 md:px-6 bg-slate-950">

  {/* Mobile Hamburger */}
  <button
    onClick={() => setSidebarOpen(true)}
    className="mr-3 text-white md:hidden"
  >
    <Menu size={24} />
  </button>

  <Bot className="text-blue-500 mr-3 shrink-0" />

  <h1 className="text-white text-lg md:text-xl font-bold truncate">
    DSA Mentor AI
  </h1>

</header>
  );
};

export default ChatHeader;