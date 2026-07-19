import { createContext, useContext, useState } from "react";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [chatHistory, setChatHistory] = useState([]);

  const [currentChat, setCurrentChat] = useState([
    {
      role: "assistant",
      text: "Hi 👋 I'm DSA Mentor AI.",
    },
  ]);

  const createNewChat = () => {
    setCurrentChat([
      {
        role: "assistant",
        text: "Hi 👋 I'm DSA Mentor AI.",
      },
    ]);
  };

  return (
    <ChatContext.Provider
      value={{
        currentChat,
        setCurrentChat,
        chatHistory,
        setChatHistory,
        createNewChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);