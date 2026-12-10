// 视频页播放器增强（站点的播放器是 video.js 7，插件跑在页面主环境里，可以直接用 el.player）：
//
// 1. 宽屏模式：播放器撑满内容区整个宽度（像 YouTube 的剧院模式），右栏让到播放器下面；切换时宽、高、位置一起过渡。
//    不挪 DOM（播放器是站点 Vue 渲染的，<video> 换父节点也会出问题）：播放器用负的左外边距伸出所在的列、宽度设成内容区宽度，
//    右栏用上外边距推到播放器下面。记住上次的选择；快捷键 T；窄于 768px（单栏布局）时不可用。
// 2. 剧院模式：和 App 的「剧院模式」同一个效果、同一套参数——把当前画面缩成 45px 高的小图，模糊、压暗后放大铺在画面背后，
//    黑边里透出与画面同色的柔光；每 5 秒取一次，5 秒交叉淡化，不跟着每一帧闪。默认开（App 也是默认开），在「更多设置」里关。
//    小画布上画跨域视频会「污染」画布，但我们只显示、不读像素，不受影响。
// 3. 播放速度：记住上次的倍速（App 默认也记住），切清晰度换源时不被重置。
// 4. 左右方向键，和 App 一致：点按快进 / 快退 10 秒，对应一侧边缘出两圈波纹；按住超过 350ms（且正在播放）临时 1.75 倍速，
//    左下角出倍速提示，松开恢复原倍速。站点原来是「播放器有焦点时每次跳 5 秒、按住连着跳」，焦点不在播放器上就没反应；
//    现在整页都认（输入框、播放器菜单里除外），并拦掉站点原来那份。
// 5. 底栏整条重做（video.js 自带的控制栏藏起来，播放、进度、音量、倍速、清晰度、全屏都走播放器 API）：
//    渐变遮罩 + 通栏进度条（悬停变粗、时间提示、可拖）+ 一行按钮：播放、音量（悬停展开滑条、滚轮可调）、时间（点一下切剩余），
//    右边是倍速、清晰度（文字按钮，显示当前值）、更多设置（循环播放、剧院模式、宽屏、画中画）、全屏。
//    闲置 2.5 秒收起并隐藏鼠标（暂停、菜单开着、鼠标在底栏上时不收）。音量、静音、清晰度站点自己记（localStorage 的 player-*），
//    循环播放、剩余时间由我们记。快捷键：空格 / K、M、F、T、0–9；↑↓ 只在焦点在播放器里时调音量（否则留给翻页）。

