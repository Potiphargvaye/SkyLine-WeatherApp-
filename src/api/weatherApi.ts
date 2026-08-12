import type { Location, WeatherBundle, CityWeatherSummary } from "../types/weather";
import { normalizeCondition, conditionLabel } from "../utils/condition";
import { findKnownCity, generateMockBundle } from "../utils/mockWeather";

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
// Add your key/url in a local .env file (see .env.example). Until a real key
// is provided, the service transparently falls back to realistic mock data
// so the app is fully explorable out of the box.
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string | undefined;
const API_URL = import.meta.env.VITE_WEATHER_API_URL as string | undefined;

const HAS_LIVE_API = Boolean(API_KEY && API_URL);

export const DEFAULT_LOCATION: Location = {
  name: "Kigali",
  country: "Rwanda",
  lat: -1.9441,
  lon: 30.0619,
};

class WeatherApiError extends Error {}

// ---------------------------------------------------------------------------
// Public API - components should only ever call these functions.
// ---------------------------------------------------------------------------

/** Fetches current weather + hourly/daily forecast for a given location. */
export async function getCurrentWeather(location: Location): Promise<WeatherBundle> {
  if (!HAS_LIVE_API) {
    return getMockBundleFor(location);
  }

  try {
    // Example shape for a WeatherAPI.com-style "forecast" endpoint.
    // Adjust the path/params/mapping below to match your chosen provider.
    const url = `${API_URL}/forecast.json?key=${API_KEY}&q=${location.lat},${location.lon}&days=10&aqi=no&alerts=no`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new WeatherApiError(`Weather provider responded with status ${response.status}`);
    }

    const data = await response.json();
    return mapProviderResponse(data, location);
  } catch (error) {
    console.error("getCurrentWeather failed, falling back to mock data:", error);
    return getMockBundleFor(location);
  }
}

/** Fetches the same weather bundle, but by forecast-only semantics (alias kept for API symmetry). */
export async function getForecast(location: Location): Promise<WeatherBundle> {
  return getCurrentWeather(location);
}

/**
 * Resolves a free-text city search into a Location, then fetches its weather.
 * Falls back to a small built-in city catalogue when there is no live API key,
 * so the UI remains usable for common cities (Kigali, Nairobi, Lagos, etc.).
 */
export async function searchWeatherByCity(query: string): Promise<WeatherBundle> {
  const trimmed = query.trim();
  if (!trimmed) {
    throw new WeatherApiError("Please enter a city name.");
  }

  if (!HAS_LIVE_API) {
    const known = findKnownCity(trimmed);
    if (!known) {
      throw new WeatherApiError(`We couldn't find "${trimmed}". Try Kigali, Nairobi, Lagos, or London.`);
    }
    return generateMockBundle(known, known.baseTemp, known.condition);
  }

  try {
    const url = `${API_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(trimmed)}&days=10&aqi=no&alerts=no`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new WeatherApiError(`We couldn't find weather for "${trimmed}".`);
    }

    const data = await response.json();
    const location: Location = {
      name: data.location?.name ?? trimmed,
      country: data.location?.country ?? "",
      lat: data.location?.lat ?? 0,
      lon: data.location?.lon ?? 0,
    };
    return mapProviderResponse(data, location);
  } catch (error) {
    console.error("searchWeatherByCity failed:", error);
    throw error instanceof WeatherApiError ? error : new WeatherApiError("Unable to load weather data.");
  }
}

/** Lightweight summaries for the "Other Countries" style comparison cards. */
export async function getCitySummary(location: Location): Promise<CityWeatherSummary> {
  const bundle = await getCurrentWeather(location);
  return {
    location: bundle.current.location,
    temperature: bundle.current.temperature,
    tempMin: bundle.current.tempMin,
    tempMax: bundle.current.tempMax,
    condition: bundle.current.condition,
    conditionLabel: bundle.current.conditionLabel,
  };
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function getMockBundleFor(location: Location): WeatherBundle {
  const known = findKnownCity(location.name);
  return generateMockBundle(location, known?.baseTemp ?? 24, known?.condition ?? "partly-cloudy");
}

/**
 * Maps a raw provider JSON payload into our internal WeatherBundle shape.
 * This is the ONLY function you should need to edit if you switch providers
 * (e.g. from WeatherAPI.com to OpenWeatherMap) — everything else in the app
 * consumes the normalized types in src/types/weather.ts.
 */
function mapProviderResponse(data: any, location: Location): WeatherBundle {
  const current = data.current;
  const forecastDays = data.forecast?.forecastday ?? [];
  const today = forecastDays[0];

  const condition = normalizeCondition(current?.condition?.text ?? "clear");

  const bundle: WeatherBundle = {
    current: {
      location,
      dateISO: new Date().toISOString(),
      temperature: Math.round(current?.temp_c ?? 0),
      feelsLike: Math.round(current?.feelslike_c ?? 0),
      tempMin: Math.round(today?.day?.mintemp_c ?? 0),
      tempMax: Math.round(today?.day?.maxtemp_c ?? 0),
      condition,
      conditionLabel: conditionLabel(condition),
      humidity: current?.humidity ?? 0,
      windSpeedKph: Math.round(current?.wind_kph ?? 0),
      uvIndex: Math.round(current?.uv ?? 0),
      visibilityKm: Math.round(current?.vis_km ?? 0),
      pressureHpa: Math.round(current?.pressure_mb ?? 0),
      sunrise: today?.astro?.sunrise ?? "--",
      sunset: today?.astro?.sunset ?? "--",
    },
    hourly: (today?.hour ?? []).slice(0, 8).map((h: any) => ({
      time: h.time,
      temperature: Math.round(h.temp_c),
      condition: normalizeCondition(h.condition?.text ?? "clear"),
    })),
    daily: forecastDays.map((d: any, i: number) => ({
      dayLabel: i === 0 ? "Today" : new Date(d.date).toLocaleDateString("en-GB", { weekday: "short" }),
      dateISO: d.date,
      condition: normalizeCondition(d.day?.condition?.text ?? "clear"),
      tempMax: Math.round(d.day?.maxtemp_c ?? 0),
      tempMin: Math.round(d.day?.mintemp_c ?? 0),
    })),
  };

  return bundle;
}

export const isLiveApiConfigured = HAS_LIVE_API;
