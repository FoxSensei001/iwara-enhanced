// 列表卡片标出「已关注」的作者（GitHub issue #141）：作者名变成主题色，名字后面带一枚「已关注」小标签。
//
// 数据不额外请求：登录状态下站点自己拉列表时，每条作品的 user 里就带着 following（旁听见 siteData）。
// 没登录时接口里 following 一律是 false，自然不标。
// 订阅页、作者页不标：订阅页的作品全是关注的人发的，作者页整页是同一个人，逐张标只是噪音。
// 视频 / 图库详情页右栏「更多来自用户」同理不标（「更像这样」照标）。
// 在页面上点了关注 / 取消关注，旁听到写请求成功后就地改缓存并重扫，不用刷新。

(() => {
  defineStrings({ fm_tag: '已关注' }, { fm_tag: 'Following' }, { fm_tag: 'フォロー中' });

  const CARD = '.videoTeaser, .imageTeaser';
  const skipPage = (path) => /^\/subscriptions(\/|$)/.test(path) || /^\/profile\//.test(path);

  const userOfCard = (card) => {
    const a = card.querySelector('a.username');
    const m = a && /^\/profile\/([^/?#]+)/.exec(a.getAttribute('href') || '');
    if (!m) return null;
    try { return decodeURIComponent(m[1]); } catch { return m[1]; }
  };

  // 标记只用 data-iwe-fm 属性和 .iwe-fm-tag 子节点，卡片本身不加 iwe- 类：翻页模块克隆卡片时
  // 会删掉所有带 iwe- 类的节点、清掉 data-iwe-* 属性（见 92-pager.js buildCard），加在卡片上就整张被删了
  const unmark = (card) => card.querySelectorAll('.iwe-fm-tag').forEach((e) => e.remove());

  // 关注 / 取关：POST / DELETE /user/<id>/followers。成功后把缓存里这个人的 following 改掉
  siteData.onWrite((url, method, statusP) => {
    const m = /\/user\/([^/?#]+)\/followers(\?|$)/.exec(url);
    if (!m || (method !== 'POST' && method !== 'DELETE')) return;
    statusP.then((s) => {
      if (s < 200 || s >= 300) return;
      const u = siteData.user(m[1]);
      if (u) { siteData.remember({ ...u, following: method === 'POST' }); site.schedule(); }
    });
  });
  // 卡片常常先于旁听到的列表数据画出来：有新数据就再扫一遍
  siteData.onApi(() => site.schedule());

  site.register('followMark', {
    match: (path) => !skipPage(path),
    css: `
[data-iwe-fm$="|1"] a.username, [data-iwe-fm$="|1"] a.username .text { color: var(--primary, #1ab394) !important; }
.iwe-fm-tag { display: inline-block; margin-left: 5px; padding: 1px 5px; border-radius: 6px; vertical-align: 1px;
  font-size: 10px; line-height: 14px; font-weight: 600; white-space: nowrap;
  background: color-mix(in srgb, var(--primary, #1ab394) 18%, transparent); color: var(--primary, #1ab394); }
`,
    scan() {
      for (const card of document.querySelectorAll(CARD)) {
        if (card.closest('.moreFromUser__items')) continue;
        const name = userOfCard(card);
        // 同一节点被站点换成了别人的作品（翻页时复用 DOM）：按作者名对账
        const seen = card.getAttribute('data-iwe-fm');
        const u = name && siteData.user(name);
        if (!u) { if (seen && !seen.startsWith(name + '|')) { unmark(card); card.removeAttribute('data-iwe-fm'); } continue; } // 数据还没到：下次再看
        const on = u.following === true;
        const sig = name + (on ? '|1' : '|0');
        if (seen === sig) continue;
        card.setAttribute('data-iwe-fm', sig);
        unmark(card);
        if (!on) continue;
        const a = card.querySelector('a.username');
        if (a) a.append(h('span.iwe-fm-tag', t('fm_tag')));
      }
    },
    leave() {
      for (const card of document.querySelectorAll('[data-iwe-fm]')) { unmark(card); card.removeAttribute('data-iwe-fm'); }
    },
  });
})();
