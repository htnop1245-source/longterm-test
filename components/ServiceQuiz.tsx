"use client";

import { useEffect, useState } from "react";
import { LTC_MAP_URL } from "./nav";

type ServiceKey =
  | "homeCare"
  | "dayCare"
  | "rehab"
  | "transport"
  | "assistive"
  | "respite"
  | "dementia"
  | "nutrition"
  | "community";

/**
 * 每個選項會替相關服務加分，分數代表需要的急迫程度：
 * 5 = 非常急迫、4 = 急迫、3 = 明顯需要、2 = 有需要、1 = 可以考慮
 * reason 會顯示在結果中，說明為什麼推薦這項服務。
 */
type Option = {
  label: string;
  scores?: Partial<Record<ServiceKey, number>>;
  reason?: string;
};
type Question = { title: string; hint?: string; options: Option[] };

const questions: Question[] = [
  {
    title: "洗澡、穿衣、吃飯、上下床這些日常活動，需要別人幫忙嗎？",
    options: [
      {
        label: "大部分都需要人幫忙",
        scores: { homeCare: 5, assistive: 1 },
        reason: "日常生活大部分需要協助",
      },
      { label: "有些需要幫忙", scores: { homeCare: 3 }, reason: "日常生活部分需要協助" },
      { label: "幾乎都能自己來", scores: { community: 1 }, reason: "生活大多可以自理" },
    ],
  },
  {
    title: "白天家裡有人可以陪伴、照顧嗎？",
    options: [
      { label: "沒有，家人白天要上班", scores: { dayCare: 4 }, reason: "白天家中沒有人照顧" },
      { label: "有時有、有時沒有", scores: { dayCare: 2 }, reason: "白天有時沒有人照顧" },
      { label: "有，家人可以照顧" },
    ],
  },
  {
    title: "最近有沒有剛出院，或是體力、行動能力明顯變差？",
    hint: "例如中風、骨折、住院後走路變不穩",
    options: [
      {
        label: "有",
        scores: { rehab: 4, assistive: 1 },
        reason: "最近出院或行動能力變差，把握黃金復能期",
      },
      { label: "沒有" },
    ],
  },
  {
    title: "出門就醫或復健時，交通方便嗎？",
    options: [
      {
        label: "不方便，常常需要家人請假接送",
        scores: { transport: 2 },
        reason: "就醫、復健交通不方便",
      },
      { label: "還可以" },
    ],
  },
  {
    title: "家裡走動或上廁所、洗澡時，會擔心跌倒嗎？",
    hint: "或是需要輪椅、助行器、照顧床等輔具",
    options: [
      { label: "會，或已經需要輔具", scores: { assistive: 3 }, reason: "有跌倒風險或需要輔具" },
      { label: "不太會" },
    ],
  },
  {
    title: "有沒有記憶力變差、容易迷路，或已經被診斷為失智症？",
    options: [
      { label: "有", scores: { dementia: 4 }, reason: "有失智症狀或已確診" },
      { label: "不確定，有一點跡象", scores: { dementia: 2 }, reason: "疑似有記憶力退化" },
      { label: "沒有" },
    ],
  },
  {
    title: "最近吃得少、吞嚥困難，或體重明顯減輕嗎？",
    options: [
      { label: "有", scores: { nutrition: 3 }, reason: "飲食或吞嚥出現狀況" },
      { label: "沒有" },
    ],
  },
  {
    title: "主要照顧的家人，最近是否覺得很累、需要休息？",
    options: [
      { label: "非常需要喘口氣", scores: { respite: 4 }, reason: "主要照顧者非常疲累" },
      { label: "偶爾會累", scores: { respite: 2 }, reason: "主要照顧者偶爾感到疲累" },
      { label: "還好" },
    ],
  },
];

