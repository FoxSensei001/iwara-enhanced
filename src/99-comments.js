// 评论区（视频、图库、作者页）：
//
// 1. 默认按时间倒序（最新的在最上面），标题右侧可切「最新 / 最早」，记住上次的选择。
//    接口不认任何排序参数（实测 sort / order / orderBy / direction 都被忽略），永远按时间正序、每页 32 条。
//    所以倒序由我们拼：接管站点的评论列表请求（siteData.replace），先取第 0 页拿到总数，再取倒序第 N 页实际落在的那一两页，
//    切好、反过来交给站点渲染。总数、页数不变，站点的分页条照常工作；发表评论后站点会重新拉列表，新评论就在第一页最上面。
//    切换时：按钮不动、列表不跳（站点重新加载会临时拿掉标题，我们占住位置），旧列表变淡、切换按钮走光，新数据到了再恢复。
//    只管一级评论；楼中楼（带 parent 参数的请求）保持正序，读起来是一来一回的对话。
// 2. 「显示 N 回复」按钮挪到右边。
//    展开回复：站点点了「显示 N 回复」后先放一个空的回复容器，等请求回来（几百毫秒）再整块换成内容，中间什么都没有，出现时也是一下子蹦出来。
//    现在点下去就在原处画 N 行骨架（最多 3 行，带一道扫光），内容到了以后高度从骨架平滑过渡到实际高度，子评论依次淡入。

