import { useEffect, useRef, useState } from "react";
import { diseases } from "../data/diseases";
import DiseaseIcon from "./DiseaseIcon";

const RADIUS = 160;

export default function CircularCarousel({ onSelect }) {
  const [rotation, setRotation] = useState(0);

  const isDragging = useRef(false);
  const lastX = useRef(0);

  useEffect(() => {
    let animationId;

    const animate = () => {
      if (!isDragging.current) {
        setRotation(r => r + 0.15);
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const onPointerDown = e => {
    isDragging.current = true;
    lastX.current = e.clientX;
  };

  const onPointerMove = e => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - lastX.current;
    setRotation(r => r + deltaX * 0.4);
    lastX.current = e.clientX;
  };

  const onPointerUp = () => {
    isDragging.current = false;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-dark-green via-medium-green to-dark-green">
      <div className="text-center mb-8 z-10">
        <h1 className="text-2xl font-semibold text-white mb-2">
          Lifestyle Disease Risk Analysis
        </h1>
        <p className="text-sm text-gray-300">Tap the disease to know more</p>
      </div>

      <div
        className="carousel"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-900/20 to-teal-900/20 blur-3xl" />
        
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="-200 -200 400 400"
          style={{ overflow: 'visible' }}
        >
          <defs>
            <path
              id="circlePath"
              d={`M ${RADIUS},0 A ${RADIUS},${RADIUS} 0 1,1 ${-RADIUS},0 A ${RADIUS},${RADIUS} 0 1,1 ${RADIUS},0`}
              fill="none"
            />
          </defs>

          <circle
            cx={0}
            cy={0}
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
            strokeDasharray="5,5"
          />

          <text
            className="text-xs fill-white/50"
            textAnchor="middle"
            style={{ fontSize: '12px' }}
          >
            <textPath href="#circlePath" startOffset="25%">
              YOUR METABOLIC RISK SCORE
            </textPath>
          </text>
        </svg>

        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10">
          <div className="text-6xl font-bold text-white">14</div>
          <div className="text-sm text-gray-400">/100</div>
        </div>

        {diseases.map((disease, index) => {
          const angleStep = 360 / diseases.length;
          const angle = angleStep * index + rotation;

          const normalizedAngle = ((angle % 360) + 360) % 360;

          const isVisible =
            normalizedAngle > 90 && normalizedAngle < 270;

          const rad = (angle * Math.PI) / 180;
          const x = RADIUS * Math.cos(rad);
          const y = RADIUS * Math.sin(rad);

          return (
            <DiseaseIcon
              key={disease.id}
              disease={disease}
              onClick={() => onSelect(disease)}
              isVisible={isVisible}
              style={{
                transform: `translate(${x}px, ${y}px)`,
                opacity: isVisible ? 1 : 0.3,
                pointerEvents: isVisible ? "auto" : "none",
                transition: "opacity 0.3s"
              }}
            />
          );
        })}
      </div>

      <div className="mt-12 flex items-center gap-6 text-xs z-10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
          <span className="text-gray-300">Healthy (0-25)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <span className="text-gray-300">Increased Risk (26-50)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-400"></div>
          <span className="text-gray-300">High Risk (51-75)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-gray-300">Very High Risk (76-100)</span>
        </div>
      </div>
    </div>
  );
}
