import { useState } from "react";
import { T, MANTRAS } from "./i18n";
import { usePrefs } from "./useApp";
import Arena from "./Arena";
import Stats, { useStats } from "./Stats";
import Timer from "./Timer";
import { exportAll, deleteAll } from "./db";
type View = "home" | "jap" | "stats" | "settings";
export default function App() {
  const [p, update] = usePrefs(); const [view, setView] = useState<View>("home"); const t = T[p.lang];
  const s = useStats(p.tz, p.target); const m = MANTRAS.find(x => x.id === p.mantraId) || MANTRAS[0];
  const nav: [View, string][] = [["home", t.home], ["jap", t.jap], ["stats", t.stats], ["settings", t.settings]];
  async function doExport() {
    const blob = new Blob([JSON.stringify(await exportAll(), null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "naam-jap-export.json"; a.click();
  }
  return (
    <div className="app">
      <header>
        <b className="logo">🪷 {t.app}</b>
        <div className="hdr">
          <button className="btn ghost" onClick={() => update({ lang: p.lang === "hi" ? "en" : "hi" })} aria-label={t.language}>{p.lang === "hi" ? "EN" : "हि"}</button>
          <button className="btn ghost" onClick={() => update({ theme: p.theme === "day" ? "night" : "day" })} aria-label={t.theme}>{p.theme === "day" ? "🌙" : "☀️"}</button>
        </div>
      </header>
      <main>
        {view === "home" && s && (
          <div className="stack">
            <h1>{t.welcome}</h1>
            <div className="card"><div className="lbl">{t.mantra}</div><div className="val big">{p.lang === "hi" ? m.hi : m.en}</div></div>
            <div className="grid"><div className="card"><div className="lbl">{t.today}</div><div className="val">{s.today}/{p.target}</div></div>
              <div className="card"><div className="lbl">{t.lifetime}</div><div className="val">{s.total}</div></div>
              <div className="card"><div className="lbl">{t.malas}</div><div className="val">{s.malas}</div></div></div>
            <div className="bar"><div style={{ width: s.pct + "%" }} /></div>
            <button className="btn big" onClick={() => setView("jap")}>{t.start}</button>
            <div className="card"><div className="lbl">{t.timer}</div><Timer lang={p.lang} /></div>
            <small>{t.guest}</small>
          </div>)}
        {view === "jap" && <Arena p={p} update={update} />}
        {view === "stats" && <Stats p={p} />}
        {view === "settings" && (
          <div className="stack">
            <label className="card">{t.target}<input type="number" min={1} max={1000000} value={p.target} onChange={e => update({ target: Math.max(1, Math.floor(+e.target.value || 1)) })} /><small>{t.save}</small></label>
            <label className="card">{t.timezone}<input value={p.tz} onChange={e => { try { Intl.DateTimeFormat("en", { timeZone: e.target.value }); update({ tz: e.target.value }); } catch {} }} /></label>
            <button className="btn" onClick={doExport}>{t.export}</button>
            <button className="btn danger" onClick={async () => { if (confirm(t.confirmDel)) { await deleteAll(); location.reload(); } }}>{t.del}</button>
          </div>)}
      </main>
      <nav>{nav.map(([v, l]) => <button key={v} className={view === v ? "on" : ""} aria-current={view === v} onClick={() => setView(v)}>{l}</button>)}</nav>
    </div>
  );
}
