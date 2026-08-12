import "./Footer.css";

export default function Footer() {
  return (
    <footer className="dashboard-footer">
      <span>Skylin Weather © {new Date().getFullYear()}</span>
      <span>Built with React, Vite &amp; TypeScript</span>
    </footer>
  );
}
