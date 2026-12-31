import { useEffect, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, getKV, setKV } from "./db";
import type { Lang } from "./i18n";
export interface Prefs { lang: Lang; theme: "day" | "night"; mantraId: string; target: number; tz: string; }
const DEF: Prefs = { lang: "hi", theme: "day", mantraId: "radha", target: 108, tz: Intl.DateTimeFormat().resolvedOptions().timeZone };
export function usePrefs() {
  const [p, setP] = useState<Prefs>(() => { try { return { ...DEF, ...JSON.parse(localStorage.getItem("prefs") || "{}") }; } catch { return DEF; } });
  const loaded = useLiveQuery(() => getKV<Prefs | null>("prefs", null), []);
  useEffect(() => { if (loaded) setP(prev => ({ ...prev, ...loaded })); }, [loaded]);
  useEffect(() => { document.documentElement.dataset.theme = p.theme; document.documentElement.lang = p.lang; }, [p.theme, p.lang]);
  const update = (patch: Partial<Prefs>) => setP(prev => {
    const n = { ...prev, ...patch };
    localStorage.setItem("prefs", JSON.stringify(n)); setKV("prefs", n);
    if (patch.target !== undefined) db.targets.put({ id: new Date().toISOString().slice(0, 10), day: new Date().toISOString().slice(0, 10), target: n.target, ts: Date.now() });
    return n;
  });
  return [p, update] as const;
}
