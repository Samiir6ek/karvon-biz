"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { markQuizPassed } from "@/lib/progress";
import type { Quiz } from "@/data/quizzes";
import { useLanguage } from "@/lib/i18n";

const PASS_THRESHOLD = 4;

export function BekatQuiz({
  quiz,
  onPassed,
}: {
  quiz: Quiz;
  onPassed: (score: number) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const { language, t } = useLanguage();

  const translated = language !== "uz" ? quiz.translations?.[language] : undefined;
  const title = translated?.title ?? quiz.title;
  const questions = quiz.questions.map((q, i) => ({
    ...q,
    prompt: translated?.questions[i]?.prompt ?? q.prompt,
    options: translated?.questions[i]?.options ?? q.options,
    explanation: translated?.questions[i]?.explanation ?? q.explanation,
  }));
  const question = questions[step];
  const total = questions.length;

  function handleSelect(optionIndex: number) {
    if (selected !== null) return;
    setSelected(optionIndex);
  }

  function handleNext() {
    if (selected === null) return;
    const nextAnswers = [...answers, selected];
    setAnswers(nextAnswers);
    setSelected(null);

    if (step + 1 < total) {
      setStep(step + 1);
    } else {
      setFinished(true);
      const score = nextAnswers.filter(
        (a, i) => a === questions[i].correctIndex
      ).length;
      if (score >= PASS_THRESHOLD) {
        markQuizPassed(quiz.trackId, score);
      }
    }
  }

  function handleRetry() {
    setStep(0);
    setAnswers([]);
    setSelected(null);
    setFinished(false);
  }

  if (finished) {
    const score = answers.filter(
      (a, i) => a === questions[i].correctIndex
    ).length;
    const passed = score >= PASS_THRESHOLD;

    return (
      <div className="flex flex-col gap-5 rounded-2xl border border-(--color-hairline) bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-(--color-slate)">{title}</h3>
          <span className="rounded-full bg-(--color-amber)/10 px-3 py-1 font-numeric text-sm font-bold text-(--color-amber)">
            {score}/{total}
          </span>
        </div>

        {passed ? (
          <div className="flex flex-col gap-3 rounded-xl bg-(--color-teal)/10 p-4 text-sm text-(--color-teal)">
            <p className="font-semibold">{t.quiz.passedTitle}</p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onPassed(score)}
                className="flex w-fit items-center gap-2 rounded-full bg-(--color-teal) px-4 py-2 text-sm font-semibold text-white"
              >
                <CheckCircle2 size={15} /> {t.quiz.viewCertificate}
              </button>
              <button
                onClick={handleRetry}
                className="flex w-fit items-center gap-2 rounded-full border border-(--color-hairline) bg-white px-4 py-2 text-sm font-semibold text-(--color-slate)"
              >
                <RotateCcw size={15} /> {t.quiz.retakeQuiz}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold text-(--color-slate)/80">
              {PASS_THRESHOLD}/{total} {t.quiz.failedPrefix}
            </p>
            <div className="flex flex-col gap-3">
              {questions.map((q, i) =>
                answers[i] !== q.correctIndex ? (
                  <div
                    key={i}
                    className="rounded-xl bg-(--color-slate)/5 p-3 text-sm"
                  >
                    <p className="font-semibold text-(--color-slate)">{q.prompt}</p>
                    <p className="mt-1 text-(--color-slate)/70">{q.explanation}</p>
                  </div>
                ) : null
              )}
            </div>
            <button
              onClick={handleRetry}
              className="flex w-fit items-center gap-2 rounded-full bg-(--color-teal) px-4 py-2 text-sm font-semibold text-white"
            >
              <RotateCcw size={15} /> {t.quiz.retry}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-(--color-hairline) bg-white p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-(--color-slate)">{title}</h3>
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full ${
                i <= step ? "bg-(--color-teal)" : "bg-(--color-hairline)"
              }`}
            />
          ))}
        </div>
      </div>
      <p className="font-numeric text-xs font-semibold text-(--color-slate)/50">
        {step + 1}/{total}
      </p>

      <p className="font-heading font-semibold text-(--color-slate)">{question.prompt}</p>

      <div className="flex flex-col gap-2">
        {question.options.map((option, i) => {
          const isCorrect = i === question.correctIndex;
          const isSelected = i === selected;
          let style =
            "border-(--color-hairline) bg-white text-(--color-slate) hover:border-(--color-teal)/40";
          if (selected !== null) {
            if (isCorrect) {
              style = "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)";
            } else if (isSelected) {
              style = "border-red-300 bg-red-50 text-red-600";
            } else {
              style = "border-(--color-hairline) bg-white text-(--color-slate)/50";
            }
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={selected !== null}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${style}`}
            >
              {option}
              {selected !== null && isCorrect && <CheckCircle2 size={16} />}
              {selected !== null && isSelected && !isCorrect && (
                <XCircle size={16} className="text-red-500" />
              )}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="flex flex-col gap-3">
          <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
            {question.explanation}
          </p>
          <button
            onClick={handleNext}
            className="flex w-fit items-center gap-2 rounded-full bg-(--color-teal) px-4 py-2 text-sm font-semibold text-white"
          >
            {step + 1 < total ? t.quiz.nextQuestion : t.quiz.seeResult}
          </button>
        </div>
      )}
    </div>
  );
}
