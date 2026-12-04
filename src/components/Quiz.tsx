import { useEffect, useMemo, useState } from 'react';
import { LIKERT, QUESTIONS } from '../data/questions';
import { TRAIT_MAP } from '../data/traits';
import type { Answers, Question } from '../types';
import { ArrowRightIcon, ChevronLeftIcon, CloseIcon, SparkleIcon } from './Icons';

interface QuizProps {
  answers: Answers;
  onChange: (id: string, value: number) => void;
  onSubmit: () => void;
  onExit: () => void;
}

const PAGE_SIZE = 5;

export function Quiz({ answers, onChange, onSubmit, onExit }: QuizProps) {
  const pages = useMemo(() => {
    const chunks: Question[][] = [];
    for (let index = 0; index < QUESTIONS.length; index += PAGE_SIZE) {
      chunks.push(QUESTIONS.slice(index, index + PAGE_SIZE));
    }
    return chunks;
  }, []);

  const [page, setPage] = useState(0);
  const current = pages[page];
  const answeredCount = QUESTIONS.filter((question) => answers[question.id]).length;
  const pageAnswered = current.filter((question) => answers[question.id]).length;
  const isLast = page === pages.length - 1;
  const progress = Math.round((answeredCount / QUESTIONS.length) * 100);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  return (
    <div className="min-h-screen bg-paper">
      <div className="sticky top-0 z-40 border-b border-ink/15 bg-paper/90 backdrop-blur-md">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <button type="button" onClick={onExit} className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 transition-colors hover:text-ink">
            <CloseIcon className="h-3.5 w-3.5" />
            退出诊断
          </button>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40 sm:block">
              Big Five · Self Report
            </span>
            <span className="border border-ink/20 px-2 py-1 font-mono text-[10px] tabular-nums">
              {String(answeredCount).padStart(2, '0')} / 40
            </span>
          </div>
        </div>
        <div className="h-[3px] w-full bg-ink/10">
          <div className="h-full bg-coral transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <main className="container-x py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[0.66fr_1.34fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-coral">Questionnaire / 诊断进行中</p>
            <div className="mt-5 flex items-end gap-3">
              <span className="display text-[5.4rem] leading-none">{String(page + 1).padStart(2, '0')}</span>
              <span className="mb-2 font-mono text-sm text-ink/35">/ {String(pages.length).padStart(2, '0')}</span>
            </div>
            <p className="mt-4 max-w-[260px] text-sm leading-7 text-ink/60">
              别过度分析，凭第一直觉作答。
              <br />
              没有正确答案，只有你的坐标。
            </p>

            <div className="mt-8 hidden grid-cols-2 gap-x-4 gap-y-3 border-t border-ink/20 pt-5 sm:grid">
              {Object.entries(TRAIT_MAP).map(([key, trait], index) => (
                <div key={key} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: trait.color }} />
                  <span className="font-serif text-[11px] text-ink/60">
                    {String(index + 1).padStart(2, '0')} {trait.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35 sm:flex">
              <SparkleIcon className="h-3 w-3 text-gold" />
              40 题 · 约 3 分钟
            </div>
          </aside>

          <div>
            {page === 0 && (
              <div className="mb-6 border-l-2 border-teal bg-teal/[0.06] px-4 py-3 text-xs leading-6 text-ink/65 sm:px-5">
                以下描述的是「一般的你」，不是「此刻的你」。请按过去一年的整体状态作答。
              </div>
            )}

            <div className="space-y-4 sm:space-y-5">
              {current.map((question, index) => {
                const number = page * PAGE_SIZE + index + 1;
                const selected = answers[question.id];
                const trait = TRAIT_MAP[question.trait];
                return (
                  <fieldset
                    key={question.id}
                    className="border border-ink/15 bg-paper-deep/30 p-4 sm:p-5"
                  >
                    <legend className="sr-only">{question.text}</legend>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-[10px] tabular-nums text-ink/35">
                        {String(number).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-[15px] font-medium leading-6 sm:text-base sm:leading-7">{question.text}</p>
                        <p className="mt-1 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-ink/35">
                          <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: trait.color }} />
                          {trait.label} · {question.facet}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2">
                      {LIKERT.map((option) => {
                        const active = selected === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => onChange(question.id, option.value)}
                            data-selected={active}
                            className="quiz-option group !flex-col !items-center !gap-1.5 !px-1 !py-2.5 text-center sm:!flex-row sm:!gap-2 sm:!px-3"
                            aria-pressed={active}
                          >
                            <span className="option-index !h-6 !w-6 !border-0 !text-[10px] sm:!h-7 sm:!w-7">{option.value}</span>
                            <span className="text-[9px] leading-tight sm:text-[10px]">{option.short}</span>
                            <span className="option-dot ml-auto hidden sm:block" />
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                );
              })}
            </div>

            <div className="mt-7 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setPage((value) => Math.max(0, value - 1))}
                disabled={page === 0}
                className="btn-ghost !px-4 !py-3 text-xs disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeftIcon className="h-4 w-4" />
                上一组
              </button>

              <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35 sm:block">
                凭直觉选择，不必反复斟酌
              </span>

              {isLast ? (
                <button
                  type="button"
                  onClick={onSubmit}
                  disabled={answeredCount < QUESTIONS.length}
                  className="btn-primary group !px-5 !py-3 text-xs disabled:cursor-not-allowed disabled:opacity-40"
                >
                  生成诊断
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.min(pages.length - 1, value + 1))}
                  disabled={pageAnswered < current.length}
                  className="btn-primary group !px-5 !py-3 text-xs disabled:cursor-not-allowed disabled:opacity-40"
                >
                  下一组
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              )}
            </div>

            <p className="mt-3 text-right text-[10px] text-ink/35">
              {isLast
                ? answeredCount < QUESTIONS.length
                  ? `还有 ${QUESTIONS.length - answeredCount} 题未作答`
                  : '全部完成，可以生成诊断'
                : `本组还剩 ${current.length - pageAnswered} 题`}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
