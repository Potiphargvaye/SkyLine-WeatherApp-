import type {
  CurrentWeather,
  DayForecast,
  HourForecast,
  Location,
  WeatherBundle,
  WeatherCondition,
} from "../types/weather";
import { conditionLabel } from "./condition";

// A small catalogue of cities so the search bar feels alive before a real
// API key is added. Coordinates are approximate city centers.
const KNOWN_CITIES: Record<string, Location & { baseTemp: number; condition: WeatherCondition }> = {
  kigali: { name: "Kigali", country: "Rwanda", lat: -1.9441, lon: 30.0619, baseTemp: 24, condition: "partly-cloudy" },
  nairobi: { name: "Nairobi", country: "Kenya", lat: -1.2921, lon: 36.8219, baseTemp: 22, condition: "cloudy" },
  monrovia: { name: "Monrovia", country: "Liberia", lat: 6.3005, lon: -10.7969, baseTemp: 27, condition: "rain" },
  kampala: { name: "Kampala", country: "Uganda", lat: 0.3476, lon: 32.5825, baseTemp: 23, condition: "thunderstorm" },
  lagos: { name: "Lagos", country: "Nigeria", lat: 6.5244, lon: 3.3792, baseTemp: 29, condition: "heavy-rain" },
  accra: { name: "Accra", country: "Ghana", lat: 5.6037, lon: -0.1870, baseTemp: 28, condition: "sunny" },
  london: { name: "London", country: "United Kingdom", lat: 51.5072, lon: -0.1276, baseTemp: 16, condition: "mist" },
  "new york": { name: "New York", country: "United States", lat: 40.7128, lon: -74.0060, baseTemp: 21, condition: "clear" },
};

export function findKnownCity(query: string) {
  const key = query.trim().toLowerCase();
  return KNOWN_CITIES[key];
}

export function listKnownCities(): Location[] {
  return Object.values(KNOWN_CITIES).map(({ name, country, lat, lon }) => ({ name, country, lat, lon }));
}

// Simple deterministic pseudo-random generator so the same city always
// produces the same "feel" of data during a session, rather than jumping
// around randomly on every render.
function seededOffset(seed: string, range: number): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 1000;
  }
  return (hash % range) - Math.floor(range / 2);
}

export function generateMockBundle(location: Location, baseTemp = 24, condition: WeatherCondition = "partly-cloudy"): WeatherBundle {
  const now = new Date();
  const seed = location.name;
  const temp = baseTemp + seededOffset(seed, 4);

  const current: CurrentWeather = {
    location,
    dateISO: now.toISOString(),
    temperature: temp,
    feelsLike: temp + (condition === "rain" || condition === "heavy-rain" ? 2 : -1),
    tempMin: temp - 4,
    tempMax: temp + 3,
    condition,
    conditionLabel: conditionLabel(condition),
    humidity: 55 + Math.abs(seededOffset(seed + "h", 40)),
    windSpeedKph: 6 + Math.abs(seededOffset(seed + "w", 14)),
    uvIndex: 1 + Math.abs(seededOffset(seed + "u", 8)),
    visibilityKm: 4 + Math.abs(seededOffset(seed + "v", 8)),
    pressureHpa: 1008 + seededOffset(seed + "p", 20),
    sunrise: "05:35",
    sunset: "18:02",
  };

  const hourlyConditions: WeatherCondition[] = ["clear", "partly-cloudy", "cloudy", condition, "partly-cloudy", "sunny", "clear", "cloudy"];
  const hourly: HourForecast[] = Array.from({ length: 8 }).map((_, i) => {
    const hourDate = new Date(now);
    hourDate.setHours(now.getHours() + i);
    return {
      time: hourDate.toISOString(),
      temperature: temp + seededOffset(seed + "hour" + i, 6),
      condition: hourlyConditions[i % hourlyConditions.length],
    };
  });

  const dayConditions: WeatherCondition[] = [condition, "partly-cloudy", "rain", "thunderstorm", "partly-cloudy", "sunny", "cloudy", "clear", "rain", "sunny"];
  const daily: DayForecast[] = Array.from({ length: 10 }).map((_, i) => {
    const dayDate = new Date(now);
    dayDate.setDate(now.getDate() + i);
    return {
      dayLabel: i === 0 ? "Today" : dayDate.toLocaleDateString("en-GB", { weekday: "short" }),
      dateISO: dayDate.toISOString(),
      condition: dayConditions[i % dayConditions.length],
      tempMax: temp + 4 + seededOffset(seed + "max" + i, 5),
      tempMin: temp - 5 + seededOffset(seed + "min" + i, 4),
    };
  });

  return { current, hourly, daily };
}
