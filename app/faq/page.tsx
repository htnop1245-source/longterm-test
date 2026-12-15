import type { Metadata } from "next";
import ServiceQuiz from "@/components/ServiceQuiz";
import { faqs } from "@/components/faqs";

export const metadata: Metadata = {
  title: "FAQ｜大家最常問的長照問題",
  description: "整理民眾最常詢問的長照問題：如何申請、費用怎麼算、請外籍看護能否使用、失智者資格與照顧者支持。",
};

export default function FaqPage() {
  return (
    <div className="bg-white text-slate-700">
      {/* 標題 */}
      <section className="bg-gradient-to-b from-teal-50 to-white">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          <p className="mb-4 inline-block rounded-full bg-white px-4 py-1 text-sm font-medium text-teal-700 shadow-sm">
            FAQ
          </p>
          <h1 className="text-3xl font-bold leading-tight text-slate-800 md:text-4xl">
            大家最常問的長照問題
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            整理民眾最常詢問的 5 個問題，點選問題即可查看解答。
          </p>
        </div>
      </section>

      {/* 問答列表 */}
      <section className="mx-auto max-w-3xl px-6 pb-16">
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors open:border-teal-200 open:bg-teal-50/40"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-500 font-bold text-white">
                  Q
                </span>
                <span className="flex-1 text-lg font-semibold text-slate-800">{f.q}</span>
                <span className="text-2xl text-teal-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="flex gap-4 px-6 pb-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-600">
                  A
                </span>
                <div className="space-y-3 leading-7 text-slate-600">
                  {f.a.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-slate-400">
          以上內容整理自公開資訊，實際補助與申請規定請以衛生福利部及各縣市政府公告為準。
        </p>

        {/* 延伸行動 */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-teal-500 to-sky-500 px-8 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">還有其他問題嗎？</h2>
          <p className="mt-2 text-teal-50">撥打長照專線 1966，或先用小測驗看看適合的服務</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="tel:1966"
              className="w-full rounded-full bg-white px-8 py-3 font-semibold text-teal-700 transition-colors hover:bg-teal-50 sm:w-auto"
            >
              撥打 1966
            </a>
            <ServiceQuiz className="w-full rounded-full bg-orange-400 px-8 py-3 font-semibold text-white transition-colors hover:bg-orange-500 sm:w-auto" />
          </div>
        </div>
      </section>
    </div>
  );
}
