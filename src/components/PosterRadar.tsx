import { TRAITS } from '../data/traits';
import type { TraitScores } from '../types';

interface PosterRadarProps {
  user: TraitScores;
  character: TraitScores;
}

const SIZE = 204;
const CENTER = 102;
const RADIUS = 68;
const LABELS: Record<string, string> = {
  openness: '开放',
  conscientiousness: '尽责',
  extraversion: '外向',
  agreeableness: '宜人',
  neuroticism: '敏感',
};

function point(index: number, value: number) {
  const angle = -Math.PI / 2 + (index * Math.PI * 2) / TRAITS.length;
  const radius = (value / 100) * RADIUS;
  return [CENTER + Math.cos(angle) * radius, CENTER + Math.sin(angle) * radius] as const;
}

function polygon(values: number[]) {
  return values
    .map((value, index) => {
      const [x, y] = point(index, value);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function PosterRadar({ user, character }: PosterRadarProps) {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width="100%" height="100%" role="img" aria-label="你与角色的五维雷达对照">
      {[25, 50, 75, 100].map((level) => (
        <polygon
          key={level}
          points={polygon(TRAITS.map(() => level))}
          fill="none"
          stroke="#191613"
          strokeOpacity={level === 100 ? 0.3 : 0.12}
          strokeWidth={level === 100 ? 1 : 0.6}
        />
      ))}
      {TRAITS.map((trait, index) => {
        const [x, y] = point(index, 100);
        const [lx, ly] = point(index, 124);
        return (
          <g key={trait.key}>
            <line x1={CENTER} y1={CENTER} x2={x} y2={y} stroke="#191613" strokeOpacity={0.12} strokeWidth={0.6} />
            <text
              x={lx}
              y={ly}
              textAnchor={lx < CENTER - 8 ? 'end' : lx > CENTER + 8 ? 'start' : 'middle'}
              dominantBaseline="middle"
              fontSize={8}
              fontWeight={600}
              fill="#191613"
              fillOpacity={0.6}
              fontFamily="'Segoe UI', 'Microsoft YaHei', sans-serif"
            >
              {LABELS[trait.key]}
            </text>
          </g>
        );
      })}
      <polygon
        points={polygon(TRAITS.map((trait) => character[trait.key]))}
        fill="#0E7C72"
        fillOpacity={0.1}
        stroke="#0E7C72"
        strokeWidth={1}
        strokeDasharray="3 2"
      />
      <polygon
        points={polygon(TRAITS.map((trait) => user[trait.key]))}
        fill="#EF563E"
        fillOpacity={0.24}
        stroke="#EF563E"
        strokeWidth={1.4}
      />
    </svg>
  );
}
