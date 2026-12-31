import { useRef, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, addChant, getKV, setKV, uid } from "./db";
import { MANTRAS, T } from "./i18n";
import { malaState } from "./lib";
import Mala from "./Mala";
import Timer from "./Timer";
import type { Prefs } from "./useApp";
export default function Arena({ p, update }: { p: Prefs; update: (x: Partial<Prefs>) => void }) {
  const t = T[p.lang]; const total = useLiveQuery(() => db.events.count(), [], 0) ?? 0;
  const { malas, beads } = malaState(total);
  const last = useRef(0); const area = useRef<HTMLDivElement>(null); const [fs, setFs] = useState(false);
  const session = useRef<string>(""); const [bump, setBump] = useState(0);
  const m = MANTRAS.find(x => x.id === p.mantraId) || MANTRAS[0];
  async function ensureSession() {
    const s = await getKV<{ id: string; ts: number } | null>("session", null);
    if (s && Date.now() - s.ts < 30 * 60000) { session.current = s.id; await setKV("session", { id: s.id, ts: Date.now() }); }
    else { session.current = uid(); await setKV("session", { id: session.current, ts: Date.now() }); }
  }
  async function tap(e: React.PointerEvent) {
    if ((e.target as HTMLElement).closest("button,select,input,a")) return;
    const now = performance.now(); if (now - last.current < 60) return; last.current = now;
    await ensureSession(); await addChant(p.mantraId, session.current);
    setBump(b => b + 1); navigator.vibrate?.(8);
  }
  async function toggleFs() {
    if (!fs) { try { await area.current?.requestFullscreen?.(); } catch {} setFs(true); }
    else { if (document.fullscreenElement) await document.exitFullscreen(); setFs(false); }
  }
  return (
    <section className={"arena" + (fs ? " fs" : "")} ref={area} onPointerDown={tap}>
      <div className="arena-top">
        {fs && <button className="btn ghost" onClick={toggleFs}>← {t.back}</button>}
        <select aria-label={t.mantra} value={p.mantraId} onChange={e => update({ mantraId: e.target.value })}>
          {MANTRAS.map(x => <option key={x.id} value={x.id}>{p.lang === "hi" ? x.hi : x.en}</option>)}
        </select>
        {!fs && <button className="btn ghost" onClick={toggleFs}>⛶ {t.fullscreen}</button>}
      </div>
      <h2 className="mantra">{p.lang === "hi" ? m.hi : m.en}</h2>
      <Mala beads={beads} malas={malas} />
      <div className="count" key={bump}>{total.toLocaleString(p.lang === "hi" ? "hi-IN" : "en-IN")}</div>
      <p className="hint">{t.tapHint}</p>
      {fs && <Timer lang={p.lang} />}
    </section>
  );
}
