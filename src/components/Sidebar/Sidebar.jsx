export default function Sidebar({ topics, onTopicClick }) {
  return (
    <aside className="sidebar">
      {topics.map((t, i) => (
        <button key={i} onClick={() => onTopicClick(t)}>
          {t}
        </button>
      ))}
    </aside>
  );
}
