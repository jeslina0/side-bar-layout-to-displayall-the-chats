import { useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Chat from "./components/Chat/Chat";
import Controls from "./components/Controls/Controls";
import AssistantSelect from "./components/AssistantSelect/AssistantSelect";
import ThemeSelect from "./components/ThemeSelect/ThemeSelect";
import "./index.css";


function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! How can I assist you right now?" },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [assistant, setAssistant] = useState("Gemini 2.0 Flash");
  const [theme, setTheme] = useState("System");

  const topics = [
    "How to use AI Tools API in React App",
    "Gemini AI vs ChatGPT",
    "Comparing Models for Popular AI Tools",
    "How to use AI tools in your daily life",
    "How to use AI tools in your daily work",
  ];

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setIsLoading(true);

    // Simulated AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `(${assistant}) Stub reply for: ${text}` },
      ]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className={`app theme-${theme.toLowerCase()}`}>
      <Sidebar topics={topics} onTopicClick={sendMessage} />
      <main className="main">
        <header className="header">
          <img src="/chat-bot.png" alt="AI Bot" className="logo" />
          <h2>AI Chatbot</h2>
        </header>
        <Chat messages={messages} />
        <Controls onSend={sendMessage} isLoading={isLoading} />
        <div className="config">
          <AssistantSelect assistant={assistant} onChange={setAssistant} />
          <ThemeSelect theme={theme} onChange={setTheme} />
        </div>
      </main>
    </div>
  );
}

export default App;
