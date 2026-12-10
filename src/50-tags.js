// 标签：词库（带四种语言译名）来自 LoveIwara 仓库的公开数据，按当前语言瘦身后缓存在本地。
const TAG_LANGS = ['en', 'zh-CN', 'zh-TW', 'ja']; // 词库里每个标签都有这四种名字；en 是站点原名，其余是 AI 翻译
// 标签词库项目的主页：提示里「有疑问 / 想参与」点进去的地方。以后词库和这个脚本拆成独立项目，改这里和上面的 TAG_DICT_URL
const TAG_PROJECT_URL = 'https://github.com/FoxSensei001/LoveIwara/tree/master/tool/data/iwara_tags';
const TAG_DICT_URL = 'https://cdn.jsdelivr.net/gh/FoxSensei001/LoveIwara@master/tool/data/iwara_tags/iwara_tags.min.json';

// 界面上的一级组，顺序就是分组栏的顺序。词库里的 act（行为）和 fetish（癖好）在界面上合成一组 adult（成人）
const TAG_UI_GROUPS = ['work', 'character', 'music', 'genre', 'appearance', 'outfit', 'adult', 'creator', 'format', 'category', 'other'];
const TAG_RAW_GROUPS = new Set(['work', 'character', 'music', 'creator', 'appearance', 'outfit', 'act', 'fetish', 'genre', 'format', 'category', 'other']);
// 各一级组下的二级组，顺序就是浏览时的顺序。词库里写了这里没有的二级组：归进 other，没有 other 的归进最后一个
const TAG_SUBS = {
  work: ['game', 'anime_manga', 'vtuber', 'vocal_synth', 'film_tv', 'other'],
  character: ['game', 'anime_manga', 'vtuber', 'vocal_synth', 'film_tv', 'original', 'other'],
  music: ['song', 'artist'],
  appearance: ['hair_eyes', 'body', 'species', 'other'],
  outfit: ['swimwear', 'underwear', 'uniform', 'traditional', 'costume', 'accessory', 'exposure', 'other'],
  act: ['sex', 'oral', 'anal', 'masturbation', 'toy', 'group', 'position', 'other'],
  fetish: ['relationship', 'domination', 'body', 'fluid', 'monster', 'other'],
  genre: ['dance', 'story', 'music_video', 'animation', 'parody', 'setting', 'other'],
  format: ['quality', 'orientation', 'camera', 'vr', 'tool', 'other'],
};

