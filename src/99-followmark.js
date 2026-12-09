// 关注的人：头像右下角一枚主题色对勾徽章（GitHub issue #141）。
// 2026-12-09 用户在六版设计里选了 A 版徽章，并去掉了原来「名字变色 + 已关注小标签」，只留徽章。
//
// ⛔ 不能用列表里 user.following 判断：作品列表接口（订阅动态、热门、按作者查）里的 following 一律是 false，
//    哪怕是你关注的人；只有 /profile/<用户名> 给的是对的（2026-12-09 在用户的真实账号上实测）。
// 不主动拉关注列表（2026-12-09 用户决定）：只记旁听到的个人页结果和页面上亲手点的关注 / 取关，
// 按账号存在本地。所以对勾只出现在「打开过个人页」或「亲手关注过」的人身上。
const iweFollows = (() => {
  const KEY = 'followKnown';
  store.del('followIds'); // 上一版主动拉取的整份关注列表（已弃用）：清掉，免得占着本地存储
  // 按登录凭证区分：换了账号（令牌变了）旧记录作废
  const owner = () => { const t = localStorage.getItem('token') || ''; return t.slice(-16); }; // token-ok
  let ids = null, loadedFor = null;
  const load = () => {
    const who = owner();
    if (loadedFor === who && ids) return;
    loadedFor = who;
    const c = store.get(KEY);
    ids = new Set(c && c.owner === who && Array.isArray(c.ids) ? c.ids : []);
  };
  return {
    /** 这个用户 id 是不是已知的「我关注的人」 */
    has(id) { if (!api.signedIn()) return false; load(); return !!(id && ids.has(id)); },
    set(id, on) {
      if (!api.signedIn() || !id) return;
      load();
      if (on === ids.has(id)) return;
      if (on) ids.add(id); else ids.delete(id);
      store.set(KEY, { owner: loadedFor, ids: [...ids] });
    },
  };
})();

(() => {
  // 关注 / 取关：POST / DELETE /user/<id>/followers。成功后改关注集合
  siteData.onWrite((url, method, statusP) => {
    const m = /\/user\/([^/?#]+)\/followers(\?|$)/.exec(url);
    if (!m || (method !== 'POST' && method !== 'DELETE')) return;
    statusP.then((s) => {
      if (s < 200 || s >= 300) return;
      iweFollows.set(m[1], method === 'POST');
      site.schedule();
    });
  });
  // 个人页接口给的 following 是准的：旁听到就记下来（列表接口的一律是 false，不能用）
  siteData.onApi((url, json) => {
    if (/\/\/api\.iwara\.tv\/profile\/[^/?#]+(\?|$)/.test(url) && json && json.user && json.user.id) iweFollows.set(json.user.id, json.user.following === true);
    site.schedule();
  });
})();

// 站点各处的头像（评论、作品卡片、论坛、用户列表）都是 .avatar__outer > .avatar__inner（圆形、裁切）> img，
// 徽章挂在 .avatar__outer 上才不会被圆形裁掉。
// 订阅页、首页的「订阅」区块不标：订阅列表只该标「特别关注」，网站没有这个概念（只有 App 有），插件就什么都不标。
// 作者页上那位作者自己的作品卡片、详情页右栏「更多来自用户」不标（整片都是同一个人），页面上别人的头像（评论区）照标。
(() => {
  const AV = 'img[src*="/image/avatar/"], img[src*="/images/default-avatar"]';
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const nameOf = (a) => {
    const m = a && /^\/profile\/([^/?#]+)/.exec(a.getAttribute('href') || '');
    if (!m) return null;
    try { return decodeURIComponent(m[1]); } catch { return m[1]; }
  };
  const ownerOfPage = () => { const m = /^\/profile\/([^/?#]+)/.exec(location.pathname); return m ? decodeURIComponent(m[1]).toLowerCase() : null; };
  // 标记只用 data-iwe-fb 属性和 .iwe-fb 子节点（翻页模块克隆卡片时会清掉它们，下一轮扫描重新补上）
  const unbadge = (outer) => { outer.querySelectorAll(':scope > .iwe-fb').forEach((e) => e.remove()); outer.removeAttribute('data-iwe-fb'); };

  site.register('followBadge', {
    match: (path) => !/^\/subscriptions(\/|$)/.test(path),
    css: `
[data-iwe-fb] { position: relative; }
.iwe-fb { position: absolute; right: -2px; bottom: -2px; width: 42%; aspect-ratio: 1; min-width: 12px; max-width: 22px;
  border-radius: 50%; background: var(--primary, #1ab394); box-shadow: 0 0 0 2px var(--iwe-fb-ring, #fff);
  display: grid; place-items: center; pointer-events: none; z-index: 1; }
.iwe-fb svg { width: 70%; height: 70%; display: block; }
body.dark .iwe-fb { --iwe-fb-ring: #1a1a1a; }
`,
    scan() {
      const owner = ownerOfPage();
      // 首页「订阅」区块：区块里有通往 /subscriptions 的按钮（站点原来的「查看更多」或我们换上的图标钮）
      const subBlocks = location.pathname === '/' ? [...document.querySelectorAll('.block')].filter((b) => b.querySelector('a[href^="/subscriptions"]')) : [];
      for (const img of document.querySelectorAll(AV)) {
        const outer = img.closest('.avatar__outer');
        if (!outer) continue;
        const name = nameOf(img.closest('a[href^="/profile/"]'));
        const seen = outer.getAttribute('data-iwe-fb');
        const u = name && siteData.user(name);
        const skip = !u || (owner && name.toLowerCase() === owner && img.closest('.videoTeaser, .imageTeaser')) || img.closest('.moreFromUser__items') || subBlocks.some((b) => b.contains(img));
        if (skip) { if (seen) unbadge(outer); continue; }
        const on = iweFollows.has(u.id);
        const sig = name + (on ? '|1' : '|0');
        if (seen === sig && (!on || outer.querySelector(':scope > .iwe-fb'))) continue;
        unbadge(outer);
        outer.setAttribute('data-iwe-fb', sig);
        if (on) { const b = h('span.iwe-fb'); b.innerHTML = CHECK; outer.append(b); }
      }
    },
    leave() { document.querySelectorAll('[data-iwe-fb]').forEach(unbadge); },
  });
})();
