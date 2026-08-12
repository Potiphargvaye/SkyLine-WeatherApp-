import { useNavigate } from "react-router-dom";
import { ArrowRight, LayoutDashboard } from "lucide-react";
import "./CTAButtons.css";

interface CTAButtonsProps {
  isReady: boolean;
}

export default function CTAButtons({ isReady }: CTAButtonsProps) {
  const navigate = useNavigate();

  return (
    <div className="cta-buttons">
      <button
        className="cta-button cta-button--primary"
        disabled={!isReady}
        onClick={() => navigate("/dashboard")}
      >
        <LayoutDashboard size={18} />
        {isReady ? "Open Dashboard" : "Preparing…"}
        <ArrowRight size={18} />
      </button>
      <button
        className="cta-button cta-button--secondary"
        disabled={!isReady}
        onClick={() => navigate("/dashboard")}
      >
        View Kigali Forecast
      </button>
    </div>
  );
}
