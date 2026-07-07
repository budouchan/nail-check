"use client";

import { useCallback, useMemo, useState } from "react";
import {
  CATEGORY_LABELS,
  computeResult,
  QUESTIONS,
  type Category,
} from "@/lib/quiz";

type Phase = "intro" | "quiz" | "result";

const LETTERS = ["A", "B", "C", "D"] as const;

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Category[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const total = QUESTIONS.length;
  const question = QUESTIONS[step];

  const start = useCallback(() => {
    setAnswers([]);
    setStep(0);
    setSelected(null);
    setPhase("quiz");
  }, []);

  const choose = useCallback(
    (index: number, category: Category) => {
      if (selected !== null) return;
      setSelected(index);
      window.setTimeout(() => {
        const next = [...answers, category];
        setAnswers(next);
        setSelected(null);
        if (step + 1 < total) {
          setStep(step + 1);
        } else {
          setPhase("result");
        }
      }, 350);
    },
    [answers, selected, step, total]
  );

  const goBack = useCallback(() => {
    if (selected !== null) return;
    if (step === 0) {
      setPhase("intro");
      return;
    }
    setAnswers(answers.slice(0, -1));
    setStep(step - 1);
  }, [answers, selected, step]);

  const outcome = useMemo(
    () => (phase === "result" ? computeResult(answers) : null),
    [phase, answers]
  );

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <BackgroundGlow />

      <header className="relative z-10 mx-auto flex w-full max-w-2xl items-center justify-between px-6 py-6">
        <button
          onClick={() => setPhase("intro")}
          className="flex items-center gap-2.5 transition-opacity hover:opacity-70"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-[13px] font-semibold text-white">
            N
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            Nail Check
          </span>
        </button>
        <span className="text-xs font-medium tracking-wide text-stone-400">
          爪の健康セルフチェック
        </span>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 pb-16">
        {phase === "intro" && <Intro onStart={start} />}

        {phase === "quiz" && (
          <section key={question.id} className="flex flex-1 flex-col pt-4">
            <Progress current={step} total={total} />

            <div className="animate-fade-up mt-10">
              <p className="text-[13px] font-semibold tracking-widest text-accent">
                Q{step + 1}
                <span className="ml-1.5 text-stone-300">/ {total}</span>
              </p>
              <h2 className="mt-3 text-[26px] font-bold leading-snug tracking-tight sm:text-[30px]">
                {question.title}
              </h2>
              {question.subtitle && (
                <p className="mt-2 text-[15px] leading-relaxed text-stone-500">
                  {question.subtitle}
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              {question.options.map((option, i) => {
                const isSelected = selected === i;
                return (
                  <button
                    key={option.label}
                    onClick={() => choose(i, option.category)}
                    disabled={selected !== null}
                    className={`animate-fade-up group flex w-full items-center gap-4 rounded-2xl border bg-white p-4 text-left transition-all duration-200 sm:p-5 ${
                      i === 0
                        ? "delay-75"
                        : i === 1
                          ? "delay-150"
                          : i === 2
                            ? "delay-225"
                            : "delay-300"
                    } ${
                      isSelected
                        ? "border-accent shadow-[0_0_0_3px_var(--color-accent-soft)]"
                        : "border-stone-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-stone-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] active:scale-[0.99]"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[13px] font-semibold transition-colors ${
                        isSelected
                          ? "bg-accent text-white"
                          : "bg-stone-100 text-stone-500 group-hover:bg-accent-soft group-hover:text-accent-deep"
                      }`}
                    >
                      {LETTERS[i]}
                    </span>
                    <span className="text-[15px] font-medium leading-relaxed sm:text-base">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                onClick={goBack}
                className="text-sm font-medium text-stone-400 transition-colors hover:text-stone-600"
              >
                ← {step === 0 ? "最初に戻る" : "前の質問に戻る"}
              </button>
            </div>
          </section>
        )}

        {phase === "result" && outcome && (
          <Result
            name={outcome.result.name}
            tagline={outcome.result.tagline}
            description={outcome.result.description}
            advice={outcome.result.advice}
            counts={outcome.counts}
            score={outcome.score}
            onRestart={start}
          />
        )}
      </main>

      <footer className="relative z-10 mx-auto w-full max-w-2xl px-6 pb-8">
        <p className="text-center text-xs text-stone-400">
          ※ 本診断はセルフケアの目安です。気になる症状が続く場合は皮膚科へご相談ください。
        </p>
      </footer>
    </div>
  );
}

function BackgroundGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(183,110,121,0.10),transparent)]" />
      <div className="absolute bottom-0 right-[-160px] h-[360px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(120,113,108,0.07),transparent)]" />
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="flex flex-1 flex-col items-center justify-center py-14 text-center">
      <span className="animate-fade-up inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-500 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        無料・登録不要のセルフ診断
      </span>

      <h1 className="animate-fade-up delay-75 mt-7 text-[40px] font-bold leading-[1.15] tracking-tight sm:text-[52px]">
        あなたの爪、
        <br />
        いま何点？
      </h1>

      <p className="animate-fade-up delay-150 mt-6 max-w-md text-[15px] leading-[1.9] text-stone-500 sm:text-base">
        爪は、体と暮らしのコンディションを映す小さな鏡。
        5つの質問に答えるだけで、いまの爪の健康状態と、
        あなたにぴったりのケア方法がわかります。
      </p>

      <button
        onClick={onStart}
        className="animate-fade-up delay-225 group mt-10 inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(28,25,23,0.18)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(28,25,23,0.24)] active:translate-y-0 active:scale-[0.98]"
      >
        診断をはじめる
        <span className="transition-transform group-hover:translate-x-0.5">→</span>
      </button>

      <div className="animate-fade-up delay-300 mt-9 flex items-center gap-6 text-[13px] text-stone-400">
        <span>全5問</span>
        <span className="h-3 w-px bg-stone-200" />
        <span>所要時間 約1分</span>
        <span className="h-3 w-px bg-stone-200" />
        <span>結果はその場で表示</span>
      </div>
    </section>
  );
}

function Progress({ current, total }: { current: number; total: number }) {
  return (
    <div className="pt-2">
      <div className="h-1 w-full overflow-hidden rounded-full bg-stone-200/70">
        <div
          className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

function Result({
  name,
  tagline,
  description,
  advice,
  counts,
  score,
  onRestart,
}: {
  name: string;
  tagline: string;
  description: string;
  advice: string[];
  counts: Record<Category, number>;
  score: number;
  onRestart: () => void;
}) {
  const maxCount = Math.max(...Object.values(counts), 1);

  return (
    <section className="flex flex-1 flex-col pt-6">
      <p className="animate-fade-up text-center text-[13px] font-semibold tracking-widest text-stone-400">
        RESULT
      </p>

      <div className="animate-fade-up delay-75 mt-6 rounded-3xl border border-stone-200/80 bg-white p-8 shadow-[0_4px_24px_rgba(0,0,0,0.05)] sm:p-10">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-baseline gap-1">
            <span className="text-[64px] font-bold leading-none tracking-tight text-accent">
              {score}
            </span>
            <span className="text-lg font-semibold text-stone-400">
              /100
            </span>
          </div>
          <p className="mt-1.5 text-xs font-medium tracking-wide text-stone-400">
            爪の健康スコア
          </p>

          <h2 className="mt-6 text-[26px] font-bold tracking-tight sm:text-[30px]">
            {name}
          </h2>
          <p className="mt-2 text-[15px] font-medium text-accent-deep">
            {tagline}
          </p>
          <p className="mt-5 max-w-lg text-[15px] leading-[1.9] text-stone-600">
            {description}
          </p>
        </div>

        <div className="mt-9 border-t border-stone-100 pt-8">
          <h3 className="text-sm font-semibold tracking-wide text-stone-400">
            おすすめのケア
          </h3>
          <ul className="mt-4 flex flex-col gap-3.5">
            {advice.map((item, i) => (
              <li key={item} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[12px] font-bold text-accent-deep">
                  {i + 1}
                </span>
                <span className="text-[15px] leading-relaxed text-stone-700">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-9 border-t border-stone-100 pt-8">
          <h3 className="text-sm font-semibold tracking-wide text-stone-400">
            回答の傾向
          </h3>
          <div className="mt-4 flex flex-col gap-3">
            {(Object.keys(counts) as Category[]).map((cat) => (
              <div key={cat} className="flex items-center gap-3">
                <span className="w-20 shrink-0 text-[13px] font-medium text-stone-500">
                  {CATEGORY_LABELS[cat]}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100">
                  <div
                    className="animate-grow-bar h-full rounded-full bg-accent/80"
                    style={{ width: `${(counts[cat] / maxCount) * 100}%` }}
                  />
                </div>
                <span className="w-6 text-right text-[13px] font-semibold text-stone-400">
                  {counts[cat]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="animate-fade-up delay-150 mt-8 flex justify-center">
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-7 py-3.5 text-sm font-semibold text-stone-700 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all hover:border-stone-400 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] active:scale-[0.98]"
        >
          もう一度診断する
        </button>
      </div>
    </section>
  );
}
