import { MapPin } from "lucide-react";
import type { CurrentWeather as CurrentWeatherType, TemperatureUnit } from "../../types/weather";
import WeatherIcon from "../WeatherIcon";
import { formatFullDate, displayTemp } from "../../utils/format";
import "./CurrentWeather.css";

interface CurrentWeatherProps {
  data: CurrentWeatherType;
  unit: TemperatureUnit;
}

export default function CurrentWeather({ data, unit }: CurrentWeatherProps) {
  return (
    <div className="current-weather-card">
      <div className="current-weather-location">
        <MapPin size={14} />
        {data.location.name}, {data.location.country}
      </div>

      <div className="current-weather-top">
        <div>
          <p className="current-weather-day">{formatFullDate(data.dateISO).split(",")[0]}</p>
          <p className="current-weather-date">{formatFullDate(data.dateISO)}</p>
        </div>
        <WeatherIcon condition={data.condition} size={64} />
      </div>

      <div className="current-weather-temp-row">
        <span className="current-weather-temp">{displayTemp(data.temperature, unit)}°{unit}</span>
        <span className="current-weather-range">
          {displayTemp(data.tempMax, unit)}°/{displayTemp(data.tempMin, unit)}°
        </span>
      </div>

      <p className="current-weather-condition">{data.conditionLabel}</p>
      <p className="current-weather-feelslike">Feels like {displayTemp(data.feelsLike, unit)}°{unit}</p>
    </div>
  );
}
