import Image from "next/image";
import Link from "next/link";
import ServiceQuiz from "@/components/ServiceQuiz";
import photoMealAssist from "@/public/images/ltc/meal-assist.jpg";
import photoDaycareActivity from "@/public/images/ltc/daycare-activity.jpg";
import photoDaycareTable from "@/public/images/ltc/daycare-table.jpg";
import photoDaycareGame from "@/public/images/ltc/daycare-game.jpg";
import photoMealService from "@/public/images/ltc/meal-service.jpg";
import photoFamilyCare from "@/public/images/ltc/family-care-walker.jpg";
import { faqs } from "@/components/faqs";
import { LTC_MAP_URL } from "@/components/nav";

const services = [
  {
    mark: "照",
    tone: "bg-clay-soft text-clay",
    title: "照顧及專業服務",
    desc: "照顧服務員到府協助洗澡、進食、翻身等身體照顧，或到日間照顧中心接受照顧；另有護理師、物理及職能治療師等專業人員提供復能指導。",
    tags: ["居家照顧", "日間照顧", "家庭托顧", "專業復能"],
  },
  {
    mark: "送",
    tone: "bg-honey-soft text-honey-dark",
    title: "交通接送服務",
    desc: "協助行動不便的長輩往返醫院就醫、復健，減少家人請假接送的壓力。3.0 擴大社區交通接送的範圍與額度。",
    tags: ["就醫接送", "復健接送", "社區交通"],
  },
  {
    mark: "具",
    tone: "bg-sage-soft text-sage",
    title: "輔具及居家無障礙",
    desc: "補助購買或租賃輪椅、移位機、照顧床等輔具，以及扶手、斜坡道等居家無障礙改善，讓家更安全。",
    tags: ["輔具購買", "輔具租賃", "居家修繕"],
  },
  {
    mark: "息",
    tone: "bg-sage-soft text-sage",
    title: "喘息服務",
    desc: "由專業人員短期代替家人照顧長輩，提供居家、日照或機構等不同形式，讓主要照顧者可以休息。",
    tags: ["居家喘息", "日照喘息", "機構喘息"],
  },
  {
    mark: "憶",
    tone: "bg-clay-soft text-clay",
    title: "失智照護",
    desc: "透過失智共同照護中心與社區服務據點，提供確診協助、個案管理與認知促進活動，陪伴失智者與家屬。",
    tags: ["共照中心", "社區據點", "家屬支持"],
  },
  {
    mark: "食",
    tone: "bg-honey-soft text-honey-dark",
    title: "營養與社區照顧",
    desc: "提供營養照護指導、社區關懷據點與巷弄長照站，讓長輩在熟悉的社區中活躍老化、預防失能。",
    tags: ["營養照護", "巷弄長照站", "預防延緩失能"],
  },
];

/** 長照收費，資料來源：https://1966.gov.tw/LTC/cp-6533-70777-207.html */
const copayTypes = [
  { type: "第一類", who: "低收入戶", rate: "0%", note: "政府全額補助" },
  { type: "第二類", who: "中低收入戶", rate: "5～10%", note: "自付比例" },
  { type: "第三類", who: "一般戶", rate: "16～30%", note: "自付比例" },
];

const severityStyle = {
  輕度: "bg-sage-soft text-sage",
  中度: "bg-honey-soft text-honey-dark",
  重度: "bg-rose-soft text-rose",
} as const;