(() => {
  defineStrings({
    vp_play: '播放 (K)', vp_pause: '暂停 (K)', vp_mute: '静音 (M)', vp_unmute: '取消静音 (M)',
    vp_fs: '全屏 (F)', vp_fsExit: '退出全屏 (F)', vp_more: '更多设置', vp_seek: '播放进度',
    vp_speed: '播放速度', vp_quality: '清晰度', vp_original: '原画', vp_normal: '正常',
    vp_loop: '循环播放', vp_autoplay: '自动播放', vp_theater: '剧院模式', vp_wide: '宽屏模式 (T)', vp_pip: '画中画', vp_aspect: '画面比例', vp_back: '返回', vp_aFit: '适应', vp_aFill: '填充', vp_aStretch: '拉伸', vp_aFitTip: '完整显示，留黑边', vp_aFillTip: '铺满画面，裁掉多余部分', vp_aStretchTip: '铺满画面，拉伸变形',
    vp_timeToggle: '点击切换剩余时间', vp_volume: '音量 {n}%', vp_muted: '已静音',
    vp_toggled: '{name}：{state}', vp_on: '开', vp_off: '关', vp_volumeTip: '音量', vp_muteLabel: '静音',
  }, {
    vp_play: 'Play (K)', vp_pause: 'Pause (K)', vp_mute: 'Mute (M)', vp_unmute: 'Unmute (M)',
    vp_fs: 'Full screen (F)', vp_fsExit: 'Exit full screen (F)', vp_more: 'More settings', vp_seek: 'Seek',
    vp_speed: 'Playback speed', vp_quality: 'Quality', vp_original: 'Original', vp_normal: 'Normal',
    vp_loop: 'Loop', vp_autoplay: 'Autoplay', vp_theater: 'Theater mode', vp_wide: 'Wide mode (T)', vp_pip: 'Picture in picture', vp_aspect: 'Aspect ratio', vp_back: 'Back', vp_aFit: 'Fit', vp_aFill: 'Fill', vp_aStretch: 'Stretch', vp_aFitTip: 'Show the whole picture', vp_aFillTip: 'Fill and crop the edges', vp_aStretchTip: 'Fill and distort',
    vp_timeToggle: 'Click to show remaining time', vp_volume: 'Volume {n}%', vp_muted: 'Muted',
    vp_toggled: '{name}: {state}', vp_on: 'on', vp_off: 'off', vp_volumeTip: 'Volume', vp_muteLabel: 'Mute',
  }, {
    vp_play: '再生 (K)', vp_pause: '一時停止 (K)', vp_mute: 'ミュート (M)', vp_unmute: 'ミュート解除 (M)',
    vp_fs: '全画面 (F)', vp_fsExit: '全画面を終了 (F)', vp_more: 'その他の設定', vp_seek: '再生位置',
    vp_speed: '再生速度', vp_quality: '画質', vp_original: 'オリジナル', vp_normal: '標準',
    vp_loop: 'ループ再生', vp_autoplay: '自動再生', vp_theater: 'シアターモード', vp_wide: 'ワイド表示 (T)', vp_pip: 'ピクチャー・イン・ピクチャー', vp_aspect: '画面比率', vp_back: '戻る', vp_aFit: '全体表示', vp_aFill: 'ズーム', vp_aStretch: '引き伸ばし', vp_aFitTip: '映像全体を表示', vp_aFillTip: '画面いっぱいに表示（端を切り取り）', vp_aStretchTip: '画面いっぱいに引き伸ばし',
    vp_timeToggle: 'クリックで残り時間を表示', vp_volume: '音量 {n}%', vp_muted: 'ミュート中',
    vp_toggled: '{name}：{state}', vp_on: 'オン', vp_off: 'オフ', vp_volumeTip: '音量', vp_muteLabel: 'ミュート',
  });

  const RATES = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  // 方向键：与 App 默认值一致（快进 / 快退 10 秒、长按阈值 350ms、长按 1.75 倍、同向 300ms 内只认一次）
  const SEEK_S = 10, HOLD_MS = 350, HOLD_RATE = 1.75, DEBOUNCE_MS = 300;
  // 宽屏：过渡时长；站点顶栏高 64px；页面在顶部时播放器下面再留一截让标题露出来（播放器上方常有一块站点广告，所以按播放器的实际顶边算，不按顶栏算）
  const DUR = 360, HEADER = 64, BELOW = 64, MIN_H = 360, GAP = 16, MIN_W = 768;
  // 剧院模式（环境光），数值照搬 App（ambient_glow_params.dart）
  const AMB = { frameH: 45, blur: 5, pad: 15, alpha: 0.4, scale: 2, every: 5000, fade: 5000, firstFade: 1000 };
  const hasCtxFilter = typeof CanvasRenderingContext2D !== 'undefined' && 'filter' in CanvasRenderingContext2D.prototype;

  // 图标：自己画的一套，统一 24 网格、1.8 线宽、圆头圆角，外形互不相像；播放 / 暂停用实心（主操作）。原型见 docs/mockups/player-controlbar.html
  const STROKE = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
  const ICONS = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 5.6v12.8a1 1 0 0 0 1.53.85l10.2-6.4a1 1 0 0 0 0-1.7L9.53 4.75A1 1 0 0 0 8 5.6z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',
    vol: STROKE('<path d="M4 9.5h3l4.5-4v13l-4.5-4H4z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.8 6.6a7.6 7.6 0 0 1 0 10.8"/>'),
    mute: STROKE('<path d="M4 9.5h3l4.5-4v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
    settings: STROKE('<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>'),
    fs: STROKE('<path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/>'),
    fsx: STROKE('<path d="M9 4v4H5M15 4v4h4M9 20v-4H5M15 20v-4h4"/>'),
    loop: STROKE('<path d="M17 3.5l3 3-3 3"/><path d="M20 6.5H9a5 5 0 0 0-5 5"/><path d="M7 20.5l-3-3 3-3"/><path d="M4 17.5h11a5 5 0 0 0 5-5"/>'),
    theater: STROKE('<rect x="7" y="8.5" width="10" height="7" rx="1.5"/><path d="M3 10.5v3M21 10.5v3M10.5 4.5h3M10.5 19.5h3M5 6l1 1M19 6l-1 1M5 18l1-1M19 18l-1-1"/>'),
    wide: STROKE('<path d="M3 5.5v13M21 5.5v13M7 12h10"/><path d="M9.5 9.5L7 12l2.5 2.5M14.5 9.5L17 12l-2.5 2.5"/>'),
    pip: STROKE('<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><rect x="12" y="11.5" width="6.5" height="5" rx="1" fill="currentColor" stroke="none"/>'),
    speed: STROKE('<path d="M4.3 17.5a8.5 8.5 0 1 1 15.4 0"/><path d="M12 14l3.8-4.3"/><circle cx="12" cy="14" r="1.3" fill="currentColor"/>'),
    check: STROKE('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    aspect: STROKE('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7 11V9h2.5M17 13v2h-2.5"/>'),
    chevR: STROKE('<path d="M10 7l5 5-5 5"/>'),
    chevL: STROKE('<path d="M14 7l-5 5 5 5"/>'),
  };

  let wide = !!store.get('vpWide', false);
  let theater = store.get('vpTheater', true) !== false;
  let cur = null; // 当前视频的播放器：{ el, p, pv, bar, off[], ro, amb, hud, btnWide, btnTheater }
  let anim = null; // 宽屏过渡进行中：{ timer, done }
  let hold = null; // 方向键按住中：{ dir, key, timer, long, saved }
  let holding = false; // 长按倍速期间：倍速变化不记成用户的选择
  const lastSeek = new Map();
  let bound = false;

  const q = (s, r = document) => r.querySelector(s);
  const tech = () => cur && q('video', cur.el);
  const canWide = () => innerWidth >= MIN_W;
  const fmtRate = (r) => String(+r.toFixed(2));

  // ── 播放速度 ────────────────────────────────────────────────────────────
  function initRate(c) {
    try { c.p.playbackRates(RATES); } catch { return; }
    // 记住的倍速同时写进 defaultPlaybackRate：切清晰度换源时媒体元素按它复位，不会掉回 1 倍
    const apply = (r) => { try { c.p.defaultPlaybackRate(r); if (c.p.playbackRate() !== r) c.p.playbackRate(r); } catch { /* 播放器已销毁 */ } };
    apply(+store.get('vpRate', 1) || 1);
    c.p.on('ratechange', () => {
      if (holding) return;
      const r = c.p.playbackRate();
      if (!(r > 0)) return;
      if (r !== +store.get('vpRate', 1)) store.set('vpRate', r);
      if (c.p.defaultPlaybackRate() !== r) c.p.defaultPlaybackRate(r);
    });
    c.p.on('loadstart', () => { if (!holding) apply(+store.get('vpRate', 1) || 1); });
  }

  // ── 剧院模式（环境光）──────────────────────────────────────────────────
  function initTheater(c) {
    const box = h('div.iwe-vp-amb-box', h('canvas'), h('canvas'));
    const layer = h('div.iwe-vp-amb', { 'aria-hidden': 'true' }, box);
    c.el.insertBefore(layer, c.el.firstChild); // 在 <video> 前面：画在画面背后、播放器黑底之上
    c.amb = { layer, box, cvs: [...box.children], front: -1, timer: 0 };
    const v = q('video', c.el);
    const on = (ev, fn) => { v.addEventListener(ev, fn); c.off.push(() => v.removeEventListener(ev, fn)); };
    on('loadeddata', () => ambUpdate(c, AMB.firstFade));
    on('seeked', () => ambUpdate(c, AMB.firstFade));
    on('loadedmetadata', () => ambLayout(c));
    on('play', () => ambTimer(c));
    on('pause', () => ambTimer(c));
    on('ended', () => { ambTimer(c); ambClear(c); });
    on('emptied', () => { ambTimer(c); ambClear(c); });
    ambUpdate(c, AMB.firstFade);
    ambTimer(c);
  }
  function ambUpdate(c, ms) {
    const v = q('video', c.el);
    if (!theater || !c.amb || !v || v.readyState < 2 || !v.videoWidth) return;
    const i = (c.amb.front + 1) % 2, cv = c.amb.cvs[i], other = c.amb.cvs[1 - i];
    const fh = AMB.frameH, fw = Math.max(1, Math.round(fh * v.videoWidth / v.videoHeight)), pad = AMB.pad;
    cv.width = fw + 2 * pad; cv.height = fh + 2 * pad;
    const g = cv.getContext('2d');
    g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
    if (hasCtxFilter) g.filter = `blur(${AMB.blur}px)`;
    g.globalAlpha = AMB.alpha;
    try { g.drawImage(v, pad, pad, fw, fh); } catch { return; }
    // 新的一张从 0 淡到 1 盖在旧的上面
    cv.style.transition = 'none'; cv.style.opacity = '0'; cv.style.zIndex = '2'; other.style.zIndex = '1';
    void cv.offsetWidth;
    cv.style.transition = `opacity ${reducedMotion() ? 0 : ms}ms linear`; cv.style.opacity = '1';
    c.amb.front = i;
    c.amb.layer.classList.add('on');
    ambLayout(c);
  }
  function ambClear(c) { if (c.amb) c.amb.layer.classList.remove('on'); }
  function ambTimer(c) {
    if (!c.amb) return;
    const v = q('video', c.el);
    const run = theater && v && !v.paused && !v.ended && !document.hidden;
    if (run && !c.amb.timer) c.amb.timer = setInterval(() => ambUpdate(c, AMB.fade), AMB.every);
    else if (!run && c.amb.timer) { clearInterval(c.amb.timer); c.amb.timer = 0; }
  }
  // 小画布铺到「画面实际所在的矩形」上（按比例放大，带上四周的留边），再以中心放大 2 倍，光才漫进黑边
  function ambLayout(c) {
    const v = q('video', c.el);
    if (!c.amb || !v) return;
    const er = c.el.getBoundingClientRect(), vr = v.getBoundingClientRect();
    if (!er.width || !vr.width || !vr.height) return;
    const vw = v.videoWidth || 16, vh = v.videoHeight || 9;
    const s = Math.min(vr.width / vw, vr.height / vh);
    const k = (vh * s) / AMB.frameH; // 一个小画布像素 = 多少屏幕像素
    const fw = Math.max(1, Math.round(AMB.frameH * vw / vh));
    const bw = (fw + 2 * AMB.pad) * k, bh = (AMB.frameH + 2 * AMB.pad) * k;
    const cx = vr.left - er.left + vr.width / 2, cy = vr.top - er.top + vr.height / 2;
    Object.assign(c.amb.box.style, { width: bw + 'px', height: bh + 'px', left: cx - bw / 2 + 'px', top: cy - bh / 2 + 'px' });
    if (!hasCtxFilter) c.amb.box.style.filter = `blur(${AMB.blur * k}px)`; // 画布不支持 filter 的浏览器退回 CSS 模糊
  }
  function setTheater(on) {
    theater = on;
    store.set('vpTheater', on);
    refreshMore();
    if (!cur) return;
    cur.el.classList.toggle('iwe-vp-theater', on);
    if (on) ambUpdate(cur, AMB.firstFade); else ambClear(cur);
    ambTimer(cur);
  }

  // ── 宽屏模式 ────────────────────────────────────────────────────────────
  function parts() {
    const pv = cur && cur.pv;
    if (!pv || !pv.isConnected) return null;
    const col = pv.parentElement, sec = pv.closest('section.content');
    if (!col || !sec) return null;
    return { pv, col, sec, side: q('.page-video__sidebar') };
  }
  function measure(e) {
    const r = e.pv.getBoundingClientRect();
    return { ml: parseFloat(getComputedStyle(e.pv).marginLeft) || 0, w: r.width, h: r.height, mt: e.side ? parseFloat(getComputedStyle(e.side).marginTop) || 0 : 0 };
  }
  function wideTarget(e) {
    const sr = e.sec.getBoundingClientRect(), scs = getComputedStyle(e.sec);
    const left = sr.left + (parseFloat(scs.paddingLeft) || 0), right = sr.right - (parseFloat(scs.paddingRight) || 0);
    const cr = e.col.getBoundingClientRect();
    const natLeft = cr.left + (parseFloat(getComputedStyle(e.col).paddingLeft) || 0);
    const w = Math.round(right - left);
    const top = Math.max(HEADER, e.pv.getBoundingClientRect().top + scrollY);
    const hgt = Math.round(Math.max(MIN_H, Math.min(w * 9 / 16, innerHeight - top - BELOW)));
    let mt = 0;
    if (e.side) {
      const sideTop0 = e.side.getBoundingClientRect().top - (parseFloat(getComputedStyle(e.side).marginTop) || 0);
      mt = Math.max(0, Math.round(e.pv.getBoundingClientRect().top + hgt + GAP - sideTop0));
    }
    return { ml: Math.round(left - natLeft), w, h: hgt, mt };
  }
  function setBox(e, b) {
    Object.assign(e.pv.style, { marginLeft: b.ml + 'px', width: b.w + 'px', height: b.h + 'px' });
    if (e.side) e.side.style.marginTop = b.mt + 'px';
  }
  function clearBox(e) {
    e.pv.style.marginLeft = e.pv.style.width = e.pv.style.height = '';
    if (e.side) e.side.style.marginTop = '';
  }
  function stopAnim(e) {
    if (anim) { clearTimeout(anim.timer); anim = null; }
    e.pv.classList.remove('iwe-vp-anim');
    if (e.side) e.side.classList.remove('iwe-vp-anim');
  }
  function setWide(on) {
    wide = on;
    store.set('vpWide', on);
    refreshMore();
    const e = parts();
    if (!e) return;
    if (on && !canWide()) return;
    const from = measure(e); // 上一次过渡没播完时，这是半路上的值：从这里接着往新目标走，不跳
    stopAnim(e);
    let to;
    if (on) {
      e.pv.classList.add('iwe-vp-wide', 'iwe-vp-fill');
      to = wideTarget(e);
    } else {
      // 先回到原版排布量出终点（同一帧里量完再改回起点，不会画出来）
      e.pv.classList.remove('iwe-vp-wide', 'iwe-vp-fill');
      clearBox(e);
      to = measure(e);
      e.pv.classList.add('iwe-vp-fill', 'iwe-vp-leaving');
    }
    if (reducedMotion()) { finish(e, on); return; }
    setBox(e, from);
    void e.pv.offsetWidth;
    e.pv.classList.add('iwe-vp-anim');
    if (e.side) e.side.classList.add('iwe-vp-anim');
    setBox(e, to);
    anim = { timer: setTimeout(() => { anim = null; finish(e, on); }, DUR + 60) };
  }
  function finish(e, on) {
    e.pv.classList.remove('iwe-vp-anim', 'iwe-vp-leaving');
    if (e.side) e.side.classList.remove('iwe-vp-anim');
    if (on) { e.pv.classList.add('iwe-vp-wide', 'iwe-vp-fill'); setBox(e, wideTarget(e)); }
    else { e.pv.classList.remove('iwe-vp-wide', 'iwe-vp-fill'); clearBox(e); }
  }
  // 窗口 / 内容区尺寸变了、换了视频：宽屏时按新尺寸重排（不带动画）；窄到单栏时先收起，变宽了再展开
  function relayout() {
    const e = parts();
    if (!e || anim) return;
    if (wide && canWide()) {
      e.pv.classList.add('iwe-vp-wide', 'iwe-vp-fill');
      setBox(e, wideTarget(e));
    } else if (e.pv.classList.contains('iwe-vp-wide')) {
      finish(e, false);
    }
  }

  // ── 底栏（替换 video.js 自带的控制栏）─────────────────────────────────
  const IDLE_MS = 2500;
  const iconBtn = (icon, onclick) => { const b = h('button.iwe-vp-b', { type: 'button', onclick }); b.innerHTML = ICONS[icon]; return b; };
  const setTip = (b, s) => { b.title = s; b.setAttribute('aria-label', s); };
  const setIcon = (b, icon) => { if (b.dataset.icon !== icon) { b.dataset.icon = icon; b.innerHTML = ICONS[icon]; } };
  const fmtTime = (s) => {
    s = Math.max(0, Math.floor(Number.isFinite(s) ? s : 0));
    const hh = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return (hh ? hh + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0');
  };
  const clamp01 = (x) => Math.min(1, Math.max(0, x));

  function initChrome(c) {
    const p = c.p, v = q('video', c.el), ui = (c.ui = { menus: {} });
    // 站点在画面上盖了一层点击层 .videoPlayer__bg（单击播放 / 暂停）：鼠标在画面上时事件落在它身上，所以活动检测挂在外层 .videoPlayer
    c.wrap = c.el.closest('.videoPlayer') || c.el;
    c.el.classList.add('iwe-vp-ctl');

    // 进度条
    ui.buf = h('div.iwe-vp-buf'); ui.hov = h('div.iwe-vp-hov'); ui.played = h('div.iwe-vp-played'); ui.knob = h('div.iwe-vp-knob');
    ui.track = h('div.iwe-vp-track', ui.buf, ui.hov, ui.played, ui.knob);
    // 悬停预览：站点的预览小视频（preview.mp4）挂在原控制栏的 .vjs-preview 里，原控制栏被我们整只藏了，
    // 所以借它的地址自己放一只静音 <video>，按悬停位置跳帧
    ui.pvv = h('video', { muted: true, playsInline: true, preload: 'metadata', disablePictureInPicture: true });
    ui.pvv.muted = true;
    ui.pv = h('div.iwe-vp-pv', ui.pvv);
    ui.tipTime = h('span');
    ui.tip = h('div.iwe-vp-tip', ui.pv, ui.tipTime);
    ui.seek = h('div.iwe-vp-seek', { role: 'slider', 'aria-label': t('vp_seek') }, ui.track, ui.tip);

    // 按钮行
    ui.play = iconBtn('play', () => togglePlay(c));
    // 音量按钮：鼠标点 = 静音，悬停展开滑条；触屏没有悬停，点一下弹出音量菜单（静音开关 + 滑条）
    ui.mute = iconBtn('vol', () => (c.touch ? toggleMenu(c, 'vol') : toggleMute(c)));
    ui.vfill = h('i'); ui.vknob = h('b');
    ui.vtrack = h('div.iwe-vp-vtrack', ui.vfill, ui.vknob);
    ui.menus.vol = h('div.iwe-vp-menu.iwe-vp-volmenu', { role: 'dialog', 'aria-label': t('vp_volumeTip') });
    ui.vol = h('div.iwe-vp-vol.iwe-vp-anchor.iwe-vp-left', ui.mute, h('div.iwe-vp-vslide', ui.vtrack), ui.menus.vol);
    ui.time = h('button.iwe-vp-time', { type: 'button', onclick: () => { store.set('vpRemain', !store.get('vpRemain', false)); paintTime(c); } });
    setTip(ui.time, t('vp_timeToggle'));
    ui.rate = h('button.iwe-vp-b.iwe-vp-pill', { type: 'button', onclick: () => toggleMenu(c, 'rate') });
    setTip(ui.rate, t('vp_speed'));
    ui.quality = h('button.iwe-vp-b.iwe-vp-pill', { type: 'button', onclick: () => toggleMenu(c, 'quality') });
    setTip(ui.quality, t('vp_quality'));
    ui.more = iconBtn('settings', () => toggleMenu(c, 'more'));
    setTip(ui.more, t('vp_more'));
    ui.fs = iconBtn('fs', () => toggleFs(c));
    const anchor = (key, b) => {
      const m = (ui.menus[key] = h('div.iwe-vp-menu', { role: 'menu' }));
      m.addEventListener('scroll', () => edgeFades(m), { passive: true });
      return h('div.iwe-vp-anchor', b, m);
    };
    ui.qAnchor = anchor('quality', ui.quality);
    ui.row = h('div.iwe-vp-row', ui.play, ui.vol, ui.time, h('div.iwe-vp-gap'), anchor('rate', ui.rate), ui.qAnchor, anchor('more', ui.more), ui.fs);
    ui.chrome = h('div.iwe-vp-chrome', ui.seek, ui.row);
    ui.toast = h('div.iwe-vp-toast', { role: 'status' });
    ui.flash = h('div.iwe-vp-flash', { 'aria-hidden': 'true' });
    c.el.append(ui.flash, ui.toast, ui.chrome);
    // 底栏里的点击不往外冒：不让站点 / video.js 当成点了画面
    for (const ev of ['click', 'dblclick']) ui.chrome.addEventListener(ev, (e) => e.stopPropagation());
    // 站点播放器自己在 .video-js 上监听滚轮调音量（每格 10%，并拦掉页面滚动），底栏挂在 .video-js 里也被它管着：
    // 鼠标停在底栏上滚轮，页面不动、音量往下掉。在底栏这一层截住冒泡，不 preventDefault，页面照常滚；
    // 音量按钮上的滚轮（ui.vol 自己的监听）在子元素上，先于这里执行，不受影响
    ui.chrome.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });

    // 进度条：悬停出时间，按下即跳，拖动时画面跟着走（节流，网络流每次跳都要重新缓冲）
    const frac = (e) => { const r = ui.track.getBoundingClientRect(); return clamp01((e.clientX - r.left) / r.width); };
    // 预览跳帧：上一次还没跳完就只记下最新位置，跳完再补，避免排队
    const pvv = ui.pvv;
    let pvWant = -1;
    const pvSeek = () => {
      if (pvWant < 0 || pvv.seeking || !(pvv.duration > 0)) return;
      const tt = Math.min(pvv.duration - 0.05, pvWant * pvv.duration);
      pvWant = -1;
      if (Math.abs(pvv.currentTime - tt) > 0.05) pvv.currentTime = Math.max(0, tt);
    };
    pvv.addEventListener('seeked', pvSeek);
    pvv.addEventListener('loadedmetadata', () => { ui.pv.style.aspectRatio = pvv.videoWidth && pvv.videoHeight ? pvv.videoWidth + '/' + pvv.videoHeight : ''; ui.seek.classList.add('has-pv'); pvSeek(); });
    pvv.addEventListener('error', () => ui.seek.classList.remove('has-pv'));
    const pvSync = (f) => {
      // 换视频 / 换源时站点会换预览地址，每次悬停都对一下
      const src = q('.vjs-preview video', c.el)?.getAttribute('src') || '';
      if (!src) { ui.seek.classList.remove('has-pv'); return; }
      if (pvv.dataset.src !== src) { pvv.dataset.src = src; ui.seek.classList.remove('has-pv'); pvv.src = src; }
      pvWant = f;
      pvSeek();
    };
    const hover = (e) => {
      const f = frac(e), r = ui.seek.getBoundingClientRect();
      ui.hov.style.width = f * 100 + '%';
      ui.tipTime.textContent = fmtTime(f * (p.duration() || 0));
      pvSync(f);
      const half = Math.max(28, ui.tip.offsetWidth / 2);
      ui.tip.style.left = Math.min(r.width - half, Math.max(half, e.clientX - r.left)) + 'px';
      return f;
    };
    const seekTo = (f) => { const d = p.duration(); if (d > 0) p.currentTime(f * d); };
    ui.seek.addEventListener('pointermove', (e) => {
      const f = hover(e);
      if (!c.drag) return;
      c.drag.f = f;
      paintSeek(c, f);
      if (performance.now() - c.drag.at > 150) { c.drag.at = performance.now(); seekTo(f); }
    });
    ui.seek.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      ui.seek.setPointerCapture(e.pointerId);
      const f = hover(e);
      c.drag = { f, at: performance.now() };
      ui.seek.classList.add('drag');
      paintSeek(c, f);
      seekTo(f);
    });
    const endDrag = () => { if (!c.drag) return; seekTo(c.drag.f); c.drag = null; ui.seek.classList.remove('drag'); poke(c); };
    ui.seek.addEventListener('pointerup', endDrag);
    ui.seek.addEventListener('pointercancel', endDrag);

    // 音量：拖滑条、滚轮
    bindVolTrack(c, ui.vtrack);
    ui.vol.addEventListener('wheel', (e) => { e.preventDefault(); nudgeVolume(c, e.deltaY < 0 ? 0.05 : -0.05); }, { passive: false });

    // 播放器状态 → 底栏（这些监听跟着播放器一起销毁）
    const on = (ev, fn) => { p.on(ev, fn); c.off.push(() => p.off(ev, fn)); };
    on(['play', 'pause', 'ended'], () => { paintPlay(c); poke(c); });
    on('volumechange', () => paintVol(c));
    on(['timeupdate', 'progress', 'durationchange', 'seeked', 'loadedmetadata', 'emptied'], () => { if (!c.drag) paintSeek(c); paintTime(c); });
    on('ratechange', () => { paintRate(c); if (c.open === 'rate') fillMenu(c, 'rate'); });
    on('fullscreenchange', () => { paintFs(c); refreshMore(); lockOrientation(c); if (c.open) placeMenu(c, c.open); });
    // 清晰度菜单是站点挂的 video.js 插件画的（藏在原控制栏里）：选中项变了、换源后重画了，都跟着更新
    c.mo = new MutationObserver(() => { if (!c.moQueued) { c.moQueued = true; requestAnimationFrame(() => { c.moQueued = false; paintQuality(c); }); } });
    c.mo.observe(c.bar, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });

    // 播放中进度条逐帧走（timeupdate 一秒只有 4 次，看着一顿一顿的）；底栏收起或暂停时停
    const tick = () => {
      c.raf = 0;
      if (!c.el.isConnected || v.paused || c.drag || c.wrap.classList.contains('iwe-vp-idle')) return;
      paintSeek(c);
      c.raf = requestAnimationFrame(tick);
    };
    c.kick = () => { if (!c.raf && !v.paused) c.raf = requestAnimationFrame(tick); };

    // 活动检测：动鼠标就亮出底栏，闲置 2.5 秒收起；鼠标离开播放器就快点收
    const onMove = (e) => { if (e.pointerType === 'mouse') poke(c); };
    const onLeave = (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(c.idleT); c.idleT = setTimeout(() => idle(c), 400); };
    // 触屏：没有悬停，底栏收起时手指落下的第一下只用来叫出底栏——收起的底栏是穿透的，不拦的话这一下会落到站点的点击层上，
    // 点哪里都变成「播放 / 暂停」（原来想点全屏，结果视频停了）。底栏亮着时点画面才是播放 / 暂停。
    const onPointerDown = (e) => {
      c.touch = e.pointerType !== 'mouse';
      // 每次落指都重新判断（滑动翻页时落了指却没有 click，不能把「吞掉下一下」留到以后）
      c.wakeTap = c.touch && c.wrap.classList.contains('iwe-vp-idle') && !ui.chrome.contains(e.target);
      poke(c);
    };
    const isPicture = (el) => el === v || (el.classList && (el.classList.contains('videoPlayer__bg') || el.classList.contains('vjs-poster')));
    const onClickCapture = (e) => {
      if (c.wakeTap) { c.wakeTap = false; e.stopPropagation(); e.preventDefault(); return; }
      // 全屏时画面上是 <video>：video.js 在触屏上把点按当成「切换控制栏」而不播放 / 暂停，这里补上，和不全屏时一致
      if (c.touch && e.target === v && !ui.chrome.contains(e.target)) { e.stopPropagation(); togglePlay(c); }
    };
    // 单击画面（站点的点击层，或全屏时的 <video>）后，在中间闪一下现在的状态
    const onClick = (e) => {
      if (ui.chrome.contains(e.target)) return;
      if (isPicture(e.target)) setTimeout(() => flash(c, v.paused ? 'pause' : 'play'), 0);
    };
    // 站点的点击层不认双击：双击切全屏（全屏时 video.js 自己会处理 <video> 上的双击）。
    // 触屏不做：双击之前已经各算了一次单击（播放 / 暂停来回切），再全屏只会更乱，全屏用底栏按钮
    const onDbl = (e) => { if (!c.touch && e.target.classList && e.target.classList.contains('videoPlayer__bg')) toggleFs(c); };
    const onDown = (e) => { if (c.open && !ui.menus[c.open].parentElement.contains(e.target)) closeMenu(c); };
    c.wrap.addEventListener('pointermove', onMove);
    c.wrap.addEventListener('pointerdown', onPointerDown);
    c.wrap.addEventListener('pointerleave', onLeave);
    c.wrap.addEventListener('click', onClickCapture, true);
    c.wrap.addEventListener('click', onClick);
    c.wrap.addEventListener('dblclick', onDbl);
    document.addEventListener('pointerdown', onDown, true);
    c.off.push(() => {
      c.wrap.removeEventListener('pointermove', onMove);
      c.wrap.removeEventListener('pointerdown', onPointerDown);
      c.wrap.removeEventListener('click', onClickCapture, true);
      c.wrap.removeEventListener('pointerleave', onLeave);
      c.wrap.removeEventListener('click', onClick);
      c.wrap.removeEventListener('dblclick', onDbl);
      document.removeEventListener('pointerdown', onDown, true);
      c.wrap.classList.remove('iwe-vp-idle');
      clearTimeout(c.idleT);
      if (c.raf) cancelAnimationFrame(c.raf);
      if (c.mo) c.mo.disconnect();
      clearTimeout(c.toastT);
      ui.chrome.remove(); ui.flash.remove(); ui.toast.remove();
      c.el.classList.remove('iwe-vp-ctl');
    });

    // 循环播放：记住上次的设置；切清晰度换源后再补一次
    const applyLoop = () => { try { p.loop(!!store.get('vpLoop', false)); } catch { /* 播放器已销毁 */ } };
    applyLoop();
    on('loadstart', applyLoop);
    // 自动播放（设置菜单里的开关，默认开，记住上次的选择）。
    // ⛔ 不能「有源了就 play() 一次」：站点先给播放器一个源、紧接着又换一次（选清晰度），第一次 play() 会被
    // 「新的加载请求」打断（AbortError），视频就停在那里。所以每次开始加载、每次能播了都再试，直到真的播起来一次为止；
    // 之后切清晰度换源不再管（原来在放的播放器自己会接着放，暂停着的不该被拉起来）。
    // 用户先动了手（点了画面 / 控件、按了键）也就此打住。浏览器不让有声自动播放时（NotAllowedError）不强行静音，保持暂停
    let autoDone = false, autoPath = location.pathname;
    const autoPlay = () => {
      if (autoPath !== location.pathname) { autoPath = location.pathname; autoDone = false; }
      if (autoDone || store.get('vpAutoplay', true) === false) return;
      let ok = false;
      try { ok = !!p.currentSrc() && p.paused(); } catch { return; }
      if (!ok) return;
      try {
        const r = p.play();
        if (r && r.catch) r.catch((err) => { if (err && err.name === 'NotAllowedError') autoDone = true; });
      } catch { /* 播放器已销毁 */ }
    };
    on('loadstart', autoPlay);
    on('canplay', autoPlay);
    on('playing', () => { autoDone = true; });
    const stopAuto = () => { autoPath = location.pathname; autoDone = true; };
    c.stopAuto = stopAuto;
    c.wrap.addEventListener('pointerdown', stopAuto, true);
    c.wrap.addEventListener('keydown', stopAuto, true);
    c.off.push(() => { c.wrap.removeEventListener('pointerdown', stopAuto, true); c.wrap.removeEventListener('keydown', stopAuto, true); });
    autoPlay();
    applyAspect(c);
    on('loadedmetadata', () => applyAspect(c));
    paintPlay(c); paintVol(c); paintSeek(c); paintTime(c); paintRate(c); paintQuality(c); paintFs(c);
    poke(c);
  }

  // 音量滑条（底栏里那条和触屏音量菜单里那条共用）：按下即跳、可拖
  function bindVolTrack(c, track) {
    const p = c.p;
    const from = (e) => { const r = track.getBoundingClientRect(); const x = clamp01((e.clientX - r.left) / r.width); p.volume(x); p.muted(x === 0); };
    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      try { track.setPointerCapture(e.pointerId); } catch { /* 指针已经抬起 */ }
      c.ui.vol.classList.add('drag');
      from(e);
    });
    track.addEventListener('pointermove', (e) => { if (c.ui.vol.classList.contains('drag')) from(e); });
    const end = () => { c.ui.vol.classList.remove('drag'); poke(c); };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
  }
  // iPhone / iPad 的网页改不了音量（只能用机身按键，volume 永远是 1）：试改一下，改不动就只给静音
  function volumeSettable(v) {
    if (v.__iweVolOk != null) return v.__iweVolOk;
    const prev = v.volume;
    try { v.volume = prev === 1 ? 0.99 : 1; } catch { /* 只读 */ }
    const ok = v.volume !== prev;
    try { v.volume = prev; } catch { /* 只读 */ }
    return (v.__iweVolOk = ok);
  }
  function poke(c) {
    if (!c || !c.ui) return;
    c.wrap.classList.remove('iwe-vp-idle');
    clearTimeout(c.idleT);
    c.idleT = setTimeout(() => idle(c), IDLE_MS);
    c.kick();
  }
  function idle(c) {
    const v = q('video', c.el);
    if (!v || v.paused || v.ended || c.open || c.drag || c.ui.vol.classList.contains('drag') || (!c.touch && c.ui.chrome.matches(':hover'))) return;
    c.wrap.classList.add('iwe-vp-idle');
  }
  function toggleFs(c) {
    const p = c.p;
    try { if (p.isFullscreen()) p.exitFullscreen(); else p.requestFullscreen(); } catch { /* 浏览器不让全屏 */ }
  }
  // 手机上全屏后屏幕还竖着，横版视频只占中间一条：横版视频全屏时锁横屏，退出全屏时放开（安卓 Chrome 支持；iPhone 走系统播放器，自己会转）
  function lockOrientation(c) {
    const o = screen.orientation;
    if (!o || typeof o.lock !== 'function' || !c.touch) return;
    const v = q('video', c.el);
    if (c.p.isFullscreen()) {
      if (v && v.videoWidth > v.videoHeight) o.lock('landscape').catch(() => {});
    } else {
      try { o.unlock(); } catch { /* 没锁过 */ }
    }
  }
  function togglePlay(c) {
    const v = q('video', c.el);
    if (!v) return;
    if (c.stopAuto) c.stopAuto(); // 用户自己动了播放 / 暂停：自动播放到此为止
    if (v.paused || v.ended) { const r = c.p.play(); if (r && r.catch) r.catch(() => {}); } else c.p.pause();
    flash(c, v.paused ? 'pause' : 'play');
  }
  function toggleMute(c) {
    const p = c.p;
    if (p.muted() || p.volume() === 0) { p.muted(false); if (p.volume() === 0) p.volume(c.lastVol || 0.5); }
    else { c.lastVol = p.volume(); p.muted(true); }
    vpNote(c, p.muted() ? t('vp_muted') : t('vp_volume', { n: Math.round(p.volume() * 100) }));
  }
  function nudgeVolume(c, d) {
    const p = c.p, x = Math.round(clamp01((p.muted() ? 0 : p.volume()) + d) * 100) / 100;
    p.volume(x); p.muted(x === 0);
    vpNote(c, x === 0 ? t('vp_muted') : t('vp_volume', { n: Math.round(x * 100) }));
  }
  function flash(c, icon) {
    if (reducedMotion()) return;
    const f = c.ui.flash;
    f.innerHTML = ICONS[icon];
    f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
  }
  function vpNote(c, text) {
    const el = c.ui.toast;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(c.toastT);
    c.toastT = setTimeout(() => el.classList.remove('show'), 1000);
    poke(c);
  }
  const onOff = (name, on) => t('vp_toggled', { name: name.replace(/\s*\(.\)$/, ''), state: t(on ? 'vp_on' : 'vp_off') });

  function paintPlay(c) {
    const paused = c.p.paused();
    setIcon(c.ui.play, paused ? 'play' : 'pause');
    setTip(c.ui.play, t(paused ? 'vp_play' : 'vp_pause'));
  }
  function paintVol(c) {
    const p = c.p, x = p.muted() ? 0 : p.volume();
    setIcon(c.ui.mute, x === 0 ? 'mute' : 'vol');
    setTip(c.ui.mute, t(x === 0 ? 'vp_unmute' : 'vp_mute'));
    c.ui.vfill.style.width = x * 100 + '%';
    c.ui.vknob.style.left = x * 100 + '%';
    const vm = c.ui.volMenu;
    if (vm) { vm.fill.style.width = x * 100 + '%'; vm.knob.style.left = x * 100 + '%'; vm.pct.textContent = Math.round(x * 100) + '%'; }
    if (c.open === 'vol') { const sw = c.ui.menus.vol.querySelector('.iwe-vp-sw'); if (sw) sw.classList.toggle('on', x === 0); }
  }
  function paintSeek(c, f) {
    const p = c.p, v = q('video', c.el), d = p.duration();
    const now = p.currentTime();
    const at = f != null ? f : d > 0 ? clamp01(now / d) : 0;
    c.ui.played.style.width = at * 100 + '%';
    c.ui.knob.style.left = at * 100 + '%';
    let end = 0;
    if (v && d > 0) for (let i = 0; i < v.buffered.length; i++) if (v.buffered.start(i) <= now + 0.5) end = Math.max(end, v.buffered.end(i));
    c.ui.buf.style.width = (d > 0 ? clamp01(end / d) : 0) * 100 + '%';
    c.ui.seek.setAttribute('aria-valuetext', fmtTime(now));
  }
  function paintTime(c) {
    const now = c.p.currentTime(), d = c.p.duration();
    c.ui.time.textContent = (store.get('vpRemain', false) && d > 0 ? '-' + fmtTime(d - now) : fmtTime(now)) + ' / ' + fmtTime(d);
  }
  function paintRate(c) { c.ui.rate.textContent = fmtRate(c.p.playbackRate()) + '×'; }
  const resItems = (c) => [...c.el.querySelectorAll('.vjs-resolution-button .vjs-menu-item')];
  const resRaw = (it) => (q('.vjs-menu-item-text', it) || it).textContent.trim();
  const resLabel = (raw) => (/^\d+$/.test(raw) ? raw + 'p' : raw === 'Source' ? t('vp_original') : raw);
  const resActive = (it) => it.classList.contains('active') || it.classList.contains('vjs-selected');
  function paintQuality(c) {
    const items = resItems(c), act = items.find(resActive);
    c.ui.qAnchor.hidden = items.length < 2;
    c.ui.quality.textContent = act ? resLabel(resRaw(act)) : '';
    if (c.open === 'quality') fillMenu(c, 'quality');
  }
  function paintFs(c) {
    const on = c.p.isFullscreen();
    setIcon(c.ui.fs, on ? 'fsx' : 'fs');
    setTip(c.ui.fs, t(on ? 'vp_fsExit' : 'vp_fs'));
  }

  // 菜单：倍速、清晰度是单选列表；「更多设置」是开关 + 画中画
  function toggleMenu(c, key) { if (c.open === key) closeMenu(c); else openMenu(c, key); }
  function openMenu(c, key) {
    closeMenu(c);
    c.open = key;
    fillMenu(c, key);
    placeMenu(c, key);
    c.ui.menus[key].parentElement.classList.add('open');
    c.wrap.classList.remove('iwe-vp-idle');
    clearTimeout(c.idleT);
  }
  // 菜单从按钮往上弹：高度、左右都夹在播放器里（再夹在站点固定顶栏下面）。手机上播放器只有两百来像素高，
  // 原来按固定 360px 算会顶出播放器、钻到顶栏底下；放不下就在菜单里滚动，并把选中项滚进视野
  function placeMenu(c, key) {
    const m = c.ui.menus[key], anchor = m.parentElement;
    if (!m) return;
    const pr = c.el.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
    const fs = c.p.isFullscreen();
    const top = Math.max(pr.top, fs ? 0 : HEADER) + 8;
    m.style.maxHeight = Math.max(96, Math.min(360, ar.top - 8 - top)) + 'px';
    m.style.removeProperty('right');
    m.style.minWidth = Math.min(200, pr.width - 16) + 'px';
    if (anchor.classList.contains('iwe-vp-left')) { // 左边的按钮：菜单左边和按钮对齐，右边出了播放器再往左挪
      const w0 = m.offsetWidth;
      m.style.left = Math.min(0, pr.right - 8 - (ar.left + w0)) + 'px';
      m.style.right = 'auto';
      edgeFades(m);
      return;
    }
    const w = m.offsetWidth;
    // 默认右边和按钮对齐；左边出了播放器就往右挪，右边出了就往左挪
    let right = 0;
    const left = ar.right - w;
    if (left < pr.left + 8) right = -(pr.left + 8 - left);
    if (ar.right - right > pr.right - 8) right = ar.right - (pr.right - 8);
    m.style.right = right + 'px';
    const sel = m.querySelector('[aria-checked="true"]');
    if (sel && m.scrollHeight > m.clientHeight + 1) m.scrollTop = sel.offsetTop - (m.clientHeight - sel.offsetHeight) / 2;
    edgeFades(m);
  }
  // 菜单放不下要滚动时：哪一侧还有内容，哪一侧的边缘就盖一层模糊遮罩；滚到头的那一侧不盖
  function edgeFades(m) {
    const more = m.scrollHeight - m.clientHeight;
    m.classList.toggle('fade-top', more > 1 && m.scrollTop > 1);
    m.classList.toggle('fade-bottom', more > 1 && m.scrollTop < more - 1);
  }
  function closeMenu(c) {
    if (!c || !c.open) return;
    c.ui.menus[c.open].parentElement.classList.remove('open');
    c.open = null;
    c.sub = null;
    poke(c);
  }
  function fillMenu(c, key) {
    const m = c.ui.menus[key], p = c.p;
    const radio = (label, on, onclick) => h('button.iwe-vp-mi', { type: 'button', role: 'menuitemradio', 'aria-checked': String(on), onclick },
      h('span.iwe-vp-ck', on ? (() => { const s = h('span'); s.innerHTML = ICONS.check; return s; })() : null), label);
    const toggle = (icon, label, on, onclick) => {
      const ic = h('span.iwe-vp-ic'); ic.innerHTML = ICONS[icon];
      return h('button.iwe-vp-mi', { type: 'button', role: 'menuitemcheckbox', 'aria-checked': String(on), onclick }, ic, label, h('span.iwe-vp-sw' + (on ? '.on' : '')));
    };
    const ic2 = (icon) => { const e = h('span.iwe-vp-ic'); e.innerHTML = ICONS[icon]; return e; };
    const action = (icon, label, onclick) => { const ic = h('span.iwe-vp-ic'); ic.innerHTML = ICONS[icon]; return h('button.iwe-vp-mi', { type: 'button', role: 'menuitem', onclick }, ic, label); };
    if (key === 'vol') {
      const v = q('video', c.el), muted = p.muted() || p.volume() === 0;
      const kids = [toggle('mute', t('vp_muteLabel'), muted, () => { toggleMute(c); fillMenu(c, 'vol'); })];
      if (v && volumeSettable(v)) {
        const fill = h('i'), knob = h('b'), track = h('div.iwe-vp-vtrack.iwe-vp-vtrack-lg', fill, knob);
        const pct = h('span.iwe-vp-volpct');
        bindVolTrack(c, track);
        c.ui.volMenu = { fill, knob, pct };
        kids.push(h('div.iwe-vp-volrow', ic2('vol'), track, pct));
      } else c.ui.volMenu = null;
      m.replaceChildren(...kids);
      paintVol(c);
      return;
    }
    if (key === 'rate') {
      const r = p.playbackRate();
      m.replaceChildren(h('div.iwe-vp-mh', t('vp_speed')), ...RATES.map((x) => radio(x === 1 ? t('vp_normal') : fmtRate(x) + '×', Math.abs(r - x) < 1e-6, () => { p.playbackRate(x); closeMenu(c); })));
    } else if (key === 'quality') {
      const items = resItems(c);
      m.replaceChildren(h('div.iwe-vp-mh', t('vp_quality')), ...items.map((it) => radio(resLabel(resRaw(it)), resActive(it), () => { if (!resActive(it)) it.click(); closeMenu(c); })));
    } else if (c.sub === 'aspect') {
      const cur0 = aspectOf(c);
      m.replaceChildren(
        h('button.iwe-vp-mi.iwe-vp-back', { type: 'button', onclick: () => goSub(c, null, -1) }, ic2('chevL'), t('vp_aspect')),
        h('div.iwe-vp-sep'),
        ...ASPECTS.map((a) => {
          const b = radio(aspectLabel(a), a === cur0, () => { setAspect(c, a); goSub(c, null, -1); vpNote(c, t('vp_toggled', { name: t('vp_aspect'), state: aspectLabel(a) })); });
          const tip = ASPECT_TIP[a];
          if (tip) b.append(h('span.iwe-vp-mi-sub', t(tip)));
          return b;
        }));
    } else {
      const v = q('video', c.el);
      const kids = [
        toggle('loop', t('vp_loop'), p.loop(), () => { const on = !p.loop(); p.loop(on); store.set('vpLoop', on); fillMenu(c, 'more'); vpNote(c, onOff(t('vp_loop'), on)); }),
        toggle('play', t('vp_autoplay'), store.get('vpAutoplay', true) !== false, () => { const on = store.get('vpAutoplay', true) === false; store.set('vpAutoplay', on); fillMenu(c, 'more'); vpNote(c, onOff(t('vp_autoplay'), on)); }),
        toggle('theater', t('vp_theater'), theater, () => { setTheater(!theater); vpNote(c, onOff(t('vp_theater'), theater)); }),
      ];
      kids.push(h('button.iwe-vp-mi.iwe-vp-next', { type: 'button', role: 'menuitem', 'aria-haspopup': 'menu', onclick: () => goSub(c, 'aspect', 1) },
        ic2('aspect'), t('vp_aspect'), h('span.iwe-vp-val', aspectLabel(aspectOf(c))), ic2('chevR')));
      if (canWide() && !p.isFullscreen()) kids.push(toggle('wide', t('vp_wide').replace(/\s*\(.\)$/, ''), wide, () => { setWide(!wide); vpNote(c, onOff(t('vp_wide'), wide)); }));
      if (document.pictureInPictureEnabled && v && !v.disablePictureInPicture) {
        kids.push(action('pip', t('vp_pip'), () => {
          closeMenu(c);
          const r = document.pictureInPictureElement ? document.exitPictureInPicture() : v.requestPictureInPicture();
          if (r && r.catch) r.catch(() => {});
        }));
      }
      m.replaceChildren(...kids);
    }
  }
  function refreshMore() { if (cur && cur.ui && cur.open === 'more' && !cur.sub) fillMenu(cur, 'more'); }

  // ── 设置菜单里的二级菜单：内容整块横滑换掉（进入从右滑入、返回从左滑入），菜单高度跟着平滑变化 ──
  function goSub(c, sub, dir) {
    const m = c.ui.menus.more;
    const h0 = m.offsetHeight;
    const kb = !!(document.activeElement && m.contains(document.activeElement) && document.activeElement.matches(':focus-visible'));
    c.sub = sub;
    fillMenu(c, 'more');
    placeMenu(c, 'more');
    // 用键盘进出时把焦点放到新内容的第一项上（鼠标 / 触屏点的不移焦点，免得多出一圈描边）
    const first = m.querySelector('.iwe-vp-mi');
    if (kb && first) first.focus({ preventScroll: true });
    if (reducedMotion()) return;
    const h1 = m.offsetHeight;
    for (const k of m.children) k.animate([{ transform: `translateX(${dir * 28}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'cubic-bezier(.2,.8,.2,1)' });
    if (h0 !== h1) m.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 200, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }

  // ── 画面比例：适应（默认）/ 填充（裁边）/ 拉伸，或强制成 16:9、4:3、21:9、1:1 ──
  // 适应 / 填充 / 拉伸记住；强制比例只对当前这个视频生效（记住的话会把之后每个视频都拉变形）
  const ASPECTS = ['fit', 'fill', 'stretch', '16:9', '4:3', '21:9', '1:1'];
  const ASPECT_TIP = { fit: 'vp_aFitTip', fill: 'vp_aFillTip', stretch: 'vp_aStretchTip' };
  const aspectLabel = (a) => ({ fit: t('vp_aFit'), fill: t('vp_aFill'), stretch: t('vp_aStretch') }[a] || a);
  const aspectOf = (c) => c.aspect || store.get('vpAspect', 'fit');
  function setAspect(c, a) {
    c.aspect = a;
    if (['fit', 'fill', 'stretch'].includes(a)) store.set('vpAspect', a);
    applyAspect(c);
  }
  function applyAspect(c) {
    const v = q('video', c.el);
    if (!v) return;
    const a = aspectOf(c), st = v.style;
    c.el.classList.toggle('iwe-vp-aspect', a !== 'fit');
    // 一律带 important 写：宽屏模式的样式表用 !important 把 <video> 钉成 100% 宽高（.iwe-vp-fill），
    // 不带的话只有 left / top 生效，画面整个被推到一边（用户 2026-12-09 截图：宽屏 + 1:1 偏到右侧）
    const set = (k, val) => st.setProperty(k, val, 'important');
    for (const k of ['width', 'height', 'left', 'top', 'max-width', 'max-height', 'object-fit']) st.removeProperty(k);
    if (a === 'fit' || a === 'fill' || a === 'stretch') {
      if (a !== 'fit') set('object-fit', a === 'fill' ? 'cover' : 'fill');
      return;
    }
    const [rw, rh] = a.split(':').map(Number), r = rw / rh;
    const W = c.el.clientWidth, H = c.el.clientHeight;
    if (!W || !H) return;
    const w = W / H > r ? H * r : W, hh = W / H > r ? H : W / r;
    set('width', w + 'px'); set('height', hh + 'px'); set('left', (W - w) / 2 + 'px'); set('top', (H - hh) / 2 + 'px');
    set('max-width', 'none'); set('max-height', 'none'); set('object-fit', 'fill');
  }

  // ── 方向键：点按跳 10 秒，按住临时倍速 ─────────────────────────────────
  function initOverlay(c) {
    const v = q('video', c.el);
    const arrows = h('span.iwe-vp-arrows', h('i'), h('i'), h('i'));
    c.hud = { rate: h('b'), el: null };
    c.hud.el = h('div.iwe-vp-speed', { 'aria-hidden': 'true' }, arrows, (() => { const s = h('span.iwe-vp-speed-ic'); s.innerHTML = ICONS.speed; return s; })(), c.hud.rate);
    c.ripples = h('div.iwe-vp-ripples', { 'aria-hidden': 'true' });
    // 紧跟在 <video> 后面：盖在画面上、在控制栏和大播放按钮下面
    v.after(c.ripples, c.hud.el);
  }
  function ripple(dir) {
    const c = cur;
    if (!c || !c.ripples || reducedMotion()) return;
    const side = dir > 0 ? 'r' : 'l';
    if (c.ripples.querySelector('.iwe-vp-rp.' + side)) return; // 这一侧还在放就不重起（App 同样如此）
    const r = Math.round(c.el.clientHeight * 2 / 3);
    for (const delay of [0, 200]) {
      const d = h('i.iwe-vp-rp.' + side, { style: { width: 2 * r + 'px', height: 2 * r + 'px', top: `calc(50% - ${r}px)`, [dir > 0 ? 'right' : 'left']: -r + 'px', animationDelay: delay + 'ms' } });
      d.addEventListener('animationend', () => d.remove());
      c.ripples.append(d);
    }
  }
  function seekStep(dir) {
    const now = performance.now();
    if (now - (lastSeek.get(dir) || 0) < DEBOUNCE_MS) return;
    lastSeek.set(dir, now);
    const p = cur.p;
    const d = p.duration();
    let to = p.currentTime() + dir * SEEK_S;
    to = Math.max(0, Number.isFinite(d) && d > 0 ? Math.min(to, d) : to);
    p.currentTime(to);
    ripple(dir);
  }
  function showSpeedHud(on, rate) {
    if (!cur || !cur.hud) return;
    if (on) cur.hud.rate.textContent = '×' + fmtRate(rate);
    cur.hud.el.style.setProperty('--iwe-vp-flow', Math.round(Math.min(2000, Math.max(500, 1400 / Math.min(3, Math.max(0.5, rate || 1))))) + 'ms');
    cur.hud.el.classList.toggle('show', on);
  }
  function beginHold(dir, key) {
    if (hold) cancelHold();
    hold = { dir, key, long: false, saved: 1, timer: setTimeout(enterLong, HOLD_MS) };
  }
  function enterLong() {
    const v = tech();
    if (!hold || !v) return;
    if (v.paused || v.seeking || v.readyState < 3) return; // 暂停 / 缓冲中不进倍速，松开时照常跳一次
    hold.long = true;
    hold.saved = v.playbackRate;
    holding = true;
    v.playbackRate = HOLD_RATE;
    showSpeedHud(true, HOLD_RATE);
  }
  function exitLong(hd) {
    const v = tech();
    if (v) v.playbackRate = hd.saved;
    // ratechange 是异步派发的：等它派完再放开「记住倍速」，不然 1.75 → 原倍速之间那一下会被记下来
    setTimeout(() => { if (!hold || !hold.long) holding = false; }, 0);
    showSpeedHud(false);
  }
  function finishHold() {
    const hd = hold;
    hold = null;
    if (!hd) return;
    clearTimeout(hd.timer);
    if (hd.long) exitLong(hd);
    else if (cur) seekStep(hd.dir);
  }
  function cancelHold() {
    const hd = hold;
    hold = null;
    if (!hd) return;
    clearTimeout(hd.timer);
    if (hd.long) exitLong(hd);
  }
  // 这些地方的方向键留给原来的用途：输入框、下拉框、可编辑区、音量条、播放器里的菜单
  const keepsArrows = (el) => !!el && el.nodeType === 1 && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) ||
    !!el.closest('.vjs-volume-bar, .vjs-menu, .vjs-menu-button, .iwe-vp-menu, .iwe-tk-wall, .iwe-tk-drop, .iwe-tk-rows, [role=menu], [role=listbox], [role=dialog]'));
  function onKeyDown(e) {
    const tg = keyTarget(e); // 不用 e.target：评论框在影子 DOM 里，e.target 只是宿主，数字会被拿去跳进度
    if (!cur || !cur.el.isConnected || e.ctrlKey || e.metaKey || e.altKey || isTypingIn(tg) || keepsArrows(tg)) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      e.stopImmediatePropagation(); // 站点原来那份（播放器有焦点时跳 5 秒）不再执行
      if (e.repeat) return; // 按住时浏览器连发的 keydown 不算新的一次：长按由计时器判断
      beginHold(e.key === 'ArrowRight' ? 1 : -1, e.code || e.key);
      return;
    }
    if (e.shiftKey) return;
    const c = cur, k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const inPlayer = !!(c.wrap && tg && tg.closest && tg.closest('.videoPlayer, .video-js'));
    const onPage = tg === document.body || tg === document.documentElement;
    let act = null;
    if (k === 't' && canWide()) act = () => { setWide(!wide); if (c.ui) vpNote(c, onOff(t('vp_wide'), wide)); };
    else if (!c.ui) act = null;
    else if (k === 'k' || (k === ' ' && (onPage || (inPlayer && !tg.closest('button'))))) act = () => togglePlay(c);
    else if (k === 'm') act = () => toggleMute(c);
    else if (k === 'f') act = () => toggleFs(c);
    else if (/^[0-9]$/.test(k)) act = () => { const d = c.p.duration(); if (d > 0) { c.p.currentTime(d * +k / 10); poke(c); } };
    // ↑↓ 只在焦点落在播放器里时调音量：焦点在页面上时留给滚动
    else if ((k === 'ArrowUp' || k === 'ArrowDown') && inPlayer) act = () => nudgeVolume(c, k === 'ArrowUp' ? 0.05 : -0.05);
    else if (k === 'Escape' && c.open) act = () => (c.sub ? goSub(c, null, -1) : closeMenu(c));
    if (!act) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.repeat && !/^Arrow/.test(k)) return;
    act();
  }
  function onKeyUp(e) {
    if (!hold || (e.code || e.key) !== hold.key) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    finishHold();
  }

  // ── 装配 ────────────────────────────────────────────────────────────────
  function bindGlobal() {
    if (bound) return;
    bound = true;
    addEventListener('keydown', onKeyDown, true);
    addEventListener('keyup', onKeyUp, true);
    // 切窗口、弹系统对话框时松开事件可能收不到：主动收尾，免得卡在倍速里
    addEventListener('blur', cancelHold);
    document.addEventListener('visibilitychange', () => { if (document.hidden) cancelHold(); if (cur) ambTimer(cur); });
    addEventListener('resize', relayout);
  }
  function teardown(c) {
    cancelHold();
    for (const f of c.off) { try { f(); } catch { /* 元素已销毁 */ } }
    if (c.ro) c.ro.disconnect();
    if (c.amb && c.amb.timer) clearInterval(c.amb.timer);
  }
  function setup(el) {
    const p = el.player, bar = q('.vjs-control-bar', el), v = q('video', el);
    if (!p || !bar || !v) return null; // 播放器还没初始化完，下一轮扫描再来
    const c = { el, p, bar, pv: el.closest('.page-video__player'), off: [] };
    cur = c;
    el.classList.toggle('iwe-vp-theater', theater);
    initRate(c);
    initTheater(c);
    initOverlay(c);
    initChrome(c);
    c.ro = new ResizeObserver(() => { ambLayout(c); relayout(); applyAspect(c); if (c.open) placeMenu(c, c.open); });
    c.ro.observe(el);
    const sec = el.closest('section.content');
    if (sec) c.ro.observe(sec);
    if (c.pv && c.pv.parentElement) c.ro.observe(c.pv.parentElement);
    return c;
  }

  site.register('videoPlayer', {
    match: (path) => /^\/video\/[^/]+/.test(path),
    css: `
/* 底栏：自带的控制栏和大播放按钮藏起来（清晰度插件的菜单还在里面，靠点它的隐藏菜单项切换），换成自己的一套 */
.video-js.iwe-vp-ctl .vjs-control-bar,.video-js.iwe-vp-ctl .vjs-big-play-button{display:none!important}
/* 站点在画面上盖了一层 z-index:10 的点击层（.videoPlayer__bg），底栏和提示都要压在它上面 */
.iwe-vp-chrome{position:absolute;left:0;right:0;bottom:0;z-index:12;padding:28px 12px 4px;background:linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,.32) 55%,transparent);color:#fff;
  font:500 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;transition:opacity .25s ease,transform .25s ease}
.iwe-vp-idle .iwe-vp-chrome{opacity:0;transform:translateY(6px);pointer-events:none}
.iwe-vp-idle,.iwe-vp-idle *{cursor:none!important}
.iwe-vp-chrome button{font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer}
.iwe-vp-chrome svg{display:block;width:24px;height:24px}
.iwe-vp-seek{position:relative;height:16px;display:flex;align-items:center;cursor:pointer;touch-action:none}
.iwe-vp-track{position:relative;flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.22);transition:height .15s ease}
.iwe-vp-seek:hover .iwe-vp-track,.iwe-vp-seek.drag .iwe-vp-track{height:6px}
.iwe-vp-buf,.iwe-vp-hov,.iwe-vp-played{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:inherit}
.iwe-vp-buf{background:rgba(255,255,255,.32)}
.iwe-vp-hov{background:rgba(255,255,255,.3);opacity:0}
.iwe-vp-seek:hover .iwe-vp-hov{opacity:1}
.iwe-vp-played{background:var(--primary,#1abc9c)}
.iwe-vp-knob{position:absolute;top:50%;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;background:var(--primary,#1abc9c);box-shadow:0 0 0 2px rgba(0,0,0,.18);transform:scale(0);transition:transform .15s ease}
.iwe-vp-seek:hover .iwe-vp-knob,.iwe-vp-seek.drag .iwe-vp-knob{transform:scale(1)}
.iwe-vp-tip{position:absolute;bottom:18px;transform:translateX(-50%);padding:4px 7px;border-radius:6px;background:rgba(20,20,20,.9);font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .12s}
.iwe-vp-seek:hover .iwe-vp-tip,.iwe-vp-seek.drag .iwe-vp-tip{opacity:1}
.iwe-vp-tip{display:flex;flex-direction:column;align-items:center;gap:4px}
.iwe-vp-pv{display:none;width:176px;aspect-ratio:16/9;margin:-1px -4px 0;border-radius:4px;overflow:hidden;background:#000}
.iwe-vp-seek.has-pv .iwe-vp-pv{display:block}
.iwe-vp-pv>video{display:block;width:100%;height:100%;object-fit:contain}
.iwe-vp-row{display:flex;align-items:center;gap:2px;height:44px}
.iwe-vp-gap{flex:1}
.iwe-vp-chrome .iwe-vp-b{width:40px;height:40px;border-radius:10px;display:grid;place-items:center;opacity:.92;transition:background .15s,opacity .15s}
.iwe-vp-chrome .iwe-vp-b:hover,.iwe-vp-chrome .iwe-vp-anchor.open>.iwe-vp-b{opacity:1;background:rgba(255,255,255,.12)}
.iwe-vp-chrome .iwe-vp-b:focus-visible,.iwe-vp-chrome .iwe-vp-time:focus-visible,.iwe-vp-chrome .iwe-vp-mi:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:-2px}
.iwe-vp-chrome .iwe-vp-pill{width:auto;min-width:40px;padding:0 9px;font-weight:600;font-size:13px;font-variant-numeric:tabular-nums}
.iwe-vp-vol{display:flex;align-items:center}
.iwe-vp-vslide{width:0;overflow:hidden;transition:width .2s ease}
.iwe-vp-vol:hover .iwe-vp-vslide,.iwe-vp-vol.drag .iwe-vp-vslide,.iwe-vp-vol:focus-within .iwe-vp-vslide{width:76px}
.iwe-vp-vtrack{position:relative;width:64px;height:24px;margin:0 6px;cursor:pointer;touch-action:none}
.iwe-vp-vtrack::before{content:"";position:absolute;left:0;right:0;top:50%;height:3px;margin-top:-1.5px;border-radius:3px;background:rgba(255,255,255,.28)}
.iwe-vp-vtrack i{position:absolute;left:0;top:50%;height:3px;margin-top:-1.5px;border-radius:3px;background:#fff}
.iwe-vp-vtrack b{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#fff}
.iwe-vp-chrome .iwe-vp-time{height:40px;padding:0 8px;border-radius:10px;font-variant-numeric:tabular-nums;white-space:nowrap;opacity:.92}
.iwe-vp-chrome .iwe-vp-time:hover{background:rgba(255,255,255,.12)}
.iwe-vp-anchor{position:relative}
/* 触屏的音量菜单：静音开关 + 一条加粗的滑条和百分比 */
.iwe-vp-volmenu{min-width:220px}
.iwe-vp-volrow{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 10px}
.iwe-vp-chrome .iwe-vp-vtrack-lg{flex:1;width:auto;height:32px;margin:0}
.iwe-vp-chrome .iwe-vp-vtrack-lg::before,.iwe-vp-chrome .iwe-vp-vtrack-lg i{height:4px;margin-top:-2px}
.iwe-vp-chrome .iwe-vp-vtrack-lg b{width:16px;height:16px;margin:-8px 0 0 -8px}
.iwe-vp-volpct{min-width:38px;text-align:right;font-variant-numeric:tabular-nums;font-size:12px;opacity:.75}
.iwe-vp-menu{position:absolute;right:0;bottom:calc(100% + 8px);min-width:200px;max-height:min(360px,60vh);overflow:auto;overscroll-behavior:contain;padding:6px;border-radius:12px;background:rgba(24,24,27,.94);
  box-shadow:0 10px 30px rgba(0,0,0,.4);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  opacity:0;transform:translateY(6px) scale(.98);transform-origin:bottom right;pointer-events:none;visibility:hidden;transition:opacity .16s ease,transform .16s ease,visibility 0s linear .16s}
/* 菜单滚动时的边缘遮罩：吸在上 / 下边缘的一条，只把背后的内容模糊掉（不压暗）；只在那一侧还有内容时出现 */
.iwe-vp-menu::before,.iwe-vp-menu::after{content:"";position:sticky;z-index:1;display:block;height:28px;pointer-events:none;opacity:0;transition:opacity .15s ease;
  -webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.iwe-vp-menu::before{top:-6px;margin:-6px -6px -22px;-webkit-mask-image:linear-gradient(#000 40%,transparent);mask-image:linear-gradient(#000 40%,transparent)}
.iwe-vp-menu::after{bottom:-6px;margin:-22px -6px -6px;-webkit-mask-image:linear-gradient(transparent,#000 60%);mask-image:linear-gradient(transparent,#000 60%)}
.iwe-vp-menu.fade-top::before,.iwe-vp-menu.fade-bottom::after{opacity:1}
.iwe-vp-anchor.open>.iwe-vp-menu{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .16s ease,transform .16s ease}
.iwe-vp-mh{padding:6px 10px 8px;font-size:12px;color:rgba(255,255,255,.55)}
.iwe-vp-chrome .iwe-vp-mi{display:flex;align-items:center;gap:10px;width:100%;min-height:38px;padding:0 10px;border-radius:8px;text-align:left;white-space:nowrap}
.iwe-vp-chrome .iwe-vp-mi:hover{background:rgba(255,255,255,.1)}
/* 进二级菜单的那一行：右侧是当前值 + 箭头；二级菜单顶上是返回行 */
.iwe-vp-val{margin-left:auto;font-size:12.5px;color:rgba(255,255,255,.6)}
.iwe-vp-next .iwe-vp-ic:last-child{width:16px;margin-right:-4px;opacity:.6}
.iwe-vp-next .iwe-vp-ic:last-child svg{width:16px;height:16px}
.iwe-vp-chrome .iwe-vp-back{font-weight:600}
.iwe-vp-back .iwe-vp-ic{opacity:.75}
.iwe-vp-sep{height:1px;margin:4px 6px;background:rgba(255,255,255,.12)}
.iwe-vp-mi-sub{margin-left:auto;padding-left:16px;font-size:11.5px;color:rgba(255,255,255,.45)}
.iwe-vp-menu{will-change:auto}
/* 强制比例 / 填充时，画面可能比播放器大（填充）：裁在播放器里 */
.video-js.iwe-vp-aspect{overflow:hidden}
.iwe-vp-ck{width:18px;display:grid;place-items:center;color:var(--primary,#1abc9c)}
.iwe-vp-ck svg{width:18px;height:18px}
.iwe-vp-ic{width:20px;display:grid;place-items:center;opacity:.9}
.iwe-vp-ic svg{width:20px;height:20px}
.iwe-vp-chrome .iwe-vp-sw{display:block;flex:none;position:relative;margin-left:auto;width:32px;height:18px;border-radius:9px;background:rgba(255,255,255,.25);transition:background .15s}
.iwe-vp-chrome .iwe-vp-sw::after{content:"";position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .15s ease}
.iwe-vp-chrome .iwe-vp-sw.on{background:var(--primary,#1abc9c)}
.iwe-vp-chrome .iwe-vp-sw.on::after{transform:translateX(14px)}
/* 单击画面时中间闪一下现在的状态 */
.iwe-vp-flash{position:absolute;left:50%;top:50%;z-index:11;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;display:grid;place-items:center;opacity:0;pointer-events:none}
.iwe-vp-flash svg{width:30px;height:30px}
.iwe-vp-flash.go{animation:iwe-vp-flash .5s ease-out both}
@keyframes iwe-vp-flash{0%{opacity:1;transform:scale(.8)}100%{opacity:0;transform:scale(1.25)}}
/* 键盘调音量、开关切换时上方的小提示 */
.iwe-vp-toast{position:absolute;left:50%;top:12%;z-index:11;transform:translateX(-50%);padding:8px 14px;border-radius:8px;background:rgba(0,0,0,.6);color:#fff;font:600 14px/1 system-ui,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s}
.iwe-vp-toast.show{opacity:1}
/* 长按倍速提示：底栏收起时往下挪，不悬空 */
.iwe-vp-idle .iwe-vp-speed{bottom:20px}
/* 触屏（手机、平板）：音量用机身按键调，不放音量控件；进度条加高好按、圆点常显；没有悬停，去掉悬停底色 */
@media (hover:none) and (pointer:coarse){
  .iwe-vp-chrome .iwe-vp-vslide{display:none}
  .iwe-vp-seek{height:24px}
  .iwe-vp-track,.iwe-vp-seek:hover .iwe-vp-track{height:4px}
  .iwe-vp-seek .iwe-vp-knob{transform:scale(1)}
  .iwe-vp-seek:not(.drag) .iwe-vp-tip,.iwe-vp-seek:not(.drag) .iwe-vp-hov{opacity:0}
  .iwe-vp-chrome .iwe-vp-b:hover,.iwe-vp-chrome .iwe-vp-time:hover{background:none}
}
@media (max-width:575.98px){.iwe-vp-chrome{padding-left:6px;padding-right:6px}.iwe-vp-chrome .iwe-vp-time{padding:0 4px}.iwe-vp-chrome .iwe-vp-pill{padding:0 6px}}

/* 剧院模式：画面背后的环境光 */
.iwe-vp-amb{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .5s ease}
.video-js.iwe-vp-theater .iwe-vp-amb.on{opacity:1}
.iwe-vp-amb-box{position:absolute;transform:scale(${AMB.scale})}
.iwe-vp-amb-box canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0}

/* 宽屏：播放器撑满内容区；过渡中、宽屏时画面跟着框走（等比放进框里），离开宽屏的过渡结束后才回到站点原来的排法 */
.page-video__player.iwe-vp-fill{max-height:none!important}
.page-video__player.iwe-vp-fill .video-js>video.vjs-tech{width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:contain}
/* 起播前的封面：站点写的是 cover，宽屏下会被裁掉上下一截，改成等比完整显示 */
.page-video__player.iwe-vp-fill .video-js .vjs-poster{background-size:contain}
.page-video__player.iwe-vp-wide,.page-video__player.iwe-vp-leaving{position:relative;z-index:3;background:#000}
.page-video__player.iwe-vp-anim{transition:margin-left ${DUR}ms cubic-bezier(.2,0,0,1),width ${DUR}ms cubic-bezier(.2,0,0,1),height ${DUR}ms cubic-bezier(.2,0,0,1)}
.page-video__sidebar.iwe-vp-anim{transition:margin-top ${DUR}ms cubic-bezier(.2,0,0,1)}

/* 方向键：快进 / 快退的波纹（从左右边缘中点扩散，两圈错开 200ms） */
.iwe-vp-ripples{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.iwe-vp-rp{position:absolute;border-radius:50%;background:var(--primary,#1abc9c);transform:scale(0);opacity:0;animation:iwe-vp-rp .8s linear both}
@keyframes iwe-vp-rp{0%{transform:scale(0);opacity:.3}25%{transform:scale(.125);opacity:.28}50%{transform:scale(.5);opacity:.22}75%{transform:scale(.875);opacity:.13}100%{transform:scale(1);opacity:0}}

/* 方向键：长按倍速提示（左下角胶囊：流动的箭头 + 仪表 + 倍数） */
.iwe-vp-speed{position:absolute;left:20px;bottom:84px;z-index:11;display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:999px;background:rgba(0,0,0,.54);border:1px solid rgba(255,255,255,.22);color:#fff;font:600 14px/1 system-ui,sans-serif;letter-spacing:.2px;pointer-events:none;
  opacity:0;transform:scale(.92);transition:opacity .18s cubic-bezier(.55,.06,.68,.19),transform .18s cubic-bezier(.55,.06,.68,.19)}
.iwe-vp-speed.show{opacity:1;transform:none;transition:opacity .26s cubic-bezier(.22,1,.36,1),transform .26s cubic-bezier(.34,1.56,.64,1)}
.iwe-vp-speed b{margin-left:2px;font-weight:600}
.iwe-vp-arrows{display:flex;gap:0}
.iwe-vp-arrows i{width:9px;height:14px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='6 4 10 16'%3E%3Cpath d='M9.29 6.71a1 1 0 0 0 0 1.41L13.17 12l-3.88 3.88a1 1 0 1 0 1.42 1.41l4.59-4.59a1 1 0 0 0 0-1.41l-4.6-4.59a1 1 0 0 0-1.41.01z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='6 4 10 16'%3E%3Cpath d='M9.29 6.71a1 1 0 0 0 0 1.41L13.17 12l-3.88 3.88a1 1 0 1 0 1.42 1.41l4.59-4.59a1 1 0 0 0 0-1.41l-4.6-4.59a1 1 0 0 0-1.41.01z'/%3E%3C/svg%3E") center/contain no-repeat;
  opacity:.25;animation:iwe-vp-flow var(--iwe-vp-flow,800ms) linear infinite}
.iwe-vp-arrows i:nth-child(1){animation-delay:calc(var(--iwe-vp-flow,800ms) * -1)}
.iwe-vp-arrows i:nth-child(2){animation-delay:calc(var(--iwe-vp-flow,800ms) * -2 / 3)}
.iwe-vp-arrows i:nth-child(3){animation-delay:calc(var(--iwe-vp-flow,800ms) * -1 / 3)}
@keyframes iwe-vp-flow{0%,100%{opacity:.25}50%{opacity:1}}
.iwe-vp-speed-ic{display:flex;animation:iwe-vp-wobble var(--iwe-vp-flow,800ms) ease-in-out infinite}
@keyframes iwe-vp-wobble{0%,100%{transform:rotate(-3.4deg)}50%{transform:rotate(3.4deg)}}

@media (prefers-reduced-motion:reduce){
  .page-video__player.iwe-vp-anim,.page-video__sidebar.iwe-vp-anim{transition:none}
  .iwe-vp-arrows i,.iwe-vp-speed-ic{animation:none;opacity:1}
  .iwe-vp-speed,.iwe-vp-speed.show{transform:none;transition:opacity .15s linear}
  .iwe-vp-chrome,.iwe-vp-menu,.iwe-vp-anchor.open>.iwe-vp-menu{transition:opacity .15s linear;transform:none}
}
`,
    scan() {
      const el = q('.page-video__player .video-js');
      if (!el || (cur && cur.el === el)) return;
      if (cur) { teardown(cur); cur = null; }
      if (!setup(el)) return;
      bindGlobal();
      relayout();
    },
    leave() {
      if (cur) { teardown(cur); cur = null; }
      if (anim) { clearTimeout(anim.timer); anim = null; }
    },
  });
})();
