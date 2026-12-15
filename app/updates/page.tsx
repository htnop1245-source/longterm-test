import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "3.0 新制｜分階段上路的新措施",
  description: "整理長期照顧十年計畫 3.0 分階段實施的服務調整與上路時間。",
};

const updates = [
  {
    date: "2025 年 9 月 1 日起",
    items: [
      "聘僱外籍看護工的家庭也能使用社區式服務",
      "擴大社區交通接送的範圍與額度",
      "提高營養照護的次數與額度",
      "調整居家喘息服務內容",
    ],
  },
  {
    date: "2026 年 1 月 1 日起",
    items: [
      "長照十年計畫 3.0 正式上路（2026–2035）",
      "給付對象擴大納入全年齡失智且失能者",
      "納入符合急性後期整合照護計畫收案條件者",
    ],
  },
  {
    date: "2026 年 7 月 1 日起",
    items: [
      "新增智慧科技輔具租賃額度，每 3 年 6 萬元",
      "可租賃移位、移動、沐浴排泄、居家照顧床、安全看視等 5 大類輔具",
    ],
  },
];

export default function UpdatesPage() {
  return (
    <main>
      {/* 標題 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 md:py-16">
          <p className="flex items-center gap-3 text-sm text-clay">
            <span className="h-px w-8 bg-clay/50" />
            3.0 新制
          </p>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-snug text-ink md:text-4xl">
            分階段上路的新措施
          </h1>
          <p className="mt-3 leading-7">長照 3.0 的服務調整分階段實施，以下整理目前公布的重點。</p>
        </div>
      </section>

      {/* 時間軸 */}
      <section className="mx-auto max-w-3xl px-5 py-10 sm:px-6 md:py-14">
        <ol className="relative ml-2 border-l-2 border-dashed border-clay/30">
          {updates.map((u) => (
            <li key={u.date} className="mb-9 ml-6 last:mb-0 sm:mb-11 sm:ml-8">
              <span className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-[3px] border-cream bg-clay" />
              <h2 className="font-serif text-xl font-bold text-ink">{u.date}</h2>
              <ul className="mt-3 divide-y divide-dashed divide-line rounded-xl border border-line bg-paper px-4 sm:px-5">
                {u.items.map((item) => (
                  <li key={item} className="flex gap-3 py-3 leading-7">
                    <svg className="mt-1.5 h-4 w-4 shrink-0 text-sage" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M4 10.5l4 4 8-9" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-xs leading-5 text-muted">
          以上內容整理自衛生福利部公告與新聞報導，實際實施內容請以衛生福利部公告為準。
        </p>

        <Link
          href="/#services"
          className="mt-6 inline-block font-medium text-clay underline decoration-clay/30 decoration-2 underline-offset-[6px] hover:decoration-clay"
        >
          ← 回首頁查看服務項目
        </Link>
      </section>
    </main>
  );
}
