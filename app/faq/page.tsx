import type { Metadata } from "next";
import ServiceQuiz from "@/components/ServiceQuiz";
import { faqs } from "@/components/faqs";

export const metadata: Metadata = {
  title: "FAQ｜大家最常問的長照問題",
  description: "整理民眾最常詢問的長照問題：如何申請、費用怎麼算、請外籍看護能否使用、失智者資格與照顧者支持。",
};

export default function FaqPage() {
  return (
    <main>
      {/* 標題 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 md:py-16">
          <p className="flex items-center gap-3 text-sm text-clay">
            <span className="h-px w-8 bg-clay/50" />
            常見問題 FAQ
          </p>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-snug text-ink md:text-4xl">
            大家最常問的長照問題
          </h1>
          <p className="mt-3 leading-7">整理民眾最常詢問的 5 個問題，點選問題即可查看解答。</p>
        </div>
      </section>

      {/* 問答列表 */}
      <section className="mx-auto max-w-3xl px-5 py-10 sm:px-6 md:py-14">
        <div className="divide-y divide-dashed divide-line rounded-xl border border-line bg-paper">
          {faqs.map((f, i) => (
            <details key={f.q} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-5 sm:gap-4 sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
                <span className="w-9 shrink-0 font-serif text-lg font-bold leading-7 text-honey-dark">Q{i + 1}</span>
                <span className="flex-1 font-serif text-lg font-bold leading-7 text-ink group-hover:text-clay">
                  {f.q}
                </span>
                <span className="mt-0.5 text-xl leading-6 text-clay transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="flex gap-3 px-5 pb-6 sm:gap-4 sm:px-7 sm:pb-7">
                <span className="w-9 shrink-0 font-serif text-lg font-bold leading-7 text-clay">A</span>
                <div className="space-y-3 leading-8">
                  {f.a.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>

        <p className="mt-5 text-xs leading-5 text-muted">
          以上內容整理自公開資訊，實際補助與申請規定請以衛生福利部及各縣市政府公告為準。
        </p>

        {/* 延伸行動 */}
        <div className="mt-10 rounded-xl bg-clay px-6 py-8 text-cream sm:px-8 md:mt-12">
          <h2 className="font-serif text-2xl font-bold">還有其他問題嗎？</h2>
          <p className="mt-2 text-cream/85">撥打長照專線 1966，或先用小測驗看看適合的服務。</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:1966"
              className="rounded-lg bg-cream px-7 py-3.5 text-center font-medium text-clay-dark transition-colors hover:bg-paper"
            >
              撥打 1966
            </a>
            <ServiceQuiz className="rounded-lg border border-cream/60 px-7 py-3.5 font-medium text-cream transition-colors hover:bg-cream/10" />
          </div>
        </div>
      </section>
    </main>
  );
}
