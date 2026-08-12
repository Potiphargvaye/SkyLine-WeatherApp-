// Original illustration built with plain SVG shapes (no external assets),
// echoing the sun/cloud/mountain scene from the Figma landing screen.
export default function SkyIllustration() {
  return (
    <svg viewBox="0 0 560 520" className="sky-illustration" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sun behind clouds over mountains and a lake">
      <defs>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE29A" />
          <stop offset="100%" stopColor="#FFC857" />
        </radialGradient>
        <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A78BFF" />
          <stop offset="100%" stopColor="#6E4BF0" />
        </linearGradient>
        <linearGradient id="mtnNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B3DE0" />
          <stop offset="100%" stopColor="#3A2A99" />
        </linearGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5FD0FA" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* sun rays */}
      <g opacity="0.55" stroke="#FFE29A" strokeWidth="3" strokeLinecap="round">
        <line x1="420" y1="40" x2="420" y2="10" />
        <line x1="470" y1="55" x2="492" y2="35" />
        <line x1="500" y1="95" x2="530" y2="85" />
        <line x1="365" y1="55" x2="343" y2="35" />
      </g>
      <circle cx="420" cy="110" r="58" fill="url(#sunGlow)" />

      {/* clouds */}
      <g>
        <ellipse cx="300" cy="150" rx="70" ry="34" fill="#FFFFFF" opacity="0.95" />
        <ellipse cx="360" cy="140" rx="55" ry="30" fill="#FFFFFF" opacity="0.95" />
        <ellipse cx="220" cy="220" rx="95" ry="46" fill="#F4F6FE" />
        <ellipse cx="320" cy="205" rx="80" ry="40" fill="#FFFFFF" />
        <ellipse cx="150" cy="230" rx="55" ry="28" fill="#E4F6FF" />
      </g>

      {/* rain */}
      <g stroke="#93E2FE" strokeWidth="4" strokeLinecap="round" opacity="0.8">
        <line x1="210" y1="270" x2="200" y2="300" />
        <line x1="240" y1="278" x2="230" y2="312" />
        <line x1="270" y1="270" x2="260" y2="300" />
        <line x1="300" y1="278" x2="290" y2="312" />
      </g>

      {/* mountains */}
      <polygon points="0,430 120,300 200,380 280,290 380,430" fill="url(#mtnFar)" opacity="0.85" />
      <polygon points="60,430 190,340 260,410 340,330 460,430" fill="url(#mtnNear)" />
      <polygon points="180,352 200,380 160,380" fill="#F4F6FE" />
      <polygon points="330,340 350,368 310,368" fill="#F4F6FE" />

      {/* lake */}
      <path d="M0,430 C120,410 200,455 340,430 C420,415 500,435 560,420 L560,520 L0,520 Z" fill="url(#lake)" />

      {/* tree line */}
      <g fill="#2E7D5B">
        <ellipse cx="470" cy="410" rx="26" ry="34" />
        <ellipse cx="505" cy="418" rx="20" ry="28" />
        <ellipse cx="440" cy="422" rx="18" ry="24" />
      </g>
    </svg>
  );
}
