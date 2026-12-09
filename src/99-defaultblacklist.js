// 账号过滤设置的两个提醒（规则与 App 一致：默认黑名单对齐 DefaultTagBlacklistReminder，敏感内容对齐 HideSensitiveReminder）。
//
// 1. 默认标签黑名单（功能名 defaultBlacklist）
//    站点会给每个新注册账号自动加上一批标签黑名单，含这些标签的视频 / 图片从所有列表里隐藏，很多人并不知道，
//    只觉得「有些视频搜不到、看不了」。账号的黑名单与站点默认那一套**完全一致**（一个没增、一个没删）时，
//    说明用户从没管理过它：提醒一次，可以直接去设置页管理。
// 2. 「隐藏敏感内容」开关（功能名 sensitiveNotice）
//    账号设置里还有一个「隐藏敏感内容」，默认勾着：它把**所有**带敏感标签（站点自己定哪些算敏感）的视频和图片从搜索和列表里藏起来，
//    和标签黑名单是两回事——把 loli 之类从黑名单里删了，这个开关开着照样搜不到。开着时提醒一次：可以当场关掉，或者去设置页。
//    读：GET /user → user.hideSensitive；写：PUT /user/{id} { hideSensitive }（站点设置页自己就是这么存的）。
//
// - 数据：站点自己加载时就会请求 GET /user，响应里带 user 和 tagBlacklist（[{ id, type, sensitive }]）——旁听它，不额外发请求。
// - 每个用户名每种提醒只提醒一次（无论点哪个按钮），分别记在 store 'blDefaultSeen' / 'hsNoticeSeen'。
// - 两个都要提醒时排队：一次只弹一个，关了再弹下一个。
// - 「去管理 / 去设置页」：站内跳到 /account/account，滚到对应那一块并高亮一下。
// - 桌面：居中卡片；手机（≤575px）：底部抽屉，可下滑关闭。出现与消失都有动画。
// - 两个功能都可在设置里单独关掉。

