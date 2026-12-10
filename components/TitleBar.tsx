export function TitleBar({ label }: { label: string }) {
  return (
    <header className="os-titlebar">
      <div className="os-dots" aria-hidden="true">
        <span className="dot dot-red" />
        <span className="dot dot-yellow" />
        <span className="dot dot-green" />
      </div>
      <div className="os-title-status">
        <span className="status-led" />
        <span>{label}</span>
      </div>
    </header>
  );
}
