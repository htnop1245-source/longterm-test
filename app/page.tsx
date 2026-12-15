import Link from "next/link";
import ServiceQuiz from "@/components/ServiceQuiz";
import { faqs } from "@/components/faqs";
import { LTC_MAP_URL } from "@/components/nav";

const services = [
  {
    icon: "🏠",
    title: "照顧及專業服務",
    desc: "照顧服務員到府協助洗澡、進食、翻身等身體照顧，或到日間照顧中心接受照顧；另有護理師、物理及職能治療師等專業人員提供復能指導。",
    tags: ["居家照顧", "日間照顧", "家庭托顧", "專業復能"],
  },
  {
    icon: "🚐",
    title: "交通接送服務",
    desc: "協助行動不便的長輩往返醫院就醫、復健，減少家人請假接送的壓力。3.0 擴大社區交通接送的範圍與額度。",
    tags: ["就醫接送", "復健接送", "社區交通"],
  },
  {
    icon: "🦽",
    title: "輔具及居家無障礙",
    desc: "補助購買或租賃輪椅、移位機、照顧床等輔具，以及扶手、斜坡道等居家無障礙改善，讓家更安全。",
    tags: ["輔具購買", "輔具租賃", "居家修繕"],
  },
  {
    icon: "🌿",
    title: "喘息服務",
    desc: "由專業人員短期代替家人照顧長輩，提供居家、日照或機構等不同形式，讓主要照顧者可以休息。",
    tags: ["居家喘息", "日照喘息", "機構喘息"],
  },
  {
    icon: "🧠",
    title: "失智照護",
    desc: "透過失智共同照護中心與社區服務據點，提供確診協助、個案管理與認知促進活動，陪伴失智者與家屬。",
    tags: ["共照中心", "社區據點", "家屬支持"],
  },
  {
    icon: "🍱",
    title: "營養與社區照顧",
    desc: "提供營養照護指導、社區關懷據點與巷弄長照站，讓長輩在熟悉的社區中活躍老化、預防失能。",
    tags: ["營養照護", "巷弄長照站", "預防延緩失能"],
  },
];

/** 長照收費，資料來源：https://1966.gov.tw/LTC/cp-6533-70777-207.html */
const copayTypes = [
  {
    type: "第一類",
    who: "低收入戶",
    rate: "0%",
    note: "政府全額補助",
    style: "border-teal-200 bg-teal-50 text-teal-800",
  },
  {
    type: "第二類",
    who: "中低收入戶",
    rate: "5～10%",
    note: "自付比例",
    style: "border-sky-200 bg-sky-50 text-sky-800",
  },
  {
    type: "第三類",
    who: "一般戶",
    rate: "16～30%",
    note: "自付比例",
    style: "border-orange-200 bg-orange-50 text-orange-800",
  },
];

