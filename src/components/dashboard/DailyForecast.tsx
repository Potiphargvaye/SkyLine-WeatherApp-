import type { DayForecast, TemperatureUnit } from "../../types/weather";
import WeatherIcon from "../WeatherIcon";
import { displayTemp } from "../../utils/format";
import "./DailyForecast.css";

interface DailyForecastProps {
  days: DayForecast[];
  unit: TemperatureUnit;
}

export default function DailyForecast({ days, unit }: DailyForecastProps) {
  return (
    <div className="dashboard-card">
      <h3 className="dashboard-card-title">10 Day Forecast</h3>
      <div className="daily-row scroll-row">
        {days.map((day, i) => (
          <div className={`daily-item${i === 0 ? " daily-item--active" : ""}`} key={day.dateISO}>
            <p className="daily-label">{day.dayLabel}</p>
            <WeatherIcon condition={day.condition} size={30} />
            <p className="daily-temp">{displayTemp(day.tempMax, unit)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}
