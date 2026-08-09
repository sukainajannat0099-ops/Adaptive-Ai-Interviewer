import { useMemo } from 'react';

interface AreaChartProps {
  data: { x: string; y: number }[];
  height?: number;
  color?: string;
}

export function AreaChart({ data, height = 200, color = '#5B8CFF' }: AreaChartProps) {
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = 600;
  const chartHeight = height;

  const maxY = Math.max(...data.map((d) => d.y)) * 1.1;
  const minY = 0;

  const xScale = (i: number) => padding.left + (i / (data.length - 1)) * (chartWidth - padding.left - padding.right);
  const yScale = (y: number) => chartHeight - padding.bottom - ((y - minY) / (maxY - minY)) * (chartHeight - padding.top - padding.bottom);

  const pathD = useMemo(() => {
    const points = data.map((d, i) => `${xScale(i)} ${yScale(d.y)}`);
    const areaPoints = [
      `${xScale(0)} ${chartHeight - padding.bottom}`,
      ...points,
      `${xScale(data.length - 1)} ${chartHeight - padding.bottom}`,
    ];
    return {
      line: `M ${points.join(' L ')}`,
      area: `M ${areaPoints.join(' L ')} Z`,
    };
  }, [data]);

  return (
    <svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="xMidYMid meet">
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
        const y = chartHeight - padding.bottom - ratio * (chartHeight - padding.top - padding.bottom);
        return (
          <g key={ratio}>
            <line
              x1={padding.left}
              y1={y}
              x2={chartWidth - padding.right}
              y2={y}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
            <text x={padding.left - 10} y={y + 4} textAnchor="end" className="text-xs fill-text-secondary">
              {Math.round(ratio * maxY)}
            </text>
          </g>
        );
      })}

      {/* Area */}
      <path
        d={pathD.area}
        fill={`${color}15`}
        className="transition-all duration-700"
      />

      {/* Line */}
      <path
        d={pathD.line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-700"
      />

      {/* Points */}
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={xScale(i)} cy={yScale(d.y)} r="4" fill={color} stroke="#09090B" strokeWidth="2" />
          <text x={xScale(i)} y={chartHeight - 10} textAnchor="middle" className="text-xs fill-text-secondary">
            {d.x}
          </text>
        </g>
      ))}
    </svg>
  );
}