const severityStyle = {
  輕度: "bg-teal-100 text-teal-700",
  中度: "bg-amber-100 text-amber-700",
  重度: "bg-rose-100 text-rose-700",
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

export default function Home() {
  return (
    <div className="bg-white text-slate-700">
      <main>
        {/* 主視覺 */}
        <section className="bg-gradient-to-b from-teal-50 to-white">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
            <p className="mb-4 inline-block rounded-full bg-white px-4 py-1 text-sm font-medium text-teal-700 shadow-sm">
              2026 – 2035
            </p>
            <h1 className="text-4xl font-bold leading-tight text-slate-800 md:text-5xl">
              1分鐘讓你了解長照<span className="text-teal-600">3.0</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg font-medium leading-8 text-slate-700">
              想知道長照3.0是甚麼嗎？
              <br />
              想知道家人適合什麼長照服務嗎？
              <br />
              擔心長照花很多錢嗎？
              <br />
              這裡簡單告訴你～
            </p>            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ServiceQuiz className="w-full rounded-full bg-orange-400 px-8 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-orange-500 sm:w-auto" />
              <a
                href="#services"
                className="w-full rounded-full bg-teal-600 px-8 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 sm:w-auto"
              >
                查看服務項目
              </a>
              <a
                href="#apply"
                className="w-full rounded-full border border-teal-200 bg-white px-8 py-3 font-semibold text-teal-700 transition-colors hover:bg-teal-50 sm:w-auto"
              >
                了解申請流程
              </a>
            </div>
          </div>
        </section>

        {/* 申請資格 */}
        <section id="eligibility" className="scroll-mt-20 bg-amber-50/60 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle
              eyebrow="申請資格"
              title="誰可以使用長照服務？"
              desc="符合以下任一條件，並經照顧管理專員評估有長照需要者，即可申請。"
            />
            <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
              {eligibility.map((e) => (
                <div
                  key={e}
                  className="flex items-center gap-3 rounded-xl bg-white px-5 py-4 shadow-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm text-amber-600">
                    ✓
                  </span>
                  <span className="text-slate-700">{e}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 服務項目 */}
        <section id="services" className="scroll-mt-20 bg-sky-50/60 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle
              eyebrow="服務項目"
              title="長照提供哪些服務？"
              desc="依照長輩的狀況與家庭需要，可以組合使用下列服務，政府依核定的等級提供補助。"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="flex flex-col rounded-2xl bg-white p-7 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-3xl">
                    {s.icon}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-800">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-slate-600">{s.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* 小測驗入口 */}
            <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-white px-8 py-8 shadow-sm md:flex-row">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-slate-800">不知道該選哪一種服務？</h3>
                <p className="mt-2 text-slate-600">
                  回答 8 個簡單問題，約 1 分鐘，幫您找出可能適合的長照服務。
                </p>
              </div>
              <ServiceQuiz className="shrink-0 rounded-full bg-orange-400 px-8 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-orange-500" />
            </div>
          </div>
        </section>

        {/* 長照收費 */}
        <section id="fees" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle
            eyebrow="長照收費"
            title="使用長照要花多少錢？"
            desc="照管專員評估後會核定長照需要等級，政府依等級提供給付額度；在額度內，民眾只需依經濟狀況自付一部分。長照服務不會因為家庭經濟狀況打折，只有自付額度的差別。"
          />

          {/* 自付比例 */}
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            {copayTypes.map((c) => (
              <div key={c.type} className={`rounded-2xl border p-6 text-center ${c.style}`}>
                <p className="text-sm font-medium opacity-80">{c.type}</p>
                <p className="mt-1 font-semibold">{c.who}</p>
                <p className="mt-3 text-3xl font-bold">{c.rate}</p>
                <p className="mt-1 text-sm opacity-80">{c.note}</p>
              </div>
            ))}
          </div>

          {/* 給付額度表 */}
          <h3 className="mt-16 text-center text-xl font-bold text-slate-800">長照服務給付額度表</h3>
          <p className="mt-2 text-center text-sm text-slate-500">
            等級越高，代表需要的照顧越多，可使用的額度也越高
          </p>
          <div className="mx-auto mt-6 max-w-5xl overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[44rem] text-center">
              <thead className="bg-teal-50 text-sm text-teal-800">
                <tr>
                  <th className="whitespace-nowrap px-4 py-3 font-semibold">長照等級</th>
                  <th className="px-4 py-3 text-left font-semibold">會有的狀況</th>
                  <th className="px-4 py-3 font-semibold">照顧及專業服務（每月）</th>
                  <th className="px-4 py-3 font-semibold">喘息服務（每年）</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {careLimits.map((row, i) => (
                  <tr key={row.level} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-4">
                      <p className="font-semibold">第 {row.level} 級</p>
                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${severityStyle[row.severity]}`}
                      >
                        {row.severity}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-left text-sm leading-6 text-slate-600">{row.desc}</td>
                    <td className="whitespace-nowrap px-4 py-4">{row.care}</td>
                    {i === 0 && (
                      <td rowSpan={5} className="border-l border-slate-100 bg-white px-4 py-3 font-semibold text-teal-700">
                        32,340 元
                      </td>
                    )}
                    {i === 5 && (
                      <td rowSpan={2} className="border-l border-slate-100 bg-white px-4 py-3 font-semibold text-teal-700">
                        48,510 元
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 不分等級的額度 */}
          <div className="mx-auto mt-6 grid max-w-4xl gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-sky-50 p-6">
              <p className="flex items-center gap-2 font-semibold text-slate-800">
                <span className="text-2xl">🚐</span>交通接送（每月）
              </p>
              <p className="mt-1 text-sm text-slate-500">各等級相同，依居住地縣市鄉鎮分區</p>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {transportLimits.map((t) => (
                  <li key={t.zone} className="flex justify-between rounded-lg bg-white px-3 py-2">
                    <span className="text-slate-500">{t.zone}</span>
                    <span className="font-semibold text-slate-800">{t.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-amber-50 p-6">
              <p className="flex items-center gap-2 font-semibold text-slate-800">
                <span className="text-2xl">🦽</span>輔具及居家無障礙改善（每 3 年）
              </p>
              <p className="mt-1 text-sm text-slate-500">各等級相同</p>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <li className="flex justify-between rounded-lg bg-white px-3 py-2">
                  <span className="text-slate-500">第一組</span>
                  <span className="font-semibold text-slate-800">40,000 元</span>
                </li>
                <li className="flex justify-between rounded-lg bg-white px-3 py-2">
                  <span className="text-slate-500">第二組</span>
                  <span className="font-semibold text-slate-800">60,000 元</span>
                </li>
              </ul>
              <p className="mt-2 text-xs text-slate-500">（自 2026 年 7 月 1 日起實施）</p>
            </div>
          </div>

          {/* 補充說明 */}
          <ul className="mx-auto mt-8 max-w-4xl space-y-2 text-sm leading-6 text-slate-500">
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
                className="mx-1 text-teal-600 hover:underline"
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
                className="mx-1 text-teal-600 hover:underline"
              >
                衛福部長照專區〈申請長照服務〉↗
              </a>
              ，實際額度以照管專員評估核定為準。
            </li>
          </ul>
        </section>

        {/* 常見問題預覽 */}
        <section id="faq" className="scroll-mt-20 bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle
              eyebrow="常見問題"
              title="大家最常問的長照問題"
              desc="申請方式、費用、外籍看護、失智症資格……點選問題查看完整解答。"
            />
            <ul className="mx-auto mt-12 max-w-3xl space-y-3">
              {faqs.map((f) => (
                <li key={f.q}>
                  <Link
                    href="/faq"
                    className="group flex items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-500 text-sm font-bold text-white">
                      Q
                    </span>
                    <span className="flex-1 font-medium text-slate-700 group-hover:text-teal-700">
                      {f.q}
                    </span>
                    <span className="text-teal-500 transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 text-center">
              <Link
                href="/faq"
                className="inline-block rounded-full border border-teal-200 bg-white px-8 py-3 font-semibold text-teal-700 transition-colors hover:bg-teal-50"
              >
                查看全部常見問題
              </Link>
            </div>
          </div>
        </section>

        {/* 申請流程 */}
        <section id="apply" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle
            eyebrow="申請流程"
            title="五個步驟，開始使用長照"
            desc="不確定是否符合資格也沒關係，先撥打 1966 詢問就對了。"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-slate-100 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-500 text-lg font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-semibold text-slate-800">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-gradient-to-r from-teal-500 to-sky-500 px-8 py-12 text-center text-white">
            <h3 className="text-2xl font-bold md:text-3xl">長照專線 1966</h3>
            <p className="mt-3 text-teal-50">前 5 分鐘免付費，由各縣市照管中心為您服務</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="tel:1966"
                className="w-full rounded-full bg-white px-8 py-3 font-semibold text-teal-700 transition-colors hover:bg-teal-50 sm:w-auto"
              >
                立即撥打
              </a>
              <a
                href={LTC_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border border-white/70 px-8 py-3 font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                📍 查詢住家附近的服務單位 ↗
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold tracking-widest text-teal-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold text-slate-800">{title}</h2>
      <p className="mt-4 leading-7 text-slate-600">{desc}</p>
    </div>
  );
}
