import { useMemo, useState } from 'react';
import { CHARACTERS, UNITS } from '../data/characters';
import type { Character } from '../types';
import { CharacterModal } from './CharacterModal';
import { ArrowUpRightIcon, StarIcon } from './Icons';

export function Archive() {
  const [unit, setUnit] = useState('全部');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Character | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHARACTERS.filter((character) => {
      const inUnit = unit === '全部' || character.unit === unit;
      const haystack = [
        character.name,
        character.nameKana,
        character.nameRoman,
        character.unit,
        character.occupation,
        ...character.mbti,
        ...character.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return inUnit && (!q || haystack.includes(q));
    });
  }, [unit, query]);

  return (
    <section id="archive" className="border-b border-ink/15 py-16 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-teal">
              <span className="h-px w-8 bg-teal" />
              The Archive / 角色档案
            </p>
            <h2 className="display mt-5 text-[clamp(2.8rem,5.5vw,5.2rem)]">
              49 份<span className="italic text-teal">性格样本</span>。
            </h2>
          </div>
          <p className="max-w-[430px] text-sm leading-7 text-ink/60">
            每份档案包含五维坐标、MBTI 参考与一句性格批注。点击任意角色，查看完整雷达图。
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-y border-ink/20 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
            {['全部', ...UNITS].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setUnit(item)}
                className={`shrink-0 border px-3 py-1.5 font-mono text-[10px] tracking-wider transition-colors ${
                  unit === item
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/20 text-ink/55 hover:border-ink hover:text-ink'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label className="relative block w-full sm:w-[240px]">
              <span className="sr-only">搜索角色</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索名字 / 原职 / MBTI / 关键词"
                className="w-full border border-ink/25 bg-transparent px-3 py-2 font-sans text-xs placeholder:text-ink/35 focus:border-ink focus:outline-none"
              />
            </label>
            <span className="shrink-0 font-mono text-[10px] tabular-nums text-ink/45">
              {String(filtered.length).padStart(2, '0')} / 49
            </span>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 text-center">
            <StarIcon className="h-6 w-6 text-coral" />
            <p className="font-serif text-lg">没有找到对应档案</p>
            <button
              type="button"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-coral underline underline-offset-4"
              onClick={() => {
                setQuery('');
                setUnit('全部');
              }}
            >
              清除筛选
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-5 xl:grid-cols-7">
            {filtered.map((character, index) => (
              <button
                key={character.id}
                type="button"
                onClick={() => setSelected(character)}
                className="archive-card group animate-rise"
                style={{ animationDelay: `${Math.min(index * 18, 240)}ms` }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <div className="absolute inset-0" style={{ backgroundColor: character.accent }} />
                  <img
                    src={character.image}
                    alt={character.name}
                    className="relative h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-2 top-2 border border-ink/30 bg-paper/90 px-1.5 py-0.5 font-mono text-[8px] tracking-wider text-ink/70">
                    {String(CHARACTERS.findIndex((item) => item.id === character.id) + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute bottom-2 right-2 flex h-6 w-6 translate-y-1 items-center justify-center bg-ink text-paper opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRightIcon className="h-3 w-3" />
                  </span>
                </div>
                <div className="p-2.5">
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="font-serif text-[13px] font-semibold leading-tight">{character.name}</h3>
                    <span className="mt-0.5 shrink-0 font-mono text-[7px] uppercase tracking-wider text-ink/35">
                      {character.mbti[0]}
                    </span>
                  </div>
                  <p className="mt-1 truncate font-mono text-[8px] uppercase tracking-[0.1em] text-ink/40">
                    {character.unit}
                  </p>
                  <p className="mt-0.5 truncate font-serif text-[9px] text-ink/45">{character.occupation}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <CharacterModal character={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