(() => {
  const FEATURE = 'defaultBlacklist';
  const HS_FEATURE = 'sensitiveNotice';
  const SEEN = 'blDefaultSeen';
  const HS_SEEN = 'hsNoticeSeen';
  const DEFAULT_IDS = ['beastiality', 'guro', 'loli', 'pee', 'rape', 'ryona', 'scat', 'shota'];
  const MANAGE = '/account/account';

  defineStrings({
    blTitle: '检测到网站默认的标签黑名单',
    blBody: 'Iwara 会给每个新注册的账号自动加上一批标签黑名单。带有这些标签的视频和图片会从所有列表里隐藏，所以你可能会发现有些作品搜不到、看不了。',
    blTags: '默认屏蔽的 {n} 个标签',
    blNote: '只提醒这一次。之后也可以在「设置 → 账号 → 列入黑名单的标签」里随时调整。',
    blManage: '去管理',
    blLater: '暂不处理',
    hsTitle: '「隐藏敏感内容」开关是开着的',
    hsBody: '你的账号开着 Iwara 的「隐藏敏感内容」。它会把所有带敏感标签的视频和图片从搜索和列表里整个藏起来，和标签黑名单是两回事：就算黑名单里没有这些标签，开着它也照样搜不到、看不到。',
    hsCmpBl: '标签黑名单',
    hsCmpBlDesc: '只藏你自己加进去的标签',
    hsCmpHs: '隐藏敏感内容',
    hsCmpHsDesc: '藏所有被网站标为敏感的标签，不看黑名单',
    hsNote: '只提醒这一次。之后也可以在「设置 → 账号 → 隐藏敏感内容」里随时开关。',
    hsKeep: '保持开启',
    hsSettings: '去设置页',
    hsTurnOff: '关闭这个开关',
    hsTurning: '正在关闭…',
    hsFail: '没关成功（{msg}）。可以再试一次，或者去设置页手动关。',
    hsOffTitle: '已关闭「隐藏敏感内容」',
    hsOffBody: '刷新页面后，带敏感标签的视频和图片就会出现在搜索和列表里。想恢复的话，在「设置 → 账号 → 隐藏敏感内容」里重新勾上即可。',
    hsDone: '完成',
    hsReload: '刷新页面',
  }, {
    blTitle: 'Default tag blacklist detected',
    blBody: 'Iwara automatically applies a tag blacklist to every new account. Videos and images with these tags are hidden from all lists, which is why some content may seem missing or unavailable to you.',
    blTags: '{n} tags blocked by default',
    blNote: 'We will only remind you once. You can change this any time under Settings → Account → Blacklisted tags.',
    blManage: 'Manage',
    blLater: 'Not now',
    hsTitle: '“Hide sensitive content” is turned on',
    hsBody: 'Your account has Iwara’s “Hide sensitive content” setting turned on. It hides every video and image with a sensitive tag from search and all lists. This is separate from the tag blacklist: even if those tags are not on your blacklist, the content stays hidden while this is on.',
    hsCmpBl: 'Tag blacklist',
    hsCmpBlDesc: 'Hides only the tags you added yourself',
    hsCmpHs: 'Hide sensitive content',
    hsCmpHsDesc: 'Hides every tag the site marks as sensitive, regardless of your blacklist',
    hsNote: 'We will only remind you once. You can switch it any time under Settings → Account → Hide sensitive content.',
    hsKeep: 'Keep it on',
    hsSettings: 'Open settings',
    hsTurnOff: 'Turn it off',
    hsTurning: 'Turning off…',
    hsFail: 'Could not turn it off ({msg}). Try again, or turn it off on the settings page.',
    hsOffTitle: '“Hide sensitive content” is off',
    hsOffBody: 'Reload the page and videos and images with sensitive tags will show up in search and lists. To turn it back on, check it again under Settings → Account → Hide sensitive content.',
    hsDone: 'Done',
    hsReload: 'Reload page',
  }, {
    blTitle: 'サイト既定のタグブラックリストを検出しました',
    blBody: 'Iwara は新規登録のアカウントすべてに、タグのブラックリストを自動で設定します。これらのタグが付いた動画や画像はすべての一覧で非表示になるため、一部の作品が検索にも表示にも出てこないことがあります。',
    blTags: '既定でブロックされている {n} 個のタグ',
    blNote: 'お知らせは今回だけです。あとから「設定 → アカウント → ブラックリストに入れたタグ」でいつでも変更できます。',
    blManage: '管理する',
    blLater: 'あとで',
    hsTitle: '「センシティブな内容を非表示」がオンになっています',
    hsBody: 'このアカウントでは Iwara の「センシティブな内容を非表示」がオンになっています。センシティブなタグが付いた動画や画像を、検索と一覧からまとめて隠す設定です。タグのブラックリストとは別物で、ブラックリストにそのタグがなくても、オンの間は表示されません。',
    hsCmpBl: 'タグのブラックリスト',
    hsCmpBlDesc: '自分で追加したタグだけを隠す',
    hsCmpHs: 'センシティブな内容を非表示',
    hsCmpHsDesc: 'サイトがセンシティブと定めたタグをすべて隠す（ブラックリストとは無関係）',
    hsNote: 'お知らせは今回だけです。あとから「設定 → アカウント → センシティブな内容を非表示」でいつでも切り替えられます。',
    hsKeep: 'オンのままにする',
    hsSettings: '設定を開く',
    hsTurnOff: 'オフにする',
    hsTurning: 'オフにしています…',
    hsFail: 'オフにできませんでした（{msg}）。もう一度試すか、設定ページでオフにしてください。',
    hsOffTitle: '「センシティブな内容を非表示」をオフにしました',
    hsOffBody: 'ページを再読み込みすると、センシティブなタグが付いた動画や画像が検索と一覧に表示されます。元に戻すには「設定 → アカウント → センシティブな内容を非表示」に再びチェックを入れてください。',
    hsDone: '完了',
    hsReload: '再読み込み',
  });

  // 待弹的提醒，一次只弹一个：{ kind: 'bl' | 'hs', name, id? }
  const queue = [];
  let showing = false;
  let focusTarget = null; // 跳到设置页后要高亮的那一块：'bl' | 'hs'

  const isDefault = (list) => {
    const ids = new Set((list || []).map((x) => (x && typeof x === 'object' ? x.id : x)));
    return ids.size === DEFAULT_IDS.length && DEFAULT_IDS.every((id) => ids.has(id));
  };
  const seen = (key, name) => (store.get(key, []) || []).includes(name);
  function markSeen(key, name) {
    const list = store.get(key, []) || [];
    if (!list.includes(name)) { list.push(name); store.set(key, list.slice(-50)); }
  }
  const queued = (kind, name) => queue.some((q) => q.kind === kind && q.name === name);
  const unqueue = (kind, name) => { const i = queue.findIndex((q) => q.kind === kind && q.name === name); if (i >= 0) queue.splice(i, 1); };

  siteData.onApi((url, json) => {
    let path;
    try { path = new URL(url).pathname; } catch { return; }
    if (path !== '/user' || !json || !json.user) return;
    const name = json.user.username;
    if (!name) return; // 站点一页里会请求好几次 /user：每次都按最新的数据判断，弹过一次就记下，不会重复
    let changed = false;
    if (!site.isOff(FEATURE) && Array.isArray(json.tagBlacklist) && !seen(SEEN, name) && !queued('bl', name)) {
      if (isDefault(json.tagBlacklist)) { queue.push({ kind: 'bl', name }); changed = true; }
    }
    if (json.user.hideSensitive === true) {
      if (!site.isOff(HS_FEATURE) && !seen(HS_SEEN, name) && !queued('hs', name)) { queue.push({ kind: 'hs', name, id: json.user.id }); changed = true; }
    } else if (json.user.hideSensitive === false) unqueue('hs', name); // 还没弹就已经被关掉了（比如在站点设置页里关的）
    if (changed) site.schedule();
  });

  // ── 弹层（两种提醒共用） ──
  // spec：{ mark, tone, title, body: [节点], buttons: [{ label, primary, icon, run(ctl) }] }
  // ctl：{ close(after), card, foot, render(spec) }——按钮可以把卡片换成另一个状态（关开关后显示结果）
  function popup(spec) {
    showing = true;
    const mobile = matchMedia('(max-width: 575.98px)').matches;
    const prevFocus = document.activeElement;
    const card = h('div.iwe-bl-card', { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'iwe-bl-title', 'aria-describedby': 'iwe-bl-body' });
    const root = h('div.iwe-bl' + (mobile ? '.iwe-bl-sheet' : ''), h('div.iwe-bl-scrim', { onclick: () => close() }), card);
    let buttons = [];
    const ctl = { close: (after) => close(after), card, render };

    function render(s) {
      buttons = s.buttons.map((b) => h('button.iwe-bl-btn' + (b.primary ? '.iwe-bl-primary' : ''), { type: 'button', onclick: () => b.run(ctl) },
        h('span', b.label), b.icon && icon(b.icon, 15)));
      card.replaceChildren(
        mobile ? h('div.iwe-bl-grab', { 'aria-hidden': 'true' }) : '',
        h('div.iwe-bl-main',
          h('div.iwe-bl-head', h('div.iwe-bl-mark' + (s.tone ? '.iwe-bl-' + s.tone : ''), icon(s.mark, 18)), h('h2.iwe-bl-title', { id: 'iwe-bl-title' }, s.title)),
          ...s.body),
        h('div.iwe-bl-foot', ...buttons));
      ctl.foot = card.lastChild;
      const main = buttons.find((b) => b.classList.contains('iwe-bl-primary')) || buttons[buttons.length - 1];
      setTimeout(() => main && main.focus({ preventScroll: true, focusVisible: false }), 60); // 焦点给主按钮，但不画焦点环（键盘操作时才画）
    }
    render(spec);
    document.body.append(root);
    const html = document.documentElement, oldOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('iwe-bl-in')));

    let closed = false;
    function close(after) {
      if (closed) return;
      closed = true;
      document.removeEventListener('keydown', onKey, true);
      root.classList.remove('iwe-bl-in');
      root.classList.add('iwe-bl-out');
      card.style.transform = '';
      setTimeout(() => {
        root.remove();
        html.style.overflow = oldOverflow;
        showing = false;
        if (after) after(); else if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
        if (queue.length) site.schedule(); // 还有排队的提醒：接着弹下一个
      }, 220);
    }
    // Esc 关闭；Tab 只在弹层的按钮间转
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.key === 'Tab') {
        const f = buttons.filter((b) => !b.disabled);
        if (!f.length) return;
        const i = f.indexOf(document.activeElement);
        if (i === -1 || (e.shiftKey && i === 0) || (!e.shiftKey && i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i + 1) % f.length].focus(); }
      }
    }
    document.addEventListener('keydown', onKey, true);

    // 手机抽屉：按住顶部（把手 / 标题区）往下拖，过 90px 或甩得快就关
    if (mobile) {
      let y0 = null, t0 = 0, dy = 0, pid = null;
      card.addEventListener('pointerdown', (e) => {
        if (e.button || !e.target.closest('.iwe-bl-grab, .iwe-bl-head')) return;
        pid = e.pointerId; y0 = e.clientY; t0 = performance.now(); dy = 0;
        card.classList.add('iwe-bl-drag'); card.setPointerCapture(pid);
      });
      card.addEventListener('pointermove', (e) => {
        if (y0 == null || e.pointerId !== pid) return;
        dy = Math.max(0, e.clientY - y0);
        card.style.transform = `translateY(${dy}px)`;
      });
      const end = (e) => {
        if (y0 == null || e.pointerId !== pid) return;
        const v = dy / Math.max(1, performance.now() - t0);
        y0 = null;
        card.classList.remove('iwe-bl-drag');
        if (dy > 90 || v > 0.6) close(); else card.style.transform = '';
      };
      card.addEventListener('pointerup', end);
      card.addEventListener('pointercancel', end);
    }
  }

  function showBlacklist(item) {
    markSeen(SEEN, item.name); // 弹出即算提醒过：和 App 一致，怎么关都只提醒一次
    const chips = DEFAULT_IDS.map((id) => {
      const label = tagDict.name(id);
      return h('li.iwe-bl-chip', { title: id }, h('span', label), !label.toLowerCase().includes(id) && h('span.iwe-bl-id', id)); // 译名里已带原名（「猎奇受虐 (Ryona)」）就不重复
    });
    popup({
      mark: 'eyeOff', tone: 'amber', title: t('blTitle'),
      body: [
        h('p.iwe-bl-body', { id: 'iwe-bl-body' }, t('blBody')),
        h('div.iwe-bl-label', t('blTags', { n: DEFAULT_IDS.length })),
        h('ul.iwe-bl-chips', chips),
        h('p.iwe-bl-note', icon('info', 13), h('span', t('blNote'))),
      ],
      buttons: [
        { label: t('blLater'), run: (c) => c.close() },
        { label: t('blManage'), primary: true, icon: 'arrowRight', run: (c) => c.close(() => manage('bl')) },
      ],
    });
  }

  function showSensitive(item) {
    markSeen(HS_SEEN, item.name);
    const row = (ic, name, desc) => h('li.iwe-bl-cmp', h('span.iwe-bl-cmp-ic', icon(ic, 14)), h('span', h('b', name), h('span', desc)));
    const err = h('p.iwe-bl-err', { role: 'alert', hidden: true });
    let busy = false;
    async function turnOff(c) {
      if (busy) return;
      busy = true;
      const btn = c.foot.querySelector('.iwe-bl-primary');
      const label = btn.firstChild;
      c.foot.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      label.textContent = t('hsTurning');
      err.hidden = true;
      try {
        if (!item.id) throw new Error('no user id');
        await api.call('/user/' + encodeURIComponent(item.id), { method: 'PUT', body: { hideSensitive: false } });
        c.render({
          mark: 'check', tone: 'green', title: t('hsOffTitle'),
          body: [h('p.iwe-bl-body', { id: 'iwe-bl-body' }, t('hsOffBody'))],
          buttons: [
            { label: t('hsDone'), run: (c2) => c2.close() },
            { label: t('hsReload'), primary: true, run: () => location.reload() },
          ],
        });
      } catch (e) {
        busy = false;
        c.foot.querySelectorAll('button').forEach((b) => { b.disabled = false; });
        label.textContent = t('hsTurnOff');
        err.textContent = t('hsFail', { msg: (e && (e.text || e.status || e.message)) || '?' });
        err.hidden = false;
      }
    }
    popup({
      mark: 'eyeOff', tone: 'amber', title: t('hsTitle'),
      body: [
        h('p.iwe-bl-body', { id: 'iwe-bl-body' }, t('hsBody')),
        h('ul.iwe-bl-cmps', row('tag', t('hsCmpBl'), t('hsCmpBlDesc')), row('eyeOff', t('hsCmpHs'), t('hsCmpHsDesc'))),
        h('p.iwe-bl-note', icon('info', 13), h('span', t('hsNote'))),
        err,
      ],
      buttons: [
        { label: t('hsKeep'), run: (c) => c.close() },
        { label: t('hsSettings'), run: (c) => c.close(() => manage('hs')) },
        { label: t('hsTurnOff'), primary: true, run: turnOff },
      ],
    });
  }

  function manage(target) {
    focusTarget = target;
    if (location.pathname === MANAGE) { site.schedule(); return; }
    history.pushState(null, '', MANAGE);
    dispatchEvent(new PopStateEvent('popstate'));
    scrollTo(0, 0);
  }
  // 设置页上的那一块：按标题文字找（站点界面是中 / 英 / 日三种之一）。黑名单标签在黑名单用户前面，取第一个
  const TITLES = {
    bl: /black\s*-?list|黑名单|黑名單|ブラックリスト/i,
    hs: /sensitive|敏感|センシティブ/i,
  };
  function focusBlock(target) {
    const title = [...document.querySelectorAll('section.content .text--h1, section.content .text--h2, section.content .text--bold')]
      .find((e) => TITLES[target].test(e.textContent || ''));
    if (!title) return false;
    const block = title.closest('.block') || title.parentElement;
    const top = block.getBoundingClientRect().top + scrollY - 96;
    scrollTo({ top: Math.max(0, top), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    block.classList.remove('iwe-bl-flash'); void block.offsetWidth; block.classList.add('iwe-bl-flash');
    setTimeout(() => block.classList.remove('iwe-bl-flash'), 2400);
    return true;
  }

  let focusDeadline = 0;
  let waiting = false;
  function scan(ctx) {
    // 站点刚加载完别马上弹：等页面稳定一下；登录 / 注册页、设置页本身（用户正在那里管理）不弹
    if (queue.length && !showing && !waiting && !/^\/(login|register)\b/.test(ctx.path) && ctx.path !== MANAGE && document.querySelector('section.content')) {
      waiting = true;
      setTimeout(() => {
        waiting = false;
        if (showing || location.pathname === MANAGE) return;
        let item;
        while ((item = queue.shift())) {
          if (item.kind === 'bl' && !site.isOff(FEATURE)) { showBlacklist(item); return; }
          if (item.kind === 'hs' && !site.isOff(HS_FEATURE)) { showSensitive(item); return; }
        }
      }, 900);
    }
    if (focusTarget && ctx.path === MANAGE) {
      if (!focusDeadline) focusDeadline = Date.now() + 6000;
      if (focusBlock(focusTarget) || Date.now() > focusDeadline) { focusTarget = null; focusDeadline = 0; }
    }
  }

  // 敏感内容提醒单独一个功能名（可单独关掉）。弹层、排队、跳转共用一个 scan：平时由 defaultBlacklist 跑，
  // 它被关掉时改由这里跑（样式由 register 无条件插入，不受开关影响）
  site.register(HS_FEATURE, { scan(c) { if (site.isOff(FEATURE)) scan(c); } });
  site.register(FEATURE, {
    css: `
.iwe-bl{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;padding:16px;
  font:14px/1.5 Geist,Inter,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans","Microsoft YaHei",sans-serif;color:var(--fg);-webkit-font-smoothing:antialiased;letter-spacing:-.006em}
.iwe-bl *{box-sizing:border-box}
.iwe-bl-scrim{position:absolute;inset:0;background:rgba(0,0,0,.42);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);opacity:0;transition:opacity .2s ease}
.iwe-bl-card{position:relative;width:100%;max-width:468px;max-height:calc(100vh - 32px);display:flex;flex-direction:column;overflow:hidden;
  background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 1px 1px rgba(0,0,0,.02),0 8px 16px -4px rgba(0,0,0,.08),0 24px 48px -12px rgba(0,0,0,.18);
  opacity:0;transform:translateY(8px) scale(.97);transition:opacity .18s ease,transform .32s var(--ease)}
.iwe-bl-in .iwe-bl-scrim{opacity:1}
.iwe-bl-in .iwe-bl-card{opacity:1;transform:none}
.iwe-bl-out .iwe-bl-card{transition-duration:.15s,.2s;transform:translateY(4px) scale(.98)}
.iwe-bl-main{padding:24px 24px 20px;overflow-y:auto;overscroll-behavior:contain}
.iwe-bl-head{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.iwe-bl-mark{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:9px;border:1px solid var(--line);background:var(--sunk);color:var(--fg2)}
.iwe-bl-mark.iwe-bl-amber{color:var(--amber)}
.iwe-bl-mark.iwe-bl-green{color:var(--green)}
.iwe-bl-title{margin:0;font-size:16px;font-weight:600;line-height:1.35;letter-spacing:-.015em;color:var(--fg)}
.iwe-bl-body{margin:0 0 18px;color:var(--fg2);font-size:14px;line-height:1.65}
.iwe-bl-main > .iwe-bl-body:last-child{margin-bottom:0}
.iwe-bl-label{margin-bottom:8px;font-size:12px;font-weight:500;color:var(--fg3);letter-spacing:.01em}
.iwe-bl-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px;padding:0;list-style:none}
.iwe-bl-chip{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;border:1px solid var(--line2);background:var(--sunk);font-size:12.5px;font-weight:500;color:var(--fg)}
.iwe-bl-id{font:11px "Geist Mono",ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--fg3)}
.iwe-bl-cmps{margin:0 0 16px;padding:0;list-style:none;border:1px solid var(--line);border-radius:10px;overflow:hidden}
.iwe-bl-cmp{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;font-size:13px;line-height:1.5}
.iwe-bl-cmp + .iwe-bl-cmp{border-top:1px solid var(--line);background:var(--sunk)}
.iwe-bl-cmp b{display:block;font-weight:600;color:var(--fg)}
.iwe-bl-cmp span > span{color:var(--fg2)}
.iwe-bl-cmp-ic{flex:none;display:grid;place-items:center;width:22px;height:22px;margin-top:1px;border-radius:6px;color:var(--fg3)}
.iwe-bl-cmp + .iwe-bl-cmp .iwe-bl-cmp-ic{color:var(--amber)}
.iwe-bl-note{display:flex;gap:6px;margin:0;font-size:12.5px;line-height:1.55;color:var(--fg3)}
.iwe-bl-note svg{flex:none;margin-top:3px}
.iwe-bl-err{margin:10px 0 0;font-size:12.5px;line-height:1.55;color:var(--red)}
.iwe-bl-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--line);background:var(--bg)}
.iwe-bl-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 14px;border-radius:8px;border:1px solid var(--line2);background:var(--card);color:var(--fg);
  font:inherit;font-size:14px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background .15s,opacity .15s,transform .2s var(--ease)}
.iwe-bl-btn:hover{background:var(--sunk)}
.iwe-bl-btn:active{transform:scale(.97)}
.iwe-bl-btn:disabled{cursor:default;opacity:.6;transform:none}
.iwe-bl-btn:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.iwe-bl-primary{background:var(--fg);border-color:var(--fg);color:var(--inv)}
.iwe-bl-primary:hover{background:var(--fg);opacity:.86}
.iwe-bl-primary:disabled{opacity:.6}
.iwe-bl-primary svg{transition:transform .2s var(--ease)}
.iwe-bl-primary:hover svg{transform:translateX(2px)}
/* 手机：底部抽屉 */
.iwe-bl-sheet{align-items:flex-end;padding:0}
.iwe-bl-sheet .iwe-bl-card{max-width:none;max-height:88vh;border-radius:16px 16px 0 0;border-bottom:0;transform:translateY(100%);opacity:1;transition:transform .36s var(--ease)}
.iwe-bl-sheet.iwe-bl-in .iwe-bl-card{transform:none}
.iwe-bl-sheet.iwe-bl-out .iwe-bl-card{transform:translateY(100%);transition-duration:.22s}
.iwe-bl-sheet .iwe-bl-card.iwe-bl-drag{transition:none}
.iwe-bl-grab{flex:none;width:36px;height:4px;margin:8px auto 0;border-radius:2px;background:var(--line2);touch-action:none;cursor:grab}
.iwe-bl-sheet .iwe-bl-grab{box-shadow:0 0 0 14px transparent}
.iwe-bl-sheet .iwe-bl-head{touch-action:none}
.iwe-bl-sheet .iwe-bl-main{padding:16px 20px 16px}
.iwe-bl-sheet .iwe-bl-foot{flex-direction:column-reverse;padding:12px 16px calc(12px + env(safe-area-inset-bottom))}
.iwe-bl-sheet .iwe-bl-btn{width:100%;height:44px;font-size:15px}
/* 管理页上那一块：到达时描一圈 */
.iwe-bl-flash{animation:iwe-bl-flash 2.2s var(--ease,ease)}
@keyframes iwe-bl-flash{0%,60%{box-shadow:0 0 0 2px var(--primary,#1abc9c),0 0 0 8px color-mix(in srgb,var(--primary,#1abc9c) 22%,transparent)}100%{box-shadow:0 0 0 2px transparent,0 0 0 8px transparent}}
@media (prefers-reduced-motion:reduce){.iwe-bl-card,.iwe-bl-scrim{transition-duration:.01s!important}.iwe-bl-flash{animation-duration:.01s}}
`,
    scan,
  });
})();
