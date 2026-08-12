import type { HourForecast, TemperatureUnit } from "../../types/weather";
import WeatherIcon from "../WeatherIcon";
import { formatHour24, displayTemp } from "../../utils/format";
import "./HourlyForecast.css";

interface HourlyForecastProps {
  hours: HourForecast[];
  unit: TemperatureUnit;
}

export default function HourlyForecast({ hours, unit }: HourlyForecastProps) {
  return (
    <div className="dashboard-card">
      <h3 className="dashboard-card-title">Hourly Forecast</h3>
      <div className="hourly-row scroll-row">
        {hours.map((hour, i) => (
          <div className="hourly-item" key={hour.time + i}>
            <p className="hourly-time">{i === 0 ? "Now" : formatHour24(hour.time)}</p>
            <WeatherIcon condition={hour.condition} size={26} />
            <p className="hourly-temp">{displayTemp(hour.temperature, unit)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}
