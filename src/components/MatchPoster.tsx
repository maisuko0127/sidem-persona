import { forwardRef } from 'react';
import { TRAITS } from '../data/traits';
import type { Diagnosis } from '../types';
import { StarIcon } from './Icons';
import { PosterRadar } from './PosterRadar';

interface MatchPosterProps {
  diagnosis: Diagnosis;
}

export const MatchPoster = forwardRef<HTMLDivElement, MatchPosterProps>(function MatchPoster({ diagnosis }, ref) {
  const top = diagnosis.matches[0];
  const character = top.character;
  const date = new Date(diagnosis.createdAt);
  const dateLabel = `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;

  return (
    <div
      ref={ref}
      className="poster-grid relative overflow-hidden bg-paper text-ink"
      style={{ width: 540, height: 675 }}
    >
      <div className="absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: character.accent }} />
      <div className="flex h-full flex-col p-6 pt-7">
        <div className="flex items-center justify-between border-b border-ink/25 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center bg-ink text-paper">
              <StarIcon className="h-3 w-3" />
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">PERSONA / SYNC</span>
          </div>
          <div className="text-right font-mono text-[7px] uppercase leading-4 tracking-[0.18em] text-ink/45">
            Match Report
            <br />
            {dateLabel} · No. 049
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-ink/45">Your closest coordinate</p>
            <h2 className="mt-1 font-serif text-[34px] font-semibold leading-none tracking-tight">{character.name}</h2>
            <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.18em] text-ink/50">
              {character.unit} · {character.mbti.join(' / ')}
            </p>
            <p className="mt-0.5 font-serif text-[8px] text-ink/50">原职 · {character.occupation}</p>
          </div>
          <span className="mb-1 border border-ink px-2 py-1 font-mono text-[9px] font-bold tracking-[0.16em]">
            RANK 01
          </span>
        </div>

        <div className="mt-4 grid grid-cols-[190px_1fr] gap-4">
          <div className="relative h-[190px] overflow-hidden border border-ink/30">
            <div className="absolute inset-0" style={{ backgroundColor: character.accent }} />
            <div className="absolute inset-0 halftone opacity-10" />
            <img
              src={character.image}
              alt={character.name}
              className="relative h-full w-full object-cover object-top"
              crossOrigin="anonymous"
            />
            <span className="absolute bottom-2 left-2 bg-paper/90 px-1.5 py-0.5 font-mono text-[7px] tracking-[0.16em]">
              {character.nameRoman}
            </span>
          </div>

          <div className="flex flex-col justify-between border-y border-ink/20 py-3">
            <div>
              <p className="font-mono text-[7px] uppercase tracking-[0.2em] text-ink/45">Similarity</p>
              <p className="mt-1 flex items-end gap-1">
                <span className="font-display text-[62px] font-medium leading-[0.85] tracking-[-0.05em] text-coral">
                  {top.similarity.toFixed(1)}
                </span>
                <span className="pb-1.5 font-mono text-sm text-coral">%</span>
              </p>
              <span className="mt-2 inline-block bg-ink px-2 py-1 font-serif text-[10px] text-paper">{top.label}</span>
            </div>
            <div>
              <p className="flex items-center gap-1.5 font-mono text-[6px] uppercase tracking-[0.14em] text-ink/40">
                <span className="h-1 w-1 rounded-full bg-teal" />
                distance {top.distance.toFixed(1)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid flex-1 grid-cols-[190px_1fr] gap-5 border-t border-ink/20 pt-3">
          <div className="h-[172px] w-[190px]">
            <PosterRadar user={diagnosis.scores} character={character.scores} />
          </div>
          <div className="flex flex-col justify-center">
            <div className="mb-3 flex items-center gap-3 font-mono text-[7px] uppercase tracking-[0.12em] text-ink/50">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 bg-coral" /> You
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 border border-dashed border-teal" /> {character.nameRoman}
              </span>
            </div>
            <div className="space-y-2.5">
              {TRAITS.map((trait) => (
                <div key={trait.key}>
                  <div className="flex items-center justify-between text-[8px]">
                    <span className="font-medium">{trait.label}</span>
                    <span className="font-mono tabular-nums text-ink/50">
                      {diagnosis.scores[trait.key]} / {character.scores[trait.key]}
                    </span>
                  </div>
                  <div className="relative mt-1 h-[3px] bg-ink/10">
                    <div className="h-full" style={{ width: `${diagnosis.scores[trait.key]}%`, backgroundColor: trait.color }} />
                    <span
                      className="absolute top-1/2 h-[7px] w-[7px] -translate-y-1/2 border border-paper bg-ink"
                      style={{ left: `calc(${character.scores[trait.key]}% - 3px)` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-end justify-between border-t border-ink/25 pt-2.5">
          <p className="max-w-[320px] font-serif text-[8px] leading-4 text-ink/55">
            “{character.keywords.slice(0, 2).join(' · ')}” — 距离最近，不代表关系最好。
          </p>
          <p className="font-mono text-[6px] uppercase leading-3 tracking-[0.14em] text-ink/35">
            SideM Persona Sync
            <br />
            49 idols · 5 traits
          </p>
        </div>
      </div>
    </div>
  );
});
