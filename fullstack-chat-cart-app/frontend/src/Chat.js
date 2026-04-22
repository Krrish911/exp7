import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat() {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off("message"); // cleanup
    };
  }, []);

  const sendMessage = () => {
    if (msg.trim() !== "") {
      socket.emit("message", msg);
      setMsg("");
    }
  };

  return (
    <div>
      <h2>Chat</h2>

      {messages.map((m, i) => (
        <p key={i}>{m}</p>
      ))}

      <input
        type="text"
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default Chat;