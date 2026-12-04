import { useEffect } from 'react';
import { TRAITS } from '../data/traits';
import type { Character } from '../types';
import { CloseIcon, StarIcon } from './Icons';
import { TraitRadar } from './TraitRadar';

interface CharacterModalProps {
  character: Character | null;
  onClose: () => void;
}

export function CharacterModal({ character, onClose }: CharacterModalProps) {
  useEffect(() => {
    if (!character) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [character, onClose]);

  if (!character) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="character-modal-title"
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-ink bg-paper shadow-[8px_8px_0_#EF563E] animate-pop"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-ink bg-paper transition-colors hover:bg-ink hover:text-paper"
          aria-label="关闭角色档案"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-[0.86fr_1.14fr]">
          <div className="relative min-h-[300px] overflow-hidden border-b border-ink/20 md:border-b-0 md:border-r">
            <div className="absolute inset-0" style={{ backgroundColor: character.accent }} />
            <div className="absolute inset-0 halftone opacity-[0.14]" />
            <img
              src={character.image}
              alt={character.name}
              className="relative z-10 h-full max-h-[520px] w-full object-cover object-top md:min-h-[520px]"
            />
            <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between bg-gradient-to-t from-ink/80 to-transparent p-5 pt-20 text-paper">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-paper/60">{character.nameRoman}</p>
                <p className="mt-1 font-serif text-sm text-paper/85">{character.nameKana}</p>
              </div>
              <span className="font-display text-5xl leading-none text-paper/30">{character.unit.slice(0, 2)}</span>
            </div>
          </div>

          <div className="p-5 pt-14 sm:p-7 sm:pt-14 md:p-8">
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
              <StarIcon className="h-3 w-3 text-coral" />
              {character.unit}
            </div>
            <h3 id="character-modal-title" className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {character.name}
            </h3>
            <p className="mt-2 inline-flex flex-wrap items-center gap-2 border border-ink/20 bg-ink/5 px-2 py-1 font-serif text-[11px] text-ink/65">
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/35">Former</span>
              原职 · {character.occupation}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {character.mbti.map((type) => (
                <span key={type} className="border border-ink/30 px-2 py-1 font-mono text-[10px] font-semibold tracking-wider">
                  {type}
                </span>
              ))}
              {character.keywords.map((keyword) => (
                <span key={keyword} className="bg-ink/5 px-2 py-1 font-serif text-[10px] text-ink/60">
                  #{keyword}
                </span>
              ))}
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_0.95fr] sm:items-center">
              <div className="space-y-2.5">
                {TRAITS.map((trait) => (
                  <div key={trait.key}>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-medium">{trait.label}</span>
                      <span className="font-mono text-ink/50">{character.scores[trait.key]}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full bg-ink/10">
                      <div
                        className="h-full transition-all"
                        style={{ width: `${character.scores[trait.key]}%`, backgroundColor: trait.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <TraitRadar scores={character.scores} compact />
            </div>

            <p className="mt-5 border-t border-ink/10 pt-3 font-mono text-[8px] uppercase leading-4 tracking-[0.12em] text-ink/35">
              Character scores are fan-made estimates for entertainment. Not official.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
