import MessageBubble from "./MessageBubble";

const ChatWindow = ({ messages }) => {
  return (
    <main className="flex-1 overflow-y-auto p-6 space-y-6">
      {messages.map((msg, index) => (
        <MessageBubble key={index} message={msg} />
      ))}
    </main>
  );
};

export default ChatWindow;