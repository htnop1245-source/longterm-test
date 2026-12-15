import Link from "next/link";
import { LTC_MAP_URL, navItems } from "./nav";

const resources = [
  { href: LTC_MAP_URL, label: "長照服務資源地圖" },
  { href: "https://1966.gov.tw", label: "衛福部長照專區" },
  { href: "https://www.mohw.gov.tw", label: "衛生福利部" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/75">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 sm:gap-10 sm:px-6 md:py-14 lg:grid-cols-4">
        {/* 網站介紹 */}
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-clay font-serif text-cream">
              長
            </span>
            <span className="font-serif text-lg font-bold text-cream">長照計畫3.0報你知</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7">
            照顧家人是一條長長的路。我們把長照 3.0 的服務與申請方式整理在這裡，
            希望讓長輩與家人，都能少一點擔心、多一點依靠。
          </p>
        </div>

        {/* 網站導覽 */}
        <div>
          <h3 className="font-serif text-sm font-bold text-cream">網站導覽</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-cream hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 聯絡與資源 */}
        <div>
          <h3 className="font-serif text-sm font-bold text-cream">諮詢與資源</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              長照專線
              <a href="tel:1966" className="ml-2 font-serif text-lg font-bold text-cream hover:underline">
                1966
              </a>
              <span className="ml-2 text-xs text-cream/60">前 5 分鐘免付費</span>
            </li>
            {resources.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cream hover:underline"
                >
                  {r.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs leading-5 text-cream/60 sm:px-6 md:flex-row md:justify-between">
          <p>本網站為練習網站，內容整理自公開資訊，實際補助額度與申請規定請以衛生福利部公告為準。</p>
          <p className="shrink-0">© 2026 長照計畫3.0報你知</p>
        </div>
      </div>
    </footer>
  );
}
