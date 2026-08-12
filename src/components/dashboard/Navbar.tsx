import { Sun, Moon, ChevronDown } from "lucide-react";
import SearchBar from "./SearchBar";
import { useWeather } from "../../context/WeatherContext";
import { greetingForHour } from "../../utils/format";
import "./Navbar.css";

interface NavbarProps {
  userName?: string;
}

export default function Navbar({ userName = " Mr Potiphar" }: NavbarProps) {
  const { searchCity, unit, toggleUnit } = useWeather();
  const greeting = greetingForHour(new Date().getHours());

  return (
    <header className="navbar">
      <div className="navbar-greeting">
        <p className="navbar-hi">Hi, {userName}</p>
        <h2 className="navbar-greeting-text">{greeting}</h2>
      </div>

      <div className="navbar-actions">
        <SearchBar onSearch={searchCity} />

        <button className="navbar-unit-toggle" onClick={toggleUnit} title="Toggle temperature unit">
          °{unit}
          <ChevronDown size={14} />
        </button>

        <div className="navbar-theme-toggle">
          <button className="navbar-theme-button navbar-theme-button--active" aria-label="Light mode">
            <Sun size={16} />
          </button>
          <button className="navbar-theme-button" aria-label="Dark mode">
            <Moon size={16} />
          </button>
        </div>

        <div className="navbar-avatar" aria-hidden="true">
          {userName.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}
