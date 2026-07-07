"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { QUESTIONS } from "@/lib/questions";
import { computeResult, CONSULT_URL } from "@/lib/result";
import { trackEvent } from "@/lib/analytics";

type Phase = "intro" | "quiz" | "result";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const total = QUESTIONS.length;
  const question = QUESTIONS[step];

  const start = useCallback(() => {
    setAnswers([]);
    setStep(0);
    setSelected(null);
    setPhase("quiz");
    trackEvent("quiz_start");
  }, []);

  const choose = useCallback(
    (index: number, points: number) => {
      if (selected !== null) return;
      setSelected(index);
      window.setTimeout(() => {
        setAnswers((prev) => [...prev, points]);
        setSelected(null);
        if (step + 1 < total) {
          setStep(step + 1);
        } else {
          setPhase("result");
        }
      }, 320);
    },
    [selected, step, total]
  );

  const goBack = useCallback(() => {
    if (selected !== null || step === 0) return;
    setAnswers((prev) => prev.slice(0, -1));
    setStep(step - 1);
  }, [selected, step]);

  const outcome = useMemo(() => {
    if (phase !== "result") return null;
    const totalPoints = answers.reduce((sum, p) => sum + p, 0);
    return computeResult(totalPoints);
  }, [phase, answers]);

  useEffect(() => {
    if (!outcome) return;
    trackEvent("quiz_complete", {
      severity: outcome.result.severity,
      total_points: answers.reduce((sum, p) => sum + p, 0),
    });
    // 結果が確定した1回だけ送信する
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  return (
    <div className="flex min-h-dvh flex-col">
      {/* 上部のアクセントライン */}
      <div className="h-2 w-full shrink-0 bg-gold" />

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 pb-14">
        {phase === "intro" && <Intro onStart={start} />}

        {phase === "quiz" && (
          <>
            <h1 className="animate-fade-in pt-9 text-center text-lg font-bold tracking-wide">
              おばあちゃんの爪チェック 💅
            </h1>

            <div className="mt-6">
              <div className="h-2 w-full overflow-hidden rounded-full bg-pink-line/60">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pink to-pink-deep transition-all duration-500 ease-out"
                  style={{ width: `${Math.max((step / total) * 100, 3)}%` }}
                />
              </div>
              <p className="mt-3 text-center text-sm font-medium text-muted">
                {step + 1} / {total}
              </p>
            </div>

            <section
              key={question.id}
              className="animate-fade-up mt-5 rounded-3xl bg-white p-6 shadow-[0_10px_40px_rgba(240,108,160,0.10)] sm:p-8"
            >
              <p className="text-[13px] font-bold tracking-wider text-pink">
                Q{question.id}
              </p>
              <h2 className="mt-2 text-[19px] font-bold leading-snug sm:text-[21px]">
                {question.title}
              </h2>
              {question.note && (
                <p className="mt-1.5 text-[14px] text-muted">{question.note}</p>
              )}

              <div className="mt-6 flex flex-col gap-3.5">
                {question.options.map((option, i) => {
                  const isSelected = selected === i;
                  return (
                    <button
                      key={option.label}
                      onClick={() => choose(i, option.points)}
                      disabled={selected !== null}
                      className={`group flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-all duration-200 sm:px-5 ${
                        isSelected
                          ? "bg-pink-soft shadow-[inset_0_0_0_2px_var(--color-pink)]"
                          : "bg-pink-soft/70 hover:bg-pink-soft hover:shadow-[inset_0_0_0_2px_var(--color-pink-line)] active:scale-[0.99]"
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-xl transition-shadow ${
                          isSelected
                            ? "shadow-[0_0_0_2px_var(--color-pink)]"
                            : "shadow-[0_0_0_1px_var(--color-pink-line)]"
                        }`}
                      >
                        {option.emoji}
                      </span>
                      <span className="text-[15px] font-bold leading-relaxed">
                        {option.label}
                      </span>
                    </button>
                  );
                })}

                {step > 0 && (
                  <button
                    onClick={goBack}
                    disabled={selected !== null}
                    className="mt-1 w-full rounded-2xl border border-pink-line bg-white px-4 py-3.5 text-center text-[14px] font-bold text-muted transition-colors hover:border-pink/50 hover:text-pink-deep"
                  >
                    ← 前の質問に戻る
                  </button>
                )}
              </div>
            </section>
          </>
        )}

        {phase === "result" && outcome && (
          <Result
            emoji={outcome.result.emoji}
            label={outcome.result.label}
            name={outcome.result.name}
            description={outcome.result.description}
            advice={outcome.result.advice}
            severity={outcome.result.severity}
            ratio={outcome.ratio}
            onRestart={start}
          />
        )}
      </main>

      <footer className="mx-auto w-full max-w-xl px-5 pb-9 text-center">
        <p className="text-[13px] font-medium text-muted">
          介護美容の専門家・あゆみ監修
        </p>
        <p className="mt-1 text-[12px] text-muted/80">
          ※このチェックは医療診断ではありません
        </p>
      </footer>
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="flex flex-1 flex-col items-center justify-center py-12 text-center">
      <span className="animate-pop-in text-6xl">💅</span>

      <h1 className="animate-fade-up delay-75 mt-6 text-[28px] font-extrabold leading-snug tracking-wide sm:text-[32px]">
        おばあちゃんの爪、
        <br />
        <span className="text-pink-hot">大丈夫？</span>
      </h1>

      <p className="animate-fade-up delay-150 mt-4 text-[15px] font-medium text-muted">
        10問でわかる！爪の深刻度チェック
      </p>

      <div className="animate-fade-up delay-225 mt-9 w-full rounded-3xl bg-white p-7 shadow-[0_10px_40px_rgba(240,108,160,0.12)] sm:p-9">
        <p className="text-[15px] leading-[1.9] text-ink/80">
          高齢者の爪トラブルは、放置すると
          <span className="font-bold text-pink-hot">歩行困難や転倒</span>
          のリスクに繋がります。まずは今の状態を確認してみましょう。
        </p>

        <ul className="mx-auto mt-7 flex w-fit flex-col gap-4 text-left">
          <li className="flex items-center gap-3.5">
            <span className="text-xl">⏱️</span>
            <span className="text-[15px]">
              所要時間は約<span className="font-bold">1分</span>
            </span>
          </li>
          <li className="flex items-center gap-3.5">
            <span className="text-xl">🔒</span>
            <span className="text-[15px]">
              ログイン不要・<span className="font-bold">完全無料</span>
            </span>
          </li>
          <li className="flex items-center gap-3.5">
            <span className="text-xl">👩‍⚕️</span>
            <span className="text-[15px]">
              結果に応じて専門家に<span className="font-bold">無料相談</span>
              できます
            </span>
          </li>
        </ul>

        <button
          onClick={onStart}
          className="group mt-8 w-full rounded-2xl bg-gradient-to-r from-[#f79cc1] to-pink-hot px-6 py-4.5 text-[17px] font-bold tracking-wide text-white shadow-[0_10px_28px_rgba(244,64,127,0.32)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(244,64,127,0.4)] active:translate-y-0 active:scale-[0.98]"
        >
          チェックをはじめる{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </section>
  );
}

const SEVERITY_STEPS = ["low", "mid", "high"] as const;
const SEVERITY_LABELS = { low: "安心", mid: "注意", high: "相談" } as const;

function Result({
  emoji,
  label,
  name,
  description,
  advice,
  severity,
  ratio,
  onRestart,
}: {
  emoji: string;
  label: string;
  name: string;
  description: string;
  advice: { emoji: string; text: string }[];
  severity: "low" | "mid" | "high";
  ratio: number;
  onRestart: () => void;
}) {
  return (
    <section className="flex flex-1 flex-col pt-9">
      <h1 className="animate-fade-in text-center text-lg font-bold tracking-wide">
        おばあちゃんの爪チェック 💅
      </h1>
      <p className="animate-fade-up mt-6 text-center text-[13px] font-bold tracking-[0.2em] text-pink">
        RESULT
      </p>

      <div className="animate-fade-up delay-75 mt-4 rounded-3xl bg-white p-7 shadow-[0_10px_40px_rgba(240,108,160,0.12)] sm:p-9">
        <div className="flex flex-col items-center text-center">
          <span className="animate-pop-in delay-150 text-6xl">{emoji}</span>
          <span className="mt-5 inline-flex items-center rounded-full bg-pink-soft px-4 py-1.5 text-[13px] font-bold text-pink-deep">
            {label}
          </span>
          <h2 className="mt-3.5 text-[24px] font-extrabold leading-snug tracking-wide sm:text-[26px]">
            {name}
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-[1.9] text-ink/80">
            {description}
          </p>
        </div>

        {/* 深刻度メーター */}
        <div className="mt-8">
          <div className="h-3 w-full overflow-hidden rounded-full bg-pink-line/50">
            <div
              className="animate-grow-bar h-full rounded-full bg-gradient-to-r from-[#f9b8d2] via-pink to-pink-hot"
              style={{ width: `${Math.max(ratio * 100, 6)}%` }}
            />
          </div>
          <div className="mt-2.5 flex justify-between px-0.5">
            {SEVERITY_STEPS.map((s) => (
              <span
                key={s}
                className={`text-[13px] font-bold ${
                  s === severity ? "text-pink-deep" : "text-muted/60"
                }`}
              >
                {SEVERITY_LABELS[s]}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-pink-soft/60 p-5 sm:p-6">
          <h3 className="text-[14px] font-bold text-pink-deep">
            今日からできるケア
          </h3>
          <ul className="mt-4 flex flex-col gap-3.5">
            {advice.map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <span className="mt-0.5 text-lg leading-none">
                  {item.emoji}
                </span>
                <span className="text-[14.5px] leading-relaxed text-ink/85">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={CONSULT_URL}
          onClick={() => trackEvent("consult_click", { severity })}
          className="group mt-7 block w-full rounded-2xl bg-gradient-to-r from-[#f79cc1] to-pink-hot px-6 py-4.5 text-center text-[16px] font-bold tracking-wide text-white shadow-[0_10px_28px_rgba(244,64,127,0.32)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(244,64,127,0.4)] active:translate-y-0 active:scale-[0.98]"
        >
          専門家に無料相談する{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>

        <button
          onClick={onRestart}
          className="mt-3.5 w-full rounded-2xl border border-pink-line bg-white px-6 py-4 text-center text-[14px] font-bold text-muted transition-colors hover:border-pink/50 hover:text-pink-deep"
        >
          もう一度チェックする
        </button>
      </div>
    </section>
  );
}
