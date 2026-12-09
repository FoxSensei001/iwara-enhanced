// 评论区的「添加评论」（视频、图库、作者页）：方案 A（2026-12-09 用户定，见 docs/FEEDBACK_LOG.md 决定表）。
//
// 电脑：
// - 输入框排到评论列表顶部、排序开关下面（默认最新在前，自己发的评论就出现在它正下方）。
//   不搬 DOM：表单是站点 React 管的节点，挪了位置，站点卸载它时 removeChild 会报错。改用 flex 的 order 只改视觉顺序。
// - 左边一个自己的头像（form::before，背景图用 CSS 变量传进去，不往 React 的节点里插元素），右边是卡片。
// - 平时收成一行「写下你的评论…」，聚焦或里面有字时展开；格式说明、同意规则、发送都在卡片底行
//   （「同意规则 + 发送」是站点 / 99-autorules 的那一行，叠到卡片底部右侧；编辑器底行右边让出同样宽的位置）。
// - Ctrl / ⌘ + Enter 发送，Esc 收起（没字时）；字数快到上限才显示；「添加评论」大标题藏掉。
// 手机（< 768px）：
// - 滚到评论区时底部浮出一条「写评论…」（滑入 / 滑出），点开变成底部面板，键盘弹起时跟着往上顶；点面板外面收起，草稿保留。
// 只接管 .comments 下面那一张表单（楼中楼的回复表单不动）。关掉（siteOff 里加 'composer'）后站点原样。