/** 狀況說明為一般參考，實際等級由照管專員綜合評估核定 */
const careLimits: {
  level: number;
  severity: keyof typeof severityStyle;
  desc: string;
  care: string;
}[] = [
  {
    level: 2,
    severity: "輕度",
    desc: "吃飯、穿衣、洗澡大多能自己來，但煮飯、打掃、購物、外出等生活事務需要別人幫忙。",
    care: "10,020 元",
  },
  {
    level: 3,
    severity: "輕度",
    desc: "洗澡、穿衣等日常活動有少部分需要協助，家務與外出也需要一些幫忙。",
    care: "15,460 元",
  },
  {
    level: 4,
    severity: "中度",
    desc: "多項日常活動需要協助；或身體大致可以，但有失智症或情緒行為問題，生活事務需要人幫忙。",
    care: "18,580 元",
  },
  {
    level: 5,
    severity: "中度",
    desc: "洗澡、如廁、上下床等大多需要協助，生活中許多事情都要依靠別人。",
    care: "24,100 元",
  },
  {
    level: 6,
    severity: "中度",
    desc: "日常活動與生活事務幾乎都需要協助；或有明顯的情緒行為問題，需要較多看顧。",
    care: "28,070 元",
  },
  {
    level: 7,
    severity: "重度",
    desc: "日常生活幾乎完全依賴他人照顧，或還有特殊照護需求（例如管路、傷口照護）。",
    care: "32,090 元",
  },
  {
    level: 8,
    severity: "重度",
    desc: "完全需要他人照顧，例如長期臥床，並常有特殊照護需求。",
    care: "36,180 元",
  },
];

/** 喘息服務每年額度：第 2～6 級相同、第 7～8 級相同 */
const respiteFor = (level: number) => (level <= 6 ? "32,340 元" : "48,510 元");

const transportLimits = [
  { zone: "第一區", amount: "1,680 元" },
  { zone: "第二區", amount: "1,840 元" },
  { zone: "第三區", amount: "2,000 元" },
  { zone: "第四區", amount: "2,400 元" },
];

const eligibility = [
  "65 歲以上失能長者",
  "55 歲以上失能原住民",
  "50 歲以上失智症者",
  "領有身心障礙證明的失能者",
  "65 歲以上僅日常生活工具使用能力（IADL）失能的衰弱長者",
  "全年齡失智且失能者（3.0 新增）",
];

const steps = [
  { title: "撥打 1966", desc: "撥打長照專線 1966，或向縣市長期照顧管理中心提出申請。" },
  { title: "到府評估", desc: "照顧管理專員到家中訪視，評估長輩的身體狀況與照顧需求。" },
  { title: "核定等級", desc: "依評估結果核定長照需要等級，以及可使用的補助額度。" },
  { title: "擬定計畫", desc: "個案管理員與家屬討論，擬定適合的照顧計畫。" },
  { title: "開始服務", desc: "由特約服務單位提供服務，並定期追蹤調整。" },
];

/**
 * 照片來源：衛生福利部長照專區〈照顧服務〉https://1966.gov.tw/LTC/cp-6451-69935-207.html
 * 依「政府資料開放授權條款－第1版」使用並註明出處；照片保持原圖比例，不裁切、不修改。
 * 說明文字依原網頁的圖片描述整理。
 */
const PHOTO_SOURCE_URL = "https://1966.gov.tw/LTC/cp-6451-69935-207.html";

const dailyPhotos = [
  { src: photoDaycareActivity, caption: "長輩在日間照顧中心參與團體活動" },
  { src: photoFamilyCare, caption: "家庭托顧服務：照顧服務員協助長輩使用輔具行走" },
  { src: photoDaycareGame, caption: "長輩在日間照顧中心參加遊戲" },
  { src: photoMealService, caption: "長輩在照顧服務中心接受餐飲服務" },
  { src: photoDaycareTable, caption: "長輩與照顧服務員在日間照顧中心同桌" },
];

