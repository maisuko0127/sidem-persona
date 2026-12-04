import { ArrowRightIcon, StarIcon } from './Icons';

interface HeaderProps {
  onStart: () => void;
}

export function Header({ onStart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/85 backdrop-blur-md">
      <div className="container-x flex h-[68px] items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3" aria-label="SideM Persona Sync 首页">
          <span className="flex h-9 w-9 items-center justify-center bg-ink text-paper">
            <StarIcon className="h-4 w-4" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-semibold tracking-tight">PERSONA / SYNC</span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.22em] text-ink/55">
              SideM 同频诊断
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="主导航">
          <a href="#traits" className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/65 transition-colors hover:text-coral">
            五个坐标
          </a>
          <a href="#archive" className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/65 transition-colors hover:text-coral">
            49 档案
          </a>
          <a href="#method" className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/65 transition-colors hover:text-coral">
            匹配方法
          </a>
        </nav>

        <button type="button" onClick={onStart} className="btn-primary !px-4 !py-2.5 text-xs sm:!px-5">
          <span>开始诊断</span>
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
