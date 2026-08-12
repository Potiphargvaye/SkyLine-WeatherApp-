// Core domain types for the weather application.
// These are shaped to be easy to map from most weather REST APIs
// (OpenWeatherMap, WeatherAPI.com, etc). Adapt the mapping layer in
// src/api/weatherApi.ts if you switch providers.

export type WeatherCondition =
  | "clear"
  | "sunny"
  | "partly-cloudy"
  | "cloudy"
  | "rain"
  | "heavy-rain"
  | "thunderstorm"
  | "snow"
  | "mist";

export interface Location {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface CurrentWeather {
  location: Location;
  dateISO: string;
  temperature: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  condition: WeatherCondition;
  conditionLabel: string;
  humidity: number;
  windSpeedKph: number;
  uvIndex: number;
  visibilityKm: number;
  pressureHpa: number;
  sunrise: string;
  sunset: string;
}

export interface HourForecast {
  time: string;
  temperature: number;
  condition: WeatherCondition;
}

export interface DayForecast {
  dayLabel: string;
  dateISO: string;
  condition: WeatherCondition;
  tempMax: number;
  tempMin: number;
}

export interface CityWeatherSummary {
  location: Location;
  temperature: number;
  tempMin: number;
  tempMax: number;
  condition: WeatherCondition;
  conditionLabel: string;
}

export interface WeatherBundle {
  current: CurrentWeather;
  hourly: HourForecast[];
  daily: DayForecast[];
}

export type TemperatureUnit = "C" | "F";
