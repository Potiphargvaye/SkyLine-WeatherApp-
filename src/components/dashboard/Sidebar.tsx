import { LayoutGrid, BookOpen, CalendarDays, Bell, Settings, CloudSun, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

const NAV_ITEMS = [
  { icon: LayoutGrid, label: "Dashboard", active: true },
  { icon: BookOpen, label: "Journal" },
  { icon: CalendarDays, label: "Calendar" },
  { icon: Bell, label: "Alerts" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar-logo" aria-label="Back to landing page">
        <CloudSun size={22} color="#FFFFFF" />
      </Link>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`sidebar-icon-button${active ? " sidebar-icon-button--active" : ""}`}
            aria-label={label}
            title={label}
          >
            <Icon size={19} />
          </button>
        ))}
      </nav>

      <button className="sidebar-icon-button sidebar-help" aria-label="Help" title="Help">
        <HelpCircle size={19} />
      </button>
    </aside>
  );
}