/** 依序排列也代表同分時的優先順序：越前面越基本、越需要先處理 */
const serviceInfo: Record<ServiceKey, { icon: string; title: string; desc: string }> = {
  homeCare: {
    icon: "🏠",
    title: "居家照顧服務",
    desc: "照顧服務員到府協助洗澡、進食、翻身、如廁等身體照顧。",
  },
  rehab: {
    icon: "💪",
    title: "專業服務（復能）",
    desc: "由物理、職能治療師或護理師到府指導，幫助恢復自己生活的能力。",
  },
  dementia: {
    icon: "🧠",
    title: "失智照護服務",
    desc: "失智共同照護中心協助確診與個案管理，社區據點提供認知促進活動。",
  },
  dayCare: {
    icon: "☀️",
    title: "日間照顧／家庭托顧",
    desc: "白天到日照中心或托顧家庭，有人陪伴照顧、參加活動，晚上再回家。",
  },
  respite: {
    icon: "🌿",
    title: "喘息服務",
    desc: "由專業人員短期代替家人照顧，讓主要照顧者可以好好休息。",
  },
  assistive: {
    icon: "🦽",
    title: "輔具及居家無障礙",
    desc: "補助購買或租賃輔具，以及扶手、斜坡道等居家環境改善。",
  },
  nutrition: {
    icon: "🍱",
    title: "營養照護",
    desc: "由營養師提供飲食與吞嚥的專業指導，改善營養狀況。",
  },
  transport: {
    icon: "🚐",
    title: "交通接送服務",
    desc: "協助往返醫院就醫、復健，減少家人請假接送的負擔。",
  },
  community: {
    icon: "🌱",
    title: "社區預防照顧",
    desc: "到社區關懷據點或巷弄長照站參加活動，預防及延緩失能。",
  },
};

const serviceOrder = Object.keys(serviceInfo) as ServiceKey[];

const tiers = [
  { min: 4, label: "優先使用", badge: "bg-orange-100 text-orange-700", ring: "border-orange-200 bg-orange-50/60" },
  { min: 2, label: "建議使用", badge: "bg-teal-100 text-teal-700", ring: "border-teal-100 bg-teal-50/40" },
  { min: 0, label: "可以考慮", badge: "bg-slate-200 text-slate-600", ring: "border-slate-100 bg-slate-50" },
];

const tierOf = (score: number) => tiers.find((t) => score >= t.min)!;

type Result = { key: ServiceKey; score: number; reasons: string[] };

function rankServices(answers: number[]): Result[] {
  const map = new Map<ServiceKey, Result>();

  answers.forEach((a, i) => {
    const opt = questions[i].options[a];
    Object.entries(opt.scores ?? {}).forEach(([k, s]) => {
      const key = k as ServiceKey;
      const r = map.get(key) ?? { key, score: 0, reasons: [] };
      r.score += s;
      if (opt.reason && !r.reasons.includes(opt.reason)) r.reasons.push(opt.reason);
      map.set(key, r);
    });
  });

  // 失智又白天無人照顧：日照中心能同時提供陪伴與認知活動，順位往前
  const dementia = map.get("dementia");
  const dayCare = map.get("dayCare");
  if (dementia && dementia.score >= 4 && dayCare) {
    dayCare.score += 1;
    dayCare.reasons.push("日照中心可同時提供失智者陪伴與認知活動");
  }

  // 已經有明顯照顧需求時，不再推薦社區預防照顧
  const needsCare = [...map.values()].some((r) => r.key !== "community" && r.score >= 2);
  if (needsCare) map.delete("community");

  if (map.size === 0) {
    map.set("community", { key: "community", score: 1, reasons: ["目前沒有明顯的照顧需求"] });
  }

  // 分數高的排前面；同分時依 serviceOrder 的基本順序
  return [...map.values()].sort(
    (a, b) => b.score - a.score || serviceOrder.indexOf(a.key) - serviceOrder.indexOf(b.key),
  );
}