const tagDict = (() => {
  // id → [译名, 类型, 是否敏感, 其他语言的译名（\n 分隔，只用来搜）, 一级组 g, 二级组 u, 父级 p, 知名度 r, 同义指向 a, 不进浏览 h]
  // 后六项是分组字段：旧词库没有，旧缓存里也没有（数组只有前四项），取的时候一律按缺省处理
  const map = new Map();
  let loading = null;
  // 开发包（dist/dev-bundle.js）会在最前面定义 IWE_DEV_DICT = 本机仓库里的词库；正式脚本里没有这个变量
  const DEV_DICT = typeof IWE_DEV_DICT !== 'undefined' && IWE_DEV_DICT && IWE_DEV_DICT.tags ? IWE_DEV_DICT : null;
  let ix = null; // 由 map 派生的索引（浏览名单、父子关系），map 一变就作废重算

  function fill(tags) { map.clear(); ix = null; for (const id in tags) map.set(id, tags[id]); }
  async function refresh() {
    const j = DEV_DICT || await (await fetch(TAG_DICT_URL)).json();
    const slim = {};
    for (const id in j.tags) {
      const e = j.tags[id], n = e.n || {};
      const name = n[env.tagLang] || n.en || '';
      // 别的语言的译名也留着（只用来搜）：用哪种语言都能搜到
      const alts = [...new Set(TAG_LANGS.map((l) => n[l]).filter((x) => x && x !== name).map((x) => x.toLowerCase()))].join('\n');
      const row = [name, e.y, e.s ? 1 : 0, alts, e.g || 0, e.u || 0, e.p || 0, e.r || 0, e.a || 0, e.h ? 1 : 0];
      while (row.length > 4 && !row[row.length - 1]) row.pop(); // 尾部的缺省值不存，旧词库瘦身后和以前一样大
      slim[id] = row;
    }
    fill(slim);
    store.set('dict', { v: 3, rev: j.rev, lang: env.tagLang, at: Date.now(), tags: slim });
  }
  function load() {
    if (loading) return loading;
    const cached = store.get('dict');
    // 开发包自带词库：缓存不是这一版就直接换上（不联网）
    if (DEV_DICT && !(cached && cached.v === 3 && cached.lang === env.tagLang && cached.rev === DEV_DICT.rev)) return (loading = refresh().catch(() => {}));
    if (cached && cached.v === 3 && cached.lang === env.tagLang) {
      fill(cached.tags);
      // 缓存里的词库没有分组字段（分组上线前存下的）：不等三天，隔六小时重新取一次，取到带分组的就换上。
      // 不能更勤：线上词库还没带分组的那段时间，每次取回来的都是没分组的，等于让所有人按这个间隔白下一遍
      const age = Date.now() - cached.at;
      let grouped = false;
      for (const id in cached.tags) { if (cached.tags[id][4]) { grouped = true; break; } }
      if (age > 3 * 86400e3 || (!grouped && age > 6 * 3600e3)) refresh().catch(() => {});
      return (loading = Promise.resolve());
    }
    return (loading = refresh().catch(() => {}));
  }
  const pretty = (id) => id.replace(/_/g, ' ').replace(/\b[a-z]/g, (c) => c.toUpperCase());

  // ── 分组字段的取法（旧词库 / 旧缓存没有这些字段：一律按缺省值，不报错）──
  const rawGroupOf = (e) => (e[4] && TAG_RAW_GROUPS.has(e[4]) ? e[4] : 'other');
  const uiGroupOf = (e) => { const g = rawGroupOf(e); return g === 'act' || g === 'fetish' ? 'adult' : g; };
  const rankOf = (e) => e[7] || 1;
  /** allowed：可选的「只在这些 id 里取」——Set / Map / 数组 / 判断函数都行。 */
  const allowFn = (allowed) => (!allowed ? null : typeof allowed === 'function' ? allowed
    : allowed instanceof Set || allowed instanceof Map ? (id) => allowed.has(id) : ((s) => (id) => s.has(id))(new Set(allowed)));
  function index() {
    if (ix) return ix;
    // 浏览名单和搜索名单是两份：浏览（分组、推荐、子标签）去掉同义词和隐藏项；搜索扫全量，隐藏项和同义词都要搜得到
    const browse = [], kids = new Map();
    let has = false;
    for (const [id, e] of map) {
      if (e[4]) has = true;
      if (e[8] || e[9]) continue;
      browse.push(id);
      if (e[6]) (kids.get(e[6]) || kids.set(e[6], []).get(e[6])).push(id);
    }
    return (ix = { browse, kids, has });
  }
  /** 浏览时的排序：知名度高的在前 → 子标签多的在前 → id。 */
  const byFame = (a, b) => rankOf(map.get(b)) - rankOf(map.get(a)) || ((index().kids.get(b) || []).length - (index().kids.get(a) || []).length) || (a < b ? -1 : a > b ? 1 : 0);
  /** 一个小组 ≥50 个、且至少 2 个父级各有 ≥5 个时，按父级分块（同一部作品的角色排在一起）；其余的归进最后一块（parent 为空）。 */
  function blocksOf(key, ids) {
    if (ids.length < 50) return null;
    const m = new Map();
    for (const id of ids) { const p = map.get(id)[6]; const k = p && map.has(p) ? p : ''; (m.get(k) || m.set(k, []).get(k)).push(id); }
    const big = [...m].filter(([p, l]) => p && l.length >= 5).sort((a, b) => b[1].length - a[1].length);
    if (big.length < 2) return null;
    const inBig = new Set(big.map((x) => x[0]));
    const rest = ids.filter((id) => !inBig.has(map.get(id)[6]));
    return [...big.map(([p, l]) => ({ key: key + '/' + p, parent: p, ids: l })), ...(rest.length ? [{ key: key + '/_', parent: '', ids: rest }] : [])];
  }

  const api = {
    load,
    get size() { return map.size; },
    name(id) { const e = map.get(id); return (e && e[0]) || pretty(id); },
    /** 还原成接口要的标签对象（必须带 type，否则服务端 500）。 */
    tag(id) { const e = map.get(id); return e ? { id, type: e[1], sensitive: !!e[2] } : null; },
    ofType(type) { const out = []; for (const [id, e] of map) if (e[1] === type && !e[2]) out.push(id); return out.sort((a, b) => tagDict.name(a).localeCompare(tagDict.name(b), env.tagLang)); },
    /** 译名 / 原始 id 都能搜（扫全量，隐藏项和同义词也在内）。排序见 find。 */
    search(query, limit = 40) { return api.find(query, { limit }); },
    /**
     * 同 search，多一个 allowed（只在这些 id 里搜）。
     * 排序：id 完全相等 > 译名完全相等 > id 前缀 > 译名前缀 > 译名包含 > id 包含；同一档里知名度高的在前，再是不是同义词、id 短的在前。
     */
    find(query, { limit = 40, allowed } = {}) {
      const q = String(query || '').trim().toLowerCase().replace(/\s+/g, ' ');
      if (!q) return [];
      const qi = q.replace(/ /g, '_');
      const ok = allowFn(allowed);
      const hit = [];
      for (const [id, e] of map) {
        if (ok && !ok(id)) continue;
        const name = e[0].toLowerCase(), alts = e[3] ? e[3].split('\n') : [];
        const score = id === qi ? 0 : name === q || alts.includes(q) ? 1 : id.startsWith(qi) ? 2 : name.startsWith(q) || alts.some((a) => a.startsWith(q)) ? 3
          : name.includes(q) || alts.some((a) => a.includes(q)) ? 4 : id.includes(qi) ? 5 : -1;
        if (score >= 0) hit.push([score, id, rankOf(e), e[8] ? 1 : 0]);
      }
      hit.sort((a, b) => a[0] - b[0] || b[2] - a[2] || a[3] - b[3] || a[1].length - b[1].length || (a[1] < b[1] ? -1 : 1));
      return hit.slice(0, limit).map((x) => x[1]);
    },

    // ── 分组（词库带分组字段时才有意义；没有时 hasGroups 为 false，下面的取法照常返回、不抛异常）──
    /** 词库里有没有分组字段。旧词库 / 旧缓存为 false：界面不显示分组栏和目录条。 */
    get hasGroups() { return index().has; },
    /** 界面上的一级组（act / fetish 已归成 adult；缺省 other）。不在词库里的 id 返回 null。 */
    group(id) { const e = map.get(id); return e ? uiGroupOf(e) : null; },
    /** 词库里的一级组（act / fetish 分开；缺省 other）。 */
    rawGroup(id) { const e = map.get(id); return e ? rawGroupOf(e) : null; },
    sub(id) { const e = map.get(id); return (e && e[5]) || ''; },
    parent(id) { const e = map.get(id); return (e && e[6]) || ''; },
    /** 知名度 1–3，缺省 1。 */
    rank(id) { const e = map.get(id); return e ? rankOf(e) : 1; },
    /** 同义词指向的规范 id；不是同义词返回空串。 */
    alias(id) { const e = map.get(id); return (e && e[8]) || ''; },
    hidden(id) { const e = map.get(id); return !!(e && e[9]); },
    /** 可浏览的标签（去掉同义词和隐藏项），按知名度排好。uiGroup 不给就是全部。 */
    browsable(uiGroup, allowed) {
      const ok = allowFn(allowed);
      return index().browse.filter((id) => (!uiGroup || uiGroupOf(map.get(id)) === uiGroup) && (!ok || ok(id))).sort(byFame);
    },
    /**
     * 一级组在浏览页上的小组：[{ key, group, sub, ids, blocks }]，key 形如 'character.game'（没有二级组的一级组就是 'creator' 这样）。
     * adult 依次是 act 的小组、fetish 的小组。blocks 为 null 或 [{ key, parent, ids }]（见 blocksOf）。
     */
    sectionsOf(uiGroup, allowed) {
      const list = api.browsable(uiGroup, allowed), out = [];
      const split = (g, ids) => {
        const subs = TAG_SUBS[g];
        if (!subs) { if (ids.length) out.push({ key: g, group: g, sub: '', ids, blocks: blocksOf(g, ids) }); return; }
        const m = new Map(subs.map((k) => [k, []]));
        const fallback = m.has('other') ? 'other' : subs[subs.length - 1];
        for (const id of ids) { const u = map.get(id)[5]; m.get(m.has(u) ? u : fallback).push(id); }
        for (const k of subs) { const l = m.get(k); if (l.length) out.push({ key: g + '.' + k, group: g, sub: k, ids: l, blocks: blocksOf(g + '.' + k, l) }); }
      };
      if (uiGroup === 'adult') { split('act', list.filter((id) => rawGroupOf(map.get(id)) === 'act')); split('fetish', list.filter((id) => rawGroupOf(map.get(id)) === 'fetish')); }
      else split(uiGroup, list);
      return out;
    },
    /** 某个标签（一般是作品）下面的可浏览子标签，按知名度排好。 */
    childrenOf(id, allowed) {
      const ok = allowFn(allowed);
      return (index().kids.get(id) || []).filter((k) => !ok || ok(k)).sort(byFame);
    },
  };
  return api;
})();

