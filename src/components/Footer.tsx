import type { MouseEvent } from 'react';
import { ArrowRightIcon, StarIcon } from './Icons';

interface FooterProps {
  onStart: () => void;
  onNavigate?: (hash: string) => void;
}

export function Footer({ onStart, onNavigate }: FooterProps) {
  const navigate = (hash: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(hash);
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute inset-0 poster-grid opacity-[0.12]" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-10 border-b border-paper/20 py-14 sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="eyebrow text-gold">One More Coordinate / 再来一次</p>
            <h2 className="display mt-5 text-[clamp(2.7rem,6vw,5.6rem)]">
              下一次，
              <br />
              也许会更<span className="italic text-gold">近</span>。
            </h2>
            <button type="button" onClick={onStart} className="group mt-7 inline-flex items-center gap-3 border border-paper bg-paper px-5 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-gold hover:shadow-[4px_4px_0_#EF563E]">
              开始 3 分钟诊断
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6 font-mono text-[10px] uppercase leading-6 tracking-[0.1em] text-paper/50">
            <div>
              <p className="mb-2 text-paper/30">Index</p>
              <a href="#top" onClick={navigate('#top')} className="block transition-colors hover:text-gold">首页</a>
              <a href="#traits" onClick={navigate('#traits')} className="block transition-colors hover:text-gold">五个坐标</a>
              <a href="#archive" onClick={navigate('#archive')} className="block transition-colors hover:text-gold">角色档案</a>
              <a href="#method" onClick={navigate('#method')} className="block transition-colors hover:text-gold">匹配方法</a>
            </div>
            <div>
              <p className="mb-2 text-paper/30">Data</p>
              <span className="block">49 Characters</span>
              <span className="block">40 Questions</span>
              <span className="block">Big Five Model</span>
              <span className="block">Euclidean Match</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center bg-paper text-ink">
              <StarIcon className="h-3 w-3" />
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">PERSONA / SYNC</span>
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/35">SideM Fan Project</span>
          </div>
          <p className="max-w-[620px] text-[9px] leading-4 text-paper/35">
            本站为非官方同人企划，角色评分与匹配结果仅供娱乐，不代表官方设定。SideM 及相关角色版权归 Bandai Namco / 315 Production 所有。
          </p>
        </div>
      </div>
    </footer>
  );
}
