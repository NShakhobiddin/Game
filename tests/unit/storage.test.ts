import { describe, expect, it } from 'vitest';
import { Store, joinFromCloud, memoryLocal, newerWins, splitForCloud, type CloudBackend } from '@/platform/storage';
import { mergeByKey } from '@/core/state';

function fakeCloud(init: Record<string, string> = {}): CloudBackend & { data: Map<string, string>; fail: boolean } {
  const data = new Map(Object.entries(init));
  const c = {
    data,
    fail: false,
    async keys() {
      if (c.fail) throw new Error('offline');
      return [...data.keys()];
    },
    async getMany(keys: string[]) {
      const out: Record<string, string> = {};
      for (const k of keys) if (data.has(k)) out[k] = data.get(k)!;
      return out;
    },
    async set(key: string, value: string) {
      if (c.fail) throw new Error('offline');
      if (value.length > 4096) throw new Error('too long');
      data.set(key, value);
    },
    async remove(keys: string[]) {
      if (c.fail) throw new Error('offline');
      keys.forEach((k) => data.delete(k));
    },
  };
  return c;
}

describe('bulut uchun bo‘lish', () => {
  it('qisqa qiymat bo‘linmaydi', () => {
    expect(splitForCloud('a', 'xyz')).toEqual({ a: 'xyz' });
  });
  it('4 KB dan katta qiymat bo‘laklarga bo‘linadi va qayta yig‘iladi', () => {
    const big = 'q'.repeat(9000) + 'END';
    const parts = splitForCloud('p_ab12_k', big);
    expect(Object.keys(parts).length).toBe(4);
    for (const v of Object.values(parts)) expect(v.length).toBeLessThanOrEqual(4096);
    const { values } = joinFromCloud(parts);
    expect(values).toEqual({ p_ab12_k: big });
  });
  it('bo‘lagi yo‘qolgan qiymat tashlab yuboriladi', () => {
    const parts = splitForCloud('k', 'z'.repeat(8000));
    delete parts['k-2'];
    expect(joinFromCloud(parts).values).toEqual({});
  });
});

describe('Store', () => {
  it('yozuv darhol telefonga, keyin bulutga tushadi', async () => {
    const local = memoryLocal();
    const cloud = fakeCloud();
    const s = new Store(local, cloud, newerWins, () => 100, 5);
    await s.load();
    s.set('m', { a: 1 });
    expect(JSON.parse(local.get('m')!)).toEqual({ a: 1, u: 100 });
    expect(cloud.data.has('m')).toBe(false);
    await s.flush();
    expect(JSON.parse(cloud.data.get('m')!)).toEqual({ a: 1, u: 100 });
  });

  it('yangiroq nusxa yutadi', async () => {
    const local = memoryLocal({ m: JSON.stringify({ who: 'local', u: 5 }), x: JSON.stringify({ who: 'local', u: 9 }) });
    const cloud = fakeCloud({ m: JSON.stringify({ who: 'cloud', u: 8 }), x: JSON.stringify({ who: 'cloud', u: 2 }) });
    const s = new Store(local, cloud, newerWins, Date.now, 5);
    await s.load();
    expect(s.get<{ who: string }>('m')!.who).toBe('cloud');
    expect(s.get<{ who: string }>('x')!.who).toBe('local');
    await s.flush();
    expect(JSON.parse(cloud.data.get('x')!).who).toBe('local');
  });

  it('faqat bulutda bor kalit telefonga, faqat telefonda bori bulutga ko‘chadi', async () => {
    const local = memoryLocal({ a: '{"u":1}' });
    const cloud = fakeCloud({ b: '{"u":2}' });
    const s = new Store(local, cloud, newerWins, Date.now, 5);
    await s.load();
    expect(local.get('b')).toBe('{"u":2}');
    await s.flush();
    expect(cloud.data.get('a')).toBe('{"u":1}');
  });

  it('bulut ishlamasa ham ishlaydi va keyin qayta yuboradi', async () => {
    const local = memoryLocal();
    const cloud = fakeCloud();
    cloud.fail = true;
    const s = new Store(local, cloud, newerWins, Date.now, 5);
    await s.load();
    expect(s.cloudOk).toBe(false);
    s.set('k', { v: 1 });
    await s.flush();
    expect(cloud.data.size).toBe(0);
    cloud.fail = false;
    await s.flush();
    expect(cloud.data.has('k')).toBe(true);
    expect(s.cloudOk).toBe(true);
  });

  it('katta qiymat bulutda bo‘linadi, kichrayganda ortiqcha bo‘laklar o‘chadi', async () => {
    const cloud = fakeCloud();
    const s = new Store(memoryLocal(), cloud, newerWins, Date.now, 5);
    await s.load();
    s.set('big', { s: 'w'.repeat(9000) });
    await s.flush();
    expect(cloud.data.has('big-3')).toBe(true);
    s.set('big', { s: 'small' });
    await s.flush();
    expect(cloud.data.has('big-1')).toBe(false);
    expect(JSON.parse(cloud.data.get('big')!).s).toBe('small');
  });

  it('o‘chirish va to‘liq tozalash', async () => {
    const cloud = fakeCloud();
    const local = memoryLocal();
    const s = new Store(local, cloud, newerWins, Date.now, 5);
    await s.load();
    s.set('a', { v: 1 });
    s.set('b', { v: 2 });
    await s.flush();
    s.remove('a');
    await s.flush();
    expect(cloud.data.has('a')).toBe(false);
    await s.wipe();
    expect(cloud.data.size).toBe(0);
    expect(local.keys()).toEqual([]);
  });
});

describe('kalit turiga qarab birlashtirish', () => {
  it('stikerlar birlashtiriladi (ikkala qurilmadagi ham saqlanadi)', () => {
    const out = JSON.parse(mergeByKey('p_ab12_k', JSON.stringify({ s: 'ro.mars:10,ro.oy:12', u: 1 }), JSON.stringify({ s: 'ro.oy:11,pa.uz:9', u: 2 })));
    expect(out.s.split(',').sort()).toEqual(['pa.uz:9', 'ro.mars:10', 'ro.oy:11']);
  });
  it('kunlik statistika kattasini oladi', () => {
    const a = { t: { rocket: 100 }, o: {}, r: {}, sk: { mantiq: [2, 4] }, n: ['ro.mars'], j: [], ses: 1, x: 0, u: 1 };
    const b = { t: { rocket: 60, dino: 30 }, o: {}, r: {}, sk: { mantiq: [3, 6] }, n: ['ro.oy'], j: [], ses: 2, x: 10, u: 2 };
    const out = JSON.parse(mergeByKey('p_ab12_d_340', JSON.stringify(a), JSON.stringify(b)));
    expect(out.t).toEqual({ rocket: 100, dino: 30 });
    expect(out.sk.mantiq).toEqual([3, 6]);
    expect(out.n.sort()).toEqual(['ro.mars', 'ro.oy']);
    expect(out.ses).toBe(2);
    expect(out.x).toBe(10);
  });
});