// ── 用过的标签：选中过的就记下来（不含类别，敏感标签也记），下次发布直接点；可以从这里移除 ──
const tagMemory = {
  used: () => store.get('tagUsed', []),
  /** 记一个标签，返回是否是新记下的。新的排在最前，老的不挪位置（免得点一下整排跳动）。 */
  remember(tg) {
    if (!tg || tg.type === 'category') return false;
    const list = tagMemory.used();
    if (list.some((x) => x.id === tg.id)) return false;
    list.unshift({ id: tg.id, type: tg.type, sensitive: !!tg.sensitive });
    store.set('tagUsed', list.slice(0, 80));
    return true;
  },
  forget(id) { store.set('tagUsed', tagMemory.used().filter((x) => x.id !== id)); },
  restore(list) { store.set('tagUsed', list); },
  /** 发布成功时调用：记下这一次的整组标签（「上次用过」一键加回）。 */
  bump(tags) {
    store.set('lastTags', tags);
    for (const tg of tags) tagMemory.remember(tg);
  },
  last: () => store.get('lastTags', []),
};

// 标签对象排成一行的小块：模板（60-templates.js）、发布那一步（75-wizard.js）在用
STYLE.push(`
.chips{display:flex;flex-wrap:wrap;gap:8px}
`);

// 标签类型 → 显示用的字串键（模板 60-templates.js 在用）
const TAG_KIND = { character: 'characters', source: 'series', general: 'general', category: 'category' };
