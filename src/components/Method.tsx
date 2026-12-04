import { ArrowUpRightIcon } from './Icons';

const STEPS = [
  {
    index: '01',
    title: '40 题，折叠成 5 个数',
    body: '每个维度 8 题，1–5 计分。反向题先翻转，再取均值并线性映射到 0–100。你的答案最终变成一枚五维坐标。',
    note: 'O / C / E / A / N',
  },
  {
    index: '02',
    title: '49 个角色，各有一枚坐标',
    body: '角色分数以官方 MBTI 为锚点，再按角色性格、台词与关系性做人工校准。它们不是官方设定，是可被讨论的同人解释。',
    note: 'Reference: MBTI → Big Five',
  },
  {
    index: '03',
    title: '量一量，你们隔多远',
    body: '把五维放进同一个欧氏空间，距离越小，说明你们的性格坐标越接近。相似度只是距离的另一种读法。',
    note: 'Euclidean distance',
  },
];

export function Method() {
  return (
    <section id="method" className="relative overflow-hidden bg-ink py-16 text-paper sm:py-24">
      <div className="pointer-events-none absolute inset-0 poster-grid opacity-[0.16]" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="h-px w-8 bg-gold" />
              How It Works / 匹配方法
            </p>
            <h2 className="display mt-5 text-[clamp(2.8rem,5.5vw,5.2rem)] text-paper">
              同频不是缘分。
              <br />
              是<span className="italic text-gold">几何</span>。
            </h2>
          </div>
          <p className="max-w-[500px] text-sm leading-7 text-paper/60 lg:justify-self-end">
            我们不做“谁最像你”的主观判断。每个人、每个角色都只是五维空间里的一个点；匹配，就是找出离你最近的那几个点。
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-paper/25 bg-paper/25 lg:grid-cols-3">
          {STEPS.map((step) => (
            <article key={step.index} className="group bg-ink p-6 transition-colors duration-300 hover:bg-[#211d18] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-paper/35">{step.index}</span>
                <ArrowUpRightIcon className="h-4 w-4 text-gold opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h3 className="mt-8 font-serif text-xl font-semibold text-paper">{step.title}</h3>
              <p className="mt-3 text-[13px] leading-6 text-paper/55">{step.body}</p>
              <p className="mt-6 border-t border-paper/15 pt-3 font-mono text-[8px] uppercase tracking-[0.18em] text-gold/70">
                {step.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
