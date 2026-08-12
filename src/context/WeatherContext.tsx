import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { TemperatureUnit, WeatherBundle } from "../types/weather";
import { DEFAULT_LOCATION, getCurrentWeather, searchWeatherByCity } from "../api/weatherApi";

interface WeatherContextValue {
  bundle: WeatherBundle | null;
  isLoading: boolean;
  error: string | null;
  unit: TemperatureUnit;
  toggleUnit: () => void;
  searchCity: (query: string) => Promise<void>;
  resetToDefaultLocation: () => void;
}

const WeatherContext = createContext<WeatherContextValue | undefined>(undefined);

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [bundle, setBundle] = useState<WeatherBundle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>("C");

  const loadDefault = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCurrentWeather(DEFAULT_LOCATION);
      setBundle(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load weather data. Please check your connection or try another location.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDefault();
  }, [loadDefault]);

  const searchCity = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await searchWeatherByCity(query);
      setBundle(data);
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : "Unable to load weather data.";
      setError(message || "Unable to load weather data. Please check your connection or try another location.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toggleUnit = useCallback(() => {
    setUnit((prev) => (prev === "C" ? "F" : "C"));
  }, []);

  return (
    <WeatherContext.Provider
      value={{ bundle, isLoading, error, unit, toggleUnit, searchCity, resetToDefaultLocation: loadDefault }}
    >
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  const ctx = useContext(WeatherContext);
  if (!ctx) {
    throw new Error("useWeather must be used within a WeatherProvider");
  }
  return ctx;
}
