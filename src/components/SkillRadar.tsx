import { useState } from 'react';
import { SKILL_RADAR_AXES } from '../data/profileData';

export function SkillRadar() {
  const [selectedKey, setSelectedKey] = useState(SKILL_RADAR_AXES[0].key);

  const size = 340;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 114;
  const count = SKILL_RADAR_AXES.length;
  const rings = [0.25, 0.5, 0.75, 1];

  const angleFor = (i: number) => (Math.PI * 2 * i) / count - Math.PI / 2;

  const pointFor = (i: number, ratio: number) => {
    const a = angleFor(i);
    return {
      x: cx + Math.cos(a) * maxR * ratio,
      y: cy + Math.sin(a) * maxR * ratio,
    };
  };

  const dataPoints = SKILL_RADAR_AXES.map((axis, i) => {
    const pt = pointFor(i, axis.value / 100);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  const activeAxis =
    SKILL_RADAR_AXES.find((a) => a.key === selectedKey) || SKILL_RADAR_AXES[0];

  return (
    <div className="flex flex-col gap-6">
      <div className="relative mx-auto w-full max-w-[360px]">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto" role="img" aria-label="Technical spectrum radar chart">
          {rings.map((r) => {
            const poly = SKILL_RADAR_AXES.map((_, i) => {
              const p = pointFor(i, r);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            }).join(' ');
            return (
              <polygon
                key={r}
                points={poly}
                fill="none"
                stroke="rgba(234, 232, 227, 0.10)"
                strokeWidth="1"
              />
            );
          })}

          {SKILL_RADAR_AXES.map((axis, i) => {
            const end = pointFor(i, 1);
            const labelPt = pointFor(i, 1.25);
            const isSelected = axis.key === selectedKey;
            return (
              <g key={axis.key}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={end.x}
                  y2={end.y}
                  stroke={isSelected ? '#DC2626' : 'rgba(234, 232, 227, 0.12)'}
                  strokeWidth={isSelected ? 1.4 : 0.9}
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  onClick={() => setSelectedKey(axis.key)}
                  className="cursor-pointer select-none font-mono text-[10.5px] transition-colors"
                  fill={isSelected ? '#EAE8E3' : '#8A8F98'}
                >
                  {axis.roman}. {axis.label}
                </text>
              </g>
            );
          })}

          <polygon
            points={dataPoints}
            fill="rgba(220, 38, 38, 0.18)"
            stroke="#DC2626"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {SKILL_RADAR_AXES.map((axis, i) => {
            const pt = pointFor(i, axis.value / 100);
            const isSelected = axis.key === selectedKey;
            return (
              <g
                key={axis.key}
                className="cursor-pointer"
                onClick={() => setSelectedKey(axis.key)}
                onMouseEnter={() => setSelectedKey(axis.key)}
              >
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 6 : 4}
                  fill={isSelected ? '#EAE8E3' : '#DC2626'}
                  stroke="#050507"
                  strokeWidth="2"
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="border-t border-slate-200/10 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h4 className="font-gothic text-lg font-semibold text-[#EAE8E3]">
            {activeAxis.roman}. {activeAxis.label}
          </h4>
          <span className="font-mono text-sm text-red-400 tabular-nums">
            {activeAxis.value} / 100
          </span>
        </div>
        <p className="mt-1.5 font-mono text-xs text-slate-400">{activeAxis.tools}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{activeAxis.summary}</p>
      </div>
    </div>
  );
}
