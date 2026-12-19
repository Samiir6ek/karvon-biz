"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Newspaper } from "lucide-react";
import { Pill } from "@/components/ui/Pill";
import { ZanjiraDivider } from "@/components/UzbekPatterns";
import { track } from "@/lib/analytics/track";

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full overflow-hidden py-16 sm:py-24">
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center">
          <Pill tone="hero">Cambridge A-Level 9609 &amp; IB Business • O‘zbek tilida</Pill>
          <h1 className="font-heading text-3xl font-extrabold leading-tight text-(--color-slate) sm:text-5xl">
            Xalqaro biznes ta’limi — har bir o‘zbek o‘quvchisi uchun.
          </h1>
          <p className="max-w-xl text-base text-(--color-slate)/70 sm:text-lg">
            Cambridge A-Level va IB standartlari asosidagi darslar hamda Oqtepa
            Lavash, Uzum, Korzinka va Apple kabi real kompaniyalar tahlili
            orqali biznes sohasini noldan kashf eting.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/library"
              onClick={() => track("cta_click", { ctaId: "hero_start_lessons" })}
              className="flex items-center justify-center gap-2 rounded-full bg-(--color-teal) px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              Darslarni boshlash <ArrowRight size={16} />
            </Link>
            <a
              href="https://t.me/karvon_biz"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("cta_click", { ctaId: "hero_join_telegram" })}
              className="flex items-center justify-center gap-2 rounded-full border border-[#9E2A2B] bg-white px-6 py-3 text-sm font-semibold text-[#9E2A2B] transition-colors hover:bg-[#9E2A2B]/5"
            >
              Telegram kanalga qo‘shilish <MessageCircle size={16} />
            </a>
          </div>
        </div>
      </section>

      <ZanjiraDivider />

      <section className="w-full bg-(--color-sand) py-24">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <Pill tone="teal" className="mb-6">
            BIZNING MAQSADIMIZ
          </Pill>
          <h2 className="font-heading text-2xl font-extrabold leading-tight text-(--color-slate) sm:text-3xl">
            Biznes va menejment sohasini O‘zbekistonning har bir o‘quvchisi
            uchun ochiq qilish.
          </h2>
          <div className="mx-auto mt-6 flex max-w-2xl flex-col gap-4 text-base text-(--color-slate)/70">
            <p>
              Karvon — qayerda yashashingizdan qat’i nazar, xalqaro darajadagi
              biznes bilimlari va real bozor tahlillarini barcha
              o‘quvchilarga bepul yetkazish uchun yaratilgan ta’lim
              platformasi.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-20">
        <div className="mx-auto max-w-2xl px-4">
          <Link
            href="/stories"
            className="group flex flex-col gap-4 rounded-2xl border border-(--color-hairline) p-6 transition-colors hover:border-(--color-teal)/40 sm:flex-row sm:items-center sm:gap-6 sm:p-8"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-(--color-teal)/10 text-(--color-teal)">
              <Newspaper size={22} />
            </div>
            <div className="flex-1">
              <p className="font-heading text-lg font-bold text-(--color-slate)">
                Hafta Hikoyasi
              </p>
              <p className="mt-1 text-sm text-(--color-slate)/60">
                Har hafta bitta real kompaniyaning qanday qurilgani,
                inqirozlari va biznes modeli haqida chuqur tahlil.
              </p>
            </div>
            <ArrowRight
              size={18}
              className="shrink-0 text-(--color-slate)/40 transition-transform group-hover:translate-x-1 group-hover:text-(--color-teal)"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
