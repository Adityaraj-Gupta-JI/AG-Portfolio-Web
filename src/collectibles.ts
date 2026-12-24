import { useState } from 'react';
export const stickers = ['Fin mail', 'Cosmic egg', 'Swamp eye'];
export const rewards = ['Ring Wrangler', 'Current Cartographer', 'Den Detective'];
const key = 'undertow.stickers';
let memory: string[] = [];
function read() {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const data = JSON.parse(raw);
    const legacy = Array.isArray(data);
    const ids = legacy ? data : data?.version === 2 ? data.ids : null;
    const allowed = legacy ? stickers : [...stickers, ...rewards];
    if (
      Array.isArray(ids) &&
      ids.length <= allowed.length &&
      ids.every((id) => allowed.includes(id))
    )
      return [...new Set<string>(ids)];
  } catch (e) {
    if (!(e instanceof SyntaxError)) return memory;
  }
  return [];
}
export function useCollection() {
  const [found, collect] = useState(read),
    [local, save] = useState(true);
  function update(ids: string[]) {
    memory = ids;
    collect(ids);
    try {
      localStorage.setItem(key, JSON.stringify({ version: 2, ids }));
    } catch {
      save(false);
    }
  }
  function unlock(id: string) {
    if (!found.includes(id)) update([...found, id]);
  }
  return { found, local, unlock, reset: () => update([]) };
}
