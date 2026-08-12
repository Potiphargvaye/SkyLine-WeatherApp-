export function formatFullDate(dateISO: string): string {
  const date = new Date(dateISO);
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatWeekday(dateISO: string): string {
  const date = new Date(dateISO);
  return date.toLocaleDateString("en-GB", { weekday: "short" });
}

export function formatHour24(dateISO: string): string {
  const date = new Date(dateISO);
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function roundTemp(value: number): number {
  return Math.round(value);
}

export function celsiusToFahrenheit(celsius: number): number {
  return Math.round((celsius * 9) / 5 + 32);
}

export function displayTemp(celsius: number, unit: "C" | "F"): number {
  return unit === "C" ? Math.round(celsius) : celsiusToFahrenheit(celsius);
}

export function uvDescriptor(uv: number): string {
  if (uv <= 2) return "Low UV";
  if (uv <= 5) return "Moderate UV";
  if (uv <= 7) return "High UV";
  return "Very High UV";
}

export function humidityDescriptor(humidity: number): string {
  if (humidity < 30) return "Humidity is low";
  if (humidity < 60) return "Humidity is good";
  return "Humidity is high";
}

export function greetingForHour(hour: number): string {
  if (hour < 5) return "Good Night";
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}
