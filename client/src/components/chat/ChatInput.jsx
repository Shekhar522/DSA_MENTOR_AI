import { useState } from "react";
import { Send } from "lucide-react";

const ChatInput = ({ onSend }) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    onSend(input);
    setInput("");
  };

  return (
    <div className="border-t border-slate-800 p-5">
      <div className="flex gap-4">

        <input
          w-full
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
          placeholder="Ask your DSA question..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-5 py-3 text-white outline-none focus:border-blue-500"
        />

        <button
          onClick={handleSend}
          className="bg-blue-800 hover:bg-blue-700 px-5 rounded-xl text-white"
        >
          <Send size={20} />
        </button>

      </div>
    </div>
  );
};

export default ChatInput;