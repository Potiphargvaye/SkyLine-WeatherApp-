import { useEffect, useState } from "react";
import type { CityWeatherSummary, TemperatureUnit } from "../../types/weather";
import { getCitySummary } from "../../api/weatherApi";
import { listKnownCities } from "../../utils/mockWeather";
import WeatherIcon from "../WeatherIcon";
import { displayTemp } from "../../utils/format";
import "./OtherCities.css";

interface OtherCitiesProps {
  unit: TemperatureUnit;
  onSelectCity: (city: string) => void;
}

export default function OtherCities({ unit, onSelectCity }: OtherCitiesProps) {
  const [summaries, setSummaries] = useState<CityWeatherSummary[]>([]);

  useEffect(() => {
    let cancelled = false;
    const cities = listKnownCities().filter((c) => c.name !== "Kigali").slice(0, 2);

    Promise.all(cities.map((c) => getCitySummary(c))).then((results) => {
      if (!cancelled) setSummaries(results);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="dashboard-card">
      <div className="other-cities-header">
        <h3 className="dashboard-card-title">Other Countries</h3>
        <button className="other-cities-see-all">See All</button>
      </div>

      <div className="other-cities-list">
        {summaries.map((summary) => (
          <button
            key={summary.location.name}
            className="other-city-item"
            onClick={() => onSelectCity(summary.location.name)}
          >
            <div>
              <p className="other-city-country">{summary.location.country}</p>
              <p className="other-city-name">{summary.location.name}</p>
              <p className="other-city-condition">{summary.conditionLabel}</p>
            </div>
            <div className="other-city-right">
              <WeatherIcon condition={summary.condition} size={26} />
              <span className="other-city-temp">
                {displayTemp(summary.tempMax, unit)}°/{displayTemp(summary.tempMin, unit)}°
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
