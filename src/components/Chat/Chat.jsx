export default function Chat({ messages }) {
  return (
    <div className="chat">
      {messages.map((m, i) => (
        <div key={i} className={`msg ${m.role}`}>
          {m.content}
        </div>
      ))}
    </div>
  );
}
