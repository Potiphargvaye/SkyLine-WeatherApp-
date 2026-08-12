import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudRainWind,
  CloudLightning,
  CloudSnow,
  CloudFog,
} from "lucide-react";
import type { WeatherCondition } from "../types/weather";

interface WeatherIconProps {
  condition: WeatherCondition;
  size?: number;
  className?: string;
}

const ICON_MAP: Record<WeatherCondition, typeof Sun> = {
  clear: Sun,
  sunny: Sun,
  "partly-cloudy": CloudSun,
  cloudy: Cloud,
  rain: CloudRain,
  "heavy-rain": CloudRainWind,
  thunderstorm: CloudLightning,
  snow: CloudSnow,
  mist: CloudFog,
};

const COLOR_MAP: Record<WeatherCondition, string> = {
  clear: "#FFC857",
  sunny: "#FFC857",
  "partly-cloudy": "#8FD6FF",
  cloudy: "#C9CEEC",
  rain: "#5FD0FA",
  "heavy-rain": "#38BDF8",
  thunderstorm: "#A78BFF",
  snow: "#E4F6FF",
  mist: "#8B90BE",
};

export default function WeatherIcon({ condition, size = 28, className }: WeatherIconProps) {
  const Icon = ICON_MAP[condition] ?? Cloud;
  const color = COLOR_MAP[condition] ?? "#C9CEEC";
  return <Icon size={size} color={color} strokeWidth={1.75} className={className} />;
}
