import React from "react";

interface CarbonIntensityLegendProps {
  minValue?: number;
  maxValue?: number;
  unit?: string;
  title?: string;
}

const CarbonIntensityLegend: React.FC<CarbonIntensityLegendProps> = ({
  minValue = 0,
  maxValue = 1500,
  unit = "gCO2eq/kWh",
  title = "Carbon intensity",
}) => {
  const getColorForValue = (value: number) => {
    const normalized = Math.max(0, Math.min(1, (value - minValue) / (maxValue - minValue)));
    
    if (normalized <= 0.25) {
      // Green (34, 139, 34) to Yellow-Green (154, 205, 50)
      const t = normalized / 0.25;
      const r = Math.round(34 + t * 120);
      const g = Math.round(139 + t * 66);
      const b = Math.round(34 - t * 16);
      return `rgb(${r}, ${g}, ${b})`;
    } else if (normalized <= 0.5) {
      // Yellow-Green to Yellow (255, 255, 0)
      const t = (normalized - 0.25) / 0.25;
      const r = Math.round(154 + t * 101);
      const g = Math.round(205 + t * 50);
      const b = Math.round(50 - t * 50);
      return `rgb(${r}, ${g}, ${b})`;
    } else if (normalized <= 0.75) {
      // Yellow to Orange (255, 165, 0)
      const t = (normalized - 0.5) / 0.25;
      const r = 255;
      const g = Math.round(255 - t * 90);
      const b = 0;
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      // Orange to Dark Red/Brown (139, 69, 19)
      const t = (normalized - 0.75) / 0.25;
      const r = Math.round(255 - t * 116);
      const g = Math.round(165 - t * 96);
      const b = 0;
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  // Generate gradient stops for the legend
  const generateGradientStops = () => {
    const stops = [];
    const steps = 100;
    for (let i = 0; i <= steps; i++) {
      const value = minValue + (maxValue - minValue) * (i / steps);
      const color = getColorForValue(value);
      stops.push(
        <stop
          key={i}
          offset={`${(i / steps) * 100}%`}
          stopColor={color}
        />
      );
    }
    return stops;
  };

  // Generate tick marks
  const generateTicks = () => {
    const ticks = [];
    const tickCount = 6; // 0, 300, 600, 900, 1200, 1500
    for (let i = 0; i < tickCount; i++) {
      const value = minValue + ((maxValue - minValue) / (tickCount - 1)) * i;
      ticks.push(value);
    }
    return ticks;
  };

  const ticks = generateTicks();

  return (
    <div className="absolute bottom-4 right-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-3 min-w-[180px] max-w-[220px] pointer-events-auto">
      {/* Layers Button */}
      <div className="mb-3">
        <button className="flex items-center gap-2 px-3 py-2 rounded bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium text-gray-700">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
          Layers
        </button>
      </div>

      {/* Title */}
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
        <p className="text-xs text-gray-600">{unit}</p>
      </div>

      {/* Color Gradient Scale */}
      <div className="relative mb-2">
        <svg width="100%" height="20" className="rounded">
          <defs>
            <linearGradient id="carbonIntensityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              {generateGradientStops()}
            </linearGradient>
          </defs>
          <rect
            width="100%"
            height="20"
            fill="url(#carbonIntensityGradient)"
            rx="4"
          />
        </svg>
      </div>

      {/* Tick Labels */}
      <div className="flex justify-between text-xs text-gray-600">
        {ticks.map((tick, index) => (
          <span key={index} className="font-medium">
            {tick}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CarbonIntensityLegend;

