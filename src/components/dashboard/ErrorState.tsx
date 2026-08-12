import { CloudOff, RotateCcw } from "lucide-react";
import "./ErrorState.css";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="error-state">
      <CloudOff size={40} color="var(--color-sky-300)" />
      <h3>Unable to load weather data</h3>
      <p>{message}</p>
      <button onClick={onRetry}>
        <RotateCcw size={16} />
        Try Again
      </button>
    </div>
  );
}
