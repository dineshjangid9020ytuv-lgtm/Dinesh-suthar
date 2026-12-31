import { useLiveQuery } from "dexie-react-hooks";
import { db } from "./db";
import { T } from "./i18n";
import { dayKey, groupByDay, lastDays, malaState, fmt } from "./lib";
import type { Prefs } from "./useApp";
export function useStats(tz: string, target: number) {
  return useLiveQuery(async () => {
    const total = await db.events.count();
    const recent = await db.events.where("ts").above(Date.now() - 35 * 86400000).toArray();
    const by = groupByDay(recent.map(e => e.ts), tz);
    const today = by.get(dayKey(Date.now(), tz)) || 0;
    const sess = new Map<string, number[]>();
    for (const e of await db.events.toArray()) { const a = sess.get(e.sessionId) || []; a.push(e.ts); sess.set(e.sessionId, a); }
    let active = 0, longest = 0;
    sess.forEach(a => { const d = Math.max(...a) - Math.min(...a); active += d; longest = Math.max(longest, d); });
    return { total, today, by, sessions: sess.size, active, longest, ...malaState(total), pct: target ? Math.min(100, Math.round(today / target * 100)) : 0, remaining: Math.max(0, target - today) };
  }, [tz, target]);
}
export default function Stats({ p }: { p: Prefs }) {
  const t = T[p.lang]; const s = useStats(p.tz, p.target); if (!s) return null;
  const week = lastDays(7, p.tz), month = lastDays(30, p.tz);
  const wk = week.map(d => s.by.get(d) || 0); const max = Math.max(1, ...wk);
  const sum = (a: string[]) => a.reduce((n, d) => n + (s.by.get(d) || 0), 0);
  const Card = ({ l, v }: { l: string; v: string | number }) => <div className="card"><div className="lbl">{l}</div><div className="val">{v}</div></div>;
  return (
    <div className="stack">
      <div className="grid">
        <Card l={t.today} v={s.today} /><Card l={t.lifetime} v={s.total} /><Card l={t.malas} v={s.malas} /><Card l={t.curMala} v={`${s.beads}/108`} />
        <Card l={t.target} v={p.target} /><Card l={t.remaining} v={s.remaining} /><Card l={t.sessions} v={s.sessions} /><Card l={t.activeTime} v={fmt(s.active)} />
      </div>
      <div className="bar"><div style={{ width: s.pct + "%" }} /></div><small>{s.pct}% {t.percent}</small>
      <div className="card"><div className="lbl">{t.week}: {sum(week)}</div>
        <div className="chart">{wk.map((v, i) => <div key={i} title={`${week[i]}: ${v}`} style={{ height: Math.max(4, v / max * 100) + "%" }} />)}</div></div>
      <div className="card"><div className="lbl">{t.month}: {sum(month)}</div></div>
    </div>
  );
}
