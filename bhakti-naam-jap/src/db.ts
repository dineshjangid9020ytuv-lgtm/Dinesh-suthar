import Dexie, { Table } from "dexie";
export interface ChantEvent { id: string; ts: number; mantraId: string; sessionId: string; synced: 0 | 1; }
export interface KV { key: string; value: any; updatedAt: number; }
export interface TargetHist { id: string; day: string; target: number; ts: number; }
class DB extends Dexie {
  events!: Table<ChantEvent, string>; kv!: Table<KV, string>; targets!: Table<TargetHist, string>;
  constructor() {
    super("bhakti-naam-jap");
    this.version(1).stores({ events: "id, ts, mantraId, sessionId, synced", kv: "key", targets: "id, day" });
  }
}
export const db = new DB();
export const uid = () => crypto.randomUUID();
export async function getKV<T>(key: string, def: T): Promise<T> { const r = await db.kv.get(key); return r ? r.value : def; }
export async function setKV(key: string, value: any) { await db.kv.put({ key, value, updatedAt: Date.now() }); }
export async function addChant(mantraId: string, sessionId: string) {
  await db.events.add({ id: uid(), ts: Date.now(), mantraId, sessionId, synced: 0 });
}
export async function exportAll() {
  return { exportedAt: new Date().toISOString(), events: await db.events.toArray(), settings: await db.kv.toArray(), targets: await db.targets.toArray() };
}
export async function deleteAll() { await db.transaction("rw", db.events, db.kv, db.targets, async () => { await db.events.clear(); await db.kv.clear(); await db.targets.clear(); }); }
