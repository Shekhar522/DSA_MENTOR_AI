import { streamAI } from "../services/ai.service.js";
import Chat from "../models/chat.model.js";
export const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    const stream = await streamAI(message);

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Transfer-Encoding", "chunked");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    for await (const chunk of stream) {
      const token = chunk.choices[0]?.delta?.content || "";

      if (token) {
        res.write(token);
      }
    }

    res.end();
  } catch (error) {
    console.error(error);
    res.status(500).end("Something went wrong");
  }
};

