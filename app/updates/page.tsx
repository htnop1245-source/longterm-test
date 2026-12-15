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
    <div className="bg-white text-slate-700">
      {/* 標題 */}
      <section className="bg-gradient-to-b from-teal-50 to-white">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          <p className="mb-4 inline-block rounded-full bg-white px-4 py-1 text-sm font-medium text-teal-700 shadow-sm">
            3.0 新制
          </p>
          <h1 className="text-3xl font-bold leading-tight text-slate-800 md:text-4xl">
            分階段上路的新措施
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            長照 3.0 的服務調整分階段實施，以下整理目前公布的重點。
          </p>
        </div>
      </section>

      {/* 時間軸 */}
      <section className="mx-auto max-w-3xl px-6 pb-16">
        <ol className="relative ml-2 border-l-2 border-teal-100">
          {updates.map((u) => (
            <li key={u.date} className="mb-10 ml-8 last:mb-0">
              <span className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-4 border-white bg-teal-500 shadow" />
              <h2 className="text-lg font-semibold text-teal-700">{u.date}</h2>
              <ul className="mt-3 space-y-2 rounded-2xl border border-slate-100 bg-slate-50 p-5">
                {u.items.map((item) => (
                  <li key={item} className="flex gap-2 leading-7 text-slate-600">
                    <span className="text-teal-500">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-center text-xs leading-5 text-slate-400">
          以上內容整理自衛生福利部公告與新聞報導，實際實施內容請以衛生福利部公告為準。
        </p>

        <div className="mt-8 text-center">
          <Link
            href="/#services"
            className="inline-block rounded-full border border-teal-200 bg-white px-8 py-3 font-semibold text-teal-700 transition-colors hover:bg-teal-50"
          >
            ← 回首頁查看服務項目
          </Link>
        </div>
      </section>
    </div>
  );
}