export default function ServiceQuiz({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const finished = step >= questions.length;

  // 開啟時鎖住背景捲動，並可用 Esc 關閉
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const start = () => {
    setStep(0);
    setAnswers([]);
    setOpen(true);
  };

  const choose = (optionIndex: number) => {
    setAnswers([...answers.slice(0, step), optionIndex]);
    setStep(step + 1);
  };

  const back = () => setStep(Math.max(0, step - 1));

  const results = finished ? rankServices(answers) : [];

  return (
    <>
      <button
        type="button"
        onClick={start}
        className={
          className ??
          "rounded-full bg-orange-400 px-8 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-orange-500"
        }
      >
        🧭 測一測適合的長照服務
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-0 sm:items-center sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="長照服務小測驗"
            className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-white text-left shadow-xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 標題列與進度 */}
            <div className="border-b border-slate-100 px-6 pt-5 pb-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-teal-700">
                  {finished ? "測驗結果" : `第 ${step + 1} / ${questions.length} 題`}
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  aria-label="關閉"
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-teal-500 transition-all duration-300"
                  style={{ width: `${(Math.min(step, questions.length) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="overflow-y-auto px-6 py-6">
              {!finished ? (
                <>
                  <h3 className="text-xl font-bold leading-8 text-slate-800">
                    {questions[step].title}
                  </h3>
                  {questions[step].hint && (
                    <p className="mt-2 text-sm text-slate-500">{questions[step].hint}</p>
                  )}
                  <div className="mt-6 space-y-3">
                    {questions[step].options.map((opt, i) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => choose(i)}
                        className={`w-full rounded-2xl border px-5 py-4 text-left font-medium transition-colors ${
                          answers[step] === i
                            ? "border-teal-400 bg-teal-50 text-teal-800"
                            : "border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-teal-50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={back}
                      className="mt-6 text-sm font-medium text-slate-500 hover:text-teal-600"
                    >
                      ← 上一題
                    </button>
                  )}
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-slate-800">建議的服務優先順序</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    依照您的回答，從最需要的服務開始排列。實際可使用的服務與補助，需由照顧管理專員到府評估後決定。
                  </p>

                  {/* 圖例 */}
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    {tiers.map((t) => (
                      <span key={t.label} className={`rounded-full px-2.5 py-1 font-medium ${t.badge}`}>
                        {t.label}
                      </span>
                    ))}
                  </div>

                  <ol className="mt-5 space-y-3">
                    {results.map((r, i) => {
                      const s = serviceInfo[r.key];
                      const tier = tierOf(r.score);
                      return (
                        <li key={r.key} className={`flex gap-4 rounded-2xl border p-4 ${tier.ring}`}>
                          <div className="flex shrink-0 flex-col items-center gap-2">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-700 shadow-sm">
                              {i + 1}
                            </span>
                            <span className="text-2xl">{s.icon}</span>
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-semibold text-slate-800">{s.title}</p>
                              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tier.badge}`}>
                                {tier.label}
                              </span>
                            </div>
                            <p className="mt-1 text-sm leading-6 text-slate-600">{s.desc}</p>
                            {r.reasons.length > 0 && (
                              <p className="mt-2 text-xs leading-5 text-slate-500">
                                <span className="font-medium text-slate-600">推薦原因：</span>
                                {r.reasons.join("、")}
                              </p>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>

                  {/* 查詢住家附近資源 */}
                  <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50 p-5">
                    <p className="flex items-center gap-2 font-semibold text-sky-900">
                      <span className="text-xl">📍</span>查詢住家附近可以使用的服務
                    </p>
                    <p className="mt-2 text-sm leading-6 text-sky-800">
                      衛福部「長照服務資源地圖」可以依您居住的地點，找到附近提供服務的單位與聯絡方式。
                    </p>
                    <ol className="mt-3 space-y-1 text-sm leading-6 text-sky-900">
                      <li>1. 開啟長照服務資源地圖</li>
                      <li>2. 輸入住家地址，或使用目前位置</li>
                      <li>
                        3. 選擇服務類型，建議優先查詢：
                        <span className="font-semibold">
                          {results
                            .slice(0, 3)
                            .map((r) => serviceInfo[r.key].title)
                            .join("、")}
                        </span>
                      </li>
                    </ol>
                    <a
                      href={LTC_MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex w-full items-center justify-center gap-1 rounded-full bg-sky-600 px-6 py-2.5 font-semibold text-white hover:bg-sky-700"
                    >
                      開啟長照服務資源地圖 ↗
                    </a>
                  </div>

                  <div className="mt-4 rounded-2xl bg-teal-50 p-5 text-center">
                    <p className="font-semibold text-teal-800">下一步：撥打長照專線 1966</p>
                    <p className="mt-1 text-sm text-teal-700">申請到府評估，前 5 分鐘免付費</p>
                    <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
                      <a
                        href="tel:1966"
                        className="rounded-full bg-teal-600 px-6 py-2.5 font-semibold text-white hover:bg-teal-700"
                      >
                        撥打 1966
                      </a>
                      <button
                        type="button"
                        onClick={start}
                        className="rounded-full border border-teal-200 bg-white px-6 py-2.5 font-semibold text-teal-700 hover:bg-teal-50"
                      >
                        重新測驗
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
