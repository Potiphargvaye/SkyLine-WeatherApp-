import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import "./SearchBar.css";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SUGGESTIONS = ["Kigali", "Nairobi", "Kampala", "Lagos", "Accra", "Monrovia", "London", "New York"];

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [value, setValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value.trim());
      setShowSuggestions(false);
    }
  }

  function handlePick(city: string) {
    setValue(city);
    onSearch(city);
    setShowSuggestions(false);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <Search size={17} className="search-bar-icon" />
      <input
        type="text"
        value={value}
        placeholder="Search your location"
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => setTimeout(() => setShowSuggestions(false), 120)}
      />

      {showSuggestions && (
        <ul className="search-suggestions">
          {SUGGESTIONS.filter((c) => c.toLowerCase().includes(value.toLowerCase())).map((city) => (
            <li key={city}>
              <button type="button" onMouseDown={() => handlePick(city)}>
                {city}
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
