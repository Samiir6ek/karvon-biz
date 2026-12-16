"use client";

import { useState } from "react";
import Link from "next/link";
import { X, Copy, Pencil, ArrowRight } from "lucide-react";

const STORAGE_KEY = "karvon_weekly_case_1";

export function WeeklyCaseModal({
  onClose,
  onSaved,
}: {
  onClose: () => void;
  onSaved: () => void;
}) {
  const [savedAnswer, setSavedAnswer] = useState(() => {
    if (typeof window === "undefined") return "";
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  });
  const [draft, setDraft] = useState(savedAnswer);
  const [step, setStep] = useState<"write" | "compare">(
    savedAnswer ? "compare" : "write"
  );
  const [copied, setCopied] = useState(false);

  function handleSubmit() {
    window.localStorage.setItem(STORAGE_KEY, draft);
    setSavedAnswer(draft);
    setStep("compare");
    onSaved();
  }

  function handleEdit() {
    setDraft(savedAnswer);
    setStep("write");
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(savedAnswer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-y-auto rounded-2xl bg-(--color-sand) p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-heading font-bold text-(--color-slate)">
            Haftalik Keys
          </h3>
          <button onClick={onClose} aria-label="Yopish">
            <X size={20} className="text-(--color-slate)/50" />
          </button>
        </div>

        <div className="mb-4 rounded-2xl bg-white p-4">
          <p className="font-heading text-base font-bold text-(--color-slate)">
            Toshkentdagi mahalliy kitob do‘koni Uzum Market bilan qanday
            raqobatlasha oladi?
          </p>
        </div>

        {step === "write" ? (
          <div className="flex flex-col gap-3">
            <textarea
              rows={4}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Masalan: Kitob do‘koni narx bo‘yicha Uzum bilan urishmasdan, haftalik kitobxonlar klubi va tor yo‘nalishdagi noyob kitoblarga e’tibor qaratishi kerak..."
              className="w-full rounded-xl border border-(--color-hairline) bg-white p-4 text-sm text-(--color-slate) outline-none focus:border-(--color-teal)"
            />
            <button
              onClick={handleSubmit}
              disabled={draft.trim().length < 30}
              className="flex items-center justify-center gap-2 rounded-full bg-(--color-teal) px-5 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-40"
            >
              Tahlilni ko‘rish <ArrowRight size={15} />
            </button>
            <p className="text-center text-xs text-(--color-slate)/40">
              {draft.trim().length}/30 ta belgi
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border border-(--color-hairline) bg-white p-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-(--color-slate)/40">
                  Sizning strategiyangiz
                </p>
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-1 text-xs font-semibold text-(--color-teal)"
                >
                  <Pencil size={12} /> Tahrirlash
                </button>
              </div>
              <p className="whitespace-pre-wrap text-sm text-(--color-slate)/80">
                {savedAnswer}
              </p>
            </div>

            <div className="rounded-xl border border-(--color-teal)/30 bg-(--color-teal)/5 p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-(--color-teal)">
                Karvon Ekspert Tahlili (Cambridge &amp; Porter Strategiyasi)
              </p>
              <div className="flex flex-col gap-3 text-sm text-(--color-slate)/80">
                <p>
                  <span className="font-semibold text-(--color-slate)">
                    1. Narx urushiga kirmang (Cost Leadership xatosi):
                  </span>{" "}
                  Uzum Market ombor va logistika ko‘lami (Economies of Scale)
                  tufayli har doim arzonroq sota oladi — oddiy kitoblarda
                  chegirma qilish kichik do‘konni bankrot qiladi.
                </p>
                <p>
                  <span className="font-semibold text-(--color-slate)">
                    2. Tor yo‘nalishni tanlang (Porter&apos;s Focus / Niche —{" "}
                    <Link
                      href="/bekat-5/five-forces-swot"
                      className="underline hover:text-(--color-teal)"
                    >
                      5.1-dars
                    </Link>
                    ):
                  </span>{" "}
                  Hamma kitobni emas, masalan, faqat ingliz tilidagi
                  biznes/IT kitoblari yoki noyob kolleksiya nashrlariga
                  ixtisoslashing.
                </p>
                <p>
                  <span className="font-semibold text-(--color-slate)">
                    3. Tajriba va jamoa qo‘shing (Added Value —{" "}
                    <Link
                      href="/bekat-1/added-value"
                      className="underline hover:text-(--color-teal)"
                    >
                      1.1-dars
                    </Link>
                    ):
                  </span>{" "}
                  Do‘konni shunchaki savdo nuqtasi emas, mualliflar
                  uchrashuvi, kofe va haftalik kitobxonlar klubi maskaniga
                  aylantiring — buni internet orqali yetkazib berib
                  bo‘lmaydi.
                </p>
              </div>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 self-center text-xs font-semibold text-(--color-slate)/50 hover:text-(--color-slate)"
            >
              <Copy size={13} /> {copied ? "Nusxalandi!" : "Javobimni nusxalash"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
