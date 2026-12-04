import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { TRAITS } from '../data/traits';
import type { TraitScores } from '../types';

interface TraitRadarProps {
  scores: TraitScores;
  compare?: TraitScores;
  compact?: boolean;
  compareName?: string;
}

const SHORT_LABELS: Record<string, string> = {
  openness: '开放',
  conscientiousness: '尽责',
  extraversion: '外向',
  agreeableness: '宜人',
  neuroticism: '敏感',
};

export function TraitRadar({ scores, compare, compact = false, compareName = '角色' }: TraitRadarProps) {
  const data = TRAITS.map((trait) => ({
    trait: SHORT_LABELS[trait.key],
    full: trait.label,
    user: scores[trait.key],
    character: compare?.[trait.key] ?? 0,
    fullMark: 100,
  }));

  return (
    <div className={compact ? 'h-[232px] w-full' : 'h-[290px] w-full sm:h-[340px]'}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius={compact ? '68%' : '67%'} margin={{ top: 16, right: 26, bottom: 10, left: 26 }}>
          <PolarGrid gridType="polygon" stroke="#191613" strokeOpacity={0.22} />
          <PolarAngleAxis
            dataKey="trait"
            tick={{ fill: '#191613', fontSize: compact ? 10 : 11, fontWeight: 600 }}
          />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} tickCount={5} />
          <Radar
            name="你"
            dataKey="user"
            stroke="#EF563E"
            strokeWidth={2}
            fill="#EF563E"
            fillOpacity={0.26}
            isAnimationActive={false}
          />
          {compare && (
            <Radar
              name={compareName}
              dataKey="character"
              stroke="#0E7C72"
              strokeWidth={1.7}
              strokeDasharray="5 4"
              fill="#0E7C72"
              fillOpacity={0.08}
              isAnimationActive={false}
            />
          )}
          <Tooltip
            cursor={false}
            contentStyle={{
              background: '#191613',
              border: '1px solid #191613',
              borderRadius: 0,
              color: '#F4EDDF',
              fontSize: 11,
              padding: '8px 10px',
            }}
            itemStyle={{ color: '#F4EDDF', fontSize: 11 }}
            labelStyle={{ color: '#E5B44A', fontSize: 10, marginBottom: 4 }}
            formatter={(value, name) => [`${value}`, name]}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
