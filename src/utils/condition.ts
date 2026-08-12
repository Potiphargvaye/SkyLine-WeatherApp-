import type { WeatherCondition } from "../types/weather";

/**
 * Weather providers all describe conditions slightly differently.
 * This normalizes a free-text condition (or provider weather code)
 * into the small set of WeatherCondition values the UI knows how to render.
 */
export function normalizeCondition(text: string): WeatherCondition {
  const value = text.toLowerCase();

  if (value.includes("thunder") || value.includes("storm")) return "thunderstorm";
  if (value.includes("heavy rain") || value.includes("downpour")) return "heavy-rain";
  if (value.includes("rain") || value.includes("drizzle") || value.includes("shower")) return "rain";
  if (value.includes("snow") || value.includes("sleet") || value.includes("ice")) return "snow";
  if (value.includes("mist") || value.includes("fog") || value.includes("haze")) return "mist";
  if (value.includes("partly") || value.includes("few clouds")) return "partly-cloudy";
  if (value.includes("cloud") || value.includes("overcast")) return "cloudy";
  if (value.includes("sun") || value.includes("clear")) return "sunny";

  return "clear";
}

export function conditionLabel(condition: WeatherCondition): string {
  const labels: Record<WeatherCondition, string> = {
    clear: "Clear Sky",
    sunny: "Sunny",
    "partly-cloudy": "Partly Cloudy",
    cloudy: "Cloudy",
    rain: "Light Rain",
    "heavy-rain": "Heavy Rain",
    thunderstorm: "Thunderstorm",
    snow: "Snow",
    mist: "Misty",
  };
  return labels[condition];
}
