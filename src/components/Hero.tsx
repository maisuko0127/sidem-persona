import { CHARACTER_MAP, CHARACTERS } from '../data/characters';
import { ArrowRightIcon, ArrowUpRightIcon, SparkleIcon, StarIcon } from './Icons';

interface HeroProps {
  onStart: () => void;
}

const touma = CHARACTER_MAP.touma;
const kaoru = CHARACTER_MAP.kaoru;
const hokuto = CHARACTER_MAP.hokuto;
const teruma = CHARACTER_MAP.teruma;
const shota = CHARACTER_MAP.shota;

function Polaroid({
  character,
  className,
  rotate,
  width = 'w-[116px] sm:w-[132px]',
}: {
  character: typeof touma;
  className: string;
  rotate: string;
  width?: string;
}) {
  return (
    <div
      className={`absolute ${width} ${className} bg-[#fbf6ea] p-1.5 pb-4 shadow-[0_12px_30px_-12px_rgba(25,22,19,.5)]`}
      style={{ transform: `rotate(${rotate})` }}
    >
      <span className="tape -top-2.5 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />
      <div className="aspect-square overflow-hidden bg-paper-deep">
        <img src={character.image} alt={character.name} className="h-full w-full object-cover" loading="eager" />
      </div>
      <div className="mt-1.5 flex items-baseline justify-between gap-1 px-0.5">
        <span className="font-serif text-[10px] font-semibold leading-none">{character.name}</span>
        <span className="font-mono text-[7px] uppercase tracking-wider text-ink/45">{character.nameRoman}</span>
      </div>
    </div>
  );
}

export function Hero({ onStart }: HeroProps) {
  return (
    <>
      <section id="top" className="relative overflow-hidden border-b border-ink/15">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-16 hidden h-[460px] w-[460px] rounded-full border border-ink/10 lg:block" aria-hidden="true" />

        <div className="container-x relative grid gap-12 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-6 lg:pb-20 lg:pt-16">
          <div className="relative z-10 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-2 border border-ink bg-gold px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em]">
                <SparkleIcon className="h-3 w-3" />
                Personality Match
              </span>
              <span className="eyebrow text-ink/55">49 IDOLS · 5 TRAITS · 40 QUESTIONS</span>
            </div>

            <h1 className="display mt-7 text-[clamp(2.9rem,8.2vw,7.4rem)]">
              <span className="block">你和哪位</span>
              <span className="block whitespace-nowrap">
                偶像，<span className="relative inline-block italic text-coral">同频
                  <StarIcon className="absolute -right-7 -top-3 h-7 w-7 rotate-12 text-gold sm:-right-10 sm:-top-5 sm:h-10 sm:w-10" />
                </span>？
              </span>
            </h1>

            <p className="mt-7 max-w-[510px] text-[15px] leading-7 text-ink/70 sm:text-base sm:leading-8">
              用 40 道题，把你的性格拆成五个维度，再和 49 位 SideM 角色逐一比对。
              <span className="text-ink"> 不是选推，是看见你们之间的距离。</span>
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="button" onClick={onStart} className="btn-primary group px-6 py-4 text-sm sm:w-auto">
                开始 3 分钟诊断
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a href="#archive" className="btn-ghost group px-6 py-4 text-sm">
                先逛 49 份档案
                <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="mt-10 grid max-w-[480px] grid-cols-3 border-y border-ink/20 py-4">
              {[
                ['40', '道情境题'],
                ['05', '个人格维度'],
                ['49', '位角色样本'],
              ].map(([value, label], index) => (
                <div key={label} className={index === 0 ? 'pr-4' : 'border-l border-ink/20 px-4'}>
                  <span className="display block text-3xl font-medium sm:text-4xl">{value}</span>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[590px] items-center justify-center lg:pl-4">
            <div className="relative aspect-square w-full max-w-[520px]">
              <div className="absolute inset-0 rounded-full bg-[#E5B44A]/25" aria-hidden="true" />
              <div className="absolute inset-[4%] rounded-full border border-ink/20" aria-hidden="true" />
              <div className="spin-slow absolute inset-[0%] rounded-full border border-dashed border-ink/40" aria-hidden="true">
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral" />
                <span className="absolute bottom-[14%] left-[6%] h-1.5 w-1.5 rounded-full bg-teal" />
                <span className="absolute right-[2%] top-[28%] h-1 w-1 rounded-full bg-ink" />
              </div>

              <div className="absolute inset-[11%] overflow-hidden rounded-full border-2 border-ink" style={{ backgroundColor: teruma.accent }}>
                <img
                  src={teruma.image}
                  alt="天道輝"
                  className="h-full w-full scale-[1.03] object-cover transition-transform duration-700 hover:scale-110"
                  loading="eager"
                />
                <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
              </div>

              <div className="absolute right-[2%] top-[5%] z-20 flex h-[78px] w-[78px] rotate-12 flex-col items-center justify-center rounded-full border border-ink bg-paper text-center shadow-hard sm:h-[92px] sm:w-[92px]">
                <StarIcon className="h-4 w-4 text-coral" />
                <span className="mt-1 font-mono text-[8px] font-bold uppercase leading-[1.3] tracking-[0.12em]">
                  49
                  <br />
                  IDOLS
                </span>
              </div>

              <Polaroid character={touma} className="-left-2 top-[9%] z-20 hidden sm:block" rotate="-7deg" />
              <Polaroid character={kaoru} className="-bottom-1 left-[8%] z-20 hidden md:block" rotate="5deg" width="w-[120px]" />
              <Polaroid character={hokuto} className="-right-1 top-[34%] z-20 hidden lg:block" rotate="8deg" width="w-[108px]" />
              <Polaroid character={shota} className="bottom-[4%] right-[2%] z-10 sm:right-[6%]" rotate="-4deg" width="w-[96px] sm:w-[108px]" />

              <div className="absolute -bottom-3 left-[4%] z-30 max-w-[252px] -rotate-2 border border-ink bg-ink px-4 py-3 text-paper shadow-[4px_4px_0_#EF563E]">
                <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-paper/55">Five axes / 49 coordinates</p>
                <p className="mt-1 font-serif text-sm leading-5 text-gold">找到离你最近的那一枚坐标。</p>
              </div>

              <div className="absolute -left-4 top-[44%] z-10 hidden -rotate-90 lg:block">
                <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink/45">315 Production · Archive</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/15 bg-paper-deep/40 py-4" aria-label="角色一览">
        <div className="marquee-mask overflow-hidden">
          <div className="animate-marquee-custom flex w-max items-center">
            {[...CHARACTERS, ...CHARACTERS].map((character, index) => (
              <div
                key={`${character.id}-${index}`}
                className="flex w-[116px] shrink-0 items-center gap-2 border-r border-ink/10 px-3"
              >
                <img
                  src={character.image}
                  alt=""
                  className="h-9 w-9 shrink-0 rounded-full border border-ink/20 object-cover grayscale transition-all hover:grayscale-0"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="truncate font-serif text-[10px] font-semibold">{character.name}</p>
                  <p className="truncate font-mono text-[7px] uppercase tracking-[0.1em] text-ink/40">{character.nameRoman}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