(() => {
  defineStrings({
    cm_sortNew: '最新', cm_sortOld: '最早', cm_sortTip: '评论排序', cm_pager: '评论分页',
  }, {
    cm_sortNew: 'Newest', cm_sortOld: 'Oldest', cm_sortTip: 'Sort comments', cm_pager: 'Comment pages',
  }, {
    cm_sortNew: '新しい順', cm_sortOld: '古い順', cm_sortTip: 'コメントの並び順', cm_pager: 'コメントのページ',
  });

  const LIST = /^\/(video|image|profile|user)\/[^/]+\/comments$/;
  const desc = () => store.get('commentsDesc', true) !== false;

  // ── 倒序：接管一级评论列表的请求 ─────────────────────────────────────────
  siteData.replace((u) => {
    if (!desc() || u.hostname !== 'api.iwara.tv' || !LIST.test(u.pathname) || u.searchParams.has('parent')) return null;
    const N = Math.max(0, parseInt(u.searchParams.get('page'), 10) || 0);
    return async (get) => {
      const q = new URL(u.href);
      q.searchParams.set('page', '0');
      const first = await get(q.href);
      if (!first || !Array.isArray(first.results) || typeof first.count !== 'number') return first;
      const count = first.count;
      const L = first.limit > 0 ? first.limit : first.results.length || 32;
      // 倒序第 N 页 = 正序下标 [lo, hi] 这一段，反过来
      const hi = count - 1 - N * L, lo = Math.max(0, count - (N + 1) * L);
      if (hi < 0) return { ...first, page: N, results: [] };
      const pages = new Map([[0, first.results]]);
      const need = [];
      for (let s = Math.floor(lo / L); s <= Math.floor(hi / L); s++) if (!pages.has(s)) need.push(s);
      await Promise.all(need.map(async (s) => {
        const r = new URL(q.href);
        r.searchParams.set('page', String(s));
        const j = await get(r.href);
        pages.set(s, (j && j.results) || []);
      }));
      const items = [];
      for (let i = lo; i <= hi; i++) {
        const s = Math.floor(i / L), arr = pages.get(s), x = arr && arr[i - s * L];
        if (x) items.push(x);
      }
      return { ...first, page: N, results: items.reverse() };
    };
  });

  // 切换顺序后让站点重新拉一次：评论组件的 reload（站点发表评论成功后调的同一个），并回到第 1 页。
  // 组件是 React 写的，从 .comments 的 fiber 往上找带 { type, id } 属性的那一层，在它的 hooks 里认：
  // 页码 = 紧挨着列表状态（{count, limit, page, results}）前面的那个数字 state；reload = useCallback 存的 [函数, 依赖]。
  // 结构对不上就退回去点分页条（翻到别的页再回来），再不行就只记住选择、下次加载生效。
  /** 评论组件的状态：{ setPage, page(从 0 起), count, limit }；结构对不上返回 null */
  function listState(box) {
    try {
      const key = Object.keys(box).find((k) => k.startsWith('__reactFiber'));
      let f = key && box[key];
      while (f && !(f.memoizedProps && f.memoizedProps.type && f.memoizedProps.id)) f = f.return;
      if (!f) return null;
      for (let hk = f.memoizedState; hk; hk = hk.next) {
        const s = hk.memoizedState, nx = hk.next && hk.next.memoizedState;
        if (typeof s === 'number' && hk.queue && nx && typeof nx === 'object' && 'results' in nx && 'count' in nx)
          return { setPage: hk.queue.dispatch, page: s, count: +nx.count || 0, limit: +nx.limit || 32 };
      }
    } catch (e) { console.warn('[iwe] comments state', e); }
    return null;
  }

  // ── 分页：站点自己的分页条（«  ‹ 1 2 3 › »）换成我们列表页同款的分页条（数字 + 前后翻 + 跳页）──
  // 翻页仍然走站点组件自己的页码 state，只是换了个面板；翻完把评论标题滚回视野顶部
  function pager(box) {
    if (typeof iwePagerKit === 'undefined' || !iwePagerKit) return;
    const st = listState(box);
    const row = listRow(box);
    let bar = box.__iwePg;
    if (!st || !row) { if (bar && !st) bar.hidden = true; return; }
    const total = Math.max(1, Math.ceil(st.count / st.limit));
    if (!bar) {
      bar = box.__iwePg = h('nav.iwe-pager.iwe-cm-pager', { 'aria-label': t('cm_pager') });
      box.classList.add('iwe-cm-pg');
    }
    if (bar.previousElementSibling !== row) row.after(bar);
    bar.hidden = total <= 1;
    const sig = st.page + '/' + total;
    if (bar.__iweSig === sig) return;
    bar.__iweSig = sig;
    iwePagerKit.fillBar(bar, {
      cur: st.page + 1, total, hasNext: st.page + 1 < total, canWaterfall: false, counter: true,
      go: (n) => {
        const s2 = listState(box);
        if (!s2 || n < 1 || n > total || n === s2.page + 1) return;
        s2.setPage(n - 1);
        setLoading(box, true);
        box.__iweToTop = true;
        toTop(box);
      },
    });
  }

  // 翻页后把评论标题放回视野顶部（站点顶栏 64px 下面留点空）。点下去时先跳一次，新的一页画出来后再校正一次
  // （列表换内容时高度会变；平滑滚动会被换内容打断，所以直接跳）
  function toTop(box) {
    const top = (box.__iweHd || box).getBoundingClientRect().top;
    if (top < 64 || top > innerHeight * 0.5) scrollTo(0, scrollY + top - 80);
  }

  function reloadList(box) {
    try {
      const key = Object.keys(box).find((k) => k.startsWith('__reactFiber'));
      let f = key && box[key];
      while (f && !(f.memoizedProps && f.memoizedProps.type && f.memoizedProps.id)) f = f.return;
      if (f) {
        let setPage = null, page = 0, reload = null;
        for (let hk = f.memoizedState; hk; hk = hk.next) {
          const s = hk.memoizedState, nx = hk.next && hk.next.memoizedState;
          if (typeof s === 'number' && hk.queue && nx && typeof nx === 'object' && 'results' in nx && 'count' in nx) { setPage = hk.queue.dispatch; page = s; }
          if (Array.isArray(s) && s.length === 2 && typeof s[0] === 'function' && Array.isArray(s[1]) && !reload) reload = s[0];
        }
        if (setPage && page !== 0) { setPage(0); return true; }
        if (reload) { reload(); return true; }
      }
    } catch (e) { console.warn('[iwe] comments reload', e); }
    return false;
  }

  function sortBar(box) {
    const mk = (on, label) => h('button.iwe-csort-b', {
      type: 'button',
      'aria-pressed': String(desc() === on),
      onclick: () => {
        if (desc() === on) return;
        store.set('commentsDesc', on);
        for (const b of bar.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === (on ? bNew : bOld)));
        bar.classList.toggle('old', !on);
        if (reloadList(box)) setLoading(box, true);
      },
    }, label);
    const bNew = mk(true, t('cm_sortNew')), bOld = mk(false, t('cm_sortOld'));
    const bar = h('div.iwe-csort', { role: 'group', 'aria-label': t('cm_sortTip') }, h('i.iwe-csort-thumb'), bNew, bOld);
    bar.classList.toggle('old', !desc());
    return bar;
  }

  // 按钮的位置：绝对定位在评论区右上角、和标题行垂直居中，不参与排版（float 会在标题消失时浮到第一条评论旁边、把整列挤窄）。
  // 站点重新拉列表期间会把「Comments」标题整行删掉、加载完再放回来：这段时间在原处放一块同高的占位，列表不上下跳。
  // 加载中：旧列表变淡、不可点，切换按钮的滑块上走光、呼吸；新数据到了（旁听到一级评论列表的响应）就恢复。
  const BAR_H = 34;
  const listRow = (box) => [...box.children].find((e) => e.classList.contains('row') && e.querySelector('.comment'));
  function listHeader(box, row) {
    let e = row && row.previousElementSibling;
    while (e && (e.classList.contains('iwe-cm-spacer') || e.classList.contains('iwe-csort'))) e = e.previousElementSibling;
    return e && e.classList.contains('text--h2') ? e : null;
  }
  // 站点在中文 / 日文界面里这行标题也是英文「Comments」（站点漏翻）：换成当前语言的「评论」。作者页的同一行由 99-profile 管（还要带条数）
  function localize(hd) {
    const tn = [...hd.childNodes].find((n) => n.nodeType === 3 && n.nodeValue.trim());
    if (tn && tn.nodeValue.trim() === 'Comments' && t('comments') !== 'Comments') tn.nodeValue = t('comments');
  }
  function sync(box) {
    const bar = box.__iweSort;
    if (!bar) return;
    pager(box);
    const row = listRow(box), hd = listHeader(box, row);
    const ghost = box.querySelector(':scope > .iwe-cm-spacer');
    if (hd) {
      if (ghost) ghost.remove();
      localize(hd);
      hd.classList.add('iwe-cm-hd');
      bar.style.top = hd.offsetTop + (hd.offsetHeight - BAR_H) / 2 + 'px';
      box.__iweHd = hd;
      bar.hidden = false;
    } else if (row && box.__iweHd) {
      // 标题暂时被站点拿掉了（重新加载中）：原处放一份它的副本，标题不消失、列表不跳
      if (!ghost) row.before(Object.assign(box.__iweHd.cloneNode(true), { className: box.__iweHd.className + ' iwe-cm-spacer' }));
      else if (ghost.nextElementSibling !== row) row.before(ghost);
    } else {
      bar.hidden = true;
      if (ghost) ghost.remove();
    }
  }
  function attach(box) {
    if (box.__iweSort) return;
    box.__iweSort = sortBar(box);
    box.classList.add('iwe-cm');
    box.append(box.__iweSort);
    // 站点增删标题 / 列表是同步提交的：MutationObserver 在绘制前就能补位，不会闪一帧
    new MutationObserver(() => sync(box)).observe(box, { childList: true });
    sync(box);
  }
  function setLoading(box, on) {
    clearTimeout(box.__iweLoadT);
    box.classList.toggle('iwe-cm-loading', on);
    if (on) box.__iweLoadT = setTimeout(() => setLoading(box, false), 15000);
  }
  siteData.onApi((url) => {
    let u; try { u = new URL(url); } catch { return; }
    if (!LIST.test(u.pathname) || u.searchParams.has('parent')) return;
    // 等站点把新列表画上去再撤掉加载态（分页条也在这时按新页码重画）
    requestAnimationFrame(() => requestAnimationFrame(() => {
      for (const box of document.querySelectorAll('.comments.iwe-cm-loading')) setLoading(box, false);
      for (const box of document.querySelectorAll('.comments.iwe-cm')) {
        sync(box);
        if (box.__iweToTop) { box.__iweToTop = false; toTop(box); }
      }
    }));
  });

  // ── 展开回复：骨架 + 高度过渡 ────────────────────────────────────────────
  // 站点点了按钮后：按钮删掉、放一个空的 .comment__replies，下一帧又把它删了，等请求回来才放上带内容的那个——加载期间那里真的什么都没有。
  // 所以骨架是我们自己插的一块（挂在 .comment__right 末尾，React 往这里加节点用 appendChild，不受影响），内容到了就收掉。
  const pending = new WeakMap(); // .comment → { at, sk }
  const SK_ROW = 95; // 和站点真实的回复一行对齐：缩进 24px、头像 64px、一条约 95px
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.comment__showReplies');
    if (!b) return;
    const cm = b.closest('.comment'), right = b.closest('.comment__right');
    if (!cm || !right || pending.has(cm)) return;
    const n = Math.min(3, parseInt((b.textContent.match(/\d+/) || [])[0], 10) || 1);
    const sk = h('div.iwe-rp-sk', { 'aria-hidden': 'true', style: { height: n * SK_ROW + 'px' } });
    const p = { at: Date.now(), sk };
    pending.set(cm, p);
    // 点击之后站点才删按钮：等它这一轮改完再插，免得插到按钮前面
    requestAnimationFrame(() => {
      if (pending.get(cm) !== p || !right.isConnected) return;
      if (right.querySelector(':scope > .comment__replies > *')) { pending.delete(cm); return; } // 已经回来了（有缓存）
      right.append(sk);
    });
    // 请求失败、或者站点压根没放内容：15 秒后收掉骨架
    setTimeout(() => { if (pending.get(cm) === p) { pending.delete(cm); sk.remove(); } }, 15000);
  }, true);

  function reveal(el, p) {
    const from = p.sk.isConnected ? p.sk.getBoundingClientRect().height : 0;
    p.sk.remove();
    if (reducedMotion()) return;
    const kids = [...el.children];
    kids.forEach((k, i) => { k.classList.add('iwe-rp-in'); k.style.animationDelay = Math.min(i, 6) * 40 + 'ms'; });
    let fin = false;
    const done = () => {
      if (fin) return;
      fin = true;
      el.classList.remove('iwe-rp-grow');
      el.style.removeProperty('height');
      for (const k of kids) { k.classList.remove('iwe-rp-in'); k.style.removeProperty('animation-delay'); }
    };
    // 先按骨架的高度卡住；站点放上内容后，正文的「展开更多」组件还会再量一次、把长评论收短（约两帧），等它定下来再量终点
    el.classList.add('iwe-rp-grow');
    el.style.height = from + 'px';
    setTimeout(() => {
      if (!el.isConnected) return done();
      el.style.height = 'auto';
      const to = el.getBoundingClientRect().height;
      el.style.height = from + 'px';
      if (Math.abs(to - from) < 2) return void setTimeout(done, 500);
      void el.offsetHeight;
      el.style.height = to + 'px';
      el.addEventListener('transitionend', (e) => { if (e.target === el && e.propertyName === 'height') done(); });
      setTimeout(done, 700);
    }, 60);
  }
  new MutationObserver((ms) => {
    for (const m of ms) {
      for (const n of m.addedNodes) {
        if (n.nodeType !== 1 || !n.classList.contains('comment__replies') || !n.firstElementChild) continue;
        const cm = n.closest('.comment'), p = cm && pending.get(cm);
        if (!p) continue;
        pending.delete(cm);
        reveal(n, p);
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });

  site.register('comments', {
    match: (path) => /^\/(video|image|profile)\//.test(path),
    css: `
/* 排序切换：评论区右上角、和标题行垂直居中的分段按钮（绝对定位，不参与排版），滑块跟着选中项走 */
.comments.iwe-cm{position:relative}
.comments > .iwe-cm-hd{padding-right:136px}
.comments > .iwe-csort{position:absolute;right:0;top:0;z-index:1;display:flex;padding:3px;border-radius:999px;background:rgba(127,127,127,.14)}
.comments > .iwe-csort[hidden]{display:none}
.iwe-csort-thumb{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:999px;background:var(--primary,#1abc9c);transition:transform .22s cubic-bezier(.2,0,0,1)}
.iwe-csort.old .iwe-csort-thumb{transform:translateX(100%)}
.iwe-csort-b{position:relative;flex:1;min-width:56px;height:28px;padding:0 12px;border:0;border-radius:999px;background:none;color:inherit;font:inherit;font-size:13px;font-weight:600;cursor:pointer;opacity:.7;transition:color .2s,opacity .2s}
.iwe-csort-b[aria-pressed=true]{color:#fff;opacity:1}
.iwe-csort-b:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:2px}

/* 切换顺序后等新列表：旧列表变淡不可点；加载状态由切换按钮自己表现——滑块上走一道光、轻轻呼吸 */
.comments.iwe-cm > .row,.comments.iwe-cm > .pagination{transition:opacity .2s ease}
.comments.iwe-cm-loading > .row,.comments.iwe-cm-loading > .pagination{opacity:.45;pointer-events:none}
/* 换成我们的分页条后，站点自己的那条藏起来；加载中分页条不可点 */
.comments.iwe-cm-pg > .pagination{display:none!important}
/* 页码和跳页并成居中的一条（不再一左一右分开） */
.comments > .iwe-cm-pager{margin:8px 0 24px;justify-content:center;gap:16px}
.comments > .iwe-cm-pager > .iwe-pager-main{flex:0 1 auto}
.comments.iwe-cm-loading > .iwe-cm-pager{pointer-events:none;opacity:.6;transition:opacity .15s}
.iwe-cm-loading > .iwe-csort .iwe-csort-thumb{background-image:linear-gradient(100deg,transparent 25%,rgba(255,255,255,.45) 50%,transparent 75%);background-size:250% 100%;background-repeat:no-repeat;
  animation:iwe-csort-shine 1s linear infinite,iwe-csort-pulse 1s ease-in-out infinite alternate}
.iwe-cm-loading > .iwe-csort{cursor:progress}
@keyframes iwe-csort-shine{from{background-position:130% 0}to{background-position:-30% 0}}
@keyframes iwe-csort-pulse{from{opacity:1}to{opacity:.7}}

/* 「显示 N 回复」按钮靠右，和右上角的「翻译 / 回复」对齐 */
.comment__right > .comment__showReplies{display:flex;align-items:center;gap:4px;width:fit-content;margin:8px 0 0 auto;padding:4px 10px 4px 8px;border-radius:999px;font-size:13px;line-height:18px;text-decoration:none;transition:background-color .15s}
.comment__right > .comment__showReplies:hover{background:rgba(127,127,127,.12);text-decoration:none}
.comment__right > .comment__showReplies .icon{margin:0!important}

/* 展开回复：等数据时的骨架，按站点真实回复的版式画（缩进 24px、64px 头像、名字一行、正文一块，一条 95px），带一道扫光 */
.iwe-rp-sk{position:relative;overflow:hidden;animation:iwe-sk-in .22s cubic-bezier(.2,0,0,1) both;--iwe-sk:rgba(127,127,127,.16)}
.iwe-rp-sk::before{content:"";position:absolute;inset:0;
  background:
    radial-gradient(circle at 56px 44px,var(--iwe-sk) 31.5px,transparent 32px) 0 0/100% 95px repeat-y,
    linear-gradient(to bottom,transparent 10px,var(--iwe-sk) 10px,var(--iwe-sk) 20px,transparent 20px) 105px 0/150px 95px repeat-y,
    linear-gradient(to bottom,transparent 28px,var(--iwe-sk) 28px,var(--iwe-sk) 76px,transparent 76px) 105px 0/calc(100% - 105px) 95px repeat-y}
.iwe-rp-sk::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.28) 50%,transparent 70%) 0 0/200% 100% no-repeat;animation:iwe-sk-shine 1.2s linear infinite}
body.dark .iwe-rp-sk::after{background-image:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.07) 50%,transparent 70%)}
@keyframes iwe-sk-in{from{opacity:0;height:0}}
@keyframes iwe-sk-shine{from{background-position:150% 0}to{background-position:-50% 0}}
/* 内容到了：高度从骨架过渡到实际高度，子评论依次淡入上移 */
.comment__replies.iwe-rp-grow{overflow:hidden;transition:height .3s cubic-bezier(.2,0,0,1)}
.comment__replies > .iwe-rp-in{animation:iwe-rp-in .22s cubic-bezier(.2,0,0,1) both}
@keyframes iwe-rp-in{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){
  .iwe-rp-sk,.iwe-rp-sk::after{animation:none}
  .iwe-csort-thumb{transition:none}
  .iwe-cm-loading > .iwe-csort .iwe-csort-thumb{animation:none;opacity:.7}
}
`,
    scan() {
      for (const box of document.querySelectorAll('.comments')) {
        if (box.__iweSort) { sync(box); continue; }
        if (listHeader(box, listRow(box))) attach(box);
      }
    },
  });
})();
