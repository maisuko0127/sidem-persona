import { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { TRAITS } from '../data/traits';
import { describeScore } from '../lib/scoring';
import type { Character, Diagnosis } from '../types';
import { CharacterModal } from './CharacterModal';
import { Footer } from './Footer';
import { ArrowRightIcon, ArrowUpRightIcon, DownloadIcon, RefreshIcon, SparkleIcon, StarIcon } from './Icons';
import { MatchPoster } from './MatchPoster';
import { TraitRadar } from './TraitRadar';

interface ResultProps {
  diagnosis: Diagnosis;
  onRestart: () => void;
  onHome: () => void;
  onNavigate: (hash: string) => void;
}

export function Result({ diagnosis, onRestart, onHome, onNavigate }: ResultProps) {
  const top = diagnosis.matches[0];
  const character = top.character;
  const [posterOpen, setPosterOpen] = useState(false);
  const [preview, setPreview] = useState<Character | null>(null);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/90 backdrop-blur-md">
        <div className="container-x flex h-[64px] items-center justify-between gap-4">
          <button type="button" onClick={onHome} className="flex items-center gap-2.5 text-left" aria-label="回到首页">
            <span className="flex h-8 w-8 items-center justify-center bg-ink text-paper">
              <StarIcon className="h-3.5 w-3.5" />
            </span>
            <span className="hidden font-display text-[10px] font-semibold tracking-tight min-[380px]:block sm:text-base">
              PERSONA<span className="hidden sm:inline"> / SYNC</span>
            </span>
          </button>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onRestart} className="btn-ghost !px-3 !py-2 text-[11px]">
              <RefreshIcon className="h-3.5 w-3.5" />
              重新诊断
            </button>
            <button type="button" onClick={() => setPosterOpen(true)} className="btn-primary !px-3 !py-2 text-[11px]">
              <DownloadIcon className="h-3.5 w-3.5" />
              保存海报
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-ink/15">
          <div
            className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full opacity-[0.12]"
            style={{ backgroundColor: character.accent }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" aria-hidden="true" />
          <div className="container-x relative py-9 sm:py-14">
            <div className="flex items-center justify-between border-b border-ink/20 pb-4">
              <p className="eyebrow flex items-center gap-2.5 text-coral">
                <SparkleIcon className="h-3.5 w-3.5" />
                Diagnosis Complete / 诊断完成
              </p>
              <p className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-ink/35 sm:block">
                {new Date(diagnosis.createdAt).toLocaleDateString('zh-CN')} · 5 axes · 49 samples
              </p>
            </div>

            <div className="mt-8 grid gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch lg:gap-10">
              <div className="relative mx-auto w-full max-w-[320px] lg:max-w-none">
                <div className="absolute -left-2 -top-2 h-full w-full border border-ink" aria-hidden="true" />
                <div className="relative aspect-[4/5] overflow-hidden border border-ink bg-paper-deep">
                  <div className="absolute inset-0" style={{ backgroundColor: character.accent }} />
                  <div className="absolute inset-0 halftone opacity-[0.12]" />
                  <img
                    src={character.image}
                    alt={character.name}
                    className="relative h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/85 via-ink/20 to-transparent p-4 pt-16 text-paper">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-paper/55">Rank 01</p>
                      <p className="mt-1 font-serif text-lg">{character.nameRoman}</p>
                    </div>
                    <span className="font-display text-4xl leading-none text-paper/35">01</span>
                  </div>
                </div>
                <span className="absolute -right-2 -top-2 z-10 flex h-11 w-11 items-center justify-center border border-ink bg-gold font-mono text-[9px] font-bold tracking-wider shadow-[3px_3px_0_#191613]">
                  01
                </span>
              </div>

              <div className="flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-ink bg-ink px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-paper">
                    {character.unit}
                  </span>
                  <span className="border border-ink/20 bg-paper px-2 py-1 font-serif text-[10px] text-ink/60">
                    原职 · {character.occupation}
                  </span>
                  {character.mbti.map((type) => (
                    <span key={type} className="border border-ink/30 px-2 py-1 font-mono text-[9px] tracking-wider text-ink/65">
                      {type}
                    </span>
                  ))}
                </div>

                <h1 className="display mt-5 text-[clamp(3rem,5.8vw,5.4rem)] leading-[0.95]">
                  <span className="block font-serif text-[0.3em] font-normal not-italic tracking-[0.34em] text-ink/45">
                    你和
                  </span>
                  <span className="mt-1 block whitespace-nowrap not-italic tracking-[-0.04em] text-coral">
                    {character.name}
                  </span>
                  <span className="mt-2 block text-[0.82em]">
                    同频 <span className="text-coral">{top.similarity.toFixed(1)}</span>%
                  </span>
                </h1>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="bg-coral px-3 py-1.5 font-serif text-xs font-semibold text-paper">{top.label}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45">
                    距离 {top.distance.toFixed(1)} · 越小越接近
                  </span>
                </div>

                <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
                  <button type="button" onClick={() => setPosterOpen(true)} className="btn-primary group px-5 py-3.5 text-sm">
                    <DownloadIcon className="h-4 w-4" />
                    导出同频海报
                  </button>
                  <button type="button" onClick={onRestart} className="btn-ghost px-5 py-3.5 text-sm">
                    <RefreshIcon className="h-4 w-4" />
                    再测一次
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/15 py-12 sm:py-16">
          <div className="container-x grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="border border-ink/20 bg-paper-deep/30 p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">Radar Overlay</p>
                  <h2 className="mt-1 font-serif text-xl font-semibold">五维叠影</h2>
                </div>
                <div className="flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/55">
                  <span className="flex items-center gap-1.5">
                    <span className="h-0.5 w-4 bg-coral" /> 你
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-0.5 w-4 border-t border-dashed border-teal" /> {character.nameRoman}
                  </span>
                </div>
              </div>
              <TraitRadar scores={diagnosis.scores} compare={character.scores} compareName={character.name} />
              <div className="grid grid-cols-5 border-t border-ink/15 pt-3 text-center">
                {TRAITS.map((trait) => (
                  <div key={trait.key}>
                    <p className="font-mono text-[7px] uppercase tracking-[0.08em] text-ink/35">{trait.short}</p>
                    <p className="mt-1 font-display text-lg leading-none" style={{ color: trait.color }}>
                      {diagnosis.scores[trait.key]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col border border-ink/20 p-4 sm:p-6">
              <div className="border-b border-ink/15 pb-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">Gap Analysis</p>
                <h2 className="mt-1 font-serif text-xl font-semibold">你们的距离</h2>
              </div>
              <div className="flex flex-1 flex-col justify-center divide-y divide-ink/10">
                {top.gaps.map((gap) => {
                  const trait = TRAITS.find((item) => item.key === gap.key)!;
                  const diff = Math.round(gap.diff);
                  const copy = Math.abs(diff) <= 4 ? '几乎重合' : diff > 0 ? `你高 ${Math.abs(diff)}` : `角色高 ${Math.abs(diff)}`;
                  return (
                    <div key={gap.key} className="py-3.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="flex items-center gap-2 text-xs font-medium">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: trait.color }} />
                          {trait.label}
                        </span>
                        <span className={`font-mono text-[9px] tabular-nums ${Math.abs(diff) <= 4 ? 'text-ink/40' : 'text-coral'}`}>
                          {copy}
                        </span>
                      </div>
                      <div className="relative mt-2 h-[5px] w-full bg-ink/10">
                        <div className="absolute inset-y-0 left-0 bg-ink/15" style={{ width: `${Math.max(gap.user, gap.character)}%` }} />
                        <span
                          className="absolute top-1/2 h-[11px] w-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-coral"
                          style={{ left: `${gap.user}%` }}
                          title={`你：${gap.user}`}
                        />
                        <span
                          className="absolute top-1/2 h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 border-2 border-paper bg-teal"
                          style={{ left: `${gap.character}%` }}
                          title={`${character.name}：${gap.character}`}
                        />
                      </div>
                      <div className="mt-1.5 flex justify-between font-mono text-[8px] tabular-nums text-ink/35">
                        <span>你 {gap.user}</span>
                        <span>{character.name} {gap.character}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="border-t border-ink/10 pt-3 font-mono text-[8px] uppercase leading-4 tracking-[0.1em] text-ink/35">
                Coral = you · Teal = {character.nameRoman}
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/15 py-12 sm:py-16">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-teal">Your Profile / 五维侧写</p>
                <h2 className="display mt-4 text-[clamp(2.4rem,4.6vw,4rem)]">你是怎样的人？</h2>
              </div>
              <p className="max-w-[400px] text-xs leading-6 text-ink/50">
                以下是基于你答案的性格描述。高分不是优点，低分也不是缺点——它们只是坐标的两端。
              </p>
            </div>

            <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
              {TRAITS.map((trait, index) => (
                <article key={trait.key} className="grid gap-4 py-5 sm:grid-cols-[auto_160px_1fr_auto] sm:items-center sm:gap-6">
                  <span className="font-mono text-[10px] text-ink/30">{String(index + 1).padStart(2, '0')}</span>
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-1" style={{ backgroundColor: trait.color }} />
                    <div>
                      <h3 className="font-serif text-base font-semibold">{trait.label}</h3>
                      <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">{trait.en}</p>
                    </div>
                  </div>
                  <p className="max-w-[620px] text-[13px] leading-6 text-ink/65">{describeScore(trait.key, diagnosis.scores[trait.key])}</p>
                  <div className="flex items-baseline gap-1 sm:block sm:text-right">
                    <span className="font-display text-3xl leading-none" style={{ color: trait.color }}>
                      {diagnosis.scores[trait.key]}
                    </span>
                    <span className="font-mono text-[8px] text-ink/35 sm:mt-1 sm:block">/ 100</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-ink/15 bg-paper-deep/30 py-12 sm:py-16">
          <div className="container-x">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-coral">Next Closest / 其他接近的坐标</p>
                <h2 className="display mt-4 text-[clamp(2.4rem,4.6vw,4rem)]">还有谁，离你不远？</h2>
              </div>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-ink/35 sm:block">
                Top 03 of 49
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {diagnosis.matches.slice(1).map((match, index) => (
                <button
                  key={match.character.id}
                  type="button"
                  onClick={() => setPreview(match.character)}
                  className="group flex items-stretch border border-ink/20 bg-paper text-left transition-all hover:-translate-y-1 hover:border-ink hover:shadow-[5px_5px_0_#191613]"
                >
                  <div className="relative w-[112px] shrink-0 overflow-hidden sm:w-[132px]">
                    <div className="absolute inset-0" style={{ backgroundColor: match.character.accent }} />
                    <img
                      src={match.character.image}
                      alt={match.character.name}
                      className="relative h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center bg-paper/90 font-mono text-[9px] font-bold">
                      0{index + 2}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-xl font-semibold">{match.character.name}</h3>
                        <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-ink/30 transition-colors group-hover:text-coral" />
                      </div>
                      <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
                        {match.character.unit} · {match.character.mbti[0]}
                      </p>
                    </div>
                    <div className="mt-3 flex items-end justify-between border-t border-ink/10 pt-2">
                      <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">{match.label}</span>
                      <span className="font-display text-2xl leading-none text-coral">
                        {match.similarity.toFixed(1)}
                        <span className="ml-0.5 font-mono text-[9px]">%</span>
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 border border-ink/20 bg-paper px-5 py-6 sm:flex-row sm:px-7">
              <p className="max-w-[540px] text-sm leading-7 text-ink/70">
                想知道不同答案会通向谁？重新作答，或者直接去档案里找找看。
              </p>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={onRestart} className="btn-primary !px-4 !py-3 text-xs">
                  重新诊断
                </button>
                <button type="button" onClick={onHome} className="btn-ghost !px-4 !py-3 text-xs">
                  回到首页
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onStart={onRestart} onNavigate={onNavigate} />

      {posterOpen && (
        <PosterModal
          diagnosis={diagnosis}
          onClose={() => setPosterOpen(false)}
        />
      )}

      <CharacterModal character={preview} onClose={() => setPreview(null)} />
    </div>
  );
}

function PosterModal({ diagnosis, onClose }: { diagnosis: Diagnosis; onClose: () => void }) {
  const posterRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState('');
  const character = diagnosis.matches[0].character;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const download = async () => {
    if (!posterRef.current) return;
    setExporting(true);
    setMessage('');
    try {
      await document.fonts.ready;
      const dataUrl = await toPng(posterRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: '#F4EDDF',
      });
      const link = document.createElement('a');
      link.download = `sidem-persona-${character.id}.png`;
      link.href = dataUrl;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setMessage('海报已导出，请查看浏览器下载。');
    } catch (error) {
      console.error(error);
      setMessage('导出失败，请尝试使用 Chrome / Edge 或直接截图。');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-ink/75 p-4 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="w-full max-w-[640px] border border-ink bg-paper p-4 shadow-[8px_8px_0_#EF563E] sm:p-5">
        <div className="flex items-center justify-between gap-4 pb-3">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">Share Card / 分享海报</p>
            <h3 className="mt-1 font-serif text-xl font-semibold">你的同频诊断</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center border border-ink/25 text-ink/60 transition-colors hover:border-ink hover:text-ink"
            aria-label="关闭海报"
          >
            ×
          </button>
        </div>

        <div className="border border-ink/15 bg-paper-deep/40 p-3">
          <div className="poster-frame">
            <div>
              <MatchPoster ref={posterRef} diagnosis={diagnosis} />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] leading-5 text-ink/45">
            1080 × 1350 PNG · 适合发在社交平台
            {message && <span className="mt-1 block text-coral">{message}</span>}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="btn-ghost !px-4 !py-2.5 text-xs">
              关闭
            </button>
            <button
              type="button"
              onClick={download}
              disabled={exporting}
              className="btn-primary !px-4 !py-2.5 text-xs disabled:cursor-wait disabled:opacity-60"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              {exporting ? '正在生成…' : '下载 PNG'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
