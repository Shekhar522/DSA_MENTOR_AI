import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useState } from "react";

const MessageBubble = ({ message }) => {
  const isUser = message.role === "user";

  const [copied, setCopied] = useState(false);
  return (
    <div
      className={`max-w-3xl rounded-2xl px-5 py-4 ${
        isUser
          ? "bg-blue-600 ml-auto text-white"
          : "bg-slate-800 text-slate-200"
      }`}
    >
      {isUser ? (
        <p>{message.text}</p>
      ) : (
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || "");

              if (!inline && match) {
                return (
                  <SyntaxHighlighter
                    style={oneDark}
                    language={match[1]}
                    PreTag="div"
                    {...props}
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                );
              }

              return (
                <code
                  className="bg-slate-700 px-1 py-0.5 rounded text-sm"
                  {...props}
                >
                  {children}
                </code>
              );
            },
          }}
        >
          {message.text}
        </ReactMarkdown>
      )}
    </div>
  );
};

export default MessageBubble;