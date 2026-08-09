import { useMemo } from 'react';

interface BarChartProps {
  data: { label: string; value: number; color?: string }[];
  height?: number;
  maxValue?: number;
}

export function BarChart({ data, height = 200, maxValue }: BarChartProps) {
  const max = maxValue || Math.max(...data.map((d) => d.value));
  const barWidth = 32;
  const gap = 16;
  const totalWidth = data.length * barWidth + (data.length - 1) * gap;
  const startX = 40;

  return (
    <svg width="100%" height={height + 40} viewBox={`0 0 ${totalWidth + startX + 20} ${height + 40}`}>
      {/* Y-axis grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
        const y = height - ratio * height + 10;
        return (
          <g key={ratio}>
            <line
              x1={startX}
              y1={y}
              x2={totalWidth + startX}
              y2={y}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
            <text x={startX - 10} y={y + 4} textAnchor="end" className="text-xs fill-text-secondary">
              {Math.round(ratio * max)}
            </text>
          </g>
        );
      })}

      {/* Bars */}
      {data.map((d, i) => {
        const barHeight = (d.value / max) * height;
        const x = startX + i * (barWidth + gap);
        const y = height - barHeight + 10;
        const color = d.color || '#5B8CFF';

        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              rx={4}
              fill={color}
              opacity="0.8"
              className="transition-all duration-700"
            />
            <text
              x={x + barWidth / 2}
              y={height + 28}
              textAnchor="middle"
              className="text-xs fill-text-secondary"
            >
              {d.label}
            </text>
            <text
              x={x + barWidth / 2}
              y={y - 6}
              textAnchor="middle"
              className="text-xs fill-text-primary font-medium"
            >
              {d.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