(() => {
  defineStrings({
    cmp_ph: '写下你的评论…', cmp_label: '添加评论',
  }, {
    cmp_ph: 'Add a comment…', cmp_label: 'Add a comment',
  }, {
    cmp_ph: 'コメントを書く…', cmp_label: 'コメントを追加',
  });

  const FEATURE = 'composer';
  const narrow = matchMedia('(max-width:767.98px)');
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const all = new Set(); // { box, form, hd, io, ro, held }

  const formOf = (box) => box.querySelector(':scope > form');
  const editorHost = (form) => form.querySelector('.iwe-mdf');
  const editorApp = (form) => { const hst = editorHost(form); return hst && hst.shadowRoot && hst.shadowRoot.querySelector('.app'); };
  // 有没有字：有编辑器就读编辑器本身（它写回 textarea 有防抖，刚打完字 textarea 还是旧的）
  const textOf = (form) => {
    const pm = editorApp(form)?.querySelector('.ProseMirror');
    return (pm ? pm.textContent : (form.querySelector('textarea') || {}).value || '').trim();
  };
  // 让表单里的焦点离开：焦点在影子 DOM 里时，document.activeElement 只是宿主，对宿主 blur() 不会让里面失焦
  const blurIn = (form) => {
    let a = document.activeElement;
    while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
    if (a && form.contains(a.getRootNode().host || a)) a.blur();
  };
  const myAvatar = () => { const im = document.querySelector('.header__avatar img'); return im && im.currentSrc ? im.currentSrc : im && im.src; };

  // 「添加评论」那行标题：表单前面紧挨着的 .text--h2
  const headingOf = (form) => { const e = form.previousElementSibling; return e && e.classList.contains('text--h2') ? e : null; };

  function paint(c) {
    const { form } = c;
    const focused = form.contains(document.activeElement);
    const sheet = narrow.matches && (focused || c.held);
    const open = sheet || (!narrow.matches && (focused || !!textOf(form)));
    const st = open ? 'open' : 'closed';
    if (form.getAttribute('data-iwe-cmp') !== st) form.setAttribute('data-iwe-cmp', st);
    form.toggleAttribute('data-iwe-cmp-sheet', sheet);
    const app = editorApp(form);
    form.toggleAttribute('data-iwe-cmp-ed', !!app);
    if (app) {
      app.classList.add('cmp');
      app.classList.toggle('closed', !open);
      app.classList.toggle('cmp-sheet', sheet);
    }
  }

  // 底行右侧让出的宽度 = 「同意规则 + 发送」那一行的实际宽度
  function measure(c) {
    const row = c.form.querySelector('.iwe-rules-row') || c.form.querySelector('button[type=submit]')?.parentElement;
    const hst = editorHost(c.form);
    if (!row || !hst || row === c.form) return;
    if (!c.ro) { c.ro = new ResizeObserver(() => measure(c)); c.ro.observe(row); }
    hst.style.setProperty('--cmp-act', Math.ceil(row.getBoundingClientRect().width) + 16 + 'px');
  }

  function submit(form) {
    const b = form.querySelector('button[type=submit]');
    if (b && !b.disabled) b.click();
  }

  function attach(box, form) {
    const c = { box, form, held: false };
    all.add(c);
    box.classList.add('iwe-cmp-box');
    form.setAttribute('aria-label', t('cmp_label'));
    const hd = headingOf(form);
    if (hd) { hd.setAttribute('data-iwe-cmp-hd', ''); c.hd = hd; }
    const ta = form.querySelector('textarea');
    // 编辑器（99-mdfield）挂载时取 textarea 的 placeholder：本模块先于它扫描，先换好
    if (ta && !ta.__iwePh) { ta.__iwePh = ta.placeholder; ta.placeholder = t('cmp_ph'); }
    const av = myAvatar();
    if (av) form.style.setProperty('--iwe-cmp-av', `url("${av.replace(/"/g, '%22')}")`);

    // 焦点进出：shadow 里的焦点在外面看是宿主，focusin / focusout 都会冒到表单上
    form.addEventListener('focusin', () => { c.held = narrow.matches; paint(c); measure(c); });
    form.addEventListener('focusout', () => setTimeout(() => paint(c), 0));
    // 收起时点卡片任何地方：交给编辑器
    form.addEventListener('pointerdown', (e) => {
      if (form.getAttribute('data-iwe-cmp') !== 'closed') return;
      const hst = editorHost(form);
      if (hst && !hst.contains(e.target) && !e.target.closest('button, a, input, label')) { e.preventDefault(); hst.shadowRoot.querySelector('.ProseMirror')?.focus(); }
    });
    // 编辑器在影子 DOM 里自己拦了按键冒泡（99-mdfield），所以在捕获阶段听
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (mac ? e.metaKey : e.ctrlKey) && !e.isComposing) { e.preventDefault(); e.stopPropagation(); submit(form); return; }
      if (e.key === 'Escape' && !e.isComposing) {
        c.held = false;
        if (!textOf(form) || narrow.matches) blurIn(form);
        paint(c);
      }
    }, true);

    // 手机：评论区在视野里时底部浮出
    c.io = new IntersectionObserver(([en]) => form.toggleAttribute('data-iwe-cmp-dock', !!en && en.isIntersecting), { rootMargin: '0px 0px -30% 0px' });
    c.io.observe(box);
    paint(c);
    measure(c);
  }

  function detach(c) {
    all.delete(c);
    if (c.io) c.io.disconnect();
    if (c.ro) c.ro.disconnect();
    const { form, box } = c;
    for (const a of ['data-iwe-cmp', 'data-iwe-cmp-sheet', 'data-iwe-cmp-ed', 'data-iwe-cmp-dock', 'aria-label']) form.removeAttribute(a);
    form.style.removeProperty('--iwe-cmp-av');
    const ta = form.querySelector('textarea');
    if (ta && ta.__iwePh != null) { ta.placeholder = ta.__iwePh; delete ta.__iwePh; }
    if (c.hd) c.hd.removeAttribute('data-iwe-cmp-hd');
    box.classList.remove('iwe-cmp-box');
    const app = editorApp(form);
    if (app) app.classList.remove('cmp', 'closed', 'cmp-sheet');
  }

  // 手机面板开着时点外面：收起（草稿留着）
  document.addEventListener('pointerdown', (e) => {
    if (!narrow.matches) return;
    for (const c of all) {
      if (!c.form.hasAttribute('data-iwe-cmp-sheet') || c.form.contains(e.target)) continue;
      c.held = false;
      blurIn(c.form);
      paint(c);
    }
  }, true);
  narrow.addEventListener('change', () => { for (const c of all) { c.held = false; paint(c); } });
  // 键盘弹起时底部面板跟着往上顶（iOS 的 fixed 不会自己避开键盘）
  if (window.visualViewport) {
    const kb = () => document.documentElement.style.setProperty('--iwe-kb', Math.max(0, innerHeight - visualViewport.height - visualViewport.offsetTop) + 'px');
    visualViewport.addEventListener('resize', kb);
    visualViewport.addEventListener('scroll', kb);
  }

  const ON = '.iwe-cmp-box', F = `${ON} > form[data-iwe-cmp]`;
  site.register(FEATURE, {
    match: (path) => /^\/(video|image|profile)\//.test(path),
    css: `
/* 顺序：评论标题 → 输入框 → 列表 → 分页栏（只改视觉顺序，DOM 不动） */
${ON}{display:flex;flex-direction:column}
${ON} > *{order:3}
${ON} > .text--h2:first-child,${ON} > .iwe-cm-hd,${ON} > .iwe-cm-spacer{order:0}
${F}{order:1}
${ON} > [data-iwe-cmp-hd]{display:none!important}

/* 头像 + 卡片 */
${F}{display:grid;grid-template-columns:36px minmax(0,1fr);column-gap:12px;align-items:start;margin:4px 0 24px}
${F}::before{content:"";grid-column:1;grid-row:1 / span 4;width:36px;height:36px;margin-top:2px;border-radius:50%;
  background:var(--iwe-cmp-av,none) center/cover no-repeat,rgba(127,127,127,.22)}
${F} > *{grid-column:2;min-width:0}
${F} > .markdownField{margin:0}
/* 「同意规则 + 发送」叠到卡片底行右侧（有我们的编辑器时）；没有编辑器（功能关了）就照常排在下面 */
${F} > .iwe-rules-row{margin-top:10px!important;gap:10px}
${F}[data-iwe-cmp-ed] > .iwe-rules-row{position:relative;z-index:1;justify-self:end;margin:-44px 6px 0 0!important;height:44px;padding:0;
  transition:opacity .18s ease,transform .22s cubic-bezier(.23,1,.32,1)}
${F} .iwe-rules{margin:0!important}
${F} button[type=submit]{height:32px;min-height:0;padding:0 14px;border-radius:8px;font-weight:600;white-space:nowrap}
${F} button[type=submit]:active{transform:scale(.97)}
@media (hover:hover){${F} button[type=submit]::after{content:"${mac ? '⌘ ↵' : 'Ctrl ↵'}";margin-left:8px;font-size:11px;font-weight:500;opacity:.7}}
/* 收起：只剩一行输入框，底行淡出 */
${F}[data-iwe-cmp=closed] > .iwe-rules-row{opacity:0;transform:translateY(4px);pointer-events:none;visibility:hidden;transition:opacity .12s ease,transform .12s ease,visibility 0s .12s}
${F}[data-iwe-cmp=closed]:not([data-iwe-cmp-ed]) > .iwe-rules-row{display:none!important}

/* 手机：底部浮条 → 底部面板 */
@media (max-width:767.98px){
  ${F}{position:fixed;left:0;right:0;bottom:var(--iwe-kb,0px);z-index:1035;margin:0;grid-template-columns:30px minmax(0,1fr);column-gap:10px;
    padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid rgba(127,127,127,.18);
    transform:translateY(calc(100% + 12px));transition:transform .28s cubic-bezier(.23,1,.32,1),border-radius .2s ease,box-shadow .2s ease}
  body.dark ${F}{background:#282c34}
  ${F}::before{width:30px;height:30px;margin-top:5px}
  ${F}[data-iwe-cmp-dock],${F}[data-iwe-cmp-sheet]{transform:none}
  ${F}[data-iwe-cmp-sheet]{grid-template-columns:minmax(0,1fr);padding-top:20px;border-top:0;border-radius:16px 16px 0 0;box-shadow:0 0 0 100vmax rgba(0,0,0,.42)}
  ${F}[data-iwe-cmp-sheet]::before{display:none}
  ${F}[data-iwe-cmp-sheet] > *{grid-column:1}
  ${F}[data-iwe-cmp-sheet]::after{content:"";position:absolute;top:8px;left:50%;width:36px;height:4px;margin-left:-18px;border-radius:2px;background:rgba(127,127,127,.35)}
  ${F}[data-iwe-cmp-sheet][data-iwe-cmp-ed] > .iwe-rules-row{margin-right:0!important}
  ${F} button[type=submit]{height:36px}
  /* 浮条盖住的那一截：页面底部留出同样的高度，最后一条评论 / 分页栏不被挡住 */
  ${ON}{padding-bottom:72px}
}
@media (prefers-reduced-motion:reduce){${F},${F} > .iwe-rules-row{transition:none}}
`,
    scan() {
      for (const c of [...all]) if (!c.form.isConnected || !c.box.contains(c.form)) detach(c);
      for (const box of document.querySelectorAll('.comments')) {
        const form = formOf(box);
        if (!form) continue;
        const c = [...all].find((x) => x.form === form);
        if (!c) { attach(box, form); continue; }
        if (!c.hd || !c.hd.isConnected) { const hd = headingOf(form); if (hd) { hd.setAttribute('data-iwe-cmp-hd', ''); c.hd = hd; } }
        paint(c);
        measure(c);
      }
    },
    leave() { [...all].forEach(detach); },
  });
})();
