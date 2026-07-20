import ChatSidebar from "../components/chat/ChatSidebar";
import ChatHeader from "../components/chat/ChatHeader";
import ChatWindow from "../components/chat/ChatWindow";
import ChatInput from "../components/chat/ChatInput";
import { useChat } from "../context/ChatContext";
import { useState } from "react";
const Chat = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentChat, setCurrentChat, chatHistory, setChatHistory } =
    useChat();

  const messages = currentChat;

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // User Message
    const userMessage = {
      role: "user",
      text,
    };

    setCurrentChat((prev) => [...prev, userMessage]);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
        }),
      });

      if (!response.ok) {
        throw new Error("Server Error");
      }

      if (!response.body) {
        throw new Error("Streaming not supported");
      }

      // Empty assistant message
      setCurrentChat((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "",
        },
      ]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let aiMessage = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        const chunk = decoder.decode(value, {
          stream: true,
        });

        aiMessage += chunk;

        setCurrentChat((prev) => {
          const updated = [...prev];

          updated[updated.length - 1] = {
            role: "assistant",
            text: aiMessage,
          };

          return updated;
        });
      }

      // Save only once
      setChatHistory((prev) => {
        const exists = prev.some((chat) => chat.title === text);

        if (exists) return prev;

        return [
          {
            id: Date.now(),
            title: text.length > 30 ? text.substring(0, 30) + "..." : text,
            messages: [
              ...messages,
              userMessage,
              {
                role: "assistant",
                text: aiMessage,
              },
            ],
          },
          ...prev,
        ];
      });
    } catch (error) {
      console.error(error);

      setCurrentChat((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ Something went wrong.",
        },
      ]);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <ChatSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex flex-col flex-1 min-w-0">
        <ChatHeader setSidebarOpen={setSidebarOpen} />
        <ChatWindow messages={messages} />
        <ChatInput onSend={sendMessage} />
      </div>
    </div>
  );
};

export default Chat;
