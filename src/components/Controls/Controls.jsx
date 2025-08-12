import { useState } from "react";

export default function Controls({ onSend, isLoading }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    onSend(input);
    setInput("");
  };

  return (
    <div className="controls">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Message AI Chatbot"
        disabled={isLoading}
      />
      <button onClick={handleSend} disabled={isLoading}>
        ➤
      </button>
    </div>
  );
}
