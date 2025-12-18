export default function EmptyState({ title = "Nothing here", subtitle }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
