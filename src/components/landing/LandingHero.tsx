import { CloudSun, Sun, CloudRain, Wind, Users } from "lucide-react";
import "./LandingHero.css";

const FEATURE_PILLS = [
  { icon: Sun, label: "10-Day Forecast" },
  { icon: CloudRain, label: "Rain Alerts" },
  { icon: Wind, label: "Live Updates" },
  { icon: CloudSun, label: "Clean UI" },
];

export default function LandingHero() {
  return (
    <div className="landing-hero-content">
      <div className="landing-logo">
        <CloudSun size={32} color="#FFFFFF" strokeWidth={1.75} />
      </div>

      <h1 className="landing-title">
        Skylin <span className="landing-title-accent">Weather</span>
      </h1>
      <p className="landing-subtitle">Kigali Dashboard</p>

      <p className="landing-description">
        Live conditions, hourly outlooks, and a 10-day forecast for Kigali and
        cities across the region — built for a clear, professional desktop
        experience.
      </p>

      <ul className="feature-pills">
        {FEATURE_PILLS.map(({ icon: Icon, label }) => (
          <li key={label} className="feature-pill">
            <Icon size={15} />
            {label}
          </li>
        ))}
      </ul>

      <div className="landing-footnote">
        <Users size={16} />
        <span>Built for students, designed for everyone.</span>
      </div>
    </div>
  );
}
