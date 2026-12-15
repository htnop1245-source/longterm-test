import Link from "next/link";
import { LTC_MAP_URL, navItems } from "./nav";

const resources = [
  { href: LTC_MAP_URL, label: "長照服務資源地圖" },
  { href: "https://1966.gov.tw", label: "衛福部長照專區" },
  { href: "https://www.mohw.gov.tw", label: "衛生福利部" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* 網站介紹 */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 text-lg font-bold text-teal-700">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500 text-sm text-white">
              長
            </span>
            長照計畫3.0報你知
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
            整理長期照顧十年計畫 3.0（2026–2035）的服務項目與申請方式，
            讓長輩與家人更容易找到需要的照顧資源。
          </p>
        </div>

        {/* 網站導覽 */}
        <div>
          <h3 className="text-sm font-semibold text-slate-800">網站導覽</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-slate-500 transition-colors hover:text-teal-600">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 聯絡與資源 */}
        <div>
          <h3 className="text-sm font-semibold text-slate-800">諮詢與資源</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-500">
            <li>
              長照專線：
              <a href="tel:1966" className="font-semibold text-teal-600 hover:underline">
                1966
              </a>
            </li>
            <li className="text-xs text-slate-400">前 5 分鐘免付費</li>
            {resources.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-teal-600"
                >
                  {r.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs leading-5 text-slate-400 md:flex-row md:justify-between">
          <p>本網站為練習網站，內容整理自公開資訊，實際補助額度與申請規定請以衛生福利部公告為準。</p>
          <p className="shrink-0">© 2026 長照計畫3.0報你知</p>
        </div>
      </div>
    </footer>
  );
}
