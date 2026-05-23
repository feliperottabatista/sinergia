/**
 * Sparkline minimalista em SVG puro — sem dependência de biblioteca de gráficos.
 * Recebe uma série numérica (até ~60 pontos) e desenha uma curva preenchida
 * suave para usar dentro de cards de KPI.
 */
export function Sparkline({
  data,
  className,
  height = 36,
  width = 120,
}: {
  data: number[];
  className?: string;
  height?: number;
  width?: number;
}) {
  if (data.length === 0) {
    return (
      <svg width={width} height={height} className={className} aria-hidden>
        <line
          x1="0"
          y1={height - 1}
          x2={width}
          y2={height - 1}
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeDasharray="2 3"
        />
      </svg>
    );
  }

  const max = Math.max(...data, 1);
  const stepX = data.length > 1 ? width / (data.length - 1) : 0;
  const points = data.map((v, i) => {
    const x = i * stepX;
    const y = height - (v / max) * (height - 2) - 1;
    return [x, y] as const;
  });

  const path = points
    .map(([x, y], i) => (i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`))
    .join(" ");

  const area = `${path} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden
    >
      <path d={area} fill="currentColor" opacity="0.15" />
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1][0]}
          cy={points[points.length - 1][1]}
          r="2.5"
          fill="currentColor"
        />
      )}
    </svg>
  );
}
