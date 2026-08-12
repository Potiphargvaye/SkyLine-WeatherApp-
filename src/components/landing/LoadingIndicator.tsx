import "./LoadingIndicator.css";

interface LoadingIndicatorProps {
  progress: number; // 0 - 100
  isReady: boolean;
}

export default function LoadingIndicator({ progress, isReady }: LoadingIndicatorProps) {
  return (
    <>
      <div className="loading-bar-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      
    </>
  );
}
