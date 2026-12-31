export const MALA = 108;
export const dayKey = (ts: number, tz: string) => new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(ts);
export function fmt(ms: number) { const s = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return [h, m, x].map(n => String(n).padStart(2, "0")).join(":"); }
export const malaState = (total: number) => ({ malas: Math.floor(total / MALA), beads: total % MALA });
export function groupByDay(tsList: number[], tz: string) { const m = new Map<string, number>(); for (const t of tsList) { const k = dayKey(t, tz); m.set(k, (m.get(k) || 0) + 1); } return m; }
export function lastDays(n: number, tz: string) { const out: string[] = []; for (let i = n - 1; i >= 0; i--) out.push(dayKey(Date.now() - i * 86400000, tz)); return out; }
