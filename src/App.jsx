import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, Legend } from "recharts";

const MANAGERS = [
  {
    name: "Алексей", color: "#a78bfa",
    totalBase: 237, newLeads: 51,
    stuckFTD: 52, stuck2: 48, stuck3: 27, vip: 110,
    stuckFTDpct: 22, stuck2pct: 20, stuck3pct: 11, vipPct: 46,
    newStuckFTD: 16, newStuck2: 15, newStuck3: 4, newVip: 5,
    newStuckFTDpct: 31, newStuck2pct: 29, newStuck3pct: 8, newVipPct: 10,
    revenue: 47524.24, plan: 255, actual: 294, planPct: 110.2,
  },
  {
    name: "Артур", color: "#fbbf24",
    totalBase: 129, newLeads: 55,
    stuckFTD: 56, stuck2: 23, stuck3: 13, vip: 37,
    stuckFTDpct: 43, stuck2pct: 18, stuck3pct: 10, vipPct: 29,
    newStuckFTD: 28, newStuck2: 11, newStuck3: 4, newVip: 7,
    newStuckFTDpct: 51, newStuck2pct: 20, newStuck3pct: 7, newVipPct: 13,
    revenue: 23110.56, plan: 155, actual: 137, planPct: 80.0,
  },
  {
    name: "Галина", color: "#f472b6",
    totalBase: 171, newLeads: 66,
    stuckFTD: 74, stuck2: 23, stuck3: 19, vip: 55,
    stuckFTDpct: 43, stuck2pct: 13, stuck3pct: 11, vipPct: 32,
    newStuckFTD: 31, newStuck2: 9, newStuck3: 6, newVip: 5,
    newStuckFTDpct: 47, newStuck2pct: 14, newStuck3pct: 9, newVipPct: 8,
    revenue: 21236.76, plan: 170, actual: 157, planPct: 79.41,
  },
  {
    name: "Никита", color: "#34d399",
    totalBase: 180, newLeads: 41,
    stuckFTD: 71, stuck2: 27, stuck3: 22, vip: 60,
    stuckFTDpct: 39, stuck2pct: 15, stuck3pct: 12, vipPct: 33,
    newStuckFTD: 16, newStuck2: 5, newStuck3: 5, newVip: 4,
    newStuckFTDpct: 39, newStuck2pct: 12, newStuck3pct: 12, newVipPct: 10,
    revenue: 17210.40, plan: 165, actual: 113, planPct: 64.24,
  },
];

const CATEGORIES = ["Активация FTD→2dep", "Работа с командой", "Рост VIP базы", "Аналитика", "Процессы"];
const CAT_COLORS = {
  "Активация FTD→2dep": "#ef4444",
  "Работа с командой": "#a78bfa",
  "Рост VIP базы": "#34d399",
  "Аналитика": "#fbbf24",
  "Процессы": "#38bdf8",
};

const INITIAL_TASKS = [
  { id: 1, name: "Разобрать почему у Артура 43% лидов застряли после FTD", category: "Активация FTD→2dep", impact: 5, effort: 2, note: "56 из 129 лидов не сделали 2й dep — главная дыра у Артура" },
  { id: 2, name: "Разговор с Никитой про график — проблема в дисциплине, не в скиллах", category: "Работа с командой", impact: 5, effort: 4, note: "64% плана — не работал на выходных и после основного времени. Разговор в конце месяца" },
  { id: 3, name: "Разобрать как Алексей переводит лидов в VIP (46% базы в 5+ dep)", category: "Рост VIP базы", impact: 5, effort: 2, note: "Почти половина базы Алексея — VIP. Именно отсюда его $47k выручки" },
  { id: 4, name: "Создать процесс реактивации застрявших на FTD", category: "Активация FTD→2dep", impact: 5, effort: 3, note: "У всей команды 22–43% лидов застряли после FTD — огромный потенциал" },
  { id: 5, name: "Дать Галине время — цель март: 100% плана", category: "Работа с командой", impact: 4, effort: 2, note: "Первый месяц в retention, чужая база. В марте своя база → ждём 100%" },
  { id: 6, name: "Установить KPI по % VIP лидов для каждого менеджера", category: "Процессы", impact: 5, effort: 2, note: "VIP лиды дают основную выручку — этот показатель важнее общего кол-ва депозитов" },
  { id: 7, name: "Разобрать лучшие дни февраля (17, 19, 23 фев)", category: "Аналитика", impact: 4, effort: 2, note: "19 фев: $8317 — что делала команда в этот день?" },
  { id: 8, name: "Построить систему офферов для перевода stuck2 → 3dep+", category: "Рост VIP базы", impact: 5, effort: 4, note: "У Алексея 48 лидов застряли на 2dep — если сдвинуть половину, выручка вырастет" },
  { id: 9, name: "Разобрать лучшие воронки по гео (ITA GAMBLING FB — 122%)", category: "Аналитика", impact: 4, effort: 3, note: "Лучшие гео дают намного лучшую конверсию" },
  { id: 10, name: "Сделать шаблоны работы с VIP лидами на основе практик Алексея", category: "Процессы", impact: 4, effort: 3, note: "Стандартизировать лучшие практики и передать команде" },
  { id: 11, name: "Запуск программы лояльности для всей базы сразу", category: "Рост VIP базы", impact: 3, effort: 5, note: "Слишком широко — сначала закрыть дыры в активации FTD→2dep" },
];

