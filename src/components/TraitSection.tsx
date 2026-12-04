import { TRAITS } from '../data/traits';
import { QuoteIcon, StarIcon } from './Icons';

export function TraitSection() {
  return (
    <section id="traits" className="relative border-b border-ink/15 py-16 sm:py-24">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-coral">
              <span className="h-px w-8 bg-coral" />
              The Five Axes / 五维坐标
            </p>
            <h2 className="display mt-5 text-[clamp(2.8rem,5.5vw,5.2rem)]">
              不是标签，
              <br />
              是五个<span className="italic text-coral">坐标</span>。
            </h2>
          </div>
          <div className="max-w-[520px] lg:justify-self-end">
            <p className="text-sm leading-7 text-ink/65 sm:text-[15px] sm:leading-8">
              大五人格（Big Five）不把人塞进十六个格子，而是用五个连续维度描述你。
              每个维度都有两端，没有哪一端更“好”。我们只是记录你此刻的位置，再寻找与你坐标相近的角色。
            </p>
            <p className="mt-4 flex items-start gap-2 font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-ink/40">
              <StarIcon className="mt-0.5 h-3 w-3 shrink-0 text-gold" />
              No type is better than another. Only different coordinates.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-px border border-ink/20 bg-ink/20 sm:grid-cols-2 lg:grid-cols-5">
          {TRAITS.map((trait) => (
            <article
              key={trait.key}
              className="group relative flex min-h-[320px] flex-col bg-paper p-5 transition-colors duration-300 hover:bg-white sm:p-6 lg:min-h-[380px]"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-ink/35">{trait.index}</span>
                <span
                  className="h-3 w-3 rounded-full transition-transform duration-300 group-hover:scale-150"
                  style={{ backgroundColor: trait.color }}
                />
              </div>

              <h3 className="mt-8 font-serif text-2xl font-semibold tracking-tight">{trait.label}</h3>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">
                {trait.en} — {trait.short}
              </p>

              <div className="mt-5 flex-1">
                <p className="text-[13px] leading-6 text-ink/65">{trait.high}</p>
                <div className="my-4 flex items-center gap-2">
                  <span className="h-px flex-1 bg-ink/15" />
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink/35">vs.</span>
                  <span className="h-px flex-1 bg-ink/15" />
                </div>
                <p className="text-[13px] leading-6 text-ink/45">{trait.low}</p>
              </div>

              <div className="mt-6 border-t border-ink/10 pt-4">
                <QuoteIcon className="h-3.5 w-3.5 opacity-25" style={{ color: trait.color }} />
                <p className="mt-2 font-serif text-[11px] leading-5 text-ink/55">{trait.sample}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35 sm:flex-row">
          <span>* 神经质在本站被理解为「情绪敏感度」，不是病理标签。</span>
          <span>Scale 0—100 / Self-report</span>
        </div>
      </div>
    </section>
  );
}
