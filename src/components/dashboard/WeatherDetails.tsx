import { Wind, Droplets, Gauge, Eye, Sunrise, Sunset } from "lucide-react";
import type { CurrentWeather } from "../../types/weather";
import { humidityDescriptor, uvDescriptor } from "../../utils/format";
import "./WeatherDetails.css";

interface WeatherDetailsProps {
  data: CurrentWeather;
}

export default function WeatherDetails({ data }: WeatherDetailsProps) {
  const items = [
    {
      icon: Wind,
      label: "Wind Status",
      value: `${data.windSpeedKph.toFixed(1)} km/h`,
      hint: "Current reading",
    },
    {
      icon: Droplets,
      label: "Humidity",
      value: `${data.humidity} %`,
      hint: humidityDescriptor(data.humidity),
    },
    {
      icon: Gauge,
      label: "UV Index",
      value: `${data.uvIndex} uv`,
      hint: uvDescriptor(data.uvIndex),
    },
    {
      icon: Eye,
      label: "Visibility",
      value: `${data.visibilityKm} km`,
      hint: "Clear line of sight",
    },
    {
      icon: Sunrise,
      label: "Sunrise",
      value: data.sunrise,
      hint: "",
    },
    {
      icon: Sunset,
      label: "Sunset",
      value: data.sunset,
      hint: "",
    },
  ];

  return (
    <div className="dashboard-card weather-details-card">
      <h3 className="dashboard-card-title">Today's Highlight</h3>
      <div className="weather-details-grid">
        {items.map(({ icon: Icon, label, value, hint }) => (
          <div className="weather-detail-item" key={label}>
            <div className="weather-detail-header">
              <Icon size={16} />
              <span>{label}</span>
            </div>
            <p className="weather-detail-value">{value}</p>
            {hint && <p className="weather-detail-hint">{hint}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