const QUADRANTS = [
  { label: "🚀 Делать сейчас", color: "#22c55e", bg: "#052e16", border: "#166534", desc: "Высокий эффект · Мало усилий" },
  { label: "📅 Запланировать",  color: "#60a5fa", bg: "#172554", border: "#1e40af", desc: "Высокий эффект · Много усилий" },
  { label: "⚡ По возможности", color: "#fbbf24", bg: "#422006", border: "#92400e", desc: "Меньший эффект · Мало усилий" },
  { label: "🗑 Пересмотреть",   color: "#f87171", bg: "#450a0a", border: "#991b1b", desc: "Меньший эффект · Много усилий" },
];

function getQ(impact, effort) {
  if (impact >= 4 && effort <= 3) return 0;
  if (impact >= 4 && effort > 3)  return 1;
  if (impact < 4  && effort <= 3) return 2;
  return 3;
}

const TRACKER_INIT = [{ week: "Фев (база)", Алексей: 46, Артур: 29, Галина: 32, Никита: 33 }];
let nid = INITIAL_TASKS.length + 1;

export default function App() {
  const [section, setSection]     = useState("analytics");
  const [tasks, setTasks]         = useState(INITIAL_TASKS);
  const [tracker, setTracker]     = useState(TRACKER_INIT);
  const [filterCat, setFilterCat] = useState("Все");
  const [expanded, setExpanded]   = useState(null);
  const [showNew, setShowNew]     = useState(false);
  const [showWeek, setShowWeek]   = useState(false);
  const [viewNew, setViewNew]     = useState(false);
  const [taskForm, setTaskForm]   = useState({ name: "", category: CATEGORIES[0], impact: 4, effort: 2, note: "" });
  const [weekForm, setWeekForm]   = useState({ week: "", Алексей: "", Артур: "", Галина: "", Никита: "" });

  function addTask() {
    if (!taskForm.name.trim()) return;
    setTasks([...tasks, { ...taskForm, id: nid++ }]);
    setTaskForm({ name: "", category: CATEGORIES[0], impact: 4, effort: 2, note: "" });
    setShowNew(false);
  }

  function addWeek() {
    if (!weekForm.week.trim()) return;
    const entry = { week: weekForm.week };
    MANAGERS.forEach(m => { entry[m.name] = weekForm[m.name] !== "" ? +weekForm[m.name] : null; });
    setTracker([...tracker, entry]);
    setWeekForm({ week: "", Алексей: "", Артур: "", Галина: "", Никита: "" });
    setShowWeek(false);
  }

  const filtered = filterCat === "Все" ? tasks : tasks.filter(t => t.category === filterCat);
  const grouped  = [0,1,2,3].map(q => ({ ...QUADRANTS[q], tasks: filtered.filter(t => getQ(t.impact, t.effort) === q) }));
  const latest   = tracker[tracker.length - 1];
  const inp = { padding: "8px 12px", borderRadius: 8, border: "1px solid #1e293b", background: "#080d1a", color: "#fff", fontSize: 13 };
  const card = { background: "#0d1425", borderRadius: 14, padding: 20 };

  return (
    <div style={{ fontFamily: "'DM Sans','Segoe UI',sans-serif", background: "#080d1a", minHeight: "100vh", color: "#e2e8f0", display: "flex" }}>

      {/* Sidebar */}
      <div style={{ width: 200, background: "#0d1425", borderRight: "1px solid #1e293b", padding: "28px 0", flexShrink: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "0 20px 24px", borderBottom: "1px solid #1e293b" }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#a78bfa", letterSpacing: 2, textTransform: "uppercase" }}>APEX UNIT</div>
          <div style={{ fontSize: 11, color: "#334155", marginTop: 3 }}>Retention Dashboard</div>
        </div>
        <div style={{ padding: "16px 12px", flex: 1 }}>
          {[{ id: "analytics", label: "📊 Аналитика" }, { id: "matrix", label: "🎯 Приоритеты" }, { id: "tracker", label: "📈 Трекер VIP" }].map(n => (
            <button key={n.id} onClick={() => setSection(n.id)}
              style={{ width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, marginBottom: 4,
                background: section === n.id ? "#1e1b4b" : "transparent",
                color: section === n.id ? "#a78bfa" : "#475569",
                borderLeft: section === n.id ? "3px solid #a78bfa" : "3px solid transparent" }}>
              {n.label}
            </button>
          ))}
        </div>
        <div style={{ padding: "14px 20px", borderTop: "1px solid #1e293b", fontSize: 10, color: "#1e293b" }}>Февраль 2026</div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 28, overflowY: "auto" }}>

        {/* ANALYTICS */}
        {section === "analytics" && (
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Аналитика команды</div>
            <div style={{ color: "#475569", fontSize: 13, marginBottom: 24 }}>Февраль 2026 · данные на 25.02</div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
              {[
                { l: "Общая выручка", v: "$109 082", s: "план $130 994 · 83.3%", c: "#fbbf24" },
                { l: "Депозиты факт", v: "701", s: "план 745 · 94.1%", c: "#60a5fa" },
                { l: "Всего лидов в базе", v: "737", s: "по всем менеджерам", c: "#a78bfa" },
                { l: "🔴 Застряли на FTD", v: "253", s: "34% базы не сделали 2й dep", c: "#f87171" },
              ].map((k,i) => (
                <div key={i} style={{ ...card, borderBottom: `3px solid ${k.c}`, padding: "16px 18px" }}>
                  <div style={{ color: "#475569", fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>{k.l}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginTop: 6 }}>{k.v}</div>
                  <div style={{ color: "#334155", fontSize: 11, marginTop: 6 }}>{k.s}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {[["Вся база", false], ["Только новые лиды февраля", true]].map(([label, val]) => (
                <button key={label} onClick={() => setViewNew(val)}
                  style={{ padding: "6px 16px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600,
                    background: viewNew === val ? "#a78bfa" : "#0d1425", color: viewNew === val ? "#fff" : "#475569" }}>
                  {label}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14, marginBottom: 24 }}>
              {MANAGERS.map((m,i) => {
                const sFTD = viewNew ? m.newStuckFTD : m.stuckFTD;
                const s2   = viewNew ? m.newStuck2   : m.stuck2;
                const s3   = viewNew ? m.newStuck3   : m.stuck3;
                const vip  = viewNew ? m.newVip      : m.vip;
                const sFp  = viewNew ? m.newStuckFTDpct : m.stuckFTDpct;
                const s2p  = viewNew ? m.newStuck2pct   : m.stuck2pct;
                const s3p  = viewNew ? m.newStuck3pct   : m.stuck3pct;
                const vp   = viewNew ? m.newVipPct      : m.vipPct;
                return (
                  <div key={i} style={{ ...card, border: `1px solid ${m.color}20` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 17, color: m.color }}>{m.name}</div>
                        <div style={{ color: "#334155", fontSize: 12, marginTop: 2 }}>{viewNew ? `Новых лидов: ${m.newLeads}` : `Вся база: ${m.totalBase} лидов`}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 24, fontWeight: 800, color: m.planPct >= 100 ? "#22c55e" : m.planPct >= 80 ? "#fbbf24" : "#f87171" }}>{m.planPct}%</div>
                        <div style={{ fontSize: 11, color: "#334155" }}>плана · {m.actual}/{m.plan} dep</div>
                      </div>
                    </div>
                    <div style={{ background: "#080d1a", borderRadius: 6, height: 5, marginBottom: 16 }}>
                      <div style={{ width: `${Math.min(m.planPct,100)}%`, background: m.planPct >= 100 ? "#22c55e" : m.planPct >= 80 ? "#fbbf24" : "#f87171", height: 5, borderRadius: 6 }} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 14 }}>
                      {[
                        { l: "Застряли FTD", n: sFTD, p: sFp, c: "#ef4444" },
                        { l: "Застряли 2dep", n: s2,  p: s2p, c: "#f97316" },
                        { l: "Застряли 3dep", n: s3,  p: s3p, c: "#fbbf24" },
                        { l: "VIP (5+ dep)",  n: vip, p: vp,  c: "#22c55e" },
                      ].map((item,j) => (
                        <div key={j} style={{ background: "#080d1a", borderRadius: 8, padding: 10, textAlign: "center", borderBottom: `2px solid ${item.c}` }}>
                          <div style={{ fontSize: 9, color: "#334155", marginBottom: 4, lineHeight: 1.3 }}>{item.l}</div>
                          <div style={{ fontSize: 20, fontWeight: 800, color: item.c }}>{item.n}</div>
                          <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>{item.p}%</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ fontSize: 12, color: "#475569" }}>
                      Выручка: <span style={{ color: m.color, fontWeight: 700 }}>${m.revenue.toLocaleString()}</span>
                      <span style={{ marginLeft: 14, color: "#334155" }}>VIP в базе: <span style={{ color: "#22c55e", fontWeight: 700 }}>{m.vipPct}%</span></span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={card}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>% VIP лидов в базе</div>
                <div style={{ fontSize: 11, color: "#475569", marginBottom: 16 }}>Цель — растить долю 5+ dep</div>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={MANAGERS.map(m => ({ name: m.name, "VIP%": m.vipPct }))}>
                    <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#334155", fontSize: 10 }} axisLine={false} tickLine={false} unit="%" domain={[0,60]} />
                    <Tooltip contentStyle={{ background: "#080d1a", border: "1px solid #1e293b", borderRadius: 8 }} formatter={v => `${v}%`} />
                    <Bar dataKey="VIP%" radius={[5,5,0,0]}>{MANAGERS.map((m,i) => <Cell key={i} fill={m.color} />)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={card}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>% застрявших после FTD</div>
                <div style={{ fontSize: 11, color: "#475569", marginBottom: 16 }}>Главная точка потери</div>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={MANAGERS.map(m => ({ name: m.name, "Потери%": m.stuckFTDpct }))}>
                    <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#334155", fontSize: 10 }} axisLine={false} tickLine={false} unit="%" domain={[0,60]} />
                    <Tooltip contentStyle={{ background: "#080d1a", border: "1px solid #1e293b", borderRadius: 8 }} formatter={v => `${v}%`} />
                    <Bar dataKey="Потери%" radius={[5,5,0,0]}>{MANAGERS.map((m,i) => <Cell key={i} fill="#f87171" />)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* MATRIX */}
        {section === "matrix" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Матрица приоритетов</div>
                <div style={{ color: "#475569", fontSize: 13 }}>Обновлено с правильными данными</div>
              </div>
              <button onClick={() => setShowNew(!showNew)}
                style={{ padding: "9px 20px", borderRadius: 20, background: "#a78bfa", color: "#fff", border: "none", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>
                + Добавить задачу
              </button>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              {["Все", ...CATEGORIES].map(c => (
                <button key={c} onClick={() => setFilterCat(c)}
                  style={{ padding: "5px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600,
                    background: filterCat === c ? (CAT_COLORS[c] || "#a78bfa") : "#0d1425",
                    color: filterCat === c ? "#fff" : "#475569" }}>
                  {c}
                </button>
              ))}
            </div>

            {showNew && (
              <div style={{ ...card, marginBottom: 16, border: "1px solid #1e293b" }}>
                <div style={{ fontWeight: 700, marginBottom: 12 }}>Новая задача</div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
                  <input placeholder="Название" value={taskForm.name} onChange={e => setTaskForm({...taskForm, name: e.target.value})} style={{ ...inp, flex: 2, minWidth: 180 }} />
                  <select value={taskForm.category} onChange={e => setTaskForm({...taskForm, category: e.target.value})} style={{ ...inp, flex: 1, minWidth: 150 }}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <input placeholder="Примечание" value={taskForm.note} onChange={e => setTaskForm({...taskForm, note: e.target.value})} style={{ ...inp, width: "100%", marginBottom: 12, boxSizing: "border-box" }} />
                <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-end" }}>
                  <label style={{ fontSize: 12, color: "#475569" }}>Эффект: <strong style={{ color: "#fff" }}>{taskForm.impact}/5</strong>
                    <input type="range" min={1} max={5} value={taskForm.impact} onChange={e => setTaskForm({...taskForm, impact: +e.target.value})} style={{ display: "block", width: 140, marginTop: 4 }} />
                  </label>
                  <label style={{ fontSize: 12, color: "#475569" }}>Усилия: <strong style={{ color: "#fff" }}>{taskForm.effort}/5</strong>
                    <input type="range" min={1} max={5} value={taskForm.effort} onChange={e => setTaskForm({...taskForm, effort: +e.target.value})} style={{ display: "block", width: 140, marginTop: 4 }} />
                  </label>
                  <button onClick={addTask} style={{ padding: "8px 22px", borderRadius: 8, background: "#22c55e", color: "#fff", border: "none", cursor: "pointer", fontWeight: 700 }}>Добавить</button>
                </div>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {grouped.map((q, qi) => (
                <div key={qi} style={{ background: q.bg, border: `1.5px solid ${q.border}`, borderRadius: 14, padding: 16 }}>
                  <div style={{ color: q.color, fontWeight: 800, fontSize: 14 }}>{q.label}</div>
                  <div style={{ fontSize: 11, color: "#334155", marginBottom: 12 }}>{q.desc}</div>
                  {q.tasks.length === 0 && <div style={{ color: "#1e293b", fontSize: 12, textAlign: "center", padding: "16px 0" }}>Нет задач</div>}
                  {q.tasks.map(t => (
                    <div key={t.id} onClick={() => setExpanded(expanded === t.id ? null : t.id)}
                      style={{ background: "#080d1a", borderRadius: 10, padding: "10px 12px", marginBottom: 8, cursor: "pointer", border: `1px solid ${expanded === t.id ? CAT_COLORS[t.category] : "#0d1425"}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0", lineHeight: 1.4 }}>{t.name}</div>
                          <div style={{ marginTop: 6, display: "flex", gap: 6 }}>
                            <span style={{ background: CAT_COLORS[t.category] + "20", color: CAT_COLORS[t.category], borderRadius: 5, padding: "1px 7px", fontSize: 10, fontWeight: 700 }}>{t.category}</span>
                            <span style={{ fontSize: 10, color: "#334155" }}>🎯{t.impact} ⚡{t.effort}</span>
                          </div>
                          {expanded === t.id && t.note && (
                            <div style={{ marginTop: 8, padding: "7px 10px", background: "#0d1425", borderRadius: 7, fontSize: 11, color: "#64748b", lineHeight: 1.5 }}>💬 {t.note}</div>
                          )}
                        </div>
                        <button onClick={e => { e.stopPropagation(); setTasks(tasks.filter(x => x.id !== t.id)); }}
                          style={{ background: "none", border: "none", cursor: "pointer", color: "#1e293b", fontSize: 18, paddingLeft: 8 }}>×</button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TRACKER */}
        {section === "tracker" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Трекер: % VIP лидов в базе</div>
                <div style={{ color: "#475569", fontSize: 13 }}>Цель — растить долю VIP (5+ dep) каждый месяц</div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setShowWeek(!showWeek)}
                  style={{ padding: "9px 20px", borderRadius: 20, background: "#22c55e", color: "#fff", border: "none", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>
                  + Добавить период
                </button>
                {tracker.length > 1 && (
                  <button onClick={() => setTracker(tracker.slice(0,-1))}
                    style={{ padding: "9px 16px", borderRadius: 20, background: "#0d1425", color: "#475569", border: "none", cursor: "pointer", fontSize: 13 }}>
                    ✕ Удалить последний
                  </button>
                )}
              </div>
            </div>

            {showWeek && (
              <div style={{ ...card, marginBottom: 16, border: "1px solid #1e293b" }}>
                <div style={{ fontWeight: 700, marginBottom: 12 }}>Новый период</div>
                <input placeholder="Название (напр. Март)" value={weekForm.week} onChange={e => setWeekForm({...weekForm, week: e.target.value})}
                  style={{ ...inp, width: "100%", marginBottom: 12, boxSizing: "border-box" }} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
                  {MANAGERS.map(m => (
                    <div key={m.name}>
                      <div style={{ fontSize: 11, color: m.color, fontWeight: 700, marginBottom: 5 }}>{m.name} (сейчас {m.vipPct}%)</div>
                      <input placeholder="% VIP" value={weekForm[m.name]} onChange={e => setWeekForm({...weekForm, [m.name]: e.target.value})} type="number" min={0} max={100}
                        style={{ ...inp, width: "100%", boxSizing: "border-box", border: `1px solid ${m.color}30` }} />
                    </div>
                  ))}
                </div>
                <button onClick={addWeek} style={{ padding: "8px 24px", borderRadius: 8, background: "#22c55e", color: "#fff", border: "none", cursor: "pointer", fontWeight: 700 }}>Сохранить</button>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
              {MANAGERS.map(m => {
                const curr  = latest[m.name];
                const prev  = tracker.length > 1 ? tracker[tracker.length-2][m.name] : null;
                const delta = prev != null && curr != null ? curr - prev : null;
                return (
                  <div key={m.name} style={{ ...card, borderTop: `3px solid ${m.color}` }}>
                    <div style={{ color: m.color, fontWeight: 800, fontSize: 14 }}>{m.name}</div>
                    <div style={{ fontSize: 34, fontWeight: 800, color: "#fff", marginTop: 8 }}>{curr != null ? `${curr}%` : "—"}</div>
                    <div style={{ fontSize: 12, color: "#334155", marginTop: 4 }}>VIP лидов в базе</div>
                    {delta != null && <div style={{ marginTop: 6, color: delta > 0 ? "#22c55e" : delta < 0 ? "#f87171" : "#64748b", fontWeight: 700, fontSize: 13 }}>{delta > 0 ? "▲ +" : "▼ "}{delta}%</div>}
                  </div>
                );
              })}
            </div>

            <div style={{ ...card, marginBottom: 14 }}>
              <div style={{ fontWeight: 700, marginBottom: 20 }}>Динамика % VIP по периодам</div>
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={tracker}>
                  <XAxis dataKey="week" tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#334155", fontSize: 11 }} axisLine={false} tickLine={false} unit="%" domain={[0,70]} />
                  <Tooltip contentStyle={{ background: "#080d1a", border: "1px solid #1e293b", borderRadius: 8 }} formatter={v => v != null ? `${v}%` : "—"} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  {MANAGERS.map(m => <Line key={m.name} type="monotone" dataKey={m.name} stroke={m.color} strokeWidth={2.5} dot={{ r: 5, fill: m.color }} activeDot={{ r: 7 }} connectNulls />)}
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={card}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: "#080d1a" }}>
                    <th style={{ padding: "12px 16px", textAlign: "left", color: "#334155", fontWeight: 600 }}>Период</th>
                    {MANAGERS.map(m => <th key={m.name} style={{ padding: "12px 16px", textAlign: "center", color: m.color, fontWeight: 700 }}>{m.name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {tracker.map((row, i) => (
                    <tr key={i} style={{ borderTop: "1px solid #0d1425" }}>
                      <td style={{ padding: "11px 16px", color: i === 0 ? "#475569" : "#94a3b8", fontWeight: i === 0 ? 700 : 400 }}>{row.week}</td>
                      {MANAGERS.map(m => {
                        const val = row[m.name];
                        const prev = i > 0 ? tracker[i-1][m.name] : null;
                        const up = prev != null && val != null && val > prev;
                        const dn = prev != null && val != null && val < prev;
                        return (
                          <td key={m.name} style={{ padding: "11px 16px", textAlign: "center" }}>
                            <span style={{ color: i === 0 ? "#475569" : up ? "#22c55e" : dn ? "#f87171" : "#fff", fontWeight: 700 }}>
                              {val != null ? `${val}%` : "—"}{up ? " ▲" : dn ? " ▼" : ""}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
