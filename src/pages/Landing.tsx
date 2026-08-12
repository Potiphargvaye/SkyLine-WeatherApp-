import { useEffect, useState } from "react";
import LandingHero from "../components/landing/LandingHero";
import SkyIllustration from "../components/landing/SkyIllustration";
import LoadingIndicator from "../components/landing/LoadingIndicator";
import CTAButtons from "../components/landing/CTAButtons";
import "./Landing.css";

const LOADING_DURATION_MS = 2200;
const TICK_MS = 40;

export default function Landing() {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const steps = LOADING_DURATION_MS / TICK_MS;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep += 1;
      const nextProgress = Math.min(100, (currentStep / steps) * 100);
      setProgress(nextProgress);

      if (nextProgress >= 100) {
        clearInterval(interval);
        setIsReady(true);
      }
    }, TICK_MS);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="landing-page">
      <LoadingIndicator progress={progress} isReady={isReady} />

      <div className="landing-grid">
        <section className="landing-left">
          <LandingHero />
          <CTAButtons isReady={isReady} />
        </section>

        <section className="landing-right" aria-hidden="true">
          <SkyIllustration />
        </section>
      </div>
    </div>
  );
}
