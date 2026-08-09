import { useMemo } from 'react';

interface RadarChartProps {
  data: { topic: string; score: number }[];
  size?: number;
}

export function RadarChart({ data, size = 300 }: RadarChartProps) {
  const padding = 40;
  const chartSize = size - padding * 2;
  const center = size / 2;
  const radius = chartSize / 2;
  const levels = 5;

  const angleSlice = (Math.PI * 2) / data.length;

  const gridPoints = useMemo(() => {
    const points = [];
    for (let level = 1; level <= levels; level++) {
      const levelRadius = (radius / levels) * level;
      const levelPoints = [];
      for (let i = 0; i < data.length; i++) {
        const angle = i * angleSlice - Math.PI / 2;
        levelPoints.push({
          x: center + levelRadius * Math.cos(angle),
          y: center + levelRadius * Math.sin(angle),
        });
      }
      points.push(levelPoints);
    }
    return points;
  }, [data.length, center, radius, angleSlice]);

  const dataPoints = useMemo(() => {
    return data.map((d, i) => {
      const angle = i * angleSlice - Math.PI / 2;
      const r = (d.score / 100) * radius;
      return {
        x: center + r * Math.cos(angle),
        y: center + r * Math.sin(angle),
        label: d.topic,
        score: d.score,
      };
    });
  }, [data, center, radius, angleSlice]);

  const pathD = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <svg width={size} height={size} className="overflow-visible">
      {/* Grid */}
      {gridPoints.map((level, li) => (
        <polygon
          key={li}
          points={level.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
      ))}

      {/* Axes */}
      {data.map((_, i) => {
        const angle = i * angleSlice - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={x}
            y2={y}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        );
      })}

      {/* Data area */}
      <path
        d={pathD}
        fill="rgba(91,140,255,0.15)"
        stroke="#5B8CFF"
        strokeWidth="2"
        className="transition-all duration-700"
      />

      {/* Data points */}
      {dataPoints.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="#5B8CFF" stroke="#09090B" strokeWidth="2" />
          <text
            x={p.x}
            y={p.y - 12}
            textAnchor="middle"
            className="text-xs fill-text-secondary"
          >
            {p.score}
          </text>
        </g>
      ))}

      {/* Labels */}
      {dataPoints.map((p, i) => {
        const angle = i * angleSlice - Math.PI / 2;
        const labelRadius = radius + 25;
        const lx = center + labelRadius * Math.cos(angle);
        const ly = center + labelRadius * Math.sin(angle);
        return (
          <text
            key={`label-${i}`}
            x={lx}
            y={ly}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-xs fill-text-secondary font-medium"
          >
            {p.label}
          </text>
        );
      })}
    </svg>
  );
}
