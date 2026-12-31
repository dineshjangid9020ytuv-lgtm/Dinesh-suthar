import { useEffect, useRef, useState } from "react";
import { getKV, setKV } from "./db";
import { fmt } from "./lib";
import { T, Lang } from "./i18n";
interface TS { mode: "up" | "down"; running: boolean; startedAt: number; acc: number; duration: number; fired: boolean; }
const INIT: TS = { mode: "up", running: false, startedAt: 0, acc: 0, duration: 15 * 60000, fired: false };
export default function Timer({ lang }: { lang: Lang }) {
  const t = T[lang]; const [s, setS] = useState<TS>(INIT); const [, tick] = useState(0); const ready = useRef(false);
  useEffect(() => { getKV<TS>("timer", INIT).then(v => { setS(v); ready.current = true; }); }, []);
  useEffect(() => { if (ready.current) setKV("timer", s); }, [s]);
  useEffect(() => { if (!s.running) return; const id = setInterval(() => tick(n => n + 1), 250); return () => clearInterval(id); }, [s.running]);
  const elapsed = s.acc + (s.running ? Date.now() - s.startedAt : 0);
  const shown = s.mode === "up" ? elapsed : Math.max(0, s.duration - elapsed);
  const finished = s.mode === "down" && elapsed >= s.duration;
  useEffect(() => { if (finished && s.running) { setS(p => ({ ...p, running: false, acc: p.duration, fired: true })); navigator.vibrate?.([200, 100, 200]); } }, [finished, s.running]);
  const start = () => setS(p => ({ ...p, running: true, startedAt: Date.now(), fired: false }));
  const pause = () => setS(p => ({ ...p, running: false, acc: p.acc + Date.now() - p.startedAt }));
  const reset = () => setS(p => ({ ...p, running: false, acc: 0, startedAt: 0, fired: false }));
  return (
    <div className="timer">
      <div className="seg">
        <button className={s.mode === "up" ? "on" : ""} onClick={() => setS({ ...INIT, duration: s.duration, mode: "up" })}>{t.countUp}</button>
        <button className={s.mode === "down" ? "on" : ""} onClick={() => setS({ ...INIT, duration: s.duration, mode: "down" })}>{t.countDown}</button>
      </div>
      <div className="time" aria-live="off">{fmt(shown)}</div>
      {s.mode === "down" && !s.running && elapsed === 0 && (
        <label className="row">{t.minutes}<input type="number" min={1} max={600} value={Math.round(s.duration / 60000)} onChange={e => setS(p => ({ ...p, duration: Math.max(1, Math.min(600, +e.target.value || 1)) * 60000 }))} /></label>
      )}
      {s.fired && <div className="toast">{t.done} 🙏</div>}
      <div className="row">
        {!s.running ? <button className="btn" onClick={start} disabled={finished}>{elapsed > 0 ? t.resume : t.jap}</button> : <button className="btn" onClick={pause}>{t.pause}</button>}
        <button className="btn ghost" onClick={reset}>{t.reset}</button>
      </div>
    </div>
  );
}
