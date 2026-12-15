import ServiceQuiz from "@/components/ServiceQuiz";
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
              長期照顧十年計畫 <span className="text-teal-600">3.0</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              讓長輩在熟悉的家與社區安心生活，也讓照顧者不再孤單。
              從居家照顧、交通接送、輔具到喘息服務，一通電話就能開始。
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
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

        {/* 3.0 新制 */}
        <section id="updates" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle
            eyebrow="3.0 新制"
            title="分階段上路的新措施"
            desc="長照 3.0 的服務調整分階段實施，以下整理目前公布的重點。"
          />
          <ol className="relative mx-auto mt-12 max-w-3xl border-l-2 border-teal-100">
            {updates.map((u) => (
              <li key={u.date} className="mb-10 ml-8 last:mb-0">
                <span className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-4 border-white bg-teal-500 shadow" />
                <h3 className="text-lg font-semibold text-teal-700">{u.date}</h3>
                <ul className="mt-3 space-y-2">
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