export default function Home() {
  return (
    <main>
      {/* 主視覺 */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:py-24">
          <div>
            <p className="flex items-center gap-3 text-sm text-clay">
              <span className="h-px w-8 bg-clay/50" />
              長期照顧十年計畫 3.0｜2026 – 2035
            </p>
            <h1 className="mt-5 font-serif text-3xl font-bold leading-snug text-ink sm:text-4xl lg:text-5xl lg:leading-tight">
              1分鐘讓你了解長照<span className="text-clay">3.0</span>
            </h1>
            <ul className="mt-7 space-y-2 text-base font-medium leading-7 text-ink sm:text-lg">
              <li>想知道長照3.0是甚麼嗎？</li>
              <li>想知道家人適合什麼長照服務嗎？</li>
              <li>擔心長照花很多錢嗎？</li>
            </ul>
            <p className="mt-4 font-serif text-lg font-semibold text-ink sm:text-xl">
              這裡簡單告訴你～
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <ServiceQuiz className="w-full rounded-lg bg-clay px-7 py-3.5 font-medium text-cream transition-colors hover:bg-clay-dark sm:w-auto" />
              <a
                href="#services"
                className="w-full rounded-lg border border-ink/20 px-7 py-3.5 text-center font-medium text-ink transition-colors hover:border-clay hover:text-clay sm:w-auto"
              >
                查看服務項目
              </a>
              <a
                href="#apply"
                className="text-center font-medium text-ink-soft underline decoration-clay/40 decoration-2 underline-offset-[6px] hover:text-clay sm:text-left"
              >
                了解申請流程 →
              </a>
            </div>
          </div>

          {/* 照片 + 1966 便條紙 */}
          <div className="relative lg:pb-10 lg:pl-10">
            <figure>
              <Image
                src={photoMealAssist}
                alt="照顧服務員協助長輩用餐"
                sizes="(min-width: 1024px) 560px, 100vw"
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full rounded-lg"
              />
              <figcaption className="mt-2 text-xs text-muted lg:text-right">
                照顧服務員協助長輩用餐（照片：衛福部長照專區）
              </figcaption>
            </figure>

            <aside className="relative mx-auto -mt-6 w-[88%] max-w-xs -rotate-1 rounded-sm bg-paper px-6 pb-6 pt-7 shadow-[0_14px_30px_-12px_rgba(59,47,38,0.35)] ring-1 ring-line sm:-mt-10 lg:absolute lg:bottom-0 lg:left-0 lg:mx-0 lg:mt-0 lg:w-64">
              <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-honey-soft/90" aria-hidden />
              <p className="text-sm text-muted">需要幫忙的時候，先打這支電話</p>
              <p className="mt-1 font-serif text-5xl font-bold tracking-wide text-clay">1966</p>
              <p className="mt-1 text-sm text-ink-soft">長照服務專線・前 5 分鐘免付費</p>
              <a
                href="tel:1966"
                className="mt-4 block rounded-lg bg-ink px-5 py-2.5 text-center font-medium text-cream transition-colors hover:bg-clay-dark"
              >
                立即撥打 1966
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* 01 申請資格 */}
      <section id="eligibility" className="scroll-mt-20 bg-sand/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionTitle
              no="01"
              eyebrow="申請資格"
              title="誰可以使用長照服務？"
              desc="符合以下任一條件，並經照顧管理專員評估有長照需要者，即可申請。"
            />
            <p className="mt-6 hidden rounded-lg bg-paper/70 px-5 py-4 text-[15px] leading-7 text-ink-soft lg:block">
              不確定自己或家人是否符合？
              <br />
              先撥 <a href="tel:1966" className="font-semibold text-clay hover:underline">1966</a> 問問看，不用擔心麻煩別人。
            </p>
          </div>
          <ul className="divide-y divide-dashed divide-line self-start rounded-xl border border-line bg-paper px-5 sm:px-7">
            {eligibility.map((e) => (
              <li key={e} className="flex items-start gap-4 py-4 text-ink sm:py-5">
                <svg className="mt-1 h-5 w-5 shrink-0 text-sage" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4 10.5l4 4 8-9" />
                </svg>
                <span className="leading-7">{e}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 服務項目 */}
      <section id="services" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-20">
          <SectionTitle
            no="02"
            eyebrow="服務項目"
            title="長照提供哪些服務？"
            desc="依照長輩的狀況與家庭需要，可以組合使用下列服務，政府依核定的等級提供補助。"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="flex flex-col rounded-xl border border-line bg-paper p-6 lg:p-7">
                <div className="flex items-center gap-4">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg font-serif text-2xl font-bold ${s.tone}`}>
                    {s.mark}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-ink">{s.title}</h3>
                </div>
                <p className="mt-4 flex-1 leading-7">{s.desc}</p>
                <p className="mt-5 border-t border-dashed border-line pt-4 text-sm text-muted">
                  {s.tags.join("・")}
                </p>
              </article>
            ))}
          </div>

          {/* 小測驗入口 */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-xl border-2 border-dashed border-clay/30 bg-clay-soft/40 px-6 py-7 md:flex-row md:items-center md:px-8">
            <div>
              <h3 className="font-serif text-xl font-bold text-ink">不知道該選哪一種服務？</h3>
              <p className="mt-2 leading-7">回答 8 個簡單問題，約 1 分鐘，幫您找出可能適合的長照服務。</p>
            </div>
            <ServiceQuiz className="w-full shrink-0 rounded-lg bg-clay px-7 py-3.5 font-medium text-cream transition-colors hover:bg-clay-dark md:w-auto" />
          </div>
        </div>
      </section>

      {/* 長照的日常（照片） */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-20">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-bold leading-snug text-ink sm:text-3xl">長照的日常</h2>
            <p className="mt-3 leading-7">
              在家裡、在日照中心、在社區，照顧服務員和長輩一起吃飯、活動、練習走路。
              長照不只是補助，更是每一天的陪伴。
            </p>
          </div>

          <div className="mt-8 gap-4 sm:columns-2 md:mt-10 lg:columns-3 lg:gap-5">
            {dailyPhotos.map((p) => (
              <figure key={p.caption} className="mb-5 break-inside-avoid">
                <Image
                  src={p.src}
                  alt={p.caption}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full rounded-lg"
                />
                <figcaption className="mt-2 text-sm leading-6 text-muted">{p.caption}</figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-2 text-xs leading-5 text-muted">
            照片來源：
            <a
              href={PHOTO_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-1 text-clay underline decoration-clay/30 underline-offset-4 hover:decoration-clay"
            >
              衛生福利部長照專區〈照顧服務〉↗
            </a>
            ，依政府資料開放授權條款第 1 版使用。
          </p>
        </div>
      </section>

      {/* 03 長照收費 */}
      <section id="fees" className="scroll-mt-20 bg-sand/60">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-20">
          <SectionTitle
            no="03"
            eyebrow="長照收費"
            title="使用長照要花多少錢？"
            desc="照管專員評估後會核定長照需要等級，政府依等級提供給付額度；在額度內，民眾只需依經濟狀況自付一部分。長照服務不會因為家庭經濟狀況打折，只有自付額度的差別。"
          />

          {/* 自付比例 */}
          <div className="mt-10 grid divide-y divide-dashed divide-line rounded-xl border border-line bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {copayTypes.map((c) => (
              <div key={c.type} className="flex items-center justify-between gap-4 px-6 py-5 sm:block sm:py-7">
                <div>
                  <p className="text-sm text-muted">{c.type}</p>
                  <p className="mt-0.5 font-serif text-lg font-bold text-ink">{c.who}</p>
                </div>
                <div className="text-right sm:mt-4 sm:text-left">
                  <p className="font-serif text-3xl font-bold text-clay">{c.rate}</p>
                  <p className="mt-0.5 text-sm text-muted">{c.note}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 給付額度表 */}
          <div className="mt-12 md:mt-14">
            <h3 className="font-serif text-xl font-bold text-ink">長照服務給付額度表</h3>
            <p className="mt-1 text-sm text-muted">等級越高，代表需要的照顧越多，可使用的額度也越高</p>
          </div>

          {/* 手機版：每個等級一張卡片 */}
          <ul className="mt-5 space-y-3 md:hidden">
            {careLimits.map((row) => (
              <li key={row.level} className="rounded-xl border border-line bg-paper p-4">
                <div className="flex items-center gap-2">
                  <p className="font-serif text-lg font-bold text-ink">第 {row.level} 級</p>
                  <span className={`rounded px-2 py-0.5 text-xs font-medium ${severityStyle[row.severity]}`}>
                    {row.severity}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6">{row.desc}</p>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-md bg-sand/70 px-3 py-2">
                    <dt className="text-xs text-muted">照顧及專業服務（每月）</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{row.care}</dd>
                  </div>
                  <div className="rounded-md bg-clay-soft/60 px-3 py-2">
                    <dt className="text-xs text-muted">喘息服務（每年）</dt>
                    <dd className="mt-0.5 font-semibold text-clay">{respiteFor(row.level)}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>

          {/* 平板／電腦版：表格 */}
          <div className="mt-5 hidden overflow-hidden rounded-xl border border-line bg-paper md:block">
            <table className="w-full text-center">
              <thead className="border-b border-line bg-sand/70 text-sm text-ink">
                <tr>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">長照等級</th>
                  <th className="px-4 py-3 text-left font-medium">會有的狀況</th>
                  <th className="px-4 py-3 font-medium">照顧及專業服務（每月）</th>
                  <th className="px-4 py-3 font-medium">喘息服務（每年）</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dashed divide-line">
                {careLimits.map((row, i) => (
                  <tr key={row.level}>
                    <td className="whitespace-nowrap px-4 py-4">
                      <p className="font-serif text-lg font-bold text-ink">第 {row.level} 級</p>
                      <span className={`mt-1 inline-block rounded px-2 py-0.5 text-xs font-medium ${severityStyle[row.severity]}`}>
                        {row.severity}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-left text-sm leading-6">{row.desc}</td>
                    <td className="whitespace-nowrap px-4 py-4 font-semibold text-ink">{row.care}</td>
                    {i === 0 && (
                      <td rowSpan={5} className="border-l border-dashed border-line px-4 py-3 font-semibold text-clay">
                        {respiteFor(2)}
                      </td>
                    )}
                    {i === 5 && (
                      <td rowSpan={2} className="border-l border-dashed border-line px-4 py-3 font-semibold text-clay">
                        {respiteFor(7)}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 不分等級的額度 */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-paper p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-honey-soft font-serif text-xl font-bold text-honey-dark">
                  送
                </span>
                <div>
                  <p className="font-serif text-lg font-bold text-ink">交通接送（每月）</p>
                  <p className="text-sm text-muted">各等級相同，依居住地縣市鄉鎮分區</p>
                </div>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {transportLimits.map((t) => (
                  <li key={t.zone} className="flex justify-between rounded-md bg-sand/70 px-3 py-2">
                    <span className="text-muted">{t.zone}</span>
                    <span className="font-semibold text-ink">{t.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-paper p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage-soft font-serif text-xl font-bold text-sage">
                  具
                </span>
                <div>
                  <p className="font-serif text-lg font-bold text-ink">輔具及居家無障礙改善（每 3 年）</p>
                  <p className="text-sm text-muted">各等級相同</p>
                </div>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <li className="flex justify-between rounded-md bg-sand/70 px-3 py-2">
                  <span className="text-muted">第一組</span>
                  <span className="font-semibold text-ink">40,000 元</span>
                </li>
                <li className="flex justify-between rounded-md bg-sand/70 px-3 py-2">
                  <span className="text-muted">第二組</span>
                  <span className="font-semibold text-ink">60,000 元</span>
                </li>
              </ul>
              <p className="mt-2 text-xs text-muted">（自 2026 年 7 月 1 日起實施）</p>
            </div>
          </div>

          {/* 補充說明 */}
          <ul className="mt-8 space-y-2 text-sm leading-6 text-muted">
            <li>・長照需要等級 2 級以上，才能使用以上長照給付服務。</li>
            <li>
              ・各等級的狀況說明僅供參考。實際等級由照管專員到府，綜合評估身體功能、認知、情緒行為與特殊照護需求後核定。
            </li>
            <li>
              ・聘僱外籍看護工的家庭：照顧及專業服務可使用居家服務以外的照顧組合，額度為照顧及專業服務額度的
              30%；另可申請交通接送、輔具與無障礙環境評估，外籍看護工請假時也可申請喘息服務。
            </li>
            <li>
              ・入住住宿式機構者，另有
              <a
                href="https://1966.gov.tw/LTC/cp-6457-69925-207.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-1 text-clay underline decoration-clay/30 underline-offset-4 hover:decoration-clay"
              >
                住宿式服務機構使用者補助方案 ↗
              </a>
            </li>
            <li>
              ・資料來源：
              <a
                href="https://1966.gov.tw/LTC/cp-6533-70777-207.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-1 text-clay underline decoration-clay/30 underline-offset-4 hover:decoration-clay"
              >
                衛福部長照專區〈申請長照服務〉↗
              </a>
              ，實際額度以照管專員評估核定為準。
            </li>
          </ul>
        </div>
      </section>

      {/* 04 常見問題預覽 */}
      <section id="faq" className="scroll-mt-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionTitle
              no="04"
              eyebrow="常見問題"
              title="大家最常問的長照問題"
              desc="申請方式、費用、外籍看護、失智症資格……點選問題查看完整解答。"
            />
            <Link
              href="/faq"
              className="mt-6 hidden font-medium text-clay underline decoration-clay/30 decoration-2 underline-offset-[6px] hover:decoration-clay lg:inline-block"
            >
              查看全部常見問題 →
            </Link>
          </div>
          <div>
            <ul className="divide-y divide-dashed divide-line rounded-xl border border-line bg-paper">
              {faqs.map((f, i) => (
                <li key={f.q}>
                  <Link href="/faq" className="group flex items-center gap-4 px-5 py-4 sm:px-6 sm:py-5">
                    <span className="w-8 shrink-0 font-serif text-lg font-bold text-honey-dark">Q{i + 1}</span>
                    <span className="flex-1 text-ink transition-colors group-hover:text-clay">{f.q}</span>
                    <span className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-clay">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/faq"
              className="mt-6 block rounded-lg border border-ink/20 px-7 py-3 text-center font-medium text-ink hover:border-clay hover:text-clay lg:hidden"
            >
              查看全部常見問題
            </Link>
          </div>
        </div>
      </section>

      {/* 給照顧者的話 */}
      <section className="border-t border-line">
        <figure className="mx-auto max-w-3xl px-5 py-14 text-center sm:px-6 md:py-20">
          <span className="font-serif text-5xl leading-none text-honey" aria-hidden>
            「
          </span>
          <blockquote className="mt-2 font-serif text-xl font-semibold leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">
            照顧家人很辛苦，但你不用一個人扛。
            <br />
            長照服務，就是來陪你一起分擔的。
          </blockquote>
          <figcaption className="mt-6 text-sm text-muted">— 寫給每一位辛苦的照顧者</figcaption>
        </figure>
      </section>

      {/* 05 申請流程 */}
      <section id="apply" className="scroll-mt-20 bg-sand/60">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-20">
          <SectionTitle
            no="05"
            eyebrow="申請流程"
            title="五個步驟，開始使用長照"
            desc="不確定是否符合資格也沒關係，先撥打 1966 詢問就對了。"
          />
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5 lg:gap-0">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="relative flex items-start gap-4 rounded-xl border border-line bg-paper p-5 sm:last:col-span-2 lg:block lg:rounded-none lg:border-0 lg:bg-transparent lg:px-4 lg:py-0 lg:text-center lg:last:col-span-1"
              >
                {i < steps.length - 1 && (
                  <span
                    className="absolute top-6 left-[calc(50%+2rem)] hidden w-[calc(100%-4rem)] border-t-2 border-dashed border-clay/30 lg:block"
                    aria-hidden
                  />
                )}
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-clay bg-paper font-serif text-lg font-bold text-clay lg:mx-auto lg:h-12 lg:w-12 lg:text-xl">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-ink lg:mt-4">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 lg:mt-2">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col gap-6 rounded-xl bg-clay px-6 py-9 text-cream md:mt-16 md:flex-row md:items-center md:justify-between md:px-10 md:py-10">
            <div>
              <p className="text-sm text-cream/80">長照服務專線・前 5 分鐘免付費</p>
              <h3 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">有問題，打 1966 就對了</h3>
              <p className="mt-2 text-cream/85">由各縣市照管中心的專員，陪您一步一步了解。</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href="tel:1966"
                className="rounded-lg bg-cream px-7 py-3.5 text-center font-medium text-clay-dark transition-colors hover:bg-paper"
              >
                立即撥打
              </a>
              <a
                href={LTC_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-cream/60 px-7 py-3.5 text-center font-medium text-cream transition-colors hover:bg-cream/10"
              >
                查詢住家附近的服務單位 ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function SectionTitle({
  no,
  eyebrow,
  title,
  desc,
}: {
  no: string;
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 text-sm text-clay">
        <span className="font-serif text-xl font-bold text-honey">{no}</span>
        <span className="h-px w-8 bg-clay/40" />
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-ink sm:text-3xl">{title}</h2>
      <p className="mt-3 leading-7">{desc}</p>
    </div>
  );
}
