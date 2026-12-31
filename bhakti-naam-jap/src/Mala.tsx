import { MALA } from "./lib";
export default function Mala({ beads, malas }: { beads: number; malas: number }) {
  const R = 130, C = 150;
  return (
    <svg viewBox="0 0 300 300" className="mala" role="img" aria-label={`${beads} / ${MALA}`}>
      {Array.from({ length: MALA }, (_, i) => {
        const a = (i / MALA) * 2 * Math.PI - Math.PI / 2;
        const on = i < beads;
        return <circle key={i} cx={C + R * Math.cos(a)} cy={C + R * Math.sin(a)} r={on ? 5 : 4.6} className={on ? "bead on" : "bead"} />;
      })}
      <text x="150" y="146" textAnchor="middle" className="mala-num">{beads}</text>
      <text x="150" y="172" textAnchor="middle" className="mala-sub">{malas} × {MALA}</text>
    </svg>
  );
}
