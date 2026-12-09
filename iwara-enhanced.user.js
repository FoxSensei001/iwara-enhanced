// ==UserScript==
// @name         Iwara Enhanced
// @name:zh-CN   Iwara 增强
// @name:ja      Iwara 拡張
// @namespace    iwara-enhanced
// @version      0.2.1
// @description  Makes the official Iwara site more convenient. Includes a creator studio: step-by-step publishing, live Markdown editor, localized tag picker, reusable templates, and a cleaner content manager.
// @description:zh-CN  让 Iwara 官方网站用起来更顺手。目前包含创作工作台：分步发布、所见即所得的简介编辑、中文标签选择、可复用的模板，以及更清爽的内容管理页。
// @description:ja  Iwara 公式サイトをもっと使いやすく。投稿を段階的に進められるクリエイタースタジオ、見たまま編集できる説明欄、日本語で探せるタグ選択、再利用できるテンプレート、すっきりしたコンテンツ管理などを追加します。
// @match        https://www.iwara.tv/*
// @match        https://iwara.tv/*
// @match        https://www.iwara.ai/*
// @match        https://iwara.ai/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAQR0lEQVR4nN2beZAc1X3HP6+7Z3r2nr10hcuWhAQIxG0ucRRgMIQkLkOBScVlMPCHcQSBAoJDEbCJDywMMrErtmOMgXJMCoPAhTiKw0AwVHCABBMkxCEJSQhpZ2evOft4qff69Uzv7Ap2tJKQ8tvqnZ7p193v+3u/+70nvB/txSQkAAsIzPeDgHOAU8z5nES73YUksBpYDzwErDTnimwgNG3GkZiEASLR8HPAdcDngTb2LBoEHgTuAN6cBJsmNcqN31WDlLnxReCLBnywLS7uRiRNH9XRA1wCvAbcZDDJRsxWw7m6sRt4FrgioQbSiJG1m4n9tlQ3HkjfAP9Hg6nHYKzhthI3StPgCeB4wDPX7N0c9LZI9dkxuDyD6XGDUcaYrAauPQocleDcngi8kYTB4htsjyZwCysh5suAYwy3nOZesbtrhibHYDvGYNWqEOv9EcBSw4gmwQvwyxB6ewoTAoN1f4U9NhbKSsbnojnwFUTvAmifDWF1d2dCbOss496lOjnABDixpW/icRZURxHHfROx8FyojIDV3CM+BbIN1gsVdiUSf5Xw8030XkDgQ9ssxJxjwGlB2i7I3TlMqEmBwppR2JUEnNyc6AsQNtgpqAwjZh4KLVmYuRg6ZoNfAitlDOMnk3pxEI4/QrnLVOFk1cvFsUuY0n1BBcqDUMpBJotYfBFSjbo6P/grIIPoWmU4Ov+YxwYSUpbEbQnHHWlHaibsRD7EeBerXGCK7xERoPY5iDlHIvY6AfZeAl37QGCCRcuB3Fuw/jnkhv9AfvhqxAglMQ1wFMC0GzIw6vDs2hZW5xz8ULBPl8+J+5aY1+fhVy2tUcrW7ixypiz+2uJXseadiTjq76ClJ4IUhnGD6KPvAETfAfCZU5HPXAfrn4dUW802qP/SgH/gT+3c8XKWTaMRgyK5FHRmurhg0RhXHzuELdGMsXYOE2QTEmBAKh1Pt2vdF3PPRBx4ITLVGl0b24B84x5Y+yxy4K1IYhx3IvhMyI9f7mLZi1na0iEZRxr4aKB+CLmizVnzC9xx5gBpC/xg5zBBNMcA4/pCH4IqFAcQJ30bccINIEPkg+chVz8ErX2gPIKSmknA/+gPXdz+UhfdLWHtd8VAjc+AdATkShYn7Vfmn8/aSqst8XYCE6ym75BhpNPpDmifCe8/gVAIRjYgN78GnXuDoySCScHf8WK2Dl4KM/IRquRIKCnobQ15bl2Gyx7pZ8Szasbx02VATCr0tdORqA+vg82vQnGLGfW4kBQBj8BLbnshy/KXOw14AzgBSNsAzS2TwgXQkwl4eYPLpQ/3M1iJmKC8x6fIABGpgD61dR4Qrvp35HuPReqR6JwGKSKD9/3nstz5nxH4sDbyulW9/SRvUwawp1Xy2maXr63oZ2vJwk1JHS/sehtgOSb0vR75xn1Q2KylQKtFA+mRFJBKS77zXJaf/rGD3taAUEffDQ2Nn6u5u8YeCYFjSYZKFgv7q/zsL7Yyuy2gUhXY2y/DEaSmWisRb5+DdcQ3EPssgeJWCCcGOzXwKcnNT3cb8NHIJ1talsB2HP1ZvzmBv2YelAGEbEvIqoEUF6+YwcZRG9edviRYU24pBNYp38f+6ktaEqzTl2NdsBLaZ0X2wIS+8YAq8Dc83c1dr7fTp0c+QhObRSEEpVKF/GCecrmCbdvGLsQtpI4w40N74BC6XMm7eYeLVsxg/bCD64bTYoLVTGO55neE/3O31n25/vfI138RZYDKFkg1wooPEsuRXPtkD/f9dzt9bSGBFntj3bSvtzToo486hJu/dS0L9v8sudygkQplR4wYxKKQOA+koDMtWTfkcPHD/azNp6bFBNGUDfAKerSti14hfPIKeP8p6IimCFSfLUv9g2ue7OXBt1rpaw21EUuKvdYONfrlMvffczuLjz6ewuAmfvLzX/Ore36L5/l0tLfi6/Bad7H+PzYSUmJbktGqxZyOgJ+fs5V5fVUqZatpm2A11TrdqQ/51FUwvBY6/qwGXmlAIARXPtbLQ9sAX8MgJY7t6POgnCPj2Fxz3de555e3seig/ckNDmnISi3qLIjZF6uDoD0t+XDU5qsr+nlrS1rbhGbjBKup1sq/K/Hf9EeoFupyqTJkS3LNkz08srqVvjZlnEy3E3lmLerTAWJ0rzKCYRji5Yc4/IhF/Nu9d3Dl0osJgoDCWBHHsaP22iYkeSC1TWhLhQwULS59pI8Phh2cJoMlqykGxDBSLTVxVLqXckPue72DB/+3lRltobbYminJ4U/wo34Su7/IG3ijRRwpueKqy7j37h9y8CEHkMsNEYaR0awxsZbBqaBI0JGWbBxx+MGL2UgNmyCreQaYcDieQrJhrGhz7xvtdLrRqIxvGwMV4xgyMaSX2LZKfyVePs+hhx7Ir+/5IVdfdam+qmyDcpfxfSL+U+ogBV0ZyfPrM7ybS+tocaqFKWu7GBB3WZcAJKsHUmwcsXHtKKuL9DyZaBtXts1O1c19LA3+WAE7CPjG0ou566ffpbOzg8APonRRcyAWsei7Mn6FqsU7gw4qh56qU7CmxQDdkcgaK1Gsi705aRhxzZMJ05PJL/UbLNvG9wNkYZQjjj2SWbNmUPW8egBdG+Lxn1G8MXWymAbpV4WCWW0BaTtKbSdkOInGanRFTSrqwjwxkpTaCKazXQwVylx/7S2sXvUOmUwGqe1BLFh1qQpDQcYJ2S/r6z6JXcEAS+mfJ5jXX2XRDJ9CNcrXI2u9DXn/eEOggdupFKmuDh5b+QxfOv9y7n9gJWk3hdSpeNQu+XT1zpIvOHhGlfm9VTxv6nUDi2mSnkqyYOnnVBFURWrKCkQBbc1t1aj+g25Ruyb1yCrwqWwnm3N5rr76FpYuvYmPPhqgp7srijUaJSV5rxR8/agRnCb0f4cwwBZQrQiO27fETSfnGS0L09kIbFIYGoVCjagWdz/AdtOkOttZ8eDjnHfB5axY8QSdXe24bioyfrUsISI9o2tMzVDF5qpjhzhhvxLVqqX7NFVy2AGkwvdqxeLCw8ZwHMENz3TT4kisKHxJgI/D2mgsXddFWBZuT5YN6zdx67KfsXLlM1rXu7NdBDrTjC1ogxs15yNVm+uXDHHpUcNUy1bTJTOHHUTqxZ7n8KXeTRTn5vnee3NxrUCPxjiRNGFzterxyn/9iX3nzuPhh3/H8jvvZsvWHN1dHTrw8QO/FvyY6LfmVmNHMla1uPHEPF85fGS7wG9fUXQy0vGARX79CIPrRulrC3hsaz+3vDeXlAgjJiQ6r/6HYYCwbPr7eli3fiPpdJqMm9ZJUC3mSzAgJvVTKCVFz+bmUwb58uJRKqXmk6AdJwEyAl/MlRj5YATXtch7Kc7q36qN483vzEWZJSeWBF0zVGpja/X48MMttLerqUmVP8TgJ/EW+p4o9C75Nt85bZBzDx6lUmwEPyHQ2LlGED1HGjC0bgTLWB8FbbCa4vTeAb41/x2UNVDhqrYJcTJkuppOR+6tFtgky2IJHDH4si+49bTcNsDLptcpWDtk9AfKeCUPYUUeQDNBSPKew6ndA9wy/239myctzZxYpyMPkayimk8xsZMqx6gGgts+n+MvF42NB6+Milqk0bsQ9joOvLEpT85a02KA7rSknC9rg5Vw65ocJHk/xYnZQb674G3NlIqO0mLvkAiXJxRCoyOeKVLp9e1n5Dj7wMLEkY+LtZ85DXHY10ydkl3AAAsCL8Qr+5rhcVCbTAMU6CE/xXFdeb634G3StqQaJnx1ctQbxF9lf35oE2Kx/As5zlhYoFy0sXUAYEWLMdRR2AKzDoeDzo8mZtpmTFkVrOng12MZSkKdAycUOxnm19QhzdGdw9y6/2ods5dDS5e6xzEhqfO2wPNC8Ea584yNnDpvlHJBlcdDkH40R1kagsoo4rOnI87+Fz1niZMBtyuatBU73QvI+pnxWjWVbhhhR4QMeQ6HdQyzbMFq/v7tBQx7Nm22T2BWrQmTKdmOTbFQINXSwZ2X7MOSvjWUhwo4jlm6mHKj+cf+RYi5ZyD2PgGpqlXKDmhD6E95Tt2ZFnxjBK20RehHL01ObzW2dYRk2E+xqHWEZQtWceOaebxfzNBKWRdDhLAIfJ9CcZg5c2Zy2w+u55jjj6AyOEjKH1MFRDPh0ApuFtzOqDhTHdOfItWCHNkA5TwIZ0re0JkOA7Sepizc9jRewcwNNAT8iUKu7o+KB0YCh/ktY/zkwDf5zabZvMxCcsMFwsBj5sw+lpxwJJdcdB6z95pFdXgMx22FTEfiYWodTYAoDyGV8TVTcmqNktzyZrQoI5OdkjF0psUA48Zae1sobCnq8wllwNjY1y5IHFUWD2w6HMnfzl7LZYsW4n/5F4SlIWb0ddPa2wvlMt5oAUdVhg3gBN+jB1r2+LBHtXs3nqOUu8ALCFUolmS6XDJZV59/su5FXbaEqh9KRhyX6quP0/PCcvZbsIjWtnaqgzmCalWrRb3yrEY64mRjgVQzR6nDBy/C+hciYzjJfOWOZwD1/mX37UKooqaq2OjfzbRWQvwnunqJcnKizWXLih/z0e1/jVcYId09C5Fyx1WAJyOdVSqpUxO0XhH50q3JQuSuC4VlIEm3puidm03M5Rl/mFwHkKgLRF8jtyHCEKfDpfiHh/jwxlMZfvROgtGtJvOpV6Bjqot8gFTzFGqN4u9vgC1vQFqtRwqbygbXAPOaZt02DGJhoERuTV5LgvLlcew/PsmR41PbuFJqO4TVMlIv13boWHI+PRfeYlafJrqnAKpDrVIJfeSz/wCrfht5hsTijI/vrX7YO0oC1pofpzfRrAbLC2nrbWHmQX2k29MEfkOSU6uX17sRXa6LhpVyESG07H8sXX9+JcJJrD9Q4NSh1h+19EFuFfLhv4nAZ6YMPol1rfICDwCnTWv0k0zwQ9LtKWYe1MvYR0VGN4/hldSKEoFlmxkeox3xsjiNLQyRhYqeaO4653Ky534zMnxVtfLUAStdX3E29B68+Rvkm/eDV5qyyxvfU00PKBVQ07urgPaGi9tPRsBUkKRyhXK+RDFfoTJa1d+VesSGQWWQOju0W3APOJHsF68hs+AkQm+k7spU2Du2Weu4XPs0rHshWo3qqtjAuMnmeqdoDFgY7xq7C7jI7KrYYWWyGiNM6hZ4gZYGvxzgV3wCXyJVGbxjJi2HnE7mwCV6ikeODUbL8Ep55NhGGFobzUYXc9Fz1cJL2zEGsumCVozxl8DFigFqxOebrWW62LpDpKCREYpUxhj78WSuoEQ99JAlFdKa0k/NdmhRivReLcLW92z35rXYF4Vm/+MaxQllYlXF4p/M7iplg82bdhAlwCrxH1/gNhdU9JbpnvSemrWcupHbFsV7ob5tMDuxBAjDiOfNnpodqwq7B8UD+5TZCKr3SiUX7yjQZwOvJDYYTb9i/OmTTIBX2C4wv2vLaTUEBmql0hlmx2i8bc7fQxkRD6owWNR+yDMBZUlrAYmVuCHeUZk3e4iWJ7bQiT1w66wwfVdMuNmAVwMc75TT1JgLxDcq4FcChwH/ChT2wK2zg6bvh5pdcbGtCz9p9ziJB/1/2j4/qQv5P24vWV90Tz2dAAAAAElFTkSuQmCC
// @run-at       document-start
// @noframes
// @grant        none
// @license      MIT
// @updateURL    https://foxsensei001.github.io/iwara-enhanced/iwara-enhanced.meta.js
// @downloadURL  https://foxsensei001.github.io/iwara-enhanced/iwara-enhanced.user.js
// @require      https://foxsensei001.github.io/iwara-enhanced/vendor-milkdown.e98de10896f2.js#sha256=e98de10896f26b668eaedc540e94aa438049deb8f42b1fb0255c3de13fafebf9
// ==/UserScript==

(function () {
'use strict';
if (window.__iweLoaded) return;
window.__iweLoaded = true;

// ── vendor: Milkdown (MIT)，由脚本头 @require 加载（vendor-milkdown.e98de10896f2.js） ──
let MK = null;
function initVendor() {
  if (MK) return;
  try { MK = IWE_MILKDOWN(); } catch (e) { console.error('[Iwara Enhanced] 编辑器内核没有加载（@require 失败？）/ Milkdown failed to load', e); }
}

// ── 10-core.js ──────────────────────────────────────────────────
const VERSION = '0.1.0';
const NS = 'iwe:';

// ── DOM 小工具 ────────────────────────────────────────────────────────────
/** 建节点：h('div.card', {onclick, style:{}, title}, ...子节点)。子节点可为字符串 / 节点 / 数组 / 假值。 */
function h(spec, props, ...kids) {
  const [tag, ...cls] = spec.split('.');
  const el = document.createElement(tag || 'div');
  if (cls.length) el.className = cls.join(' ');
  if (props && (props.nodeType || typeof props !== 'object' || Array.isArray(props))) {
    kids.unshift(props);
    props = null;
  }
  for (const k in props || {}) {
    const v = props[k];
    if (v == null || v === false) continue;
    if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k === 'class') el.className += ' ' + v;
    else if (k === 'data') Object.assign(el.dataset, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && k !== 'list') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  add(el, kids);
  return el;
}
function add(el, kids) {
  for (const k of [].concat(kids)) {
    if (k == null || k === false) continue;
    if (Array.isArray(k)) add(el, k);
    else el.append(k.nodeType ? k : document.createTextNode(String(k)));
  }
  return el;
}
const clear = (el) => { el.replaceChildren(); return el; };
/** 离开工作台的跳转一律新开页签（工作台里的草稿、上传都不受影响）。 */
const openTab = (url) => window.open(new URL(url, location.origin).href, '_blank', 'noopener');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const uid = () => Math.random().toString(36).slice(2, 10);
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// 键盘事件真正落在哪个元素上。我们的 Markdown 编辑器、工作台在影子 DOM 里，挂在 window / document 上的监听
// 拿到的 e.target 和 document.activeElement 都只是影子宿主（一个普通 div），按它判断「是不是在打字」永远是否，
// 全局快捷键就会吞掉输入框里的字（数字被播放器拿去跳进度、「/」被拿去聚焦搜索框）。全局快捷键一律用这两个判断
const keyTarget = (e) => { const n = (e.composedPath && e.composedPath()[0]) || e.target; return n && n.nodeType === 3 ? n.parentElement : n; };
const isTypingIn = (el) => !!el && el.nodeType === 1 && (el.isContentEditable ||
  (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !/^(checkbox|radio|button|submit|reset|range|file|color)$/.test(el.type || '')));

// ── 本地存储（都放在站点自己的 localStorage 里，键带前缀）─────────────────
const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(NS + key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(NS + key, JSON.stringify(value)); return true; } catch { return false; }
  },
  del(key) { try { localStorage.removeItem(NS + key); } catch { /* 忽略 */ } },
};

// 旧版本的键以 iwcs: 开头：搬到新前缀下（新键已存在就不覆盖），搬完删掉旧键
(function migrateOldKeys() {
  try {
    const OLD = 'iwcs:';
    for (const area of [localStorage, sessionStorage]) {
      const keys = [];
      for (let i = 0; i < area.length; i++) { const k = area.key(i); if (k && k.startsWith(OLD)) keys.push(k); }
      for (const k of keys) {
        const nk = NS + k.slice(OLD.length);
        if (area.getItem(nk) == null) area.setItem(nk, area.getItem(k));
        area.removeItem(k);
      }
    }
  } catch { /* 存储不可用就算了 */ }
})();

// ── 极简事件总线 ─────────────────────────────────────────────────────────
function emitter() {
  const map = new Map();
  return {
    on(evt, fn) { (map.get(evt) || map.set(evt, new Set()).get(evt)).add(fn); return () => map.get(evt).delete(fn); },
    emit(evt, payload) { for (const fn of map.get(evt) || []) fn(payload); },
  };
}

// ── 文案（界面语言跟随站点：中文 / 其他一律英文）─────────────────────────
const STR = {
  zh: {
    video: '视频', image: '图片', publishVideo: '发布视频', publishImage: '发布图片', editVideo: '编辑视频', editImage: '编辑图片',
    stepUpload: '上传', stepContent: '内容', stepTags: '标签', stepPublish: '发布',
    back: '上一步', next: '下一步', publish: '发布', save: '保存', cancel: '取消', done: '完成', remove: '移除', delete: '删除', edit: '编辑', open: '打开', retry: '重试', undo: '撤销', close: '关闭',
    dropVideo: '拖入视频，或点击选择', dropImage: '拖入图片，或点击选择', dropHere: '松手上传', replace: '更换', file: '文件', embed: '嵌入', embedPh: 'YouTube 链接', embedBad: '认不出这个链接：只支持 YouTube 视频链接（youtu.be/… 或 youtube.com/watch?v=…）', checkEmbed: '视频链接',
    uploading: '上传中', queued: '排队中', processing: '处理中', ready: '就绪', failed: '失败',
    errType: '只支持 MP4', errDuration: '时长不足 20 秒', errResolution: '像素总数低于 960×720', errSize: '文件超过 {n}MB', errImgType: '不支持的图片格式', errImgSize: '单张超过 15MB', errUpload: '上传失败', errProcess: '处理失败', errNetwork: '网络出错', errLogin: '请先登录 Iwara',
    srv_categoryRequired: '必须选一个类别，而且只能选一个', srv_fieldRequired: '必填', srv_invalidTag: '有标签无效（不存在或不允许使用）', srv_invalidValue: '取值不合法', srv_tagLimit: '标签最多 {limit} 个', srv_tooLong: '太长了',
    srv_invalidContent: '内容疑似垃圾信息，被服务端拦下', srv_forbidden: '账号没有权限做这件事', srv_userBanned: '账号被封禁，{timeLeft} 解除', srv_tooManyRequests: '操作太频繁，请稍等再试', srv_serverError: '服务器出错，请稍后再试',
    srv_notFound: '找不到这条内容', srv_gone: '这条内容已经不在了', srv_privateVideo: '私人视频', srv_differentSite: '这条内容属于站点网络里的另一个站', srv_validationError: '校验没通过',
    srv_invalidFile: '文件无效', srv_fileTooLarge: '文件太大', srv_invalidMime: '文件类型不支持', srv_unknown: '未知错误，请重试',
    fld_title: '标题', fld_body: '简介', fld_tags: '标签', fld_rating: '分级', fld_file: '文件', fld_files: '图片', fld_embedUrl: '视频链接', fld_thumbnail: '封面', fld_customThumbnail: '自定义封面', fld_private: '可见范围', fld_unlisted: '可见范围',
    title: '标题', titlePh: '给作品起个名字', bodyPh: '写点什么… 支持 Markdown，输入 @ 提及用户，粘贴站内链接引用作品',
    bold: '粗体', italic: '斜体', strike: '删除线', heading: '标题', quote: '引用', list: '列表', code: '代码', link: '链接', picture: '图片', divider: '分隔线', mention: '提及用户', source: '源码', urlPh: '粘贴链接', searchMine: '搜索我的作品',
    category: '类别', searchTags: '搜索标签：英文、简体中文、繁體中文、日本語都能搜', videoTags: '视频标签', mdFormat: '格式参考', tagProject: '有疑问，或者想一起改进译名？去标签项目看看', imageTags: '图片标签', tagSourceTip: '标签都来自 Iwara 站点，只有英文是站点的原名；简体中文、繁體中文、日本語的译名是 AI 翻译的，可能不准。拿不准时以英文原名为准，发布时提交的也是英文原名。本地词库里没有的标签会再去站点搜，那边只能用英文搜。', frequent: '常用', lastUsed: '上次用过', characters: '角色', series: '作品', general: '通用', noResult: '没有找到', usedTags: '用过的标签', forgetTag: '不再显示', tagForgotten: '已移除「{n}」', searching: '搜索中', searchingUsers: '正在搜索用户', searchingSite: '正在搜索站点标签', fromSite: '站点标签', suggestTag: '在原版页面申请新标签', clearAll: '清空', needCategory: '选一个类别',
    rating: '分级', ratingGeneral: '普通', ratingEcchi: '成人', visibility: '可见范围', vPublic: '公开', vUnlisted: '不列出', vPrivate: '仅好友', sensitive: '敏感内容', cover: '封面', coverCustom: '自定义', coverCustomTip: '上传自己的封面图（高级会员）', coverReplaceTip: '点击更换封面图', coverRemove: '移除自定义封面', coverCustomNote: '自定义封面发布后只能更换，不能再改回视频截帧（服务端不支持）', coverLockedNote: '这个视频已有自定义封面：只能点它换一张图，不能改回视频截帧（服务端不支持）', reach: '谁能看到',
    reachPublic: '会出现在列表和搜索里', reachUnlisted: '不进列表和搜索，只有拿到链接的人能看到', reachPrivate: '只有好友能看到', reachSensitive: '带有「{n}」：站点默认把这类标签加进每个用户的屏蔽列表，只有自己去掉屏蔽的人才看得到', reachEcchi: '成人分级：分级筛选选了「普通」的人看不到',
    rules: '我已阅读并同意', rulesLink: '网站规则', checkTitle: '标题', checkFile: '文件', checkCategory: '类别', checkSlots: '{n} 处填空未填', checkRules: '同意规则', stepFailed: '这一步没能打开：编辑器内核没有加载，请重新安装脚本后刷新页面',
    cooldown: '冷却中', publishing: '发布中', saving: '保存中', published: '已发布', saved: '已保存', transcoding: '转码中', live: '已上线', viewPage: '查看页面', another: '再发一个', manage: '内容管理',
    templates: '模板', useTemplate: '用模板', saveAsTemplate: '存为模板', templateName: '模板名称', myTemplates: '我的模板', samples: '示例', lastPublish: '上次发布', applied: '已套用「{n}」', tplSaved: '已存为模板', makeSlot: '设为填空', slotName: '填空名称', slotNameTip: '填空名是给自己看的提示，比如「角色」「曲名」', slotHowTo: '在标题或简介里选中一段文字，就能把它设为填空', searchTpl: '搜索模板：名称、标题、标签', keepTitle: '标题格式', keepBody: '简介', keepTags: '标签', keepSettings: '分级与可见范围', exportTpl: '导出模板', importTpl: '导入模板', blank: '空白', update: '更新', episode: '期数',
    original: '原版页面', backToStudio: '回到工作台', draftRestored: '已恢复草稿', discardDraft: '丢弃草稿', unsaved: '有未保存的修改',
    views: '播放', likes: '点赞', comments: '评论', works: '作品', sortNew: '最新', sortViews: '播放最多', sortLikes: '点赞最多', searchWorks: '搜索标题', empty: '还没有作品', confirmDelete: '永久删除？', deleted: '已删除', posts: '帖子', polls: '投票',
    sg1t: '什么是填空：模板里每次要改的内容', sg1s: '模板里写成 {角色} 这种格式。套用模板后，标题和简介里会留下这些紫色的空位，等你填上这一次的内容；其余的字原样保留。',
    sg2t: '怎么设置填空：选中文字，设为填空', sg2s: '在「存为模板」或编辑模板时，选中标题或简介里每次会变的那段字，上方会浮出「设为填空」。点它或按回车，起个名字（比如「角色」），这段字就变成了填空。也可以直接输入 {角色}。',
    sg3t: '怎么填写：点一下填空，直接打字', sg3s: '点一下填空，它会变成橙色的编辑区，上方一直标着原来要填什么。直接输入就会替换掉原文，中文输入法照常用；按回车或 → 就算填完。',
    sg4t: '有多个填空：按 Tab 依次填写', sg4s: '进到这一步时光标已经在第一个填空里。按 Tab 跳到下一个，标题填完会接着跳到简介；最后一格按 Tab 或回车就算填完。还有没填的，「下一步」会拦住你，悬停能看到是哪几处。',
    sgKeyTab: '下一个填空', sgKeyDone: '这一格填完', sgKeyBack: '空着时退出；光标在填空后面时整个删掉', sbDelete: '删掉', sbNext: '下一个', sbDone: '完成', sbStart: '开始填空', sbLeft: '还剩 {n} 个', sbLast: '最后一个', sbHave: '还有 {n} 个填空', sbAllDone: '填空都填好了', sg2sT: '在「存为模板」或编辑模板时，长按选中标题或简介里每次会变的那段字，拖动两端调整范围，上方会浮出「设为填空」。点它，起个名字（比如「角色」），这段字就变成了填空。也可以直接输入 {角色}。', sg3sT: '点一下填空，它会变成橙色的编辑区，上方一直标着原来要填什么。直接输入或粘贴就会替换掉原文，中文输入法照常用；填好点键盘上方的「完成」。', sg4tT: '有多个填空：用键盘上方的填空条', sg4sT: '点一下任意一个填空，键盘上方会出现填空条，写着正在填哪一格、还剩几个。「下一个」跳到下一个空，标题填完接着到简介；用不上的空点「删掉」；最后一格点「完成」收起键盘。还有没填的，「下一步」会拦住你并带你回到那一格。', sgTouchNext: '跳到下一个空', sgTouchDel: '去掉用不上的空', sgTouchDone: '这一格填完，收起键盘', sgReplay: '重播', sgDone: '知道了', slotGuide: '填空怎么用', help: '帮助', cleared: '已清空{n}', notReady: '还不能继续：{n}', keyNextHint: '下一步（→，输入时用 ⌘/Ctrl+↵）', keyPrevHint: '上一步（←，输入时用 ⌘/Ctrl+⇧+↵）',
    tour1: '发布分四步完成', tour2: '用中文搜索标签', tour3: '用模板快速发布', tourStart: '开始', tourSkip: '跳过', tourTry: '用示例模板试试',
    fCodec: '编码', fSize: '大小', fRes: '分辨率', fDur: '时长', fRate: '码率', fFormat: '格式', fCount: '张数', fImgOrder: '拖动图片可以调整顺序', fImgOrderTouch: '长按图片拖动可以调整顺序', fNoAudio: '无音轨', fPremium: '（高级会员 {n} MB）', fDurHint: '≥ {n} 秒', fRateHint: '按分辨率和帧率有上限，悬停看表', fRateHintTouch: '按分辨率和帧率有上限，点按看表', fRateLimit: '{p}p 上限 {n} kb/s（{fps}）', fMaybe: '{n} 帧不重编', fOk: '符合', fReencode: '会被重新编码', fBad: '不符合', fChecking: '检测中', fImgSize: '每张 ≤ {n} MB', fBiggest: '最大一张 {n}', fRejected: '{n} 个文件没传上去：', creatorLinks: '创作者链接',
    tagStandard: '标记标准',
    staleNote: '其他人可能要过一会儿才看到修改',
  },
  en: {
    video: 'Video', image: 'Image', publishVideo: 'New video', publishImage: 'New image post', editVideo: 'Edit video', editImage: 'Edit image post',
    stepUpload: 'Upload', stepContent: 'Content', stepTags: 'Tags', stepPublish: 'Publish',
    back: 'Back', next: 'Next', publish: 'Publish', save: 'Save', cancel: 'Cancel', done: 'Done', remove: 'Remove', delete: 'Delete', edit: 'Edit', open: 'Open', retry: 'Retry', undo: 'Undo', close: 'Close',
    dropVideo: 'Drop a video, or click to choose', dropImage: 'Drop images, or click to choose', dropHere: 'Release to upload', replace: 'Replace', file: 'File', embed: 'Embed', embedPh: 'YouTube link', embedBad: 'Can’t read this link: only YouTube video links are supported (youtu.be/… or youtube.com/watch?v=…)', checkEmbed: 'Video link',
    uploading: 'Uploading', queued: 'Queued', processing: 'Processing', ready: 'Ready', failed: 'Failed',
    errType: 'MP4 only', errDuration: 'Shorter than 20 s', errResolution: 'Fewer pixels than 960×720', errSize: 'Larger than {n} MB', errImgType: 'Unsupported image format', errImgSize: 'Over 15 MB', errUpload: 'Upload failed', errProcess: 'Processing failed', errNetwork: 'Network error', errLogin: 'Sign in to Iwara first',
    srv_categoryRequired: 'Exactly one category tag is required', srv_fieldRequired: 'Required', srv_invalidTag: 'A tag is not valid', srv_invalidValue: 'Invalid value', srv_tagLimit: 'At most {limit} tags', srv_tooLong: 'Too long',
    srv_invalidContent: 'Flagged as possible spam', srv_forbidden: 'Your account is not allowed to do this', srv_userBanned: 'You are banned, expires {timeLeft}', srv_tooManyRequests: 'Too many requests, please wait a bit', srv_serverError: 'Server error, try again later',
    srv_notFound: 'Not found', srv_gone: 'This content is gone', srv_privateVideo: 'Private video', srv_differentSite: 'This content belongs to another site in the network', srv_validationError: 'Validation error',
    srv_invalidFile: 'Invalid file', srv_fileTooLarge: 'File too large', srv_invalidMime: 'Unsupported file type', srv_unknown: 'Unknown error, please try again',
    fld_title: 'Title', fld_body: 'Description', fld_tags: 'Tags', fld_rating: 'Rating', fld_file: 'File', fld_files: 'Images', fld_embedUrl: 'Video link', fld_thumbnail: 'Cover', fld_customThumbnail: 'Custom cover', fld_private: 'Visibility', fld_unlisted: 'Visibility',
    title: 'Title', titlePh: 'Name your work', bodyPh: 'Write something… Markdown works, type @ to mention, paste a site link to reference a work',
    bold: 'Bold', italic: 'Italic', strike: 'Strikethrough', heading: 'Heading', quote: 'Quote', list: 'List', code: 'Code', link: 'Link', picture: 'Image', divider: 'Divider', mention: 'Mention', source: 'Source', urlPh: 'Paste a link', searchMine: 'Search my works',
    category: 'Category', searchTags: 'Search tags in English, 简体中文, 繁體中文 or 日本語', videoTags: 'Video tags', mdFormat: 'Formatting', tagProject: 'Questions, or want to help improve the translations? Visit the tag project', imageTags: 'Image tags', tagSourceTip: 'Tags come from Iwara. Only the English names are the site’s own; the Simplified Chinese, Traditional Chinese and Japanese names are AI translations and may be off. When unsure, go by the English name — that is what gets submitted. Tags missing from the local list are also searched on the site, which only understands English.', frequent: 'Frequent', lastUsed: 'Last used', characters: 'Characters', series: 'Series', general: 'General', noResult: 'Nothing found', usedTags: 'Used tags', forgetTag: 'Remove from here', tagForgotten: 'Removed “{n}”', searching: 'Searching', searchingUsers: 'Searching users', searchingSite: 'Searching site tags', fromSite: 'Site tags', suggestTag: 'Suggest a new tag on the original page', clearAll: 'Clear', needCategory: 'Pick a category', // i18n-ok 语言自称
    rating: 'Rating', ratingGeneral: 'General', ratingEcchi: 'Ecchi', visibility: 'Visibility', vPublic: 'Public', vUnlisted: 'Unlisted', vPrivate: 'Friends', sensitive: 'Sensitive content', cover: 'Cover', coverCustom: 'Custom', coverCustomTip: 'Upload your own cover image (Premium)', coverReplaceTip: 'Click to replace the cover image', coverRemove: 'Remove custom cover', coverCustomNote: 'Once published, a custom cover can only be replaced, not switched back to a video frame (server limitation)', coverLockedNote: 'This video has a custom cover: click it to replace the image; it cannot go back to a video frame (server limitation)', reach: 'Who can see it',
    reachPublic: 'Shows up in lists and search', reachUnlisted: 'Kept out of lists and search; anyone with the link can watch', reachPrivate: 'Only your friends can see it', reachSensitive: 'Tagged “{n}”: the site blocks these tags for everyone by default, so only people who unblocked them will see it', reachEcchi: 'Ecchi rating: hidden from people filtering for General only',
    rules: 'I have read and agree to the', rulesLink: 'site rules', checkTitle: 'Title', checkFile: 'File', checkCategory: 'Category', checkSlots: '{n} blanks left', checkRules: 'Rules', stepFailed: 'This step failed to open: the editor core did not load. Reinstall the script and refresh the page.',
    cooldown: 'Cooldown', publishing: 'Publishing', saving: 'Saving', published: 'Published', saved: 'Saved', transcoding: 'Transcoding', live: 'Live', viewPage: 'View page', another: 'Publish another', manage: 'Content',
    templates: 'Templates', useTemplate: 'Use template', saveAsTemplate: 'Save as template', templateName: 'Template name', myTemplates: 'My templates', samples: 'Samples', lastPublish: 'Last publish', applied: 'Applied “{n}”', tplSaved: 'Template saved', makeSlot: 'Make it a blank', slotName: 'Blank name', slotNameTip: 'A hint for yourself, like “Character” or “Song”', slotHowTo: 'Select some text in the title or description to turn it into a blank', searchTpl: 'Search templates: name, title, tags', keepTitle: 'Title pattern', keepBody: 'Description', keepTags: 'Tags', keepSettings: 'Rating & visibility', exportTpl: 'Export templates', importTpl: 'Import templates', blank: 'Blank', update: 'Update', episode: 'Episode',
    original: 'Original page', backToStudio: 'Back to studio', draftRestored: 'Draft restored', discardDraft: 'Discard draft', unsaved: 'Unsaved changes',
    views: 'Views', likes: 'Likes', comments: 'Comments', works: 'Works', sortNew: 'Newest', sortViews: 'Most viewed', sortLikes: 'Most liked', searchWorks: 'Search titles', empty: 'Nothing here yet', confirmDelete: 'Delete forever?', deleted: 'Deleted', posts: 'Posts', polls: 'Polls',
    sg1t: 'What a blank is: the parts you change each time', sg1s: 'A template can contain {Character}-style blanks. After you apply it, the title and description keep the rest of the text and leave these purple blanks for this upload.',
    sg2t: 'Set up a blank: select text, make it a blank', sg2s: 'When saving or editing a template, select the part of the title or description that changes each time. “Make it a blank” pops up above it — click it or press Enter and give it a name. You can also just type {Character}.',
    sg3t: 'Fill in a blank: click it and type', sg3s: 'Click a blank and it becomes an orange edit area, with what it stands for shown above. Typing replaces it; press Enter or → when you are done.',
    sg4t: 'Several blanks: press Tab to move through them', sg4s: 'The cursor starts in the first blank. Tab jumps to the next one, from the title on into the description; Tab or Enter on the last one finishes it. “Next” stops you while blanks are left — hover it to see which.',
    sgKeyTab: 'Next blank', sgKeyDone: 'Done with this one', sgKeyBack: 'Leave an empty blank; right after a blank, delete it whole', sbDelete: 'Remove', sbNext: 'Next', sbDone: 'Done', sbStart: 'Start', sbLeft: '{n} more', sbLast: 'Last one', sbHave: '{n} blanks left', sbAllDone: 'All blanks filled', sg2sT: 'When saving or editing a template, long-press the part of the title or description that changes each time and drag the handles to adjust. “Make it a blank” pops up above it — tap it and give it a name. You can also just type {Character}.', sg3sT: 'Tap a blank and it becomes an orange edit area, with what it stands for shown above. Typing or pasting replaces it; tap “Done” above the keyboard when you are finished.', sg4tT: 'Several blanks: use the bar above the keyboard', sg4sT: 'Tap any blank and a bar appears above the keyboard, showing which blank you are in and how many are left. “Next” moves on, from the title into the description; “Remove” drops a blank you don’t need; “Done” on the last one closes the keyboard. “Next step” stops you while blanks are left and takes you back to them.', sgTouchNext: 'Go to the next blank', sgTouchDel: 'Drop a blank you don’t need', sgTouchDone: 'Finish this one, close the keyboard', sgReplay: 'Replay', sgDone: 'Got it', slotGuide: 'How blanks work', help: 'Help', cleared: 'Cleared {n}', notReady: 'Can’t continue yet: {n}', keyNextHint: 'Next (→, or ⌘/Ctrl+↵ while typing)', keyPrevHint: 'Back (←, or ⌘/Ctrl+⇧+↵ while typing)',
    tour1: 'Publish in four steps', tour2: 'Search tags in your language', tour3: 'Publish faster with templates', tourStart: 'Start', tourSkip: 'Skip', tourTry: 'Try a sample template',
    fCodec: 'Codec', fSize: 'Size', fRes: 'Resolution', fDur: 'Length', fRate: 'Bitrate', fFormat: 'Format', fCount: 'Images', fImgOrder: 'Drag images to reorder', fImgOrderTouch: 'Long-press and drag an image to reorder', fNoAudio: 'no audio', fPremium: ' (Premium {n} MB)', fDurHint: '≥ {n} s', fRateHint: 'Capped by resolution and frame rate — hover for the table', fRateHintTouch: 'Capped by resolution and frame rate — tap for the table', fRateLimit: '{p}p cap {n} kb/s ({fps})', fMaybe: 'OK at {n} FPS', fOk: 'OK', fReencode: 'Will be re-encoded', fBad: 'Not allowed', fChecking: 'Checking', fImgSize: '≤ {n} MB each', fBiggest: 'largest {n}', fRejected: '{n} file(s) not uploaded: ', creatorLinks: 'Creator links',
    tagStandard: 'Tagging standard',
    staleNote: 'Others may see the change a little later',
  },
  // 日文：键缺了就退回英文。界面语言和站点支持的语言一致：English / 日本語 / 中文
  ja: {
    video: '動画', image: '画像', publishVideo: '動画を投稿', publishImage: '画像を投稿', editVideo: '動画を編集', editImage: '画像を編集',
    stepUpload: 'アップロード', stepContent: '内容', stepTags: 'タグ', stepPublish: '公開',
    back: '戻る', next: '次へ', publish: '公開', save: '保存', cancel: 'キャンセル', done: '完了', remove: '外す', delete: '削除', edit: '編集', open: '開く', retry: '再試行', undo: '元に戻す', close: '閉じる',
    dropVideo: '動画をドロップ、またはクリックして選択', dropImage: '画像をドロップ、またはクリックして選択', dropHere: '離すとアップロード', replace: '差し替え', file: 'ファイル', embed: '埋め込み', embedPh: 'YouTube のリンク', embedBad: 'このリンクは認識できません：YouTube の動画リンク（youtu.be/… または youtube.com/watch?v=…）のみ対応しています', checkEmbed: '動画リンク',
    uploading: 'アップロード中', queued: '待機中', processing: '処理中', ready: '準備完了', failed: '失敗',
    errType: 'MP4 のみ対応', errDuration: '20 秒未満です', errResolution: '総画素数が 960×720 未満です', errSize: '{n}MB を超えています', errImgType: '非対応の画像形式です', errImgSize: '1 枚が 15MB を超えています', errUpload: 'アップロードに失敗しました', errProcess: '処理に失敗しました', errNetwork: 'ネットワークエラー', errLogin: '先に Iwara にログインしてください',
    srv_categoryRequired: 'カテゴリを 1 つだけ選ぶ必要があります', srv_fieldRequired: '必須項目です', srv_invalidTag: '無効なタグがあります（存在しないか、使用できません）', srv_invalidValue: '値が正しくありません', srv_tagLimit: 'タグは最大 {limit} 個までです', srv_tooLong: '長すぎます',
    srv_invalidContent: 'スパムの疑いがあるため、サーバーに拒否されました', srv_forbidden: 'このアカウントには権限がありません', srv_userBanned: 'アカウントが停止されています（{timeLeft} に解除）', srv_tooManyRequests: '操作が多すぎます。しばらくしてからお試しください', srv_serverError: 'サーバーエラーです。しばらくしてからお試しください',
    srv_notFound: '見つかりません', srv_gone: 'このコンテンツは存在しません', srv_privateVideo: '非公開動画', srv_differentSite: 'このコンテンツは、ネットワーク内の別のサイトのものです', srv_validationError: '検証に失敗しました',
    srv_invalidFile: '無効なファイルです', srv_fileTooLarge: 'ファイルが大きすぎます', srv_invalidMime: '非対応のファイル形式です', srv_unknown: '不明なエラーです。もう一度お試しください',
    fld_title: 'タイトル', fld_body: '説明', fld_tags: 'タグ', fld_rating: 'レーティング', fld_file: 'ファイル', fld_files: '画像', fld_embedUrl: '動画リンク', fld_thumbnail: 'サムネイル', fld_customThumbnail: 'カスタムサムネイル', fld_private: '公開範囲', fld_unlisted: '公開範囲',
    title: 'タイトル', titlePh: '作品に名前を付けましょう', bodyPh: '自由に書いてください… Markdown 対応。@ でユーザーをメンション、サイト内リンクを貼ると作品を引用できます',
    bold: '太字', italic: '斜体', strike: '取り消し線', heading: '見出し', quote: '引用', list: 'リスト', code: 'コード', link: 'リンク', picture: '画像', divider: '区切り線', mention: 'メンション', source: 'ソース', urlPh: 'リンクを貼り付け', searchMine: '自分の作品を検索',
    category: 'カテゴリ', searchTags: 'タグを検索：English、简体中文、繁體中文、日本語で検索できます', videoTags: '動画タグ', mdFormat: '書式の参考', tagProject: '質問や、訳語の改善への協力はこちら：タグプロジェクト', imageTags: '画像タグ', tagSourceTip: 'タグはすべて Iwara のものです。サイト本来の名前は英語のみで、简体中文・繁體中文・日本語の名前は AI 翻訳のため、不正確な場合があります。迷ったときは英語の原名を基準にしてください。公開時に送信されるのも英語の原名です。ローカル辞書にないタグはサイトでも検索しますが、サイト側は英語でしか検索できません。', frequent: 'よく使う', lastUsed: '前回使用', characters: 'キャラクター', series: '作品', general: '一般', noResult: '見つかりません', usedTags: '使用したタグ', forgetTag: '表示しない', tagForgotten: '「{n}」を外しました', searching: '検索中', searchingUsers: 'ユーザーを検索中', searchingSite: 'サイトのタグを検索中', fromSite: 'サイトのタグ', suggestTag: '元のページで新しいタグを申請', clearAll: 'クリア', needCategory: 'カテゴリを選択', // i18n-ok 语言自称
    rating: 'レーティング', ratingGeneral: '一般', ratingEcchi: 'エッチ', visibility: '公開範囲', vPublic: '公開', vUnlisted: '限定公開', vPrivate: 'フレンドのみ', sensitive: 'センシティブな内容', cover: 'サムネイル', coverCustom: 'カスタム', coverCustomTip: '自分のサムネイル画像をアップロード（プレミアム会員）', coverReplaceTip: 'クリックしてサムネイルを差し替え', coverRemove: 'カスタムサムネイルを外す', coverCustomNote: '公開後はカスタムサムネイルの差し替えのみ可能で、動画のフレームには戻せません（サーバーの仕様）', coverLockedNote: 'この動画にはカスタムサムネイルがあります：クリックして別の画像に差し替えられますが、動画のフレームには戻せません（サーバーの仕様）', reach: '見られる人',
    reachPublic: '一覧と検索に表示されます', reachUnlisted: '一覧と検索には表示されず、リンクを知っている人だけが見られます', reachPrivate: 'フレンドだけが見られます', reachSensitive: '「{n}」付き：サイトの初期設定ではこの種のタグが全ユーザーのブロックリストに入っているため、ブロックを外した人だけが見られます', reachEcchi: 'エッチのレーティング：レーティングで「一般」を選んでいる人には表示されません',
    rules: '次の内容を読み、同意します：', rulesLink: 'サイトルール', checkTitle: 'タイトル', checkFile: 'ファイル', checkCategory: 'カテゴリ', checkSlots: '空欄が {n} 箇所未入力', checkRules: 'ルールへの同意', stepFailed: 'このステップを開けませんでした：エディタのコアが読み込まれていません。スクリプトを再インストールしてページを再読み込みしてください',
    cooldown: 'クールダウン中', publishing: '公開処理中', saving: '保存中', published: '公開しました', saved: '保存しました', transcoding: '変換中', live: '公開中', viewPage: 'ページを見る', another: '続けて投稿', manage: 'コンテンツ管理',
    templates: 'テンプレート', useTemplate: 'テンプレートを使う', saveAsTemplate: 'テンプレートとして保存', templateName: 'テンプレート名', myTemplates: 'マイテンプレート', samples: 'サンプル', lastPublish: '前回の投稿', applied: '「{n}」を適用しました', tplSaved: 'テンプレートを保存しました', makeSlot: '空欄にする', slotName: '空欄の名前', slotNameTip: '自分用のヒントです。例：「キャラ」「曲名」', slotHowTo: 'タイトルか説明の文字列を選択すると、空欄にできます', searchTpl: 'テンプレートを検索：名前、タイトル、タグ', keepTitle: 'タイトルの形式', keepBody: '説明', keepTags: 'タグ', keepSettings: 'レーティングと公開範囲', exportTpl: 'テンプレートを書き出し', importTpl: 'テンプレートを読み込み', blank: '空白', update: '更新', episode: '話数',
    original: '元のページ', backToStudio: 'スタジオに戻る', draftRestored: '下書きを復元しました', discardDraft: '下書きを破棄', unsaved: '未保存の変更があります',
    views: '再生数', likes: 'いいね', comments: 'コメント', works: '作品', sortNew: '新着順', sortViews: '再生数順', sortLikes: 'いいね順', searchWorks: 'タイトルを検索', empty: 'まだ作品がありません', confirmDelete: '完全に削除しますか？', deleted: '削除しました', posts: '投稿', polls: '投票',
    sg1t: '空欄とは：テンプレートの中で毎回変える部分', sg1s: 'テンプレートには {キャラ} のような形で空欄を書けます。適用すると、タイトルと説明にはこの紫色の空欄が残り、今回の内容を入力できます。それ以外の文字はそのまま残ります。',
    sg2t: '空欄の作り方：文字を選んで空欄にする', sg2s: '「テンプレートとして保存」またはテンプレートの編集中に、タイトルか説明の中で毎回変わる部分を選択すると、上に「空欄にする」が表示されます。クリックするか Enter キーを押して名前（例：「キャラ」）を付けると、その部分が空欄になります。{キャラ} と直接入力しても作れます。',
    sg3t: '入力の仕方：空欄をクリックして、そのまま入力', sg3s: '空欄をクリックするとオレンジ色の入力欄になり、上に元の用途が表示されます。そのまま入力すると置き換わり、日本語入力（IME）も使えます。Enter キーか → キーで入力完了です。',
    sg4t: '空欄が複数ある場合：Tab キーで順に入力', sg4s: 'この手順に入ると、カーソルは最初の空欄に入っています。Tab キーで次へ進み、タイトルが終わると説明に移ります。最後の空欄で Tab キーか Enter キーを押すと完了です。未入力の空欄があると「次へ」で止められます。カーソルを重ねると場所が分かります。',
    sgKeyTab: '次の空欄', sgKeyDone: 'この空欄を完了', sgKeyBack: '空のときは抜ける。空欄の直後なら丸ごと削除', sbDelete: '削除', sbNext: '次へ', sbDone: '完了', sbStart: '入力開始', sbLeft: '残り {n} 個', sbLast: '最後の 1 個', sbHave: '空欄があと {n} 個', sbAllDone: '空欄をすべて入力しました', sg2sT: '「テンプレートとして保存」またはテンプレートの編集中に、タイトルか説明の中で毎回変わる部分を長押しして選択し、両端をドラッグして範囲を調整すると、上に「空欄にする」が表示されます。タップして名前（例：「キャラ」）を付けると、その部分が空欄になります。{キャラ} と直接入力しても作れます。', sg3sT: '空欄をタップするとオレンジ色の入力欄になり、上に元の用途が表示されます。そのまま入力または貼り付けると置き換わり、日本語入力（IME）も使えます。入力できたら、キーボード上の「完了」をタップしてください。', sg4tT: '空欄が複数ある場合：キーボード上のバーを使う', sg4sT: 'どれか 1 つの空欄をタップすると、キーボードの上にバーが表示され、今どの空欄か、あと何個かが分かります。「次へ」で次の空欄に移り、タイトルが終わると説明に進みます。不要な空欄は「削除」で外せます。最後の空欄では「完了」でキーボードを閉じます。未入力の空欄があると「次へ」で止められ、その空欄まで戻ります。', sgTouchNext: '次の空欄へ移動', sgTouchDel: '不要な空欄を外す', sgTouchDone: 'この空欄を完了してキーボードを閉じる', sgReplay: 'もう一度見る', sgDone: 'わかりました', slotGuide: '空欄の使い方', help: 'ヘルプ', cleared: '{n} をクリアしました', notReady: 'まだ進めません：{n}', keyNextHint: '次へ（→、入力中は ⌘/Ctrl+↵）', keyPrevHint: '戻る（←、入力中は ⌘/Ctrl+⇧+↵）',
    tour1: '公開は 4 ステップで完了', tour2: '日本語でタグを検索', tour3: 'テンプレートですばやく公開', tourStart: '開始', tourSkip: 'スキップ', tourTry: 'サンプルのテンプレートを試す',
    fCodec: 'コーデック', fSize: 'サイズ', fRes: '解像度', fDur: '長さ', fRate: 'ビットレート', fFormat: '形式', fCount: '枚数', fImgOrder: '画像をドラッグして順番を変更', fImgOrderTouch: '画像を長押ししてドラッグすると順番を変更できます', fNoAudio: '音声なし', fPremium: '（プレミアム会員 {n} MB）', fDurHint: '{n} 秒以上', fRateHint: '解像度とフレームレートごとに上限があります。カーソルを重ねると表を表示', fRateHintTouch: '解像度とフレームレートごとに上限があります。タップすると表を表示', fRateLimit: '{p}p の上限 {n} kb/s（{fps}）', fMaybe: '{n} fps なら再エンコード不要', fOk: '問題なし', fReencode: '再エンコードされます', fBad: '対応していません', fChecking: '確認中', fImgSize: '1 枚あたり {n} MB 以下', fBiggest: '最大 {n}', fRejected: '{n} 個のファイルをアップロードできませんでした：', creatorLinks: 'クリエイターリンク',
    tagStandard: 'タグ付けの基準',
    staleNote: '他の人に変更が反映されるまで少し時間がかかることがあります',
  },
};
const env = {
  lang: 'zh', // 界面语言：zh | en | ja（跟站点一致）
  tagLang: 'zh-CN', // 标签词库里的语言键
  user: null,
};
// 和站点取法一致：localStorage.locale → 账号语言 → 英文。站点代码本想退到浏览器语言，但写成了 navigator.languagess（多一个 s），
// 实际永远退到英文；这里跟着站点实际显示的走，不看浏览器语言（否则没登录时站点英文、插件中文。AI 站和主站的 localStorage 不互通，最容易碰上）
const langOf = (userLocale) => { const l = String(userLocale || 'en').toLowerCase(); return l.startsWith('zh') ? 'zh' : l.startsWith('ja') ? 'ja' : 'en'; };
function detectLang(userLocale) {
  const l = String(userLocale || 'en').toLowerCase();
  env.lang = langOf(l);
  const hant = /zh-(tw|hk|mo)|hant/i.test(navigator.language);
  env.tagLang = l.startsWith('zh') ? (hant ? 'zh-TW' : 'zh-CN') : l.startsWith('ja') ? 'ja' : 'en';
}
const t = (key, vars) => {
  let s = (STR[env.lang] || STR.en)[key] ?? STR.en[key] ?? key;
  for (const k in vars || {}) s = s.replace(`{${k}}`, vars[k]);
  return s;
};

// ── 图标（24 网格、描边 1.5）──────────────────────────────────────────────
const ICONS = {
  upload: 'M12 16V4m0 0-4 4m4-4 4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  arrowRight: 'M5 12h14m0 0-5-5m5 5-5 5',
  arrowLeft: 'M19 12H5m0 0 5-5m-5 5 5 5',
  chevronDown: 'm6 9 6 6 6-6',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-10v5m0-8h.01',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2.6-11.6a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.3-2.6 4M12 17h.01',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-3.9-3.9',
  tag: 'M3 12.6V5a2 2 0 0 1 2-2h7.6a2 2 0 0 1 1.4.6l6.4 6.4a2 2 0 0 1 0 2.8l-7.6 7.6a2 2 0 0 1-2.8 0L3.6 14a2 2 0 0 1-.6-1.4ZM7.5 7.5h.01',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  bold: 'M7 5h6a3.5 3.5 0 0 1 0 7H7V5Zm0 7h7a3.5 3.5 0 0 1 0 7H7v-7Z',
  italic: 'M10 5h7M7 19h7M14 5l-4 14',
  strike: 'M5 12h14M8 7.5C8 6 9.5 5 12 5s4 1 4 2.5M16 16c0 1.8-1.6 3-4 3s-4-1.2-4-3',
  heading: 'M6 5v14M18 5v14M6 12h12',
  quote: 'M5 8h5v5a3 3 0 0 1-3 3M14 8h5v5a3 3 0 0 1-3 3',
  list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  code: 'm8 8-4 4 4 4m8-8 4 4-4 4M13.5 5l-3 14',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  picture: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm0 10 4.5-4.5a1.5 1.5 0 0 1 2 0L16 17m-2-3 1.5-1.5a1.5 1.5 0 0 1 2 0L20 15M15 8.5h.01',
  minus: 'M5 12h14',
  at: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm0 0v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7.1',
  film: 'M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Zm4-1v16m8-16v16M4 9h4m8 0h4M4 15h4m8 0h4',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.5 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  heart: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z',
  chat: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6l-4.5 3.5V17H6a2 2 0 0 1-2-2V6Z',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z',
  eyeOff: 'm4 4 16 16M9.9 5.8A9 9 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.6 3.4M6.3 7.6A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9 9 0 0 0 3.700-.800M10 10a3 3 0 0 0 4.100 4.100',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.500 2.500 3.800 5.500 3.800 9s-1.300 6.500-3.800 9c-2.500-2.500-3.800-5.500-3.800-9S9.500 5.500 12 3Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13.500V12l3 2',
  trash: 'M4 7h16M10 11v6m4-6v6M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M9 7V4h6v3',
  pencil: 'm4 20 1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500 4 20Zm10.500-14 3 3',
  external: 'M14 5h5v5m0-5-8 8M11 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5',
  warn: 'M12 9v4.500m0 3h.01M10.300 4 2.800 17a2 2 0 0 0 1.700 3h15a2 2 0 0 0 1.700-3L13.700 4a2 2 0 0 0-3.400 0Z',
  sparkle: 'M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800L12 3Zm7 12 .800 2.200L22 18l-2.200.800L19 21l-.800-2.200L16 18l2.200-.800L19 15Z',
  grip: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',
  swap: 'M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4m4 4H7',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0',
  bookmark: 'M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1Z',
  download: 'M12 4v12m0 0-4-4m4 4 4-4M4 20h16',
  play: 'M7 5.500v13a.500.500 0 0 0 .800.400l10-6.500a.500.500 0 0 0 0-.800l-10-6.500a.500.500 0 0 0-.800.400Z',
  file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Zm0 0v5h5',
  maximize: 'M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4',
  gauge: 'M4.5 17.5a8.5 8.5 0 1 1 15 0M12 13.5l3.5-4.5M12 13.5h.01',
  shield: 'M12 3 5 6v5c0 4.5 3 8.3 7 9.5 4-1.2 7-5 7-9.5V6l-7-3Z',
  trendUp: 'M3 17l6-6 4 4 7-7M15 8h5v5',
  star: 'm12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z',
  flame: 'M12 21c3.9 0 6.5-2.6 6.5-6.2 0-3.6-2.6-5.6-4-8.3-.6 1.8-1.6 3-2.8 3.7C11.9 7.8 11 5.4 9 3.5c.2 3.3-3.5 5.6-3.5 11.3C5.5 18.4 8.1 21 12 21Z',
  users: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm-6.500 9a6.500 6.500 0 0 1 13 0M16 4.200a3.500 3.500 0 0 1 0 6.600M18 14.200a6.500 6.500 0 0 1 3.500 5.800',
  translate: 'M3 5.5h9M7.5 3.5v2M5 5.5c.6 3.2 2.7 5.8 6 7.5M10 5.5c-.8 3.6-3 6.3-6.5 7.8M12.5 20.5l4-9.5 4 9.5M13.9 17.3h5.2',
};
function icon(name, size = 16) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', name === 'more' || name === 'grip' ? '2.8' : '1.6');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.classList.add('ic');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', ICONS[name] || '');
  svg.append(p);
  return svg;
}

/** 界面语言对应的 BCP 47 代码（给 Intl / toLocaleString 用）。 */
const uiLocale = () => (env.lang === 'zh' ? (env.tagLang === 'zh-TW' ? 'zh-TW' : 'zh-CN') : env.lang === 'ja' ? 'ja' : 'en');
/** 中日文用全角冒号 / 顿号，英文用半角加空格。 */
const sepColon = () => (env.lang === 'en' ? ': ' : '：'); // i18n-ok
const sepList = () => (env.lang === 'en' ? ', ' : '、');
const fmtCount = (n) => {
  if (!(n >= 1e4)) return String(n ?? 0);
  const cjk = env.lang !== 'en'; // 中文、日文都按「万」进位
  return (n / (cjk ? 1e4 : 1e3)).toFixed(1).replace(/\.0$/, '') + (cjk ? '万' : 'k'); // i18n-ok
};
const fmtSize = (b) => (b >= 1048576 ? (b / 1048576).toFixed(b >= 104857600 ? 0 : 1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB');
const fmtDuration = (s) => { s = Math.round(s || 0); const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, '0')}`; };
const fmtClock = (s) => { s = Math.max(0, Math.round(s)); const hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60); return hh ? `${hh}:${String(mm).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : `${mm}:${String(s % 60).padStart(2, '0')}`; };
function fmtDate(iso) {
  const d = new Date(iso), diff = (Date.now() - d) / 1000;
  if (diff < 86400 * 30) {
    let rtf; try { rtf = new Intl.RelativeTimeFormat(uiLocale(), { numeric: 'always', style: 'short' }); } catch { rtf = new Intl.RelativeTimeFormat('en'); }
    if (diff < 3600) return rtf.format(-Math.max(1, Math.round(diff / 60)), 'minute');
    if (diff < 86400) return rtf.format(-Math.round(diff / 3600), 'hour');
    return rtf.format(-Math.round(diff / 86400), 'day');
  }
  return d.toLocaleDateString(uiLocale());
}

// ── 20-api.js ───────────────────────────────────────────────────
const API = 'https://api.iwara.tv';
const FILES = 'https://files.iwara.tv';
const IMG = 'https://i.iwara.tv/image';
const STAFF = ['janitor', 'moderator', 'officer', 'admin'];
const MB = 1048576;

class ApiError extends Error {
  constructor(status, data) {
    super((data && data.message) || `HTTP ${status}`);
    this.status = status;
    this.data = data || {};
  }
  /** 服务端按字段给的错误：{ tags: 'errors.categoryRequired' } */
  get fields() {
    const out = {};
    for (const e of this.data.errors || []) out[e.field] = e.message;
    return out;
  }
  /**
   * 给人看的错误说明。服务端错误体有三种形状：
   * - 接口：{ message:'errors.validationError', errors:[{ field, message, values? }] }，values 是文案里的占位数字（如 tagLimit 的 limit）
   * - 接口：{ message:'errors.tooManyRequests' } 之类，没有 errors
   * - 上传：{ message, reason:'fileTooLarge'|'invalidMime'|'unknown', data }
   */
  get text() {
    const e0 = (this.data.errors || [])[0];
    if (e0) {
      const lbl = t('fld_' + e0.field);
      return (lbl !== 'fld_' + e0.field ? lbl + sepColon() : '') + srvText(e0.message, e0.values);
    }
    if (this.status === 0) return t('errNetwork');
    if (this.status === 401) return t('errLogin');
    return srvText(this.data.reason || this.data.message || this.message);
  }
}
/** 'errors.tagLimit' / 'error.serverError' / 'form.videoField.error.fileTooLarge' / 'fileTooLarge' → 本地化文案；没收录的原样返回。 */
function srvText(key, values) {
  const k = 'srv_' + String(key || '').replace(/^(errors?|form\.(video|image)Field\.error)\./, '');
  const s = t(k, values);
  return s === k ? String(key || '') : s;
}

const api = (() => {
  let access = null;
  let accessFor = null; // 这个访问令牌是用哪个刷新令牌换来的：登出 / 换账号后 localStorage.token 变了，缓存跟着作废（否则登出后还以旧账号身份请求）
  let accessExp = 0;
  let pending = null;
  // 被服务端拒掉的刷新令牌（过期 / 失效，换令牌回 401 / 403）。站点自己换不到就按未登录显示页面，但不会把它从 localStorage 删掉，
  // 所以「本地有 token」≠「已登录」。记下来：之后不再拿它去换（每次都撞一次 403），按未登录处理；用户重新登录后 token 变了自然失效
  let dead = null;
  const markDead = (refresh) => { if (!refresh) return; dead = refresh; if (accessFor === refresh) { access = null; accessExp = 0; } };
  /** 是否已登录（本地有刷新令牌、且没被服务端拒过）。界面上「登录了才显示 / 才能点」的判断都用它，不要自己读 localStorage.token */
  const signedIn = () => { const r = localStorage.getItem('token'); return !!r && r !== dead; };

  async function token() {
    const refresh = localStorage.getItem('token');
    if (access && accessFor === refresh && Date.now() < accessExp) return access;
    if (pending) return pending;
    if (!refresh || refresh === dead) throw new ApiError(401, { message: 'login' });
    pending = (async () => {
      const r = await fetch(API + '/user/token', { method: 'POST', headers: { Authorization: 'Bearer ' + refresh, 'X-Site': location.hostname } });
      const j = await r.json().catch(() => ({}));
      if (r.status === 401 || r.status === 403) markDead(refresh);
      if (!r.ok || !j.accessToken) throw new ApiError(r.status || 401, { message: 'login' });
      access = j.accessToken;
      accessFor = refresh;
      try {
        accessExp = JSON.parse(atob(access.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp * 1000 - 60000;
      } catch {
        accessExp = Date.now() + 10 * 60000;
      }
      return access;
    })();
    try { return await pending; } finally { pending = null; }
  }

  /**
   * auth：true = 必须登录（创作工作台、写操作）；false = 匿名；
   * 'auto' = 读公开数据时和站点一样：已登录就带上（看得到私有 / 关注关系等），没登录或令牌失效就匿名请求，不报登录错误。
   */
  async function call(path, { method = 'GET', body, host = API, auth = true } = {}) {
    // 与当前页面域名一致：主站（www.iwara.tv / iwara.tv）和 AI 站（www.iwara.ai / iwara.ai）是同一套前端、同一个 api.iwara.tv，
    // 只靠这个头区分站点（站点自己的请求封装也是：发往 api.iwara.tv 的一律带，发往 files.iwara.tv 的上传不带）
    const headers = { 'X-Site': location.hostname };
    const auto = auth === 'auto' && method === 'GET';
    if (auth) {
      try { headers.Authorization = 'Bearer ' + (await token()); }
      // 'auto'：确实没登录（没有令牌 / 令牌被拒）才匿名；换令牌临时失败（429 / 5xx）和网络错误照常抛，免得登录用户拿到匿名数据（订阅页翻出空列表）
      catch (e) { if (!auto || !(e instanceof ApiError) || signedIn()) throw e; }
    }
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (host !== API) delete headers['X-Site'];
    const r = await fetch(host + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), cache: 'no-store' });
    const data = r.status === 204 ? null : await r.json().catch(() => null);
    // 'auto'：带着令牌反被拒（401，访问令牌已被作废）就清掉缓存、匿名再试一次；下次带登录的请求会重新换令牌
    if (!r.ok && auto && r.status === 401 && headers.Authorization) { access = null; accessExp = 0; return call(path, { method, host, auth: false }); }
    if (!r.ok) throw new ApiError(r.status, data);
    return data;
  }

  /** XHR 上传，带进度与取消。返回 { promise, abort }。 */
  function upload(kind, file, onProgress) {
    const xhr = new XMLHttpRequest();
    const promise = (async () => {
      const tk = await token();
      return new Promise((resolve, reject) => {
        const form = new FormData();
        form.append('file', file);
        xhr.open('POST', `${FILES}/upload/${kind}`);
        xhr.setRequestHeader('Authorization', 'Bearer ' + tk);
        xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total, e.loaded);
        xhr.onload = () => {
          let data = null;
          try { data = JSON.parse(xhr.responseText); } catch { /* 非 JSON */ }
          xhr.status === 201 ? resolve(data) : reject(new ApiError(xhr.status, data));
        };
        xhr.onerror = () => reject(new ApiError(0, { message: 'network' }));
        xhr.onabort = () => reject(new ApiError(-1, { message: 'aborted' }));
        xhr.send(form);
      });
    })();
    return { promise, abort: () => xhr.abort() };
  }

  return { call, upload, token, signedIn, markDead };
})();

// ── 业务接口 ─────────────────────────────────────────────────────────────
const svc = {
  config: null,
  async boot() {
    const [me, config] = await Promise.all([api.call('/user'), api.call('/config').catch(() => null)]);
    env.user = me.user;
    // 跟站点当前显示的语言走（站点切语言写的是 localStorage.locale），站点增强那边也是同一个来源；没有再用账号设置
    detectLang(localStorage.getItem('locale') || me.user.locale);
    svc.config = config || { categories: [], blacklist: [] };
    return me.user;
  },
  get isPremium() { const u = env.user || {}; return !!(u.premium || STAFF.includes(u.role)); },
  /** 视频大小上限（字节），取自站点规则；读不到返回 null（不在本地拦）。 */
  get sizeLimit() { const r = siteRules.video(); const mbv = r && (svc.isPremium ? r.premiumMB || r.sizeMB : r.sizeMB); return mbv ? mbv * MB : null; },
  get isStaff() { return STAFF.includes((env.user || {}).role); },
  get canCustomThumb() { return !!(env.user && (env.user.premium || svc.isStaff)); },

  /** 发布冷却：按类型分开算，GET /user/{video|image}/cooldown → { limited, remaining(秒) }。 */
  async cooldown(kind = 'video') {
    try { return await api.call(`/user/${kind}/cooldown`); } catch { return { limited: false, remaining: 0 }; }
  },

  uploadVideo(file, onProgress) { return api.upload('video', file, onProgress); },
  uploadImage(file, onProgress) { return api.upload('image', file, onProgress); },

  /** 轮询服务端处理进度，直到 completed / failed。onState({status, elapsed}) */
  async waitProcessed(id, key, onState, isCancelled) {
    const started = Date.now();
    for (;;) {
      if (isCancelled()) return null;
      let s = null;
      try { s = await api.call(`/upload/video/${id}/${key}`, { host: FILES, auth: false }); } catch (e) { if (e.status >= 400 && e.status < 500) throw e; }
      if (s) {
        // 处理进度：{ state: 'waiting' | 'active' | 'completed' | 'failed', progress, data }；status 留作兼容
        const st = s.state || s.status;
        if (st === 'completed') return s.data;
        if (st === 'failed') throw new ApiError(422, { message: 'process' });
        onState({ status: st, elapsed: (Date.now() - started) / 1000 });
      }
      await sleep(1000);
    }
  },

  async create(kind, payload) {
    return api.call(kind === 'video' ? '/videos' : '/images', { method: 'POST', body: payload });
  },
  async update(kind, id, payload) {
    const res = await api.call(`/${kind}/${id}`, { method: 'PUT', body: payload });
    // 详情接口有服务端缓存，保存后一段时间内读到的还是旧值：把这次的结果记下来，下次编辑以它为准。
    store.set('fresh:' + id, { at: Date.now(), data: res });
    return res;
  },
  /** 取详情用于编辑预填：本地记着更新的一份就用本地的。 */
  async detail(kind, id) {
    const remote = await api.call(`/${kind}/${id}`);
    const local = store.get('fresh:' + id);
    if (local && local.data && new Date(local.data.updatedAt || 0) > new Date(remote.updatedAt || 0)) return local.data;
    return remote;
  },
  remove(kind, id) { return api.call(`/${kind}/${id}`, { method: 'DELETE' }); },

  /** 我的作品：管理列表（实时、字段少）+ 公开列表（带封面和标签）按 id 合并。 */
  async myContent(kind, page = 0) {
    const uidv = env.user.id;
    const [list, rich] = await Promise.all([
      api.call(`/user/${uidv}/content/${kind}s?page=${page}`),
      api.call(`/${kind}s?user=${uidv}&sort=date&rating=all&limit=32&page=${page}`).catch(() => ({ results: [] })),
    ]);
    const byId = new Map(rich.results.map((r) => [r.id, r]));
    return { count: list.count, limit: list.limit, results: list.results.map((r) => ({ ...(byId.get(r.id) || {}), ...r, __rich: byId.has(r.id) })) };
  },
  myRecent(kind = 'video', limit = 32) {
    return api.call(`/${kind}s?user=${env.user.id}&sort=date&rating=all&limit=${limit}`).then((r) => r.results, () => []);
  },
  searchUsers: (q) => api.call('/autocomplete/users?query=' + encodeURIComponent(q)).then((r) => r.results || [], () => []),
  searchTags: (q) => api.call('/autocomplete/tags?query=' + encodeURIComponent(q)).then((r) => r.results || [], () => []),
};

const thumbUrl = {
  video(v, index) {
    if (!v) return null;
    if (v.customThumbnail) return thumbUrl.file(v.customThumbnail);
    if (!v.file) return null;
    return `${IMG}/thumbnail/${v.file.id}/thumbnail-${String(index ?? v.thumbnail ?? 0).padStart(2, '0')}.jpg`;
  },
  // 站点除 original 以外的尺寸一律是 jpg：x.png 的缩略图地址是 /thumbnail/{id}/x.jpg
  file: (f, size = 'thumbnail') => (f ? `${IMG}/${size}/${f.id}/${size === 'original' ? f.name : f.name.replace(/\.[^.]+$/, '') + '.jpg'}` : null),
  avatar: (u) => (u && u.avatar ? thumbUrl.file(u.avatar, 'avatar') : null),
};

// ── 25-siterules.js ─────────────────────────────────────────────
// 站点规则：上传限制、码率上限、说明文案、创作者链接与发布页显示的保持一致，跟随页面读取，脚本里不写死。
// - 多语言文案按 en / ja / zh 分组读取，语言代码按分组取，不靠文案内容猜。
// - 数值只从 en 那份解析（"300MB (Premium 600MB)"、"960 * 720"、"20 seconds"），跟站点 / 界面显示什么语言无关；
//   要显示的说明按界面语言取同一个键，没有就退回 en。
// - 码率表和链接按发布页上的表格与链接读取，不随语言变。
// 读到的结果按页面资源地址缓存；站点更新（地址变了）就重读。都读不到时返回 null，调用方不做本地拦截、只显示实际值。

const SITE_TEXT_KEYS = [
  'form.categoriesDescription', 'form.tagsDescription', 'videoForm.embedUrlDescription',
  'videoForm.creatorInformation.restrictions', 'videoForm.creatorInformation.restrictions.wrongFormat',
  'videoForm.creatorInformation.restrictions.fileFormats.value', 'videoForm.creatorInformation.restrictions.fileSize.value',
  'videoForm.creatorInformation.restrictions.fileResolution.value', 'videoForm.creatorInformation.restrictions.fileDuration.value',
  'videoForm.creatorInformation.bitrate.limits', 'videoForm.creatorInformation.bitrate.over',
  'videoForm.creatorInformation.creatorLinks', 'videoForm.creatorInformation.faq', 'videoForm.creatorInformation.compression', 'videoForm.creatorInformation.tutorial',
  'imageForm.creatorInformation.restrictions', 'imageForm.creatorInformation.restrictions.fileFormats.value', 'imageForm.creatorInformation.restrictions.fileSize.value',
];

const siteRules = (() => {
  let data = store.get('siteRules') || null;
  let loading = null;

  /** 还原 JS 单引号字符串字面量里的转义（`JSON.parse('…')` 的参数）。 */
  const unescapeJs = (str) => str.replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (_, e) =>
    (e[0] === 'u' || e[0] === 'x') && e.length > 1 ? String.fromCharCode(parseInt(e.slice(1), 16)) : ({ n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', 0: '\0' })[e] ?? e);
  /** 从 `<name>=JSON.parse('` 开始读到未转义的 `'` 为止。 */
  function readJsonParse(src, name) {
    const re = new RegExp('[,;\\s{(]' + name.replace(/\$/g, '\\$') + "=JSON\\.parse\\('", 'g');
    const m = re.exec(src);
    if (!m) return null;
    let i = m.index + m[0].length, out = '';
    for (; i < src.length; i++) {
      const c = src[i];
      if (c === '\\') { out += c + src[i + 1]; i++; continue; }
      if (c === "'") break;
      out += c;
    }
    try { return JSON.parse(unescapeJs(out)); } catch { return null; }
  }
  /** 多语言文案：按语言分组，把要用的键挑出来。 */
  function parseTexts(src) {
    for (const m of src.matchAll(/[\w$]+=\{((?:[a-z]{2}(?:[-_][A-Za-z]{2,4})?:[\w$]+,)+[a-z]{2}(?:[-_][A-Za-z]{2,4})?:[\w$]+)\}/g)) {
      const pairs = m[1].split(',').map((p) => p.split(':'));
      if (!pairs.some(([code]) => code === 'en')) continue;
      const texts = {};
      for (const [code, name] of pairs) {
        const obj = readJsonParse(src, name);
        if (!obj || !obj['videoForm.creatorInformation.restrictions.fileSize.value']) continue;
        texts[code] = {};
        for (const k of SITE_TEXT_KEYS) if (obj[k] != null) texts[code][k] = obj[k];
        for (const k in obj) if (k.startsWith('markdownField.')) texts[code][k] = obj[k]; // 官方格式说明的标签
      }
      if (texts.en) return texts;
    }
    return null;
  }
  /** 发布页代码块：码率表（表头 FPS、行 720p…）、创作者链接、标记标准链接。 */
  function parseForm(src) {
    const out = {};
    const at = src.indexOf('creatorInformation.bitrate.limits');
    if (at >= 0) {
      const seg = src.slice(at, at + 6000);
      const fps = [...seg.matchAll(/children:"(\d+)\s*FPS"/g)].map((x) => +x[1]);
      const rows = [...seg.matchAll(/children:"(\d{3,4})p[^"]*"\}\)((?:,\(0,[\w$]+\.jsx\)\("td",\{children:"\d+"\}\))+)/g)].map((x) => [+x[1], ...[...x[2].matchAll(/"(\d+)"/g)].map((y) => +y[1])]);
      if (fps.length && rows.length) out.bitrate = { fps, rows };
    }
    out.links = [...src.matchAll(/to:"([^"]+)",children:\(0,[\w$]+\.jsx\)\([\w$]+\.Z,\{[^{}]*?id:"(videoForm\.creatorInformation\.[\w.]+)"/g)]
      .map((x) => ({ href: new URL(x[1], location.origin).href, key: x[2] })).filter((x, i, a) => a.findIndex((y) => y.key === x.key) === i);
    const tr = src.match(/to:"([^"]+)",children:\(0,[\w$]+\.jsx\)\([\w$]+\.Z,\{id:"form\.tagsDescription"/);
    if (tr) out.tagRule = new URL(tr[1], location.origin).href;
    return out;
  }
  /**
   * 官方「格式」说明弹窗（编辑框旁的「格式」按钮）在发布页代码块里是一段 JSX：
   * `(0,p.jsx)("div",{className:"markdownField__help",children:[…]})`。按语法读成一棵树，只留渲染要用的字段：
   * 标签名、文案键 id、图标 name、链接 to/href、图片 src、点标签时复制的示例（onClick 里 `return r("…")` 的参数）。
   * 组件名是压缩后的变量（h.Z、x.Z…），不认名字，只看属性。
   */
  function parseMdHelp(src) {
    const at = src.indexOf('className:"markdownField__help"');
    if (at < 0) return null;
    let pos = src.lastIndexOf('(0,', at);
    const ws = () => { while (/\s/.test(src[pos])) pos++; };
    const str = () => { const q = src[pos++]; let out = ''; while (pos < src.length && src[pos] !== q) { if (src[pos] === '\\') { out += src[pos] + src[pos + 1]; pos += 2; } else out += src[pos++]; } pos++; return unescapeJs(out); };
    const skip = () => {
      const start = pos;
      let d = 0;
      while (pos < src.length) {
        const c = src[pos];
        if (c === '"' || c === "'" || c === '`') { str(); continue; }
        if ('([{'.includes(c)) d++;
        else if (')]}'.includes(c)) { if (!d) break; d--; } else if (c === ',' && !d) break;
        pos++;
      }
      return { raw: src.slice(start, pos) };
    };
    let guard = 0;
    function expr() {
      if (++guard > 20000) throw new Error('mdhelp parse');
      ws();
      const c = src[pos];
      if (src.startsWith('(0,', pos)) return call();
      if (c === '"' || c === "'") {
        // 字符串后面还跟着东西（比如 "…".concat(…)）：整段当原文
        const start = pos, v = str();
        ws();
        if (!',}])'.includes(src[pos])) { pos = start; return skip(); }
        return v;
      }
      if (c === '[') { pos++; const arr = []; ws(); while (src[pos] !== ']') { arr.push(expr()); ws(); if (src[pos] === ',') pos++; ws(); } pos++; return arr; }
      if (c === '{') return obj();
      if (src.startsWith('!0', pos)) { pos += 2; return true; }
      if (src.startsWith('!1', pos)) { pos += 2; return false; }
      return skip();
    }
    function obj() {
      pos++;
      const o = {};
      ws();
      while (src[pos] !== '}') {
        let key;
        if (src[pos] === '"' || src[pos] === "'") key = str();
        else { key = /^[\w$]+/.exec(src.slice(pos, pos + 80))[0]; pos += key.length; }
        ws(); pos++; // :
        o[key] = expr();
        ws(); if (src[pos] === ',') pos++; ws();
      }
      pos++;
      return o;
    }
    function call() {
      pos = src.indexOf(')', pos) + 1; ws(); pos++; ws(); // (0,p.jsx)(
      const tag = src[pos] === '"' ? str() : skip().raw;
      ws(); pos++; // ,
      const props = expr();
      ws();
      while (src[pos] === ',') { pos++; expr(); ws(); }
      pos++; // )
      return { tag, props };
    }
    function simplify(n) {
      if (typeof n === 'string') return n;
      if (!n || !n.tag) return null;
      const p = n.props && typeof n.props === 'object' ? n.props : {};
      const out = { t: /^[a-z][a-z0-9]*$/.test(n.tag) ? n.tag : 'C', k: [].concat(p.children == null ? [] : p.children).map(simplify).filter((x) => x != null) };
      for (const key of ['id', 'name', 'to', 'href', 'className', 'size']) if (typeof p[key] === 'string') out[key] = p[key];
      if (typeof p.src === 'string') out.src = p.src;
      else if (p.src && p.src.raw) { const m = p.src.raw.match(/"([^"]+)"\.concat\([\s\S]*?,"([^"]+)"\)/); if (m) out.srcTpl = [m[1], m[2]]; }
      if (p.onClick && p.onClick.raw) { const m = p.onClick.raw.match(/return [\w$]+\(("(?:[^"\\]|\\.)*")\)/); if (m) { try { out.copy = JSON.parse(m[1]); } catch { /* 不是标准字符串就算了 */ } } }
      return out;
    }
    try { return simplify(expr()); } catch { return null; }
  }
  function scriptUrls() {
    const urls = new Set();
    for (const s of document.scripts) if (s.src) urls.add(s.src);
    for (const e of performance.getEntriesByType('resource')) if (/\.js(\?|$)/.test(e.name)) urls.add(e.name);
    return [...urls].filter((u) => u.startsWith(location.origin + '/'));
  }
  async function refresh() {
    const urls = scriptUrls();
    const main = urls.find((u) => /\/main\.[\w]+\.js/.test(u));
    const keys = SITE_TEXT_KEYS.join() + '|md2';
    if (data && data.main === main && data.keys === keys && data.texts && data.bitrate && data.mdHelp && Date.now() - data.at < 86400e3) return data;
    const next = { main, keys, at: Date.now(), texts: null, bitrate: null, links: [], tagRule: null, mdHelp: null };
    for (const u of urls) {
      let src;
      // 站点的静态代码不需要 Cookie；带 Cookie 的连接卡住时（2026-11-25 AI 站实测）不带的照样秒回。单个文件 15 秒没回就跳过，别让整次读取一直挂着
      try { src = await (await fetch(u, { credentials: 'omit', signal: AbortSignal.timeout(15000) })).text(); } catch { continue; }
      if (!next.texts && src.includes('videoForm.creatorInformation.restrictions')) next.texts = parseTexts(src);
      if (src.includes('creatorInformation.bitrate.limits') && src.includes('"td"')) Object.assign(next, parseForm(src));
      if (!next.mdHelp && src.includes('markdownField__help')) next.mdHelp = parseMdHelp(src);
      if (next.texts && next.bitrate && next.mdHelp) break;
    }
    // 这次没读全（比如在编辑页、发布页代码块没加载）：缺的部分沿用上次缓存的
    if (data) for (const k of ['texts', 'bitrate', 'tagRule', 'mdHelp']) if (!next[k] && data[k]) next[k] = data[k];
    if (data && !next.links.length) next.links = data.links || [];
    if (next.texts || next.bitrate || next.mdHelp) { data = next; store.set('siteRules', data); } // 只读到格式说明（不在发布页）也要留下
    return data;
  }

  const en = (k) => (data && data.texts && data.texts.en && data.texts.en[k]) || '';
  const mb = (s) => [...String(s).matchAll(/(\d+(?:\.\d+)?)\s*(GB|MB)/gi)].map((m) => +m[1] * (m[2].toUpperCase() === 'GB' ? 1024 : 1));
  const formats = (s) => String(s).split('|').map((x) => x.trim()).filter(Boolean);
  function seconds(s) {
    const m = String(s).match(/(\d+(?:\.\d+)?)\s*(second|sec|s\b|minute|min|hour|h\b)?/i);
    if (!m) return null;
    const u = (m[2] || 's').toLowerCase();
    return +m[1] * (u.startsWith('h') ? 3600 : u.startsWith('m') ? 60 : 1);
  }
  return {
    load() { return loading || (loading = refresh().catch(() => data).finally(() => { loading = null; })); },
    /** 界面语言对应的站点文案；没有就退回英文；都没有返回空串。 */
    text(key) {
      const texts = (data && data.texts) || {};
      const code = env.lang;
      return (texts[code] && texts[code][key]) || (texts.en && texts.en[key]) || '';
    },
    /** 视频限制：{ containers:['.mp4'], codecs:['H.264','AAC'], sizeMB, premiumMB, minW, minH, minDur }，读不到的项为 null。 */
    video() {
      if (!data || !data.texts) return null;
      const f = formats(en('videoForm.creatorInformation.restrictions.fileFormats.value'));
      const size = mb(en('videoForm.creatorInformation.restrictions.fileSize.value'));
      const res = en('videoForm.creatorInformation.restrictions.fileResolution.value').match(/(\d+)\s*[*×x]\s*(\d+)/);
      return { containers: f.filter((x) => x.startsWith('.')).map((x) => x.toLowerCase()), codecs: f.filter((x) => !x.startsWith('.')), sizeMB: size[0] || null, premiumMB: size[1] || null,
        minW: res ? +res[1] : null, minH: res ? +res[2] : null, minDur: seconds(en('videoForm.creatorInformation.restrictions.fileDuration.value')) };
    },
    /** 图片限制：{ exts:['.jpg',…], sizeMB }。 */
    image() {
      if (!data || !data.texts) return null;
      return { exts: formats(en('imageForm.creatorInformation.restrictions.fileFormats.value')).map((x) => x.toLowerCase()), sizeMB: mb(en('imageForm.creatorInformation.restrictions.fileSize.value'))[0] || null };
    },
    /** 码率上限：{ fps:[30,60], rows:[[720,4500,6300],…] } 或 null。 */
    bitrate: () => (data && data.bitrate) || null,
    links: () => (data && data.links) || [],
    tagRule: () => (data && data.tagRule) || null,
    /** 官方格式说明的 JSX 树（见 parseMdHelp），读不到为 null。 */
    mdHelp: () => (data && data.mdHelp) || null,
  };
})();

// ── 30-ui.js ────────────────────────────────────────────────────
const STYLE = [];
const ui = { root: null, layer: null };

STYLE.push(`
:host{all:initial;display:block}
.app{--bg:#fafafa;--card:#fff;--sunk:#f4f4f5;--fg:#171717;--fg2:#666;--fg3:#8f8f8f;--line:#eaeaea;--line2:#d9d9d9;--inv:#fff;
  --blue:#0070f3;--red:#e5484d;--amber:#d97706;--green:#16a34a;--violet:#7c3aed;--shadow:0 1px 2px rgba(0,0,0,.04),0 8px 24px rgba(0,0,0,.08);
  --spring:linear(0,.009,.035 2.1%,.141 4.4%,.723 12.9%,.938 16.7%,1.017,1.077 20.4%,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1);
  --ease:cubic-bezier(.22,1,.36,1);
  font:14px/1.5 Geist,Inter,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans","Microsoft YaHei",sans-serif;color:var(--fg);background:var(--bg);
  min-height:calc(100vh - 64px);-webkit-font-smoothing:antialiased;font-feature-settings:"tnum","cv11";letter-spacing:-.006em;position:relative}
.app[data-theme=dark]{--bg:#0a0a0a;--card:#111;--sunk:#1a1a1a;--fg:#ededed;--fg2:#a1a1a1;--fg3:#6f6f6f;--line:#242424;--line2:#333;--inv:#0a0a0a;
  --blue:#3b9eff;--red:#ff6369;--amber:#f5a524;--green:#3dd68c;--violet:#a78bfa;--shadow:0 1px 2px rgba(0,0,0,.4),0 12px 32px rgba(0,0,0,.5)}
*{box-sizing:border-box}
.ic{flex:none;display:block}
button{font:inherit;color:inherit;letter-spacing:inherit}
input,textarea{font:inherit;color:inherit;letter-spacing:inherit}
::selection{background:color-mix(in srgb,var(--blue) 28%,transparent)}
a{color:inherit}
.mono{font-family:"Geist Mono",ui-monospace,SFMono-Regular,Menlo,monospace;font-feature-settings:"tnum"}
.row{display:flex;align-items:center;gap:8px}.grow{flex:1;min-width:0}.col{display:flex;flex-direction:column}
.label{font-size:12px;font-weight:500;color:var(--fg2);letter-spacing:.01em}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 14px;border-radius:8px;border:1px solid var(--line2);background:var(--card);
  font-weight:500;font-size:14px;cursor:pointer;white-space:nowrap;user-select:none;transition:background .15s,border-color .15s,transform .2s var(--ease),opacity .15s,box-shadow .15s}
.btn:hover{background:var(--sunk)}
.btn:active{transform:scale(.97)}
.btn:focus-visible,.seg button:focus-visible,.chip:focus-visible,.ibtn:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.btn.primary{background:var(--fg);color:var(--inv);border-color:var(--fg)}
.btn.primary:hover{opacity:.88}
.btn.ghost{border-color:transparent;background:transparent}
.btn.ghost:hover{background:var(--sunk)}
.btn.danger{color:var(--red)}
.btn.sm{height:30px;padding:0 10px;font-size:13px;border-radius:7px}
.btn[disabled]{opacity:.45;cursor:not-allowed;transform:none}
.ibtn{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:8px;border:0;background:transparent;color:var(--fg2);cursor:pointer;transition:background .15s,color .15s,transform .2s var(--ease)}
.ibtn:hover{background:var(--sunk);color:var(--fg)}
.ibtn:active{transform:scale(.9)}
.ibtn.on{background:var(--sunk);color:var(--fg)}

.seg{position:relative;display:inline-flex;padding:3px;border-radius:10px;background:var(--sunk);border:1px solid var(--line)}
.seg button{position:relative;z-index:1;display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:0;background:none;border-radius:7px;cursor:pointer;color:var(--fg2);font-weight:500;font-size:13px;transition:color .2s}
.seg button[aria-pressed=true]{color:var(--fg)}
.seg .thumb{position:absolute;top:3px;left:0;height:30px;border-radius:7px;background:var(--card);box-shadow:0 0 0 1px var(--line),0 1px 2px rgba(0,0,0,.06);transition:transform .38s var(--ease),width .38s var(--ease)}
.app[data-theme=dark] .seg .thumb{background:#2b2b2b;box-shadow:0 0 0 1px #3a3a3a}
.seg.wide{display:flex}.seg.wide button{flex:1;justify-content:center}

.chip{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 11px;border-radius:999px;border:1px solid var(--line2);background:var(--card);font-size:13px;cursor:pointer;white-space:nowrap;
  transition:background .15s,border-color .15s,color .15s,transform .25s var(--ease)}
.chip:hover{border-color:var(--fg3)}
.chip:active{transform:scale(.95)}
.chip.on{background:var(--fg);border-color:var(--fg);color:var(--inv)}
.chip .sub{color:var(--fg3);font-size:11px}
.chip.on .sub{color:color-mix(in srgb,var(--inv) 60%,transparent)}

.field{display:flex;align-items:center;gap:8px;height:40px;padding:0 12px;border-radius:9px;border:1px solid var(--line2);background:var(--card);transition:border-color .15s,box-shadow .15s}
.field:focus-within{border-color:var(--fg);box-shadow:0 0 0 3px color-mix(in srgb,var(--fg) 9%,transparent)}
.field input{flex:1;min-width:0;border:0;outline:0;background:none;height:100%}
.field input::placeholder,textarea::placeholder{color:var(--fg3)}
.field .ic{color:var(--fg3)}

.card{background:var(--card);border:1px solid var(--line);border-radius:12px}

.layer{position:fixed;inset:0;pointer-events:none;z-index:2147483000}
.layer>*{pointer-events:auto}
.tip{position:fixed;padding:5px 8px;border-radius:6px;background:var(--fg);color:var(--inv);font-size:12px;font-weight:500;white-space:nowrap;pointer-events:none!important;opacity:0;transform:translateY(3px) scale(.96);transition:opacity .12s,transform .2s var(--ease)}
.tip.in{opacity:1;transform:none}
.pop{position:fixed;min-width:180px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);padding:5px;opacity:0;transform:scale(.94) translateY(-4px);transition:opacity .14s,transform .34s var(--spring)}
.pop.in{opacity:1;transform:none}
.pop .item{display:flex;align-items:center;gap:10px;width:100%;height:34px;padding:0 10px;border:0;background:none;border-radius:8px;cursor:pointer;text-align:left;font-size:13.5px}
.pop .item:hover,.pop .item.cur{background:var(--sunk)}
.pop .item .ic{color:var(--fg2)}
.pop .item.danger,.pop .item.danger .ic{color:var(--red)}
.pop hr{border:0;border-top:1px solid var(--line);margin:5px -5px}
.pop .head{padding:6px 10px 4px;font-size:11px;font-weight:600;color:var(--fg3);letter-spacing:.04em;text-transform:uppercase}

.toasts{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px}
.toast{display:flex;align-items:center;gap:10px;height:42px;padding:0 8px 0 14px;border-radius:12px;background:var(--fg);color:var(--inv);font-size:13.5px;font-weight:500;box-shadow:var(--shadow);animation:toastIn .5s var(--spring)}
.toast:not(:has(button)){padding-right:14px}
.toast.out{transition:opacity .2s,transform .2s;opacity:0;transform:translateY(8px) scale(.96)}
.toast button{height:28px;padding:0 10px;border:0;border-radius:8px;background:color-mix(in srgb,var(--inv) 16%,transparent);color:var(--inv);font-weight:600;font-size:13px;cursor:pointer}
.toast.err{background:var(--red);color:#fff}
@keyframes toastIn{from{opacity:0;transform:translateY(16px) scale(.9)}}

.scrim{position:fixed;inset:0;overscroll-behavior:contain;background:rgba(0,0,0,.42);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:grid;place-items:center;padding:24px;opacity:0;transition:opacity .22s}
.scrim.in{opacity:1}
.sheet{width:min(560px,100%);max-height:min(86vh,760px);overflow:auto;overscroll-behavior:contain;background:var(--card);border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);transform:translateY(18px) scale(.96);opacity:0;transition:transform .5s var(--spring),opacity .2s}
.scrim.in .sheet{transform:none;opacity:1}
.sheet>header{display:flex;align-items:center;gap:10px;padding:16px 16px 0 20px;font-weight:600;font-size:16px}
.sheet>.body{padding:16px 20px 20px}
.sheet>footer{display:flex;justify-content:flex-end;gap:8px;padding:14px 20px;border-top:1px solid var(--line);background:color-mix(in srgb,var(--sunk) 60%,transparent);border-radius:0 0 16px 16px;position:sticky;bottom:0}

.spin{width:16px;height:16px;border-radius:50%;border:2px solid color-mix(in srgb,currentColor 25%,transparent);border-top-color:currentColor;animation:spin .7s linear infinite}
@keyframes spin{to{transform:rotate(1turn)}}
/* 骨架：加载时先摆出内容的形状，比转圈更能看出马上会出现什么 */
.skel{display:block;flex:none;border-radius:6px;background:linear-gradient(100deg,var(--sunk) 40%,var(--line) 50%,var(--sunk) 60%) 0/300% 100%;animation:shimmer 1.4s infinite linear}
.skel.round{border-radius:50%}
@keyframes shimmer{to{background-position:-150% 0}}
.infotip{display:inline-grid;place-items:center;width:20px;height:20px;margin:0 2px;padding:0;border:0;border-radius:50%;background:none;color:var(--fg3);cursor:help;vertical-align:middle;transition:color .15s,background .15s}
.infotip:hover,.infotip:focus-visible{color:var(--fg);background:var(--sunk);outline:0}
.infotext{max-width:320px;padding:6px 8px;font-size:12.5px;line-height:1.65;color:var(--fg2);white-space:normal}
.infolink{display:flex;align-items:center;gap:6px;margin:8px -8px -6px;padding:8px;border-top:1px solid var(--line);color:var(--fg);font-weight:500;text-decoration:none;border-radius:0 0 8px 8px;transition:background .15s}
.infolink span{flex:1}.infolink:hover{background:var(--sunk)}
.clr{display:inline-flex;align-items:center;gap:4px;flex:none;height:26px;padding:0 8px;border:0;border-radius:7px;background:none;color:var(--fg3);font-size:12px;font-weight:500;cursor:pointer;
  transition:opacity .2s,transform .35s var(--spring),background .15s,color .15s}
.clr:hover{background:var(--sunk);color:var(--fg)}
.clr.off{opacity:0;transform:scale(.8);pointer-events:none;transition:opacity .15s,transform .2s ease}
.skrow{display:flex;align-items:center;gap:10px;height:38px;padding:0 10px}
@keyframes pop{from{transform:scale(.6);opacity:0}}
@keyframes rise{from{transform:translateY(10px);opacity:0}}
@keyframes shake{20%{transform:translateX(-6px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
.stagger>*{animation:rise .5s var(--ease) backwards}
.stagger>:nth-child(2){animation-delay:.04s}.stagger>:nth-child(3){animation-delay:.08s}.stagger>:nth-child(4){animation-delay:.12s}.stagger>:nth-child(5){animation-delay:.16s}.stagger>:nth-child(6){animation-delay:.2s}.stagger>:nth-child(n+7){animation-delay:.24s}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
`);

// ── 悬停提示：任何带 data-tip 的元素 ──────────────────────────────────────
function installTips(root) {
  const tip = h('div.tip');
  ui.layer.append(tip);
  let cur = null;
  const hide = () => { cur = null; tip.classList.remove('in'); };
  root.addEventListener('pointerover', (e) => {
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (!el || el === cur) return;
    cur = el;
    tip.textContent = el.dataset.tip;
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth, hh = tip.offsetHeight;
    const above = r.top > hh + 12;
    tip.style.left = clamp(r.left + r.width / 2 - w / 2, 6, innerWidth - w - 6) + 'px';
    tip.style.top = (above ? r.top - hh - 6 : r.bottom + 6) + 'px';
    tip.classList.add('in');
  });
  root.addEventListener('pointerout', (e) => { if (cur && !cur.contains(e.relatedTarget)) hide(); });
  root.addEventListener('pointerdown', hide, true);
}

function btn(label, opts = {}) {
  const b = h('button.btn' + (opts.kind ? '.' + opts.kind : '') + (opts.sm ? '.sm' : ''), { type: 'button', onclick: opts.onclick, disabled: opts.disabled },
    opts.icon && icon(opts.icon, opts.sm ? 14 : 16), label && h('span', label), opts.iconRight && icon(opts.iconRight, 16));
  if (opts.tip) b.dataset.tip = opts.tip;
  return b;
}
function ibtn(name, tip, onclick, size = 16) {
  return h('button.ibtn', { type: 'button', onclick, data: tip ? { tip } : {} , 'aria-label': tip }, icon(name, size));
}

/** 分段选择：滑块用弹簧曲线跟到当前项。options: [{value,label,icon,tip}] */
function segmented(options, value, onChange, { wide } = {}) {
  const thumb = h('div.thumb');
  const el = h('div.seg' + (wide ? '.wide' : ''), { role: 'group' }, thumb);
  const buttons = options.map((o) => {
    const b = h('button', { type: 'button', onclick: () => { if (value !== o.value) { set(o.value); onChange(o.value); } }, data: o.tip ? { tip: o.tip } : {} }, o.icon && icon(o.icon, 15), o.label);
    el.append(b);
    return b;
  });
  const place = () => {
    const i = options.findIndex((o) => o.value === value);
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    const b = buttons[i];
    if (!b || !b.offsetWidth) return;
    thumb.style.width = b.offsetWidth + 'px';
    thumb.style.transform = `translateX(${b.offsetLeft}px)`;
  };
  function set(v) { value = v; place(); }
  new ResizeObserver(place).observe(el);
  requestAnimationFrame(place);
  el.set = set;
  return el;
}

/** 浮层：贴着锚点弹出，点外面或 Esc 关闭。返回 close()。 */
function popover(anchor, content, { align = 'start', width, onClose } = {}) {
  const pop = h('div.pop', { style: width ? { width: width + 'px' } : null }, content);
  ui.layer.append(pop);
  const place = () => {
    const r = anchor.getBoundingClientRect();
    const w = pop.offsetWidth, hh = pop.offsetHeight;
    const below = r.bottom + hh + 8 < innerHeight || r.top < hh + 8;
    pop.style.left = clamp(align === 'end' ? r.right - w : align === 'center' ? r.left + r.width / 2 - w / 2 : r.left, 8, innerWidth - w - 8) + 'px';
    pop.style.top = (below ? r.bottom + 6 : r.top - hh - 6) + 'px';
    pop.style.transformOrigin = `${align === 'end' ? 'right' : 'left'} ${below ? 'top' : 'bottom'}`;
  };
  place();
  requestAnimationFrame(() => pop.classList.add('in'));
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    pop.classList.remove('in');
    document.removeEventListener('pointerdown', onDown, true);
    document.removeEventListener('keydown', onKey, true);
    removeEventListener('resize', close);
    setTimeout(() => pop.remove(), 160);
    onClose && onClose();
  };
  const onDown = (e) => { const path = e.composedPath(); if (!path.includes(pop) && !path.includes(anchor)) close(); };
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  setTimeout(() => {
    document.addEventListener('pointerdown', onDown, true);
    document.addEventListener('keydown', onKey, true);
    addEventListener('resize', close);
  });
  pop.close = close;
  pop.replace = place;
  return pop;
}
/**
 * 一键清空的小按钮：有内容才出现（淡入 + 回弹），清空后给一个可以撤销的提示。
 * what：提示里说清空了什么；read() 取当前值，write(v) 写回（清空时写 empty，撤销时写原值）。
 */
function clearBtn(what, { read, write, empty = '' }) {
  const el = h('button.clr.off', { type: 'button', tabIndex: -1, title: t('clearAll') + ' ' + what, onpointerdown: (e) => e.preventDefault() }, icon('x', 12), t('clearAll'));
  el.addEventListener('click', () => {
    const before = read();
    write(typeof empty === 'function' ? empty() : empty);
    toast(t('cleared', { n: what }), { action: t('undo'), onAction: () => write(before) });
  });
  return { el, show(on) { el.classList.toggle('off', !on); el.tabIndex = on ? 0 : -1; } };
}

/** 骨架块：宽、高（数字是 px，也可以是 CSS 长度）；radius 传 true 是圆形，传数字是圆角。 */
function skel(w, hgt, radius) {
  const v = (x) => (typeof x === 'number' ? x + 'px' : x);
  const el = h('span.skel' + (radius === true ? '.round' : ''), { style: { width: v(w), height: v(hgt) } });
  if (typeof radius === 'number') el.style.borderRadius = radius + 'px';
  return el;
}

/**
 * 悬停面板：鼠标停在 anchor 上就贴着它弹出，移开就收。build() 每次现算内容，返回 null 不弹。
 * 鼠标可以从 anchor 挪到面板上（中间那道缝留了一小段宽限期），停在面板上它就不收，方便细看、选文字。
 */
function hoverPanel(anchor, build) {
  let pop = null, timer = 0;
  const later = () => { clearTimeout(timer); timer = setTimeout(close, 180); };
  const close = () => { clearTimeout(timer); if (!pop) return; const p = pop; pop = null; p.classList.remove('in'); setTimeout(() => p.remove(), 160); };
  const open = () => {
    const content = build();
    if (!content || !anchor.isConnected) return;
    pop = h('div.pop', content);
    pop.addEventListener('pointerenter', () => clearTimeout(timer));
    pop.addEventListener('pointerleave', later);
    ui.layer.append(pop);
    // 对准文字本身：触发区常常是撑满一行的格子（文字后面一大段空白），按它的中心放会离文字很远
    const rg = document.createRange();
    rg.selectNodeContents(anchor);
    const tr = rg.getBoundingClientRect();
    const r = tr.width ? tr : anchor.getBoundingClientRect(), w = pop.offsetWidth, hh = pop.offsetHeight;
    const above = r.top > hh + 12;
    pop.style.left = clamp(r.left + r.width / 2 - w / 2, 8, innerWidth - w - 8) + 'px';
    pop.style.top = (above ? r.top - hh - 8 : r.bottom + 8) + 'px';
    pop.style.transformOrigin = `center ${above ? 'bottom' : 'top'}`;
    requestAnimationFrame(() => pop && pop.classList.add('in'));
  };
  // 触屏没有悬停：点一下开、再点一下或点别处收（按悬停的写法，按下就收、抬手又离开，面板一闪就没）
  const outside = (e) => { if (!pop || e.composedPath().includes(pop) || e.composedPath().includes(anchor)) return; close(); document.removeEventListener('pointerdown', outside, true); };
  anchor.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; clearTimeout(timer); if (!pop) timer = setTimeout(open, 120); });
  anchor.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') later(); });
  anchor.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch') { close(); return; }
    clearTimeout(timer);
    document.removeEventListener('pointerdown', outside, true);
    if (pop) { close(); return; }
    open();
    document.addEventListener('pointerdown', outside, true);
  });
  // 键盘：Tab 到触发点上也能看
  anchor.addEventListener('focus', () => { clearTimeout(timer); if (!pop) open(); });
  anchor.addEventListener('blur', later);
}

/** 标题旁的 ⓘ：悬停或 Tab 聚焦时弹出说明文字。 */
/** link = { label, href }：卡片底部再放一个新开页签的链接（卡片鼠标能移进去，点得到）。 */
function infoTip(text, link = null) {
  const el = h('button.infotip', { type: 'button', 'aria-label': text, onclick: (e) => e.preventDefault() }, icon('info', 14));
  hoverPanel(el, () => h('div.infotext', text, link && h('a.infolink', { href: link.href, target: '_blank', rel: 'noopener' }, h('span', link.label), icon('external', 13))));
  return el;
}

/** 菜单：items = [{icon,label,onclick,danger} | '-' | {head}] */
function menu(anchor, items, opts) {
  const box = h('div');
  const pop = popover(anchor, box, { align: 'end', ...opts });
  for (const it of items) {
    if (!it) continue;
    if (it === '-') box.append(h('hr'));
    else if (it.head) box.append(h('div.head', it.head));
    else box.append(h('button.item' + (it.danger ? '.danger' : ''), { type: 'button', onclick: () => { pop.close(); it.onclick(); } }, it.icon && icon(it.icon), h('span.grow', it.label), it.right));
  }
  pop.replace();
  return pop;
}

function toast(message, { action, onAction, error, ms = 3200 } = {}) {
  let box = ui.layer.querySelector('.toasts');
  if (!box) ui.layer.append((box = h('div.toasts')));
  const el = h('div.toast' + (error ? '.err' : ''), error ? icon('warn') : null, h('span', message), action && h('button', { onclick: () => { onAction(); bye(); } }, action));
  box.append(el);
  const bye = () => { el.classList.add('out'); setTimeout(() => el.remove(), 220); };
  setTimeout(bye, action ? ms + 2500 : ms);
  return bye;
}

/** 居中弹层。build(close) 返回 {title, body, footer}。 */
// 弹层打开期间锁住页面滚动：否则在弹层里滚到头，滚动会传给背后的页面（可叠多层，计数）
let scrollLocks = 0, savedOverflow = '';
function lockScroll() { if (!scrollLocks++) { savedOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; } }
function unlockScroll() { if (scrollLocks && !--scrollLocks) document.documentElement.style.overflow = savedOverflow; }
function sheet(build, { width, onClose } = {}) {
  const scrim = h('div.scrim');
  let closed = false;
  const close = () => { if (closed) return; closed = true; scrim.classList.remove('in'); document.removeEventListener('keydown', onKey, true); unlockScroll(); onClose && onClose(); setTimeout(() => scrim.remove(), 240); };
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const parts = build(close);
  const box = h('div.sheet', { style: width ? { width: `min(${width}px,100%)` } : null },
    parts.title && h('header', h('span.grow', parts.title), ibtn('x', t('close'), close)),
    h('div.body', parts.body), parts.footer && h('footer', parts.footer));
  scrim.append(box);
  scrim.addEventListener('pointerdown', (e) => { if (e.target === scrim) close(); });
  document.addEventListener('keydown', onKey, true);
  ui.layer.append(scrim);
  lockScroll();
  requestAnimationFrame(() => scrim.classList.add('in'));
  return close;
}

/** 数字变化时做一个上下翻动。 */
function ticker(el, text) {
  if (el.textContent === text) return;
  el.textContent = text;
  if (!reducedMotion()) el.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
}

// ── 40-markdown.js ──────────────────────────────────────────────
// 简介编辑器：所见即所得的 Markdown 编辑。内核是开源的 Milkdown（ProseMirror + remark），
// 由 build.mjs 用 esbuild 打进脚本（全局 MK，见 vendor/milkdown.js）。
// 输入规则：打 `## `、`> `、`- `、`**字**` 当场变样式。
// 回车 = 新段落（Markdown 里空一行）；Shift+回车 = 段内换行，输出成行尾两个空格——站点只认这种换行。

const SLOT_RE = /\{([^{}\n]{1,24})\}/g;

/**
 * 占位符 P（如 {角色}）被改成了 X，取出这次真正输入的部分：去掉和 P 相同的开头与结尾。
 * 手机上点进填空后，系统会把光标重新落到手指点的位置（常在 {…} 中间），输入就插进占位符里，
 * 得到 {角cvawd色}；按「还没改过的占位符整格作废」的规则，这里还原出 cvawd。
 */
function slotEdit(P, X) {
  let a = 0;
  while (a < P.length && a < X.length && P[a] === X[a]) a++;
  let b = 0;
  while (b < P.length - a && b < X.length - a && P[P.length - 1 - b] === X[X.length - 1 - b]) b++;
  return X.slice(a, X.length - b);
}

const md = {
  slots: (text) => [...String(text || '').matchAll(SLOT_RE)].map((m) => m[1]),
  /**
   * 编辑器吐出的 Markdown 收个尾：裸链接别包尖括号（站点按原文显示链接），去掉末尾空行；
   * 单独成行的 `<br />` 删掉（代码块里的不动）——那是空段落被导出的样子（编辑器已关掉这条规则，这里兜底旧草稿）。
   * 站点把它原样显示成「<br />」：用户 2026-11-24 发出的评论末尾就带着一行，标题后面编辑器自动补的空段落导出来的。
   */
  tidy: (text) => {
    let fence = false;
    const lines = String(text || '').replace(/<(https?:\/\/[^\s<>]+)>/g, '$1').split('\n').filter((ln) => {
      if (/^\s*(```|~~~)/.test(ln)) fence = !fence;
      return fence || !/^\s*<br\s*\/?>\s*$/i.test(ln);
    });
    // 删掉 `<br />` 后留下的连续空行收成一个（代码块里的空行不动）
    fence = false;
    return lines.filter((ln, i) => { if (/^\s*(```|~~~)/.test(ln)) fence = !fence; return fence || ln.trim() || (i > 0 && lines[i - 1].trim()); }).join('\n').trimEnd();
  },
};

STYLE.push(`
.md{border:1px solid var(--line2);border-radius:12px;background:var(--card);transition:border-color .15s,box-shadow .15s}
.md:focus-within{border-color:var(--fg);box-shadow:0 0 0 3px color-mix(in srgb,var(--fg) 9%,transparent)}
.md{display:flex;flex-direction:column}
.md-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;min-height:30px;padding:0 10px 8px;margin-top:-10px}
.md-foot .count{font-size:12px;color:var(--fg3)}
.mdfmt{margin-right:auto;display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 8px 0 6px;margin-left:-6px;border:0;border-radius:6px;background:none;color:var(--fg3);font:inherit;font-size:12px;cursor:pointer;transition:color .15s,background .15s}
.mdfmt:hover{color:var(--fg);background:var(--sunk)}
.md-doc{cursor:text}
.md-doc .ProseMirror{position:relative;outline:0;min-height:240px;padding:14px 18px 18px;font-size:15px;line-height:1.7;word-wrap:break-word;white-space:pre-wrap;white-space:break-spaces;font-variant-ligatures:none}
.md-doc .ProseMirror>:first-child{margin-top:0}
.md-doc .ProseMirror pre{white-space:pre-wrap}
.md-doc .ProseMirror li{position:relative}
.md-doc .ProseMirror li>p{margin:0}
.md-doc .ProseMirror-hideselection *::selection{background:transparent}
.md-doc .ProseMirror-selectednode{outline:2px solid var(--blue);outline-offset:2px}
.md-doc img.ProseMirror-separator{display:inline!important;border:none!important;margin:0!important}
.md-doc .ProseMirror .ph::before{content:attr(data-ph);float:left;height:0;pointer-events:none;color:var(--fg3)}
.prose p{margin:.45em 0}.prose h1,.prose h2,.prose h3,.prose h4,.prose h5,.prose h6{margin:.7em 0 .3em;line-height:1.3;letter-spacing:-.02em}
.prose h1{font-size:1.6em}.prose h2{font-size:1.35em}.prose h3{font-size:1.15em}.prose h4,.prose h5,.prose h6{font-size:1em}
.prose ul,.prose ol{margin:.45em 0;padding-left:1.4em}.prose li{margin:.15em 0}
.prose blockquote{margin:.5em 0;padding:.1em 0 .1em 14px;border-left:3px solid var(--line2);color:var(--fg2)}
.prose hr{border:0;border-top:1px solid var(--line2);margin:1em 0}
.prose code{font:.88em "Geist Mono",ui-monospace,Menlo,monospace;background:var(--sunk);border:1px solid var(--line);border-radius:5px;padding:.1em .35em}
.prose pre{margin:.5em 0;padding:12px 14px;background:var(--sunk);border:1px solid var(--line);border-radius:10px;overflow:auto}
.prose pre code{background:none;border:0;padding:0}
.prose img{max-width:100%;max-height:420px;border-radius:10px;display:block;margin:.4em 0;border:1px solid var(--line)}
.prose a{color:var(--blue);text-decoration:none}.prose a:hover{text-decoration:underline}
.prose table{border-collapse:collapse;margin:.5em 0}.prose th,.prose td{border:1px solid var(--line2);padding:4px 10px}
.slot-edit{border-radius:5px;background:color-mix(in srgb,var(--amber) 16%,transparent);box-shadow:0 0 0 1.5px var(--amber);color:var(--fg)}
.slot-edit.empty{display:inline-block;min-width:1.6em;height:1.25em;vertical-align:-.25em;margin:0 1px}
.slot-tip{position:fixed;padding:3px 8px;border-radius:6px;background:var(--amber);color:#fff;font-size:12px;font-weight:600;white-space:nowrap;pointer-events:none!important;opacity:0;transform:translateY(4px) scale(.92);transition:opacity .14s,transform .3s var(--spring)}
.slot-tip::after{content:"";position:absolute;left:50%;bottom:-4px;width:8px;height:8px;margin-left:-4px;background:inherit;transform:rotate(45deg);border-radius:1px}
.slot-tip.in{opacity:1;transform:none}
.slot{padding:0 3px;border-radius:5px;outline:1px dashed color-mix(in srgb,var(--violet) 60%,transparent);background:color-mix(in srgb,var(--violet) 10%,transparent);color:var(--violet)}
.md-doc .mention{color:var(--blue);font-weight:500;border-radius:4px;transition:background .15s}
/* 站内链接：前面一个类型小图标；正在换作品名时网址闪一闪 */
.md-doc .lk-ic{display:inline-flex;vertical-align:-2px;margin:0 3px 0 1px;color:var(--blue);user-select:none}
.md-doc .lk-wait{color:var(--fg3)!important;background:linear-gradient(90deg,transparent 0,color-mix(in srgb,var(--blue) 18%,transparent) 50%,transparent 100%) 0 0/200% 100%;animation:lkwait 1.1s linear infinite;border-radius:4px}
@keyframes lkwait{from{background-position:150% 0}to{background-position:-50% 0}}
.md-doc .mention:hover{background:color-mix(in srgb,var(--blue) 10%,transparent)}
.md-doc .mention-chip{color:var(--blue);font-weight:500;border-radius:4px;padding:0 1px;cursor:default;user-select:none}
.md-doc .mention-raw{font-size:0;letter-spacing:0}
.mbox{min-width:220px}
.smk-tip{padding:0 12px 8px;font-size:11.5px;color:var(--fg3);max-width:240px}
.keep .md-doc .ProseMirror{min-height:110px;font-size:14px}
.mstate{display:flex;align-items:center;gap:8px;height:34px;padding:0 10px;font-size:13px;color:var(--fg3)}
.mlist{transition:opacity .15s}.mlist.stale{opacity:.5}
.who{display:flex;align-items:center;gap:10px}
.who .av{width:24px;height:24px;border-radius:50%;background:var(--sunk) center/cover;display:grid;place-items:center;font-size:11px;font-weight:600;color:var(--fg2);flex:none}
.who small{color:var(--fg3);font-size:12px}
`);

/** 填空位的常驻提示：挂在编辑区上方，写着这里原来要填什么。标题和简介共用这套样子。 */
function slotTip() {
  const el = h('div.slot-tip');
  let shown = false;
  return {
    show(rect, label) {
      if (!el.isConnected) ui.layer.append(el);
      if (el.textContent !== label) el.textContent = label;
      const w = el.offsetWidth, hh = el.offsetHeight;
      el.style.left = clamp((rect.left + rect.right) / 2 - w / 2, 6, innerWidth - w - 6) + 'px';
      el.style.top = Math.max(6, rect.top - hh - 8) + 'px';
      if (!shown) { shown = true; requestAnimationFrame(() => el.classList.add('in')); }
    },
    hide() { shown = false; el.classList.remove('in'); },
    remove() { el.remove(); },
  };
}

/** 选中文字后浮出的「设为填空」：先是一个按钮，点了变成起名输入框，回车把选中的字换成 {名字}。
 *  anchor 只需要 getBoundingClientRect；按钮不抢焦点，选区保持不动。 */
function slotMakerPop(anchor, picked, guess, onApply, onClose) {
  const box = h('div');
  const pop = popover(anchor, box, { onClose });
  const ask = () => {
    pop.asking = true;
    const input = h('input', { value: guess || picked.trim(), placeholder: t('slotName'), maxLength: 24, onkeydown: (e) => {
      if (e.key !== 'Enter' || e.isComposing || !input.value.trim()) return;
      e.preventDefault();
      const name = input.value.trim().replace(/[{}]/g, '');
      pop.close();
      onApply(name);
    } });
    clear(box).append(h('div.field', { style: { border: 0, boxShadow: 'none', width: '240px' } }, icon('sparkle'), input), h('div.smk-tip', t('slotNameTip')));
    pop.replace();
    setTimeout(() => { input.focus(); input.select(); }, 30);
  };
  box.append(h('button.item', { type: 'button', onpointerdown: (e) => e.preventDefault(), onclick: ask }, icon('sparkle'), h('span.grow', t('makeSlot')), h('span.kbd', '↵')));
  pop.ask = ask;
  return pop;
}
/** 原生输入框里某个字符位置的屏幕坐标（量同字体的隐藏文字宽度）。 */
function inputCaretRect(input, pos) {
  const cs = getComputedStyle(input);
  const span = h('span', { style: { position: 'absolute', visibility: 'hidden', whiteSpace: 'pre', font: cs.font, letterSpacing: cs.letterSpacing } }, input.value.slice(0, pos));
  ui.layer.append(span);
  const w = span.offsetWidth;
  span.remove();
  const r = input.getBoundingClientRect();
  const x = r.left + parseFloat(cs.paddingLeft) + w - input.scrollLeft;
  return { left: x, right: x + 1, top: r.top, bottom: r.bottom, width: 1, height: r.height };
}
const okSlotText = (s) => !!s.trim() && s.length <= 24 && !/[{}\n]/.test(s);

/** 文档里已经输完的 @用户名（光标还贴在末尾、正在输入的那个不算；代码里的不算）。 */
const MENTION_RE = /(?<![\w@/.])@([A-Za-z0-9_.-]{2,40})/g;
function findMentions(state, withCaret = false) {
  const out = [];
  const { empty, from: caret } = state.selection;
  state.doc.descendants((node, pos, parent) => {
    if (!node.isText || (parent && parent.type.spec.code) || node.marks.some((m) => m.type.name === 'inlineCode' || m.type.name === 'link')) return;
    for (const m of node.text.matchAll(MENTION_RE)) {
      const name = m[1].replace(/[.-]+$/, '');
      const from = pos + m.index, to = from + 1 + name.length;
      if (!withCaret && empty && caret === to) continue;
      out.push({ from, to, name });
    }
  });
  return out;
}
// @用户名 显示成昵称：昵称和站内链接的作品名共用一份缓存（键是个人页网址，走同一个轻量接口）
const profileHref = (name) => location.origin + '/profile/' + name;
function mentionNick(name) { const e = linkTitles.get(profileHref(name)); return e && e.state === 'ok' ? e.title : null; }
/** 显示成昵称的 @提及：原文还是 @用户名（站点只认这个），编辑区里藏起来、前面放一个昵称块，整块进退、整块删。 */
const findChips = (state) => findMentions(state, true).filter((m) => mentionNick(m.name));

/** 在文档里找所有 {填空}，返回 [{from,to}]（ProseMirror 位置）。 */
function findSlots(doc) {
  const out = [];
  doc.descendants((node, pos) => {
    if (!node.isText) return;
    for (const m of node.text.matchAll(SLOT_RE)) out.push({ from: pos + m.index, to: pos + m.index + m[0].length });
  });
  return out;
}

// ── 链接 ──
// 站内链接（视频 / 图片 / 用户 / 播放列表 / 论坛帖）用站点的轻量接口换成作品名，和 App 里正文的显示一致。
// 主站和 AI 站的链接都认：/light/* 接口不分站点（X-Site 填哪个站都能取到另一个站的作品名，实测）。
const IWARA_LINK_RE = /^https?:\/\/(?:www\.)?iwara\.(?:tv|ai)\/(video|image|profile|playlist|forum)\/([^/\s?#]+)(?:\/([^/\s?#]+))?/i;
const LINK_TYPE_ICON = { video: 'film', image: 'picture', profile: 'user', playlist: 'list', forum: 'chat' };
function iwaraLink(href) {
  const m = String(href || '').match(IWARA_LINK_RE);
  if (!m) return null;
  const type = m[1].toLowerCase();
  const id = type === 'forum' ? m[3] : m[2];
  return id ? { type, id } : null;
}
/** href → { state: 'loading' | 'ok' | 'fail', title } */
const linkTitles = new Map();
function fetchLinkTitle(href, done) {
  const info = iwaraLink(href);
  if (!info) return;
  const hit = linkTitles.get(href);
  if (hit) { if (hit.state !== 'loading') done(hit); else (hit.waiters || (hit.waiters = [])).push(done); return; }
  const entry = { state: 'loading', waiters: [done] };
  linkTitles.set(href, entry);
  api.call(`/light/${info.type}/${encodeURIComponent(info.id)}`, { auth: false })
    .then((d) => { const title = String((info.type === 'profile' ? d && d.name : d && d.title) || '').replace(/[[\]()]/g, '').trim(); Object.assign(entry, title ? { state: 'ok', title } : { state: 'fail' }); })
    .catch(() => { entry.state = 'fail'; })
    .finally(() => { const ws = entry.waiters || []; entry.waiters = null; ws.forEach((fn) => fn(entry)); });
}
/** 文档里所有链接段（同一 href 相邻的文本合成一段）。 */
function findLinks(doc) {
  const out = [];
  doc.descendants((node, pos) => {
    if (!node.isText) return;
    const mk = node.marks.find((m) => m.type.name === 'link');
    if (!mk) return;
    const last = out[out.length - 1];
    if (last && last.to === pos && last.href === mk.attrs.href) { last.to += node.nodeSize; last.text += node.text; }
    else out.push({ from: pos, to: pos + node.nodeSize, href: mk.attrs.href, text: node.text });
  });
  return out;
}
/** 链接（转换出来的、或者光标停在它末尾接着打字）后面紧挨着文字/数字时，补一个空格，不然看着像连成了一个词。标点不补。 */
const WORDY = /^[\p{L}\p{N}]/u;
function spaceAfter(tr, end) {
  const $e = tr.doc.resolve(end);
  const next = $e.parent.textBetween($e.parentOffset, Math.min($e.parentOffset + 1, $e.parent.content.size), null, '\ufffc');
  if (WORDY.test(next)) tr.insert(end, tr.doc.type.schema.text(' '));
}
const MD_LINK_RE = /\[([^[\]\n]+)\]\(((?:https?:\/\/|\/)[^\s()]+)\)/g;
const BARE_URL_RE = /(^|[^\w(\[/"'=])(https?:\/\/[^\s<>()[\]]+)/g;

/** slotMaker：传 { guess(text) } 时，选中一小段文字会浮出「设为填空」（模板编辑用）。 */
/** help：传了就在左下角放「格式」入口，点开站点官方的格式说明（帮助窗口的格式页）。 */
/** onSlot：填空状态（进入 / 离开 / 内容变化）可能变了时调用，手机上的填空条靠它刷新。 */
/**
 * slots：认不认 `{名字}` 填空（发布页 / 模板要；站点上的评论、发帖框不要，那里的花括号就是普通文字）。
 * scrollMargin：光标滚进视口时上下各让出多少（工作台有吸顶头和吸底步骤栏；站点页面只有顶栏）。
 * limit：字数一直显示成「已输入 / 上限」（站点上有上限提示的输入框要；默认只在有字时显示字数）。快到上限变琥珀、超出变红。
 */
function mdEditor({ value = '', placeholder = '', maxLength = 50000, onChange, slotMaker = null, clearLabel = null, help = false, onSlot = null, slots = true, scrollMargin = { top: 84, bottom: 112 }, limit = false }) {
  const slotsOf = (doc) => (slots ? findSlots(doc) : []);
  let ed = null, view = null, destroyed = false, current = md.tidy(value), mentionPop = null;
  let quiet = false; // set() 整篇替换时不做链接转换：打开已有简介不该被改写
  const fresh = new Set(); // 这次编辑里新写进来的站内链接：只有它们会换成作品名
  const queue = [];
  const run = (fn) => (view ? fn(view) : queue.push(fn));

  const mount = h('div.md-doc');
  const count = h('span.count.mono');
  // 一键清空（发布页的简介用）：有内容才出现，撤销写回原文
  const clr = clearLabel && clearBtn(clearLabel, { read: () => api.value, write: (v) => { api.set(v); api.focus(); } });
  const emit = (text) => {
    text = md.tidy(text);
    if (clr) clr.show(!!text.trim());
    const n = text.length;
    count.textContent = limit ? `${n.toLocaleString()} / ${maxLength.toLocaleString()}` : n ? String(n) : '';
    count.style.color = n > maxLength ? 'var(--red)' : limit && n >= maxLength * 0.9 ? 'var(--amber)' : '';
    count.classList.toggle('near', n >= maxLength * 0.9); // 评论输入框只在快到上限时显示字数（99-composer.js）
    if (text === current) return;
    current = text;
    onChange && onChange(text);
  };
  emit(current);

  // 不放格式工具栏：Markdown 照打就会变样式（见文件头），按钮只会让简介越写越花
  const fmtBtn = help && h('button.mdfmt', { type: 'button', onpointerdown: (e) => e.preventDefault(), onclick: () => showHelp({ at: 'format', onClose: () => api.focus() }) }, icon('help', 13), h('span', t('mdFormat')));
  const foot = h('div.md-foot', fmtBtn, count, clr && clr.el);
  const el = h('div.md', mount, foot);
  // 点编辑区下方空白处：光标放到末尾
  mount.addEventListener('pointerdown', (e) => { if (e.target === mount) { e.preventDefault(); api.focus(); } });

  /** 整块删除的单位：昵称块，和文字不是网址本身的站内链接（作品名、或者 `[视频1](…)` 里自己写的字）。 */
  const atoms = (state) => [...findChips(state), ...findLinks(state.doc).filter((l) => l.text !== l.href && iwaraLink(l.href))];
  // ── @ 联想：光标前是 @xxx 就查用户，浮层贴着光标 ──
  const caretAnchor = (v) => ({
    getBoundingClientRect() { const c = v.coordsAtPos(v.state.selection.from); return { left: c.left, right: c.left + 1, top: c.top, bottom: c.bottom, width: 1, height: c.bottom - c.top }; },
  });
  const mentionQuery = (v) => {
    const { $from, empty } = v.state.selection;
    if (!empty || $from.parent.type.spec.code) return null;
    const before = $from.parent.textBetween(0, $from.parentOffset, null, '￼');
    const m = before.match(/(?:^|[^\w@/.])@([\w.-]{1,30})$/);
    return m ? m[1] : null;
  };
  // 浮层一出现就挂着：先显示「搜索用户」转圈，请求回来再换成结果；同一个查询不重复发。
  let mention = null; // { q, users, cur, loading, box, pop, v }
  function closeMention() { if (mentionPop) { const p = mentionPop; mentionPop = null; mention = null; p.close(); } }
  function pickMention(u) {
    const v = mention && mention.v;
    if (!v) return;
    const query = mentionQuery(v);
    if (query == null) return closeMention();
    const to = v.state.selection.from;
    closeMention();
    linkTitles.set(profileHref(u.username), { state: 'ok', title: String(u.name || u.username).replace(/[[\]()]/g, '').trim() || u.username });
    v.dispatch(v.state.tr.insertText('@' + u.username + ' ', to - query.length - 1, to));
    v.focus();
  }
  function drawMention() {
    const m = mention;
    if (!m) return;
    const rows = m.users.slice(0, 7).map((u, i) => h('button.item' + (i === m.cur ? '.cur' : ''), { type: 'button', onpointerdown: (e) => { e.preventDefault(); pickMention(u); } },
      h('div.who', h('div.av', { style: thumbUrl.avatar(u) ? { backgroundImage: `url(${thumbUrl.avatar(u)})` } : null }, thumbUrl.avatar(u) ? '' : u.name.slice(0, 1).toUpperCase()), h('span', u.name), h('small', '@' + u.username))));
    clear(m.box);
    add(m.box, [
      // 第一次查、手里还没有结果：摆三行用户的骨架（头像 + 名字 + @id）
      m.loading && !rows.length && h('div', { 'aria-label': t('searchingUsers') }, [96, 72, 84].map((w) => h('div.skrow', skel(24, 24, true), skel(w, 10), skel(w * 0.6, 8)))),
      !m.loading && !rows.length && h('div.mstate', t('noResult')),
      h('div.mlist' + (m.loading && rows.length ? '.stale' : ''), rows),
    ]);
    m.pop.replace();
  }
  function showMention(v, q) {
    if (!mention) {
      const box = h('div.mbox');
      mention = { q: null, users: [], cur: 0, loading: false, box, v };
      mentionPop = mention.pop = popover(caretAnchor(v), box, { onClose: () => { mentionPop = null; mention = null; } });
      mentionPop.onKey = (e) => {
        const m = mention;
        if (!m || !m.users.length) return false;
        const n = Math.min(7, m.users.length);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { m.cur = (m.cur + (e.key === 'ArrowDown' ? 1 : -1) + n) % n; drawMention(); return true; }
        if (e.key === 'Enter' || e.key === 'Tab') { pickMention(m.users[m.cur]); return true; }
        return false; // Esc 由浮层自己关
      };
    }
    mention.v = v;
    if (mention.q === q) { mention.pop.replace(); return; }
    mention.q = q;
    mention.loading = true;
    drawMention();
    lookup(q);
  }
  const lookup = debounce(async (q) => {
    const users = (await svc.searchUsers(q)).filter((u) => u.status !== 'banned');
    if (destroyed || !mention || mention.q !== q) return; // 期间又改了查询：作废
    const ql = q.toLowerCase();
    const rank = (u) => (u.username.toLowerCase() === ql ? 0 : u.username.toLowerCase().startsWith(ql) || u.name.toLowerCase().startsWith(ql) ? 1 : 2);
    users.sort((a, b) => rank(a) - rank(b));
    Object.assign(mention, { users, cur: 0, loading: false });
    drawMention();
  }, 260);

  // ── 链接转换 ──
  // 打出 `[文字](网址)`（打完右括号那一刻）→ 变成链接；打出裸网址、后面接着打了空格或别的字 → 变成链接。
  // 链接文字就是网址本身的站内链接 → 换成作品名（只换这次新写进来的，旧简介不动）。
  function convertLinks(trs, oldState, state) {
    if (quiet || !trs.some((tr) => tr.docChanged) || trs.some((tr) => tr.getMeta('iwe-link'))) return null;
    const ranges = [];
    trs.forEach((tr, i) => {
      tr.steps.forEach((step, j) => step.getMap().forEach((a, b, from, to) => {
        let f = from, e = to;
        for (let k = j + 1; k < tr.steps.length; k++) { f = tr.steps[k].getMap().map(f, -1); e = tr.steps[k].getMap().map(e, 1); }
        for (let k = i + 1; k < trs.length; k++) { f = trs[k].mapping.map(f, -1); e = trs[k].mapping.map(e, 1); }
        ranges.push([f, e]);
      }));
    });
    const size = state.doc.content.size, head = state.selection.head;
    const linkType = state.schema.marks.link;
    const edits = [];
    const seen = new Set();
    for (const [f, e] of ranges) {
      state.doc.nodesBetween(Math.max(0, Math.min(f, size)), Math.max(0, Math.min(e, size)), (node, pos) => {
        if (!node.isTextblock) return true;
        if (node.type.spec.code || seen.has(pos)) return false;
        seen.add(pos);
        const end = pos + 1 + node.content.size;
        node.forEach((child, offset) => {
          if (!child.isText) return;
          const at = pos + 1 + offset;
          const mk = child.marks.find((m) => m.type === linkType);
          if (mk) { if (child.text === mk.attrs.href && iwaraLink(mk.attrs.href)) fresh.add(mk.attrs.href); return; }
          if (child.marks.some((m) => m.type.name === 'inlineCode')) return;
          const taken = [];
          for (const m of child.text.matchAll(MD_LINK_RE)) {
            if (m.index > 0 && child.text[m.index - 1] === '!') continue; // 图片语法留给编辑器自己
            taken.push([m.index, m.index + m[0].length]);
            edits.push({ from: at + m.index, to: at + m.index + m[0].length, text: m[1], href: m[2], marks: child.marks });
          }
          for (const m of child.text.matchAll(BARE_URL_RE)) {
            const s0 = m.index + m[1].length;
            const rawEnd = s0 + m[2].length;
            // 网址后面接了空白才算打完；停在段尾时，要等光标离开它
            if (rawEnd < child.text.length ? !/\s/.test(child.text[rawEnd]) : at + rawEnd === end ? head === at + rawEnd : true) continue;
            const url = m[2].replace(/[.,;:!?。，；：！？、」』）]+$/, '');
            const e0 = s0 + url.length;
            if (taken.some(([a, b]) => s0 < b && e0 > a)) continue;
            edits.push({ from: at + s0, to: at + e0, text: url, href: url, marks: child.marks });
          }
        });
        return false;
      });
    }
    if (!edits.length) return null;
    const tr = state.tr.setMeta('iwe-link', true);
    edits.sort((a, b) => b.from - a.from);
    for (const x of edits) {
      tr.replaceWith(x.from, x.to, state.schema.text(x.text, linkType.create({ href: x.href }).addToSet(x.marks)));
      spaceAfter(tr, x.from + x.text.length);
      if (x.text === x.href && iwaraLink(x.href)) fresh.add(x.href);
    }
    tr.setStoredMarks(tr.selection.$from.marks().filter((m) => m.type !== linkType)); // 接着打的字不算进链接
    return tr;
  }
  /** 新写进来的站内链接去要作品名；回来后把「文字 = 网址」的那几段换成作品名。 */
  function resolveTitles(v) {
    for (const href of fresh) {
      fetchLinkTitle(href, (res) => {
        if (destroyed || !view || res.state !== 'ok') { fresh.delete(href); if (view && !destroyed) view.dispatch(view.state.tr.setMeta('iwe-link', true)); return; }
        const st = view.state;
        const hits = findLinks(st.doc).filter((l) => l.href === href && l.text === href).sort((a, b) => b.from - a.from);
        fresh.delete(href);
        const tr = st.tr.setMeta('iwe-link', true);
        for (const l of hits) {
          const marks = st.doc.resolve(l.from + 1).marks();
          tr.replaceWith(l.from, l.to, st.schema.text(res.title, marks.length ? marks : [st.schema.marks.link.create({ href })]));
          spaceAfter(tr, l.from + res.title.length);
        }
        view.dispatch(tr);
      });
    }
  }

  // ── 选中文字 → 设为填空（只在模板编辑里开）──
  let makerPop = null, makerKey = '';
  function updateMaker(v) {
    if (!slotMaker || (makerPop && makerPop.asking)) return;
    const { from, to, empty, $from, $to } = v.state.selection;
    const text = empty ? '' : v.state.doc.textBetween(from, to, '\n');
    const ok = !empty && v.hasFocus() && $from.sameParent($to) && okSlotText(text);
    const key = ok ? from + ':' + to : '';
    if (key === makerKey) return;
    makerKey = key;
    if (makerPop) { const p = makerPop; makerPop = null; p.close(); }
    if (!ok) return;
    const anchor = { getBoundingClientRect() { const a = v.coordsAtPos(from), b = v.coordsAtPos(to); return { left: a.left, right: b.right, top: Math.min(a.top, b.top), bottom: Math.max(a.bottom, b.bottom), width: b.right - a.left, height: b.bottom - a.top }; } };
    const pop = slotMakerPop(anchor, text, slotMaker.guess && slotMaker.guess(text), (name) => { v.dispatch(v.state.tr.insertText(`{${name}}`, from, to)); v.focus(); }, () => { if (makerPop === pop) { makerPop = null; makerKey = ''; } });
    makerPop = pop;
  }

  // ── 填空位 ──
  // 点一下 / Tab 跳到填空位：这段变成橙色编辑区（选中原文，直接打字替换），上方一直挂着原来要填什么。
  // 回车、→、↑、↓、Esc 视为填完；编辑区空着时按退格也视为填完。光标停在填空位后面按退格：整个删掉。
  const slotKey = new MK.PluginKey('iwe-slot');
  const tip = slotTip();
  function activate(v, slot) {
    const label = v.state.doc.textBetween(slot.from + 1, slot.to - 1);
    // p：这一格还是原样的占位符。第一次输入整格替换（见 view.update 里的修正），不管光标落在格子里哪儿
    v.dispatch(v.state.tr.setSelection(MK.TextSelection.create(v.state.doc, slot.from, slot.to)).setMeta(slotKey, { from: slot.from, to: slot.to, label, p: true }).scrollIntoView());
    v.focus();
    // 触屏：点按之后系统还会再摆一次光标，把整格选中盖掉；稍后补选一次（补不上也有上面的整格替换兜底）
    if (matchMedia('(hover:none)').matches) setTimeout(() => {
      if (destroyed || !view || v.composing) return;
      const a = slotKey.getState(v.state);
      if (a && a.p && a.from === slot.from && (v.state.selection.from !== a.from || v.state.selection.to !== a.to)) v.dispatch(v.state.tr.setSelection(MK.TextSelection.create(v.state.doc, a.from, a.to)));
    }, 80);
  }
  function finish(v, toEnd) {
    const act = slotKey.getState(v.state);
    if (!act) return;
    const tr = v.state.tr.setMeta(slotKey, null);
    if (toEnd) tr.setSelection(MK.TextSelection.create(v.state.doc, act.to));
    v.dispatch(tr);
  }
  /** 还没改过的占位符被输入改动了（光标落在 {…} 中间打的字）：整格换成这次输入的内容。输入法组字期间不动，组完再修。 */
  function fixPending(v) {
    if (destroyed || !view || v.composing) return;
    const sa = slotKey.getState(v.state);
    if (!sa || !sa.p) return;
    const P = `{${sa.label}}`, X = v.state.doc.textBetween(sa.from, sa.to);
    if (X === P) return;
    const ins = slotEdit(P, X);
    const tr = ins ? v.state.tr.insertText(ins, sa.from, sa.to) : v.state.tr.delete(sa.from, sa.to);
    tr.setSelection(MK.TextSelection.create(tr.doc, sa.from + ins.length)).setMeta(slotKey, { from: sa.from, to: sa.from + ins.length, label: sa.label, p: false });
    v.dispatch(tr);
  }
  /**
   * 触屏：系统按手指落点摆光标，点击回调要么不来、要么被随后的摆光标盖掉。不靠点击，改看结果——
   * 光标落进某个填空里面：进入这一格并整格选中；还没改过的这一格，光标在里面挪到哪都吸回整格选中。
   */
  function touchSnap(v) {
    if (destroyed || !view || v.composing || !v.hasFocus() || !matchMedia('(hover:none)').matches) return;
    const { from, to, empty } = v.state.selection;
    const a = slotKey.getState(v.state);
    if (a && a.p) {
      if (from >= a.from && to <= a.to && (from !== a.from || to !== a.to)) v.dispatch(v.state.tr.setSelection(MK.TextSelection.create(v.state.doc, a.from, a.to)));
      return;
    }
    if (!empty) return;
    const slot = slotsOf(v.state.doc).find((x) => from >= x.from && from < x.to); // 点在左边缘也算
    if (slot && !(a && a.from === slot.from)) activate(v, slot);
  }
  const helper = MK.$prose(() => new MK.Plugin({
    key: slotKey,
    appendTransaction: convertLinks,
    state: {
      init: () => null,
      apply(tr, act) {
        const meta = tr.getMeta(slotKey);
        if (meta !== undefined) return meta;
        if (!act) return null;
        // 编辑区两端向外吸附：在边上打字，字算进编辑区
        const from = tr.mapping.map(act.from, -1), to = Math.max(from, tr.mapping.map(act.to, 1));
        const sel = tr.selection;
        if (sel.from < from || sel.to > to) return null; // 光标离开编辑区：结束
        return { from, to, label: act.label, p: act.p };
      },
    },
    view: (v0) => {
      const place = (v) => {
        const act = slotKey.getState(v.state);
        if (!act || !v.hasFocus()) { tip.hide(); return; }
        const a = v.coordsAtPos(act.from), b = v.coordsAtPos(act.to);
        tip.show({ left: a.left, right: Math.max(a.left, b.right), top: Math.min(a.top, b.top) }, act.label);
      };
      const onScroll = () => place(v0);
      addEventListener('scroll', onScroll, true);
      const onBlur = () => tip.hide();
      v0.dom.addEventListener('blur', onBlur);
      // 组字结束时 ProseMirror 未必再发事务，update 不一定会跑：自己补查一次
      const onCompEnd = () => setTimeout(() => fixPending(v0), 30);
      v0.dom.addEventListener('compositionend', onCompEnd);
      return {
        update(v) {
          // 不在 update 里同步 dispatch（会打乱其他插件视图的这一轮更新），放到微任务里
          const sa = slotKey.getState(v.state);
          if (sa && sa.p) Promise.resolve().then(() => fixPending(v));
          Promise.resolve().then(() => touchSnap(v));
          const q = mentionQuery(v);
          if (q && !mentionNick(q)) showMention(v, q); else closeMention();
          place(v); updateMaker(v); if (fresh.size) resolveTitles(v);
          if (onSlot) onSlot();
          for (const m of findMentions(v.state)) {
            if (linkTitles.has(profileHref(m.name))) continue;
            fetchLinkTitle(profileHref(m.name), (res) => { if (res.state === 'ok' && view && !destroyed) view.dispatch(view.state.tr.setMeta('iwe-link', true)); });
          }
        },
        destroy() { removeEventListener('scroll', onScroll, true); v0.dom.removeEventListener('blur', onBlur); v0.dom.removeEventListener('compositionend', onCompEnd); tip.hide(); },
      };
    },
    props: {
      // 光标停在链接末尾打字：字不并进链接（不然 `[dd](…)` 后面打的话都会变成链接文字）
      handleTextInput(v, from, to, text) {
        const lk = v.state.schema.marks.link, $f = v.state.doc.resolve(from);
        if (from !== to || !lk.isInSet($f.marks()) || ($f.nodeAfter && lk.isInSet($f.nodeAfter.marks))) return false;
        const t2 = WORDY.test(text) ? ' ' + text : text; // 紧贴链接打字：先隔一个空格
        v.dispatch(v.state.tr.insertText(t2, from, to).removeMark(from, from + t2.length, lk));
        return true;
      },
      // 粘贴单独一条网址：自己插，不交给 Milkdown（它按 Markdown 解析，粘在一段中间会把这段拆成两段；还会先把网址变成链接，
      // `[文字](` 后面贴的就再也凑不成 `[文字](网址)`）。走 DOM 事件这一层，因为 Milkdown 的剪贴板插件排在前面，handlePaste 轮不到。
      handleDOMEvents: { paste: (v, e) => {
        const txt = (e.clipboardData && e.clipboardData.getData('text/plain')) || '';
        if (!/^\s*https?:\/\/\S+\s*$/.test(txt)) return false;
        const { from, to, $from } = v.state.selection;
        if ($from.parent.type.spec.code) return false;
        e.preventDefault();
        const url = txt.trim(), lk = v.state.schema.marks.link;
        const tr = v.state.tr.insertText(url, from, to).removeMark(from, from + url.length, lk);
        // `[文字](` 后面：先按原文放着，打出右括号再整体变成链接
        if (!/\($/.test($from.parent.textBetween(0, $from.parentOffset, null, '\ufffc'))) {
          tr.addMark(from, from + url.length, lk.create({ href: url })).setMeta('iwe-link', true);
          if (iwaraLink(url)) fresh.add(url); else spaceAfter(tr, from + url.length);
          tr.setStoredMarks(tr.selection.$from.marks().filter((m) => m.type !== lk));
        }
        v.dispatch(tr.scrollIntoView());
        return true;
      } },
      handleKeyDown(v, e) {
        if (mentionPop && mentionPop.onKey(e)) { e.preventDefault(); return true; }
        if (e.isComposing) return false;
        if (makerPop && !makerPop.asking && e.key === 'Enter') { e.preventDefault(); makerPop.ask(); return true; }
        const act = slotKey.getState(v.state);
        const { from, to, empty } = v.state.selection;
        if (e.key === 'Tab' && !e.shiftKey) {
          const all = slotsOf(v.state.doc);
          const next = all.find((s) => s.from >= (act ? act.to : to)) || all.find((s) => s.from !== from);
          if (next) { e.preventDefault(); activate(v, next); return true; }
          // 已经是最后一格：这一格算填完，光标停在它后面，不让 Tab 把焦点带到别的控件上
          if (act) { e.preventDefault(); finish(v, true); return true; }
          return false;
        }
        if (act) {
          if (e.key === 'Enter' || e.key === 'ArrowRight' || e.key === 'Escape') { e.preventDefault(); finish(v, true); return true; }
          if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { finish(v, false); return false; }
          if (e.key === 'Backspace' && act.from === act.to) { e.preventDefault(); finish(v, false); return true; }
          return false;
        }
        if (e.key === 'Backspace' && empty) {
          const slot = slotsOf(v.state.doc).find((s) => s.to === from);
          if (slot) { e.preventDefault(); v.dispatch(v.state.tr.delete(slot.from, slot.to)); return true; }
        }
        // 转换过的东西是一整块：显示成昵称的 @提及、显示成作品名 / 自定文字的站内链接，退格 / Delete 一下删整块，不会一个字一个字地删
        if ((e.key === 'Backspace' || e.key === 'Delete') && empty && !e.altKey && !e.metaKey) {
          const back = e.key === 'Backspace';
          const atom = atoms(v.state).find((x) => (back ? x.to === from : x.from === from));
          if (atom) { e.preventDefault(); v.dispatch(v.state.tr.delete(atom.from, atom.to).scrollIntoView()); return true; }
        }
        // 昵称块里藏着的原文不让光标走进去
        if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && empty && !e.shiftKey && !e.altKey && !e.metaKey) {
          const left = e.key === 'ArrowLeft';
          const chip = findChips(v.state).find((m) => (left ? from > m.from && from <= m.to : from >= m.from && from < m.to));
          if (chip) { e.preventDefault(); v.dispatch(v.state.tr.setSelection(MK.TextSelection.create(v.state.doc, left ? chip.from : chip.to))); return true; }
        }
        return false;
      },
      handleClick(v, pos, e) {
        if (e.metaKey || e.ctrlKey) {
          const m = findMentions(v.state).find((x) => pos >= x.from && pos <= x.to);
          if (m) { window.open(profileHref(m.name), '_blank', 'noopener'); return true; }
          const l = findLinks(v.state.doc).find((x) => pos >= x.from && pos <= x.to);
          if (l && /^https?:/.test(l.href)) { window.open(l.href, '_blank', 'noopener'); return true; }
        }
        const chip = findChips(v.state).find((m) => pos > m.from && pos < m.to);
        if (chip) { v.dispatch(v.state.tr.setSelection(MK.TextSelection.create(v.state.doc, chip.to))); return true; }
        const slot = slotsOf(v.state.doc).find((s) => pos >= s.from && pos < s.to);
        if (!slot) return false;
        const act = slotKey.getState(v.state);
        if (act && act.from === slot.from) return false;
        activate(v, slot);
        return true;
      },
      decorations(state) {
        const act = slotKey.getState(state);
        const chips = findChips(state);
        const decos = findMentions(state).filter((m) => !chips.some((c) => c.from === m.from)).map((m) => MK.Decoration.inline(m.from, m.to, { class: 'mention' }));
        for (const c of chips) {
          const nick = mentionNick(c.name);
          decos.push(MK.Decoration.widget(c.from, () => h('span.mention-chip', { contentEditable: 'false', title: '@' + c.name }, '@' + nick), { side: 1, key: 'mn:' + c.name + ':' + nick }));
          decos.push(MK.Decoration.inline(c.from, c.to, { class: 'mention-raw' }));
        }
        for (const l of findLinks(state.doc)) {
          const info = iwaraLink(l.href);
          if (!info) continue;
          const loading = fresh.has(l.href) && l.text === l.href;
          decos.push(MK.Decoration.widget(l.from, () => h('span.lk-ic', { title: '' }, icon(LINK_TYPE_ICON[info.type], 13)), { side: -1, key: 'lk:' + info.type + (loading ? ':w' : '') }));
          if (loading) decos.push(MK.Decoration.inline(l.from, l.to, { class: 'lk-wait' }));
        }
        decos.push(...slotsOf(state.doc).filter((s) => !act || s.to <= act.from || s.from >= act.to).map((s) => MK.Decoration.inline(s.from, s.to, { class: 'slot' })));
        if (act) decos.push(act.from < act.to ? MK.Decoration.inline(act.from, act.to, { class: 'slot-edit' }) : MK.Decoration.widget(act.from, () => h('span.slot-edit.empty'), { side: 1 }));
        const first = state.doc.firstChild;
        if (placeholder && state.doc.childCount === 1 && first && first.type.name === 'paragraph' && !first.content.size) {
          decos.push(MK.Decoration.node(0, first.nodeSize, { class: 'ph', 'data-ph': placeholder }));
        }
        return MK.DecorationSet.create(state.doc, decos);
      },
    },
  }));

  MK.Editor.make()
    .config((ctx) => {
      ctx.set(MK.rootCtx, mount);
      ctx.set(MK.defaultValueCtx, current);
      ctx.update(MK.editorViewOptionsCtx, (o) => ({ ...o, attributes: { class: 'prose', spellcheck: 'false' },
        // 页面顶上有站点的固定头、底下有吸底的步骤栏：光标滚进视口时要让开它们，不然换行换到底栏后面就看不见了
        scrollMargin: { ...scrollMargin, left: 5, right: 5 }, scrollThreshold: { ...scrollMargin, left: 0, right: 0 } }));
      ctx.update(MK.remarkStringifyOptionsCtx, (o) => ({ ...o, bullet: '-', handlers: { ...(o.handlers || {}), break: () => '  \n' } }));
      ctx.get(MK.listenerCtx).markdownUpdated((_, text) => emit(text));
    })
        // 空段落别导出成 `<br />`（站点会原样显示这串字）：装配前把这条规则从 commonmark 里滤掉，空段落直接丢掉。
    // 不用 editor.remove()：它是异步的（返回 Promise），接在链上会断掉 .create()
    .use(MK.commonmark.filter((p) => ![].concat(MK.remarkPreserveEmptyLinePlugin).includes(p))).use(MK.gfm).use(MK.history).use(MK.listener).use(MK.clipboard).use(MK.trailing).use(helper)
    .create()
    .then((editor) => {
      if (destroyed) { editor.destroy(); return; }
      ed = editor;
      view = ed.ctx.get(MK.editorViewCtx);
      queue.splice(0).forEach((fn) => fn(view));
    });

  const api = {
    el,
    get value() { if (ed) emit(ed.action(MK.getMarkdown())); return current; },
    set(v) { run(() => { quiet = true; try { ed.action(MK.replaceAll(v)); } finally { quiet = false; } emit(ed.action(MK.getMarkdown())); }); },
    focus() { run((v) => { v.dispatch(v.state.tr.setSelection(MK.TextSelection.atEnd(v.state.doc))); v.focus(); }); },
    /** 进入第一个填空位；没有填空（或编辑器还没起来）返回 false。 */
    focusFirstSlot() {
      if (!view) return false;
      const first = slotsOf(view.state.doc)[0];
      if (first) activate(view, first);
      return !!first;
    },
    /** 还没填的填空位个数（正在填、还没改动的那一格也算）。 */
    slotCount: () => (view ? slotsOf(view.state.doc).length : 0),
    /** 正在填的那一格：{ label, pending }，pending = 还是原来的 {名字} 没改；没有在填返回 null。 */
    activeSlot() {
      if (view) fixPending(view);
      const a = view && slotKey.getState(view.state);
      if (!a) return null;
      return { label: a.label, pending: /^\{[^{}\n]{1,24}\}$/.test(view.state.doc.textBetween(a.from, a.to)) };
    },
    /** 跳到当前这格（或光标）后面的下一个填空，不回绕；没有返回 false。 */
    nextSlot() {
      if (!view) return false;
      fixPending(view);
      const a = slotKey.getState(view.state);
      const next = slotsOf(view.state.doc).find((x) => x.from >= (a ? a.to : view.state.selection.to));
      if (next) activate(view, next);
      return !!next;
    },
    /** 这一格算填完，光标停在它后面。 */
    finishSlot() { if (view) { fixPending(view); finish(view, true); } },
    /** 整格删掉（不需要的空），光标留在原处。 */
    clearSlot() {
      const a = view && slotKey.getState(view.state);
      if (a) view.dispatch(view.state.tr.delete(a.from, a.to).setMeta(slotKey, null));
    },
    blur() { if (view) view.dom.blur(); },
    /** 把还在防抖里的修改立刻交出去。 */
    commit() { if (ed) emit(ed.action(MK.getMarkdown())); },
    destroy() { api.commit(); destroyed = true; closeMention(); tip.remove(); if (makerPop) makerPop.close(); if (ed) ed.destroy(); ed = view = null; },
  };
  return api;
}

// ── 50-tags.js ──────────────────────────────────────────────────
// 标签：词库（带四种语言译名）来自 LoveIwara 仓库的公开数据，按当前语言瘦身后缓存在本地。
const TAG_LANGS = ['en', 'zh-CN', 'zh-TW', 'ja']; // 词库里每个标签都有这四种名字；en 是站点原名，其余是 AI 翻译
// 标签词库项目的主页：提示里「有疑问 / 想参与」点进去的地方。以后词库和这个脚本拆成独立项目，改这里和上面的 TAG_DICT_URL
const TAG_PROJECT_URL = 'https://github.com/FoxSensei001/LoveIwara/tree/master/tool/data/iwara_tags';
const TAG_DICT_URL = 'https://cdn.jsdelivr.net/gh/FoxSensei001/LoveIwara@master/tool/data/iwara_tags/iwara_tags.min.json';

const tagDict = (() => {
  const map = new Map(); // id → [译名, 类型, 是否敏感]
  let loading = null;

  function fill(tags) { map.clear(); for (const id in tags) map.set(id, tags[id]); }
  async function refresh() {
    const r = await fetch(TAG_DICT_URL);
    const j = await r.json();
    const slim = {};
    for (const id in j.tags) {
      const e = j.tags[id], n = e.n || {};
      const name = n[env.tagLang] || n.en || '';
      // 别的语言的译名也留着（只用来搜）：用哪种语言都能搜到
      const alts = [...new Set(TAG_LANGS.map((l) => n[l]).filter((x) => x && x !== name).map((x) => x.toLowerCase()))].join('\n');
      slim[id] = [name, e.y, e.s ? 1 : 0, alts];
    }
    fill(slim);
    store.set('dict', { v: 2, rev: j.rev, lang: env.tagLang, at: Date.now(), tags: slim });
  }
  function load() {
    if (loading) return loading;
    const cached = store.get('dict');
    if (cached && cached.v === 2 && cached.lang === env.tagLang) {
      fill(cached.tags);
      if (Date.now() - cached.at > 3 * 86400e3) refresh().catch(() => {});
      return (loading = Promise.resolve());
    }
    return (loading = refresh().catch(() => {}));
  }
  const pretty = (id) => id.replace(/_/g, ' ').replace(/\b[a-z]/g, (c) => c.toUpperCase());
  return {
    load,
    get size() { return map.size; },
    name(id) { const e = map.get(id); return (e && e[0]) || pretty(id); },
    /** 还原成接口要的标签对象（必须带 type，否则服务端 500）。 */
    tag(id) { const e = map.get(id); return e ? { id, type: e[1], sensitive: !!e[2] } : null; },
    ofType(type) { const out = []; for (const [id, e] of map) if (e[1] === type && !e[2]) out.push(id); return out.sort((a, b) => tagDict.name(a).localeCompare(tagDict.name(b), env.tagLang)); },
    /** 译名 / 原始 id 都能搜。排序：完全相等 > id 前缀 > 译名前缀 > 译名包含 > id 包含。 */
    search(query, limit = 40) {
      const q = query.trim().toLowerCase().replace(/\s+/g, ' ');
      if (!q) return [];
      const qi = q.replace(/ /g, '_');
      const hit = [];
      for (const [id, e] of map) {
        const name = e[0].toLowerCase(), alts = e[3] ? e[3].split('\n') : [];
        const score = id === qi || name === q || alts.includes(q) ? 0 : id.startsWith(qi) ? 1 : name.startsWith(q) || alts.some((a) => a.startsWith(q)) ? 2
          : name.includes(q) || alts.some((a) => a.includes(q)) ? 3 : id.includes(qi) ? 4 : -1;
        if (score >= 0) hit.push([score, id]);
      }
      hit.sort((a, b) => a[0] - b[0] || a[1].length - b[1].length || (a[1] < b[1] ? -1 : 1));
      return hit.slice(0, limit).map((x) => x[1]);
    },
  };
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

STYLE.push(`
.tray{position:relative;display:flex;flex-wrap:wrap;gap:8px;min-height:62px;padding:14px;align-items:center;border-radius:12px;border:1px solid var(--line);background:var(--card);transition:border-color .2s}
.tray.need{border-style:dashed;border-color:var(--line2)}
.tray .ghost{height:30px;border-radius:999px;border:1px dashed var(--line2);opacity:.7}
.tray .count{margin-left:auto;font-size:12px;color:var(--fg3)}
.tg{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 4px 0 12px;border-radius:999px;background:var(--fg);color:var(--inv);font-size:13px;font-weight:500;animation:pop .4s var(--spring)}
.tg.cat{background:none;color:var(--fg);box-shadow:inset 0 0 0 1.5px var(--fg);padding-left:10px}
.tg.sens{background:var(--amber);color:#fff}
.tg button{display:grid;place-items:center;width:22px;height:22px;border:0;border-radius:50%;background:none;color:inherit;opacity:.6;cursor:pointer}
.tg button:hover{opacity:1;background:color-mix(in srgb,currentColor 18%,transparent)}
.tg.out{position:absolute;margin:0;pointer-events:none;transition:transform .2s,opacity .2s;transform:scale(.7);opacity:0}
.tsec{margin-top:22px}
.tsec>.label{display:flex;align-items:center;gap:8px;margin-bottom:10px;min-height:30px}
.tsec>.label .dot{width:6px;height:6px;border-radius:50%;background:var(--red);animation:pulse 1.4s infinite}
@keyframes pulse{50%{opacity:.25;transform:scale(.7)}}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.uchip{position:relative;display:inline-flex;animation:pop .4s var(--spring)}
.uchip .rm{position:absolute;top:-6px;right:-6px;width:18px;height:18px;padding:0;border-radius:50%;border:1px solid var(--line2);background:var(--card);color:var(--fg2);display:grid;place-items:center;cursor:pointer;
  opacity:0;transform:scale(.5);transition:opacity .15s,transform .25s var(--spring),color .15s}
.uchip:hover .rm,.uchip .rm:focus-visible{opacity:1;transform:none}
.uchip .rm:hover{color:var(--red);border-color:var(--red)}
@media (hover:none){.uchip .rm{opacity:1;transform:none}}
.chip.sens.on{background:var(--amber);border-color:var(--amber);color:#fff}
.uchip.out{position:absolute;pointer-events:none;transition:transform .2s,opacity .2s;transform:scale(.7);opacity:0}
.tfield{position:relative}
.tfield{position:relative;overflow:hidden}
.tfield::after{content:"";position:absolute;left:0;bottom:0;width:35%;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,var(--blue),transparent);opacity:0;transform:translateX(-100%);transition:opacity .2s}
.tfield.busy::after{opacity:1;animation:tsweep 1.1s cubic-bezier(.45,.05,.25,1) infinite}
@keyframes tsweep{from{transform:translateX(-100%)}to{transform:translateX(300%)}}
.tmenu{max-height:min(360px,50vh);overflow:auto;overscroll-behavior:contain;margin:-5px;padding:5px}
.res{display:flex;align-items:center;gap:10px;width:100%;height:38px;padding:0 10px;border:0;border-radius:8px;background:none;cursor:pointer;text-align:left;font-size:13.5px}
.res.cur{background:var(--sunk)}
.res b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.res small{color:var(--fg3);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.res .kind{margin-left:auto;flex:none;font-size:11px;color:var(--fg3);border:1px solid var(--line);border-radius:5px;padding:1px 6px}
.res .tick{color:var(--green)}
.res .st{display:grid;place-items:center;width:16px;height:16px;flex:none}
.res .ic{flex:none}
.res.none{justify-content:center;gap:8px;color:var(--fg3);cursor:default}
.tmenu hr{border:0;border-top:1px solid var(--line);margin:5px -5px}
.tmenu .head{display:flex;align-items:center;gap:8px;padding:6px 10px 4px;font-size:11px;font-weight:600;color:var(--fg3);letter-spacing:.04em}
`);

/** 先记下 container 里各子元素的位置，执行 mutate 改 DOM，再让留下来的元素从旧位置滑到新位置（不瞬移）。 */
function flip(container, mutate) {
  const before = new Map([...container.children].filter((e) => !e.classList.contains('out')).map((e) => [e, e.getBoundingClientRect()]));
  mutate();
  if (reducedMotion()) return;
  for (const [e, r] of before) {
    if (!e.isConnected || e.classList.contains('out')) continue;
    const n = e.getBoundingClientRect();
    const dx = r.left - n.left, dy = r.top - n.top;
    if (dx || dy) e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
  }
}

const TAG_KIND = { character: 'characters', source: 'series', general: 'general', category: 'category' };

/** 标签这一步。tags 是标签对象数组（原地修改），onChange 在每次变化后调用。 */
/** required：类别是否必选（视频、图库都必选，而且只能选一个，多选会被服务端拒绝）。 */
function tagPicker(tags, onChange, { required = true, kind = 'video' } = {}) {
  const has = (id) => tags.some((x) => x.id === id);
  const category = () => tags.find((x) => x.type === 'category');
  const listeners = [];
  const sync = () => { flip(tray, drawTray); listeners.forEach((fn) => fn()); onChange(); };
  function toggle(tg) {
    const i = tags.findIndex((x) => x.id === tg.id);
    if (i >= 0) tags.splice(i, 1);
    else {
      if (tg.type === 'category') { const c = tags.findIndex((x) => x.type === 'category'); if (c >= 0) tags.splice(c, 1); tags.unshift(tg); } else tags.push(tg);
      if (tagMemory.remember(tg)) drawUsed(tg.id);
    }
    sync();
  }

  // 已选
  const tray = h('div.tray');
  const countEl = h('span.count.mono');
  const tagClr = clearBtn(t('keepTags'), { read: () => tags.slice(), write: (v) => { tags.splice(0, tags.length, ...v); sync(); } });
  function drawTray() {
    const cat = category();
    tray.classList.toggle('need', required && !cat);
    const want = tags.map((x) => x.id);
    // 要走的标签：钉在原地（绝对定位）淡出，让出位置给后面的标签滑过来
    for (const el of [...tray.querySelectorAll('.tg:not(.out)')]) if (!want.includes(el.dataset.id)) {
      const left = el.offsetLeft, top = el.offsetTop;
      el.style.left = left + 'px'; el.style.top = top + 'px';
      el.classList.add('out');
      setTimeout(() => el.remove(), 200);
    }
    tray.querySelectorAll('.ghost').forEach((e) => e.remove());
    for (const tg of tags) {
      if (tray.querySelector(`.tg:not(.out)[data-id="${CSS.escape(tg.id)}"]`)) continue;
      const el = h('span.tg' + (tg.type === 'category' ? '.cat' : tg.sensitive ? '.sens' : ''), { data: { id: tg.id, tip: tg.id } }, tg.type === 'category' && icon('layers', 14), tagDict.name(tg.id), h('button', { type: 'button', onclick: () => toggle(tg) }, icon('x', 12)));
      tg.type === 'category' ? tray.prepend(el) : tray.append(el);
    }
    tagClr.show(tags.length > 0);
    if (!tags.length) setTimeout(() => { if (!tags.length) tagClr.el.remove(); }, 200); // 淡出后再拿掉，不占位置
    if (!tags.length) { countEl.remove(); tray.append(h('span.ghost', { style: { width: '92px' } }), h('span.ghost', { style: { width: '64px' } }), h('span.ghost', { style: { width: '78px' } })); }
    else { countEl.textContent = String(tags.length); tray.append(countEl, tagClr.el); } // 同一个计数节点挪到末尾，不重建
  }

  function section(label, body, extra) {
    return h('div.tsec', h('div.label', label, extra), body);
  }

  // 类别（必选一个）
  const catChips = svc.config.categories.map((c) => {
    const tg = { id: c.id, type: 'category', sensitive: false };
    return [tg, h('button.chip', { type: 'button', data: { tip: tg.id }, onclick: () => toggle(tg) }, tagDict.name(tg.id))];
  });
  const needDot = h('span.dot');
  listeners.push(() => { needDot.style.display = !required || category() ? 'none' : ''; catChips.forEach(([tg, c]) => c.classList.toggle('on', has(tg.id))); });
  // 站点的类别说明不再常驻在下面占地方：标题旁一个 ⓘ，悬停 / 聚焦时显示
  const catInfo = siteRules.text('form.categoriesDescription') && infoTip(siteRules.text('form.categoriesDescription'));
  const cats = section(t('category'), h('div', h('div.chips', catChips.map((x) => x[1]))), [catInfo, needDot]);

  // ── 搜索：结果在输入框下方的浮层菜单里，不挤占页面；本地词库立刻出，站点接口的结果带加载态追加 ──
  const input = h('input', { placeholder: t('searchTags'), spellcheck: false, autocomplete: 'off', role: 'combobox', 'aria-expanded': 'false' });
  const search = h('div.field.tfield', { style: { height: '44px' } }, icon('search'), input);
  // 词库是 AI 翻译的：标题旁一个 ⓘ 讲清楚只有英文是站点原名
  const searchSec = section(t(kind === 'image' ? 'imageTags' : 'videoTags'), search, [infoTip(t('tagSourceTip'), { label: t('tagProject'), href: TAG_PROJECT_URL })]);
  const listbox = h('div.tmenu', { role: 'listbox' });
  let pop = null, cur = 0, local = [], remoteHits = [], loading = false, seq = 0;
  const results = () => local.concat(remoteHits.filter((r) => !local.some((l) => l.id === r.id)));

  function closeMenu() { if (pop) { const p = pop; pop = null; p.close(); } input.setAttribute('aria-expanded', 'false'); }
  const rowIcon = (tg) => (has(tg.id) ? h('span.tick', icon('check')) : icon(tg.sensitive ? 'warn' : 'plus'));
  /** 选中 / 取消后只换每行前面的图标，菜单本身不重建（不闪）。 */
  function markPicked() {
    for (const st of listbox.querySelectorAll('.st')) {
      const on = has(st.dataset.id);
      if (st.dataset.on === String(on)) continue;
      st.dataset.on = String(on);
      const tg = results().find((x) => x.id === st.dataset.id);
      if (!tg) continue;
      st.replaceChildren(rowIcon(tg));
      if (on && !reducedMotion()) st.firstChild.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    }
  }
  function mark() { [...listbox.querySelectorAll('.res[data-i]')].forEach((el) => el.classList.toggle('cur', +el.dataset.i === cur)); }
  function row(tg, i) {
    return h('button.res' + (i === cur ? '.cur' : ''), { type: 'button', role: 'option', data: { i },
      onpointerdown: (e) => e.preventDefault(), // 点菜单项不让输入框失焦
      onpointermove: () => { if (cur !== i) { cur = i; mark(); } },
      onclick: () => { toggle(tg); markPicked(); } },
    h('span.st', { data: { id: tg.id, on: String(has(tg.id)) } }, rowIcon(tg)), h('b', tagDict.name(tg.id)), h('small.mono', tg.id), h('span.kind', t(TAG_KIND[tg.type] || 'general')));
  }
  function drawMenu() {
    if (!input.value.trim()) { closeMenu(); return; }
    const list = results();
    cur = clamp(cur, 0, Math.max(0, list.length - 1));
    const nLocal = local.length;
    const extra = list.slice(nLocal);
    clear(listbox);
    add(listbox, [
      local.map((tg, i) => row(tg, i)),
      // 站点接口的结果单独一组：加载中显示转圈，回来了才出条目
      (loading || extra.length > 0) && nLocal > 0 && h('hr'),
      (loading || extra.length > 0) && nLocal > 0 && h('div.head', t(loading ? 'searchingSite' : 'fromSite')),
      extra.map((tg, j) => row(tg, nLocal + j)),
      // 站点结果还在路上：先摆几行条目的骨架
      loading && !extra.length && h('div', { 'aria-label': t('searching') }, (nLocal ? [120, 90] : [140, 100, 120]).map((w) => h('div.skrow', skel(16, 16, true), skel(w, 10), h('span', { style: { flex: 1 } }), skel(34, 16)))),
      !list.length && !loading && h('div.res.none', t('noResult')),
    ]);
    if (!pop) {
      pop = popover(search, listbox, { width: search.offsetWidth, onClose: () => { pop = null; input.setAttribute('aria-expanded', 'false'); } });
      input.setAttribute('aria-expanded', 'true');
    }
    pop.style.width = search.offsetWidth + 'px';
    pop.replace();
  }
  const remote = debounce(async (q, my) => {
    const res = await svc.searchTags(q.replace(/\s+/g, '_'));
    if (my !== seq) return; // 期间又输入了：这次的结果作废
    remoteHits = res.map((x) => tagDict.tag(x.id) || { id: x.id, type: x.type, sensitive: !!x.sensitive });
    loading = false;
    search.classList.remove('busy');
    drawMenu();
  }, 250);
  input.addEventListener('input', () => {
    const q = input.value.trim();
    const my = ++seq;
    local = q ? tagDict.search(q).map((id) => tagDict.tag(id)) : [];
    remoteHits = [];
    cur = 0;
    loading = !!q;
    search.classList.toggle('busy', loading);
    if (q) remote(q, my);
    drawMenu();
  });
  input.addEventListener('focus', () => { if (input.value.trim()) drawMenu(); });
  input.addEventListener('keydown', (e) => {
    const list = results();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!pop) { drawMenu(); return; }
      cur = clamp(cur + (e.key === 'ArrowDown' ? 1 : -1), 0, list.length - 1);
      mark();
      const el = listbox.querySelector(`.res[data-i="${cur}"]`);
      el && el.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && pop && list[cur]) { e.preventDefault(); toggle(list[cur]); input.select(); markPicked(); }
    else if (e.key === 'Backspace' && !input.value && tags.length) { const last = tags[tags.length - 1]; if (last.type !== 'category') toggle(last); }
  });
  // 浮层是 fixed 定位：页面滚动时跟着输入框走
  const follow = () => pop && pop.replace();
  addEventListener('scroll', follow, true);

  // ── 用过的标签（没用过就整块不显示）──
  const usedBox = h('div');
  let usedChips = [];
  listeners.push(() => usedChips.forEach(([tg, c]) => c.classList.toggle('on', has(tg.id))));
  function forget(tg, wrap) {
    const before = tagMemory.used();
    tagMemory.forget(tg.id);
    usedChips = usedChips.filter(([x]) => x.id !== tg.id);
    const box = wrap.parentNode;
    if (usedChips.length) flip(box, () => { wrap.style.left = wrap.offsetLeft + 'px'; wrap.style.top = wrap.offsetTop + 'px'; wrap.classList.add('out'); });
    else wrap.classList.add('out');
    setTimeout(() => { wrap.remove(); if (!usedChips.length) clear(usedBox); }, 200);
    toast(t('tagForgotten', { n: tagDict.name(tg.id) }), { action: t('undo'), onAction: () => { tagMemory.restore(before); drawUsed(); } });
  }
  function usedChip(tg, fresh) {
    const c = h('button.chip' + (tg.sensitive ? '.sens' : ''), { type: 'button', data: { tip: tg.id }, onclick: () => toggle(tg) }, tagDict.name(tg.id));
    const wrap = h('span.uchip', { style: fresh ? null : { animation: 'none' } }, c,
      h('button.rm', { type: 'button', 'aria-label': t('remove'), data: { tip: t('forgetTag') }, onclick: () => forget(tg, wrap) }, icon('x', 10)));
    usedChips.push([tg, c]);
    return wrap;
  }
  /** freshId：刚记下的那个——已有整块时只把它插到最前面，其余标签滑开，不整块重建。 */
  function drawUsed(freshId) {
    const box = usedBox.querySelector('.chips');
    if (freshId && box) {
      const tg = tagDict.tag(freshId) || tagMemory.used().find((x) => x.id === freshId);
      if (tg) { flip(box, () => box.prepend(usedChip(tg, true))); listeners.forEach((fn) => fn()); return; }
    }
    const list = tagMemory.used().map((x) => tagDict.tag(x.id) || x).filter((x) => x.type !== 'category');
    usedChips = [];
    clear(usedBox);
    if (!list.length) return;
    const chips = h('div.chips', { style: { position: 'relative' } }, list.map((tg) => usedChip(tg, tg.id === freshId)));
    const last = tagMemory.last().filter((x) => x.type !== 'category');
    const addLast = last.length > 1 && h('button.btn.sm.ghost', { type: 'button', style: { marginLeft: 'auto' }, onclick: () => { for (const tg of tagMemory.last()) if (!has(tg.id)) { if (tg.type === 'category' && category()) continue; tags.push(tg); } sync(); } }, icon('clock', 14), `${t('lastUsed')} · ${last.length}`);
    const sec = section(t('usedTags'), chips, addLast);
    if (freshId && !reducedMotion()) sec.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.22,1,.36,1)' });
    usedBox.append(sec);
    listeners.forEach((fn) => fn());
  }

  tagDict.load().then(() => { drawTray(); drawUsed(); });
  drawTray();
  drawUsed();
  listeners.forEach((fn) => fn());
  return {
    el: h('div', tray, cats, searchSec, siteRules.tagRule() && h('div.note', { style: { marginTop: '8px' } }, icon('tag', 14), h('a', { href: siteRules.tagRule(), target: '_blank', rel: 'noopener', style: { color: 'inherit', textUnderlineOffset: '3px' } }, siteRules.text('form.tagsDescription') || t('tagStandard'))), usedBox),
    refresh: () => { drawTray(); listeners.forEach((fn) => fn()); },
    focus: () => input.focus(),
    dispose: () => { closeMenu(); removeEventListener('scroll', follow, true); },
  };
}

// ── 60-templates.js ─────────────────────────────────────────────
// 模板：标题格式（可带 {填空}，{#} 是自动递增的期数）+ 简介 + 标签 + 分级与可见范围。
// 任何一步都能套用；发布前后都能把当前这份存成模板。

// 内置示例模板的文案（defineStrings 是 88-site.js 里的函数声明，会提升，这里加载时就能用）
defineStrings({
  tplMmdName: 'MMD 舞蹈', tplMmdTitle: '【MMD】{角色} - {曲名}',
  tplMmdBody: '## Credits\n\n- **Model**：{模型}\n- **Motion**：{动作}\n- **Music**：{曲名}\n- **Stage**：{场景}',
  tplSeriesName: '系列连载', tplSeriesTitle: '{系列名} #{#} {本期标题}', tplSeriesBody: '上一期：{上一期链接}',
  tplHmvTitle: '{标题} [HMV]', tplHmvBody: '**Music**：{曲名}\n\n**Source**：{素材来源}',
  tplModName: '游戏 MOD', tplModTitle: '【{作品}】{曲名}（{角色}）',
}, {
  tplMmdName: 'MMD dance', tplMmdTitle: '[MMD] {Character} - {Song}',
  tplMmdBody: '## Credits\n\n- **Model**: {Model}\n- **Motion**: {Motion}\n- **Music**: {Song}\n- **Stage**: {Stage}',
  tplSeriesName: 'Series', tplSeriesTitle: '{Series} #{#} {Episode title}', tplSeriesBody: 'Previous: {Previous link}',
  tplHmvTitle: '{Title} [HMV]', tplHmvBody: '**Music**: {Song}\n\n**Source**: {Source}',
  tplModName: 'Game mod', tplModTitle: '[{Game}] {Song} ({Characters})',
}, {
  tplMmdName: 'MMDダンス', tplMmdTitle: '【MMD】{キャラ} - {曲名}',
  tplMmdBody: '## Credits\n\n- **Model**：{モデル}\n- **Motion**：{モーション}\n- **Music**：{曲名}\n- **Stage**：{ステージ}',
  tplSeriesName: 'シリーズ', tplSeriesTitle: '{シリーズ名} #{#} {今回のタイトル}', tplSeriesBody: '前回：{前回のリンク}',
  tplHmvTitle: '{タイトル} [HMV]', tplHmvBody: '**Music**：{曲名}\n\n**Source**：{素材の出典}',
  tplModName: 'ゲームMOD', tplModTitle: '【{作品}】{曲名}（{キャラ}）',
});

const templates = {
  all: () => store.get('templates', []),
  save(list) { store.set('templates', list); },
  upsert(tpl) {
    const list = templates.all();
    const i = list.findIndex((x) => x.id === tpl.id);
    tpl.updatedAt = Date.now();
    i >= 0 ? (list[i] = tpl) : list.unshift(tpl);
    templates.save(list);
  },
  remove(id) { templates.save(templates.all().filter((x) => x.id !== id)); },
  bump(id) {
    const list = templates.all();
    const tpl = list.find((x) => x.id === id);
    if (!tpl) return;
    tpl.uses = (tpl.uses || 0) + 1;
    if (/\{#\}/.test(tpl.title || '') || /\{#\}/.test(tpl.body || '')) tpl.counter = (tpl.counter || 0) + 1;
    templates.save(list);
  },
  /** 内置示例：从常见的投稿规律里归纳出来的四种写法。 */
  samples() {
    const tg = (...ids) => ids.map((id) => tagDict.tag(id) || (svc.config.categories.find((c) => c.id === id) && { id, type: 'category', sensitive: false })).filter(Boolean);
    return [
      { id: 's-mmd', sample: true, name: t('tplMmdName'), title: t('tplMmdTitle'), rating: 'ecchi', body: t('tplMmdBody'), tags: tg('mikumikudance', 'dance') },
      { id: 's-series', sample: true, name: t('tplSeriesName'), title: t('tplSeriesTitle'), counter: 0, body: t('tplSeriesBody'), tags: [] },
      { id: 's-hmv', sample: true, name: 'HMV / PMV', title: t('tplHmvTitle'), rating: 'ecchi', body: t('tplHmvBody'), tags: tg('hmv') },
      { id: 's-mod', sample: true, name: t('tplModName'), title: t('tplModTitle'), rating: 'ecchi', body: '', tags: tg('uncategorized', 'game_mod') },
    ];
  },
  last: (kind) => store.get('last:' + kind),
  /** 套用到草稿上。返回撤销函数。 */
  apply(draft, tpl) {
    const snap = JSON.stringify({ title: draft.title, body: draft.body, tags: draft.tags, rating: draft.rating, private: draft.private, unlisted: draft.unlisted, tplId: draft.tplId, tplTitle: draft.tplTitle || null, tplBody: draft.tplBody || null });
    const n = String((tpl.counter || 0) + 1);
    const fill = (s) => String(s || '').replace(/\{#\}/g, n);
    if (tpl.title != null) { draft.title = fill(tpl.title); draft.tplTitle = tpl.title; }
    if (tpl.body != null) { draft.body = fill(tpl.body); draft.tplBody = tpl.body; }
    if (tpl.tags) draft.tags.splice(0, draft.tags.length, ...tpl.tags.map((x) => ({ ...x })));
    if (tpl.rating) draft.rating = tpl.rating;
    if (draft.kind === 'video' && tpl.private != null) { draft.private = !!tpl.private; draft.unlisted = !!tpl.unlisted; }
    draft.tplId = tpl.sample || tpl.auto ? null : tpl.id;
    return () => { const prev = JSON.parse(snap); const tags = prev.tags; delete prev.tags; Object.assign(draft, prev); draft.tags.splice(0, draft.tags.length, ...tags); };
  },
  export() {
    const blob = new Blob([JSON.stringify({ app: 'iwara-enhanced', version: 1, templates: templates.all() }, null, 2)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: 'iwara-templates.json' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  },
  import(onDone) {
    const input = h('input', { type: 'file', accept: 'application/json,.json', onchange: async () => {
      try {
        const j = JSON.parse(await input.files[0].text());
        const incoming = (j.templates || []).filter((x) => x && typeof x.name === 'string');
        const list = templates.all();
        for (const tpl of incoming) if (!list.some((x) => x.id === tpl.id)) list.push({ id: tpl.id || uid(), name: tpl.name.slice(0, 60), title: tpl.title, body: tpl.body, rating: tpl.rating, private: tpl.private, unlisted: tpl.unlisted, counter: tpl.counter | 0,
          tags: (tpl.tags || []).filter((x) => x && /^[a-z0-9_()\-.'!:+]+$/i.test(x.id)).map((x) => ({ id: x.id, type: String(x.type), sensitive: !!x.sensitive })) });
        templates.save(list);
        onDone(incoming.length);
      } catch { toast(t('failed'), { error: true }); }
    } });
    input.click();
  },
};

STYLE.push(`
.tpls{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.tpl{position:relative;display:flex;flex-direction:column;gap:8px;min-height:104px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);cursor:pointer;text-align:left;overflow:hidden;
  transition:border-color .15s,transform .35s var(--ease),box-shadow .2s}
.tpl:hover{border-color:var(--fg3);transform:translateY(-2px);box-shadow:var(--shadow)}
.tpl:active{transform:scale(.98)}
.tpl .name{display:flex;align-items:center;gap:6px;font-weight:600;font-size:13.5px}
.tpl .name .ic{color:var(--fg3)}
.tpl .pat{font-size:12.5px;color:var(--fg2);line-height:1.9;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.tpl .pat .slot{font-size:11.5px;padding:0 5px;cursor:inherit}
.tpl .mini{display:flex;gap:4px;margin-top:auto;overflow:hidden;white-space:nowrap}
.tpl .mini span{font-size:11px;color:var(--fg2);background:var(--sunk);border-radius:5px;padding:1px 6px}
.tpl .ibtn{position:absolute;top:6px;right:6px;opacity:0;width:26px;height:26px}
.tpl:hover .ibtn{opacity:1}
.tpl.blank{align-items:center;justify-content:center;border-style:dashed;color:var(--fg2);font-weight:500}
.tplgroup{margin:18px 0 8px;font-size:11px;font-weight:600;color:var(--fg3);letter-spacing:.05em;text-transform:uppercase}
.tplgroup:first-child{margin-top:0}
.keep{display:flex;gap:12px;align-items:flex-start;padding:12px;border-radius:12px;border:1px solid var(--line);margin-top:10px;transition:opacity .2s,border-color .2s}
.keep.off{opacity:.45}
.keep.off .kbody{pointer-events:none}
.keep .kbody{flex:1;min-width:0}
.keep .label{margin-bottom:6px}
.keep textarea,.keep input.pat{width:100%;border:1px solid var(--line2);border-radius:8px;background:var(--card);padding:8px 10px;outline:0;resize:vertical;font-size:13.5px}
.keep textarea:focus,.keep input.pat:focus{border-color:var(--fg)}
.sw{position:relative;width:34px;height:20px;border-radius:999px;border:0;background:var(--line2);cursor:pointer;flex:none;transition:background .2s;margin-top:1px}
.sw::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2);transition:transform .4s var(--spring)}
.sw[aria-checked=true]{background:var(--fg)}
.app[data-theme=dark] .sw[aria-checked=true]::after{background:#0a0a0a}
.sw[aria-checked=true]::after{transform:translateX(14px)}
.slotbar{display:flex;gap:6px;align-items:center;margin-top:8px;min-height:30px}
`);

function patternNode(text) {
  const span = h('span');
  let last = 0;
  for (const m of String(text || '').matchAll(/\{([^{}\n]{1,24})\}/g)) {
    span.append(text.slice(last, m.index), h('span.slot', m[1] === '#' ? t('episode') : m[1]));
    last = m.index + m[0].length;
  }
  span.append(String(text || '').slice(last));
  return span;
}
function templateCard(tpl, onPick, onMenu) {
  return h('button.tpl', { type: 'button', onclick: (e) => { if (!e.target.closest('.ibtn')) onPick(tpl); } },
    h('div.name', icon(tpl.auto ? 'clock' : tpl.sample ? 'sparkle' : 'bookmark', 14), tpl.name),
    h('div.pat', tpl.title || tpl.body ? patternNode(tpl.title || (tpl.body || '').split('\n')[0]) : [tpl.rating && t(tpl.rating === 'general' ? 'ratingGeneral' : 'ratingEcchi'), tpl.private ? ' · ' + t('vPrivate') : tpl.unlisted ? ' · ' + t('vUnlisted') : '']),
    h('div.mini', (tpl.tags || []).slice(0, 4).map((x) => h('span', tagDict.name(x.id))), (tpl.tags || []).length > 4 && h('span', '+' + ((tpl.tags || []).length - 4))),
    onMenu && h('span.ibtn', { onclick: (e) => onMenu(tpl, e.currentTarget) }, icon('more')));
}

/** 模板库（弹层）。onPick(tpl) 套用。 */
function templateGallery(kind, onPick) {
  const close = sheet((done) => {
    // 搜索：按名称、标题格式、简介、标签（译名和 id）过滤，多个词都要命中
    const q = h('input', { placeholder: t('searchTpl'), spellcheck: false, oninput: () => draw(true) });
    const body = h('div');
    const wrap = h('div', h('div.field', { style: { marginBottom: '16px' } }, icon('search'), q), body);
    const hit = (tpl) => {
      const terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      if (!terms.length) return true;
      const hay = [tpl.name, tpl.title, tpl.body, ...(tpl.tags || []).map((x) => tagDict.name(x.id) + ' ' + x.id)].join(' ').toLowerCase();
      return terms.every((w) => hay.includes(w));
    };
    let lockedHeight = false;
    const draw = (filtering) => {
      clear(body);
      const mine = templates.all().filter(hit);
      const lastRaw = templates.last(kind);
      const last = lastRaw && hit({ ...lastRaw, name: t('lastPublish') }) ? lastRaw : null;
      const samples = templates.samples().filter(hit);
      const grid = (cls) => h('div.tpls' + (filtering ? '' : '.stagger') + (cls || ''));
      const pick = (tpl) => { done(); onPick(tpl); };
      const onMenu = (tpl, anchor) => menu(anchor, [
        { icon: 'pencil', label: t('edit'), onclick: () => { done(); saveTemplateSheet({ kind, title: tpl.title || '', body: tpl.body || '', tags: tpl.tags || [], rating: tpl.rating, private: tpl.private, unlisted: tpl.unlisted, tplId: tpl.id }, { editing: tpl }); } },
        { icon: 'trash', label: t('delete'), danger: true, onclick: () => { templates.remove(tpl.id); draw(); toast(t('deleted'), { action: t('undo'), onAction: () => { templates.upsert(tpl); } }); } },
      ]);
      if (mine.length || last) body.append(h('div.tplgroup', t('myTemplates')), add(grid(), [last && templateCard({ ...last, auto: true, name: t('lastPublish') }, pick), mine.map((tpl) => templateCard(tpl, pick, onMenu))]));
      if (samples.length) body.append(h('div.tplgroup', t('samples')), add(grid(), samples.map((tpl) => templateCard(tpl, pick))));
      if (!body.childNodes.length) body.append(h('div', { style: { padding: '40px 0', textAlign: 'center', color: 'var(--fg3)' } }, t('noResult')));
      // 过滤时弹层高度不跟着结果跳：按第一次的高度撑住
      if (!lockedHeight) requestAnimationFrame(() => { body.style.minHeight = body.offsetHeight + 'px'; lockedHeight = true; });
    };
    // 词库回来之前先摆几张卡片的骨架
    body.append(h('div.skel', { style: { width: '72px', height: '12px', margin: '4px 0 12px' } }), h('div.tpls', [0, 1, 2].map(() => h('div.tpl', { style: { pointerEvents: 'none' } }, skel(90, 14), skel('80%', 12), h('div.row', { style: { gap: '6px' } }, skel(48, 18, 6), skel(36, 18, 6))))));
    tagDict.load().then(() => { draw(false); setTimeout(() => q.focus(), 60); });
    const moreBtn = ibtn('more', '', () => menu(moreBtn, [
      { icon: 'download', label: t('exportTpl'), onclick: templates.export },
      { icon: 'upload', label: t('importTpl'), onclick: () => templates.import((n) => { draw(); toast('+' + n); }) },
    ]));
    return { title: h('span.row', t('templates'), moreBtn), body: wrap };
  }, { width: 720 });
  return close;
}

/** 存为模板。draft 提供当前内容；editing 传入时是修改已有模板。 */
function saveTemplateSheet(draft, { editing, onSaved } = {}) {
  const existing = editing || templates.all().find((x) => x.id === draft.tplId);
  // 套过模板且标题没被改掉填空之外的结构时，优先沿用原来的格式
  // 这份草稿是套模板填出来的：默认沿用原来带填空的格式，而不是这一期填好的具体内容
  const hasSlot = (x) => /\{[^{}\n]{1,24}\}/.test(x || '');
  let titlePattern = editing ? editing.title || '' : hasSlot(draft.tplTitle) ? draft.tplTitle : draft.title || '';
  const bodyPattern = !editing && hasSlot(draft.tplBody) ? draft.tplBody : draft.body || '';
  let counter = existing ? existing.counter | 0 : 0;
  const keep = { title: true, body: !!(draft.body || '').trim(), tags: draft.tags.length > 0, settings: true };

  // 选中的字正好是某个已选标签的译名时，填空名猜成它的类型（角色 / 作品…）
  const guess = (picked) => { const m = draft.tags.find((x) => tagDict.name(x.id) === picked.trim()); return m ? t(TAG_KIND[m.type] || 'general') : ''; };
  let bodyEd = null;
  sheet((done) => {
    const name = h('input', { value: existing ? existing.name : '', placeholder: t('templateName'), maxLength: 40 });
    const titleIn = h('input.pat', { value: titlePattern, spellcheck: false });
    bodyEd = mdEditor({ value: bodyPattern, slotMaker: { guess }, help: true });
    const preview = h('div.pat', { style: { marginTop: '8px', fontSize: '13px', lineHeight: '1.9' } });
    // 标题：选中一段字就在选区上方浮出「设为填空」
    let maker = null, makerKey = '';
    const updateMaker = () => {
      if (maker && maker.asking) return;
      const s = titleIn.selectionStart, e = titleIn.selectionEnd, picked = titleIn.value.slice(s, e);
      const ok = ui.root.activeElement === titleIn && e > s && okSlotText(picked);
      const key = ok ? s + ':' + e : '';
      if (key === makerKey) return;
      makerKey = key;
      if (maker) { const p = maker; maker = null; p.close(); }
      if (!ok) return;
      const a = inputCaretRect(titleIn, s), b = inputCaretRect(titleIn, e);
      const pop = slotMakerPop({ getBoundingClientRect: () => ({ ...a, right: b.right, width: b.right - a.left }) }, picked, guess(picked), (nm) => { titleIn.focus(); titleIn.setRangeText(`{${nm}}`, s, e, 'end'); refresh(); }, () => { if (maker === pop) { maker = null; makerKey = ''; } });
      maker = pop;
    };
    for (const evt of ['select', 'keyup', 'mouseup']) titleIn.addEventListener(evt, updateMaker);
    titleIn.addEventListener('blur', () => setTimeout(() => { if (maker && !maker.asking) updateMaker(); }, 0));
    titleIn.addEventListener('keydown', (e) => { if (e.key === 'Enter' && maker && !maker.asking) { e.preventDefault(); maker.ask(); } });
    const epBtn = btn(t('episode') + ' +1', { sm: true, icon: 'plus', onclick: () => {
      const m = titleIn.value.match(/(\d+)(?!.*\d)/);
      if (!m) return;
      counter = parseInt(m[1], 10);
      titleIn.setRangeText('{#}', m.index, m.index + m[1].length, 'end');
      refresh();
    } });
    const refresh = () => {
      clear(preview).append(patternNode(titleIn.value));
      epBtn.style.display = /\d/.test(titleIn.value.replace(/\{[^}]*\}/g, '')) && !/\{#\}/.test(titleIn.value) ? '' : 'none';
    };
    titleIn.addEventListener('input', refresh);
    const sw = (key, node) => {
      const b = h('button.sw', { type: 'button', role: 'switch', 'aria-checked': String(keep[key]), onclick: () => { keep[key] = !keep[key]; b.setAttribute('aria-checked', String(keep[key])); row.classList.toggle('off', !keep[key]); } });
      const row = h('div.keep' + (keep[key] ? '' : '.off'), b, h('div.kbody', node));
      return row;
    };
    const vis = draft.private ? 'vPrivate' : draft.unlisted ? 'vUnlisted' : 'vPublic';
    const body = h('div',
      h('div.field', icon('bookmark'), name),
      sw('title', [h('div.label', t('keepTitle')), titleIn, preview, h('div.slotbar', h('span.note', icon('sparkle', 14), h('span', t('slotHowTo'))), h('span.sp', { style: { flex: 1 } }), epBtn)]),
      sw('body', [h('div.label', t('keepBody')), bodyEd.el]),
      sw('tags', [h('div.label', t('keepTags')), h('div.chips', draft.tags.map((x) => h('span.chip', { style: { cursor: 'default', height: '26px', fontSize: '12px' } }, tagDict.name(x.id))))]),
      sw('settings', [h('div.label', t('keepSettings')), h('div.chips', h('span.chip', { style: { cursor: 'default', height: '26px', fontSize: '12px' } }, t(draft.rating === 'general' ? 'ratingGeneral' : 'ratingEcchi')), draft.kind === 'video' && h('span.chip', { style: { cursor: 'default', height: '26px', fontSize: '12px' } }, t(vis)))]));
    refresh();
    setTimeout(() => (name.value ? titleIn : name).focus(), 60);

    const build = (id) => ({
      id, name: name.value.trim() || titleIn.value.replace(/\{[^}]*\}/g, '…').slice(0, 24) || t('templates'), counter,
      title: keep.title ? titleIn.value : null, body: keep.body ? bodyEd.value : null, tags: keep.tags ? draft.tags.map((x) => ({ ...x })) : null,
      rating: keep.settings ? draft.rating : null, private: keep.settings && draft.kind === 'video' ? !!draft.private : null, unlisted: keep.settings && draft.kind === 'video' ? !!draft.unlisted : null,
      uses: existing ? existing.uses | 0 : 0,
    });
    const commit = (id) => { const tpl = build(id); templates.upsert(tpl); draft.tplId = tpl.id; done(); toast(t('tplSaved')); onSaved && onSaved(tpl); };
    return {
      title: t(editing ? 'edit' : 'saveAsTemplate'),
      body,
      footer: [btn(t('cancel'), { kind: 'ghost', onclick: done }), existing && !editing && btn(t('saveAsTemplate'), { onclick: () => commit(uid()) }), btn(existing ? t('update') : t('save'), { kind: 'primary', onclick: () => commit(existing ? existing.id : uid()) })],
    };
  }, { width: 600, onClose: () => bodyEd && bodyEd.destroy() });
}

// ── 70-upload.js ────────────────────────────────────────────────
// 第一步：上传。视频一选中就开始传，用户可以直接去填后面的步骤，不用等。

// 格式 / 大小限制都取自站点规则（25-siterules.js）；读不到时不在本地拦，交给服务端。
const fileExt = (name) => ((name || '').match(/\.[^.]+$/) || [''])[0].toLowerCase();
const imageTypeOk = (f) => { const r = siteRules.image(); if (!r || !r.exts.length) return true; const e = fileExt(f.name); return r.exts.includes(e) || (e === '.jpeg' && r.exts.includes('.jpg')); };
const imageSizeOk = (f) => { const r = siteRules.image(); return !r || !r.sizeMB || f.size <= r.sizeMB * MB; };
/**
 * 本地图片预览地址。站点 CSP 的 img-src 不放行 blob:（<img> 和 CSS 背景都会被拦，<video> 不受影响），只能用 data:；
 * 先缩到 max 再转 JPEG，免得十几 MB 的原图整份塞进 DOM。解不了码（webm 等）返回 null。
 */
async function previewDataUrl(file, max = 640) {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close();
    return c.toDataURL('image/jpeg', 0.85);
  } catch { return null; }
}
/** 封面只收静态图：从图库允许的扩展名里去掉视频 / 动图格式。 */
const coverAccept = () => { const r = siteRules.image(); const ex = r && r.exts.length ? r.exts.filter((e) => !['.webm', '.mp4', '.gif'].includes(e)) : []; return ex.length ? [...ex, ex.includes('.jpg') ? '.jpeg' : null].filter(Boolean).join(',') : 'image/jpeg,image/png,image/webp'; };
const imageAccept = () => { const r = siteRules.image(); return r && r.exts.length ? [...r.exts, r.exts.includes('.jpg') ? '.jpeg' : null].filter(Boolean).join(',') : 'image/*,video/webm'; };
const videoAccept = () => { const r = siteRules.video(); return r && r.containers.length ? r.containers.join(',') : 'video/*'; };

function probeVideo(file) {
  return new Promise((resolve) => {
    const v = document.createElement('video');
    const url = URL.createObjectURL(file);
    v.preload = 'metadata';
    v.muted = true;
    v.onloadedmetadata = () => resolve({ url, duration: v.duration, width: v.videoWidth, height: v.videoHeight });
    v.onerror = () => resolve({ url, duration: 0, width: 0, height: 0, broken: true });
    v.src = url;
  });
}
/** 从 MP4 头尾各读一段，找编码标识（moov 可能在开头也可能在末尾）。只做提示用，读不到就返回 null。 */
async function detectCodecs(file) {
  try {
    const n = 4 * MB;
    const parts = [file.slice(0, n), file.size > n ? file.slice(Math.max(n, file.size - n)) : null].filter(Boolean);
    const text = (await Promise.all(parts.map((b) => b.arrayBuffer()))).map((buf) => new TextDecoder('latin1').decode(new Uint8Array(buf))).join('');
    const pick = (list) => { for (const [tag, name] of list) if (text.includes(tag)) return name; return null; };
    return {
      video: pick([['avc1', 'H.264'], ['avc3', 'H.264'], ['hvc1', 'H.265'], ['hev1', 'H.265'], ['av01', 'AV1'], ['vp09', 'VP9'], ['mp4v', 'MPEG-4']]),
      audio: pick([['mp4a', 'AAC'], ['Opus', 'Opus'], ['ac-3', 'AC-3'], ['ec-3', 'E-AC-3'], ['fLaC', 'FLAC'], ['.mp3', 'MP3']]),
    };
  } catch { return null; }
}
/** 实际播一小段数帧数，估帧率；浏览器不支持或放不出来就返回 null。 */
function measureFps(url) {
  return new Promise((resolve) => {
    const v = document.createElement('video');
    if (!('requestVideoFrameCallback' in v)) return resolve(null);
    v.muted = true; v.playsInline = true; v.src = url;
    const times = [];
    const done = (val) => { v.pause(); v.removeAttribute('src'); v.load(); resolve(val); };
    const tick = (_, m) => {
      times.push(m.mediaTime);
      if (times.length >= 24) {
        const d = times.slice(1).map((x, i) => x - times[i]).filter((x) => x > 0).sort((a, b) => a - b);
        const med = d[Math.floor(d.length / 2)];
        return done(med ? Math.round(1 / med) : null);
      }
      v.requestVideoFrameCallback(tick);
    };
    v.requestVideoFrameCallback(tick);
    v.play().catch(() => done(null));
    setTimeout(() => done(null), 4000);
  });
}

/** 从本地文件里均匀截 n 帧，给封面选择和预览卡在服务端缩略图出来之前用。 */
async function captureFrames(url, duration, n = 16) {
  const v = document.createElement('video');
  v.muted = true;
  v.src = url;
  await new Promise((r) => { v.onloadeddata = r; v.onerror = r; });
  if (!v.videoWidth) return [];
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = Math.round((320 * v.videoHeight) / v.videoWidth);
  const ctx = c.getContext('2d');
  const out = [];
  for (let i = 0; i < n; i++) {
    v.currentTime = (duration * (i + 0.5)) / n;
    await new Promise((r) => { v.onseeked = r; setTimeout(r, 1500); });
    try { ctx.drawImage(v, 0, 0, c.width, c.height); out.push(c.toDataURL('image/jpeg', 0.7)); } catch { break; }
  }
  return out;
}

STYLE.push(`
.drop{position:relative;display:grid;place-items:center;min-height:320px;border-radius:16px;border:1.5px dashed var(--line2);background:var(--card);cursor:pointer;overflow:hidden;
  transition:border-color .2s,background .2s,transform .5s var(--spring)}
.drop:hover{border-color:var(--fg3)}
.drop.over{border-color:var(--fg);border-style:solid;transform:scale(1.012);background:var(--sunk)}
.drop.bad{animation:shake .4s}
.drop .hint{display:flex;flex-direction:column;align-items:center;gap:14px;font-weight:500;font-size:15px}
.drop .orb{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;border:1px solid var(--line);background:var(--bg);box-shadow:0 1px 2px rgba(0,0,0,.05);animation:float 3.2s ease-in-out infinite}
.drop.over .orb{animation:none;transform:translateY(-6px) scale(1.1);transition:transform .4s var(--spring)}
@keyframes float{50%{transform:translateY(-5px)}}
.specs{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.spec{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 9px;border-radius:999px;border:1px solid var(--line);font-size:12px;color:var(--fg2);font-weight:500;transition:all .25s}
.spec.ok{color:var(--green);border-color:color-mix(in srgb,var(--green) 40%,transparent)}
.spec.no{color:var(--red);border-color:var(--red);background:color-mix(in srgb,var(--red) 8%,transparent)}
.stagebox{position:relative;border-radius:16px;overflow:hidden;background:#000;border:1px solid var(--line);animation:rise .5s var(--ease)}
.stagebox video,.stagebox img.poster{display:block;width:100%;max-height:380px;aspect-ratio:16/9;object-fit:contain;background:#000}
.upbar{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--card);margin-top:12px}
.upbar .name{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.upbar .meta{color:var(--fg3);font-size:12.5px;white-space:nowrap}
.ring{position:relative;width:34px;height:34px;flex:none}
.ring>svg{transform:rotate(-90deg)}
.ring circle{fill:none;stroke-width:3;stroke:var(--line)}
.ring circle.v{stroke:var(--fg);stroke-linecap:round;transition:stroke-dashoffset .35s var(--ease),stroke .3s}
.ring.spin2>svg{animation:spin 1.1s linear infinite}
.ring.done circle.v{stroke:var(--green)}
.ring.err circle.v{stroke:var(--red)}
.ring .mid{position:absolute;inset:0;display:grid;place-items:center;font-size:10px;font-weight:600}
.ring.done .mid{color:var(--green);animation:pop .45s var(--spring)}
.srcsw{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.imgs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:12px}
.imgc{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;border:1px solid var(--line);background:var(--sunk) center/cover;cursor:grab;animation:pop .4s var(--spring);transition:transform .3s var(--ease),opacity .2s,box-shadow .2s}
.imgc.drag{opacity:.35}
.imgc.target{box-shadow:0 0 0 2px var(--fg);transform:scale(.96)}
.imgc .no{position:absolute;left:8px;top:8px;min-width:22px;height:22px;padding:0 6px;border-radius:7px;background:rgba(0,0,0,.6);color:#fff;font-size:12px;font-weight:600;display:grid;place-items:center;backdrop-filter:blur(6px)}
.imgc .rm{position:absolute;right:6px;top:6px;width:26px;height:26px;border-radius:8px;border:0;background:rgba(0,0,0,.6);color:#fff;display:grid;place-items:center;cursor:pointer;opacity:0;transition:opacity .15s;backdrop-filter:blur(6px)}
.imgc:hover .rm{opacity:1}
.imgc .veil{position:absolute;inset:0;background:rgba(0,0,0,.5);display:grid;place-items:center;color:#fff;transition:opacity .3s}
.imgc .veil i{position:absolute;left:0;bottom:0;height:3px;background:#fff;transition:width .2s}
.imgc.err{border-color:var(--red)}
.drop.slim{min-height:88px}.drop.slim .hint{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:12px;padding:16px}
.drop.slim .orb{width:40px;height:40px;border-radius:12px}
`);

function progressRing() {
  const C = 2 * Math.PI * 14;
  const el = h('div.ring');
  el.innerHTML = `<svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="14"/><circle class="v" cx="17" cy="17" r="14" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>`;
  const mid = h('div.mid.mono');
  el.append(mid);
  const v = el.querySelector('.v');
  return {
    el,
    set(state, p = 0) {
      el.className = 'ring' + (state === 'spin' ? ' spin2' : state === 'done' ? ' done' : state === 'err' ? ' err' : '');
      v.style.strokeDashoffset = C * (1 - (state === 'spin' ? 0.28 : state === 'done' || state === 'err' ? 1 : p));
      clear(mid);
      if (state === 'done') mid.append(icon('check', 16));
      else if (state === 'err') mid.append(icon('x', 14));
      else if (state === 'progress') mid.textContent = Math.round(p * 100);
    },
  };
}

/**
 * 视频上传控制器：负责校验、上传、等服务端处理，状态变化时通知界面。
 * state: { phase: idle|uploading|waiting|active|done|error, progress, loaded, elapsed, error, name, size, localUrl, meta, frames }
 */
/** YouTube 链接 → 视频 id。带不带 https://、www / m / music、watch?v= / youtu.be / shorts / embed / live 都认；认不出返回 null。 */
function youtubeId(input) {
  let s = String(input || '').trim();
  if (!s) return null;
  if (!/^[a-z]+:\/\//i.test(s)) s = 'https://' + s;
  let u;
  try { u = new URL(s); } catch { return null; }
  const host = u.hostname.toLowerCase().replace(/^(www|m|music)\./, '');
  const ok = (id) => (/^[\w-]{11}$/.test(id || '') ? id : null);
  if (host === 'youtu.be') return ok(u.pathname.split('/')[1]);
  if (host !== 'youtube.com' && host !== 'youtube-nocookie.com') return null;
  if (u.searchParams.get('v')) return ok(u.searchParams.get('v'));
  const [, a, b] = u.pathname.split('/');
  return ['shorts', 'embed', 'live', 'v'].includes(a) ? ok(b) : null;
}
/** 提交给站点用的写法：站点只认 www.youtube.com / youtu.be，缩略图也按 ?v= 取 id。 */
const youtubeUrl = (id) => 'https://www.youtube.com/watch?v=' + id;

function videoUploader(draft, notify) {
  const state = { phase: draft.file ? 'done' : 'idle', progress: 0, frames: [] };
  let job = null, token = 0;
  const set = (patch) => { Object.assign(state, patch); notify(state); };

  async function check(file) {
    const meta = await probeVideo(file);
    const fails = [];
    const R = siteRules.video();
    if (R && R.containers.length && !R.containers.includes(fileExt(file.name))) fails.push('type');
    if (!meta.broken && R) {
      if (!svc.isStaff && R.minDur && meta.duration < R.minDur) fails.push('duration');
      if (R.minW && R.minH && meta.width * meta.height < R.minW * R.minH) fails.push('resolution');
    }
    if (svc.sizeLimit && file.size > svc.sizeLimit) fails.push('size');
    return { meta, fails };
  }

  async function start(file) {
    const my = ++token;
    if (job) job.abort();
    const { meta, fails } = await check(file);
    if (fails.length) { URL.revokeObjectURL(meta.url); set({ probe: { name: file.name, size: file.size, meta, fails } }); detectCodecs(file).then((codec) => { if (my === token && state.probe) set({ probe: { ...state.probe, meta: { ...meta, codec } } }); }); return fails; }
    draft.file = null;
    draft.fileName = file.name;
    set({ phase: 'uploading', progress: 0, loaded: 0, error: null, name: file.name, size: file.size, localUrl: meta.url, meta, frames: [], probe: null });
    // 编码、帧率只用来提示会不会被重新编码，不挡上传
    detectCodecs(file).then((codec) => { if (my === token) set({ meta: { ...state.meta, codec } }); });
    measureFps(meta.url).then((fps) => { if (my === token) set({ meta: { ...state.meta, fps } }); });
    captureFrames(meta.url, meta.duration).then((frames) => { if (my === token) set({ frames }); });
    try {
      job = svc.uploadVideo(file, (p, loaded) => my === token && set({ progress: p, loaded }));
      const { id, key } = await job.promise;
      if (my !== token) return [];
      set({ phase: 'waiting', elapsed: 0 });
      const data = await svc.waitProcessed(id, key, (s) => my === token && set({ phase: s.status === 'active' ? 'active' : 'waiting', elapsed: s.elapsed }), () => my !== token);
      if (my !== token || !data) return [];
      draft.file = data;
      set({ phase: 'done' });
    } catch (e) {
      if (my !== token || e.status === -1) return [];
      // 上传失败体：{ message, reason:'fileTooLarge'|'invalidMime'|'unknown' } 或校验错 { errors:[{ field:'file.mimetype' }] }
      const d = e.data || {}, f0 = (d.errors || [])[0];
      const reason = d.reason === 'invalidMime' || (f0 && f0.field === 'file.mimetype') ? 'errType' : d.reason === 'fileTooLarge' ? 'srv_fileTooLarge' : e.status === 0 ? 'errNetwork' : e.status === 422 ? 'errProcess' : e.status === 401 ? 'errLogin' : 'errUpload';
      const other = f0 && f0.field !== 'file.mimetype';
      set({ phase: 'error', error: reason, errorText: other ? e.text : null, retry: () => start(file) });
    }
    return [];
  }
  function reset() { token++; if (job) job.abort(); draft.file = null; draft.fileName = null; set({ phase: 'idle', progress: 0, localUrl: null, frames: [], error: null, probe: null, meta: null, size: 0 }); }
  return { state, start, reset, get busy() { return ['uploading', 'waiting', 'active'].includes(state.phase); } };
}

/** 图片上传控制器：多张并行上传，支持排序和移除。items: [{key, url, file(服务端文件对象), progress, error}] */
function imageUploader(draft, notify) {
  const items = (draft.files || []).map((f) => ({ key: f.id, url: thumbUrl.file(f), file: f, progress: 1 }));
  const sync = () => { draft.files = items.filter((x) => x.file).map((x) => x.file); notify(); };
  function add(fileList) {
    const bad = [];
    for (const file of fileList) {
      if (!imageTypeOk(file)) { bad.push('errImgType'); continue; }
      if (!imageSizeOk(file)) { bad.push('errImgSize'); continue; }
      if (items.length >= 100) break;
      const item = { key: uid(), url: null, name: file.name, size: file.size, mime: file.type, progress: 0 };
      items.push(item);
      if (file.type.startsWith('image')) previewDataUrl(file).then((u) => { if (u && items.includes(item)) { item.url = u; notify(item); } });
      const job = svc.uploadImage(file, (p) => { item.progress = p; notify(item); });
      item.abort = job.abort;
      job.promise.then((res) => { item.file = res.id && res.name ? res : { id: res.id, type: 'image', name: file.name, mime: file.type, size: file.size }; item.progress = 1; sync(); }, (e) => { if (e.status !== -1) { item.error = true; item.errorText = e.text; notify(); } });
    }
    notify();
    return bad;
  }
  function remove(item) { item.abort && !item.file && item.abort(); items.splice(items.indexOf(item), 1); sync(); }
  function move(from, to) { const [it] = items.splice(from, 1); items.splice(to, 0, it); sync(); }
  return { items, add, remove, move, get busy() { return items.some((x) => !x.file && !x.error); } };
}

function dropzone({ accept, multiple, label, specs, onFiles, slim }) {
  const input = h('input', { type: 'file', accept, multiple, style: { display: 'none' }, onchange: () => { if (input.files.length) onFiles([...input.files]); input.value = ''; } });
  const text = h('span', label);
  const specEls = {};
  const el = h('div.drop' + (slim ? '.slim' : ''), { tabIndex: 0, role: 'button', onclick: () => input.click(), onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } } },
    h('div.hint', h('div.orb', icon('upload', slim ? 18 : 24)), text, specs && h('div.specs', specs.map(([key, lbl]) => (specEls[key] = h('span.spec', lbl))))), input);
  let depth = 0;
  el.addEventListener('dragenter', (e) => { e.preventDefault(); depth++; el.classList.add('over'); text.textContent = t('dropHere'); });
  el.addEventListener('dragover', (e) => e.preventDefault());
  el.addEventListener('dragleave', () => { if (--depth <= 0) { depth = 0; el.classList.remove('over'); text.textContent = label; } });
  el.addEventListener('drop', (e) => { e.preventDefault(); depth = 0; el.classList.remove('over'); text.textContent = label; const files = [...e.dataTransfer.files]; if (files.length) onFiles(multiple ? files : files.slice(0, 1)); });
  el.flag = (fails) => {
    for (const k in specEls) specEls[k].className = 'spec' + (fails.includes(k) ? ' no' : '');
    if (fails.length) { el.classList.remove('bad'); void el.offsetWidth; el.classList.add('bad'); }
  };
  el.pick = () => input.click();
  return el;
}

function uploadStepVideo(ctx) {
  const { draft, uploader } = ctx;
  const box = h('div');
  const ring = progressRing();
  const statusName = h('div.name'), statusMeta = h('div.meta.mono');
  const specs = null;
  const panel = checkPanel();
  const facts = (s) => {
    if (s.probe) return { size: s.probe.size, ...s.probe.meta, fails: s.probe.fails };
    if (s.meta && s.size) return { size: s.size, ...s.meta };
    const f = draft.file;
    return f ? { size: f.size, width: f.width, height: f.height, duration: f.duration, codec: null } : null;
  };
  const onFiles = async ([file]) => { const fails = await uploader.start(file); if (fails.length) { ensureZone(); zone.flag(fails); } };
  let zone = null, stage = null, mode = null;
  const ensureZone = () => { if (mode === 'zone') return; mode = 'zone'; zone = dropzone({ accept: videoAccept(), label: t('dropVideo'), specs, onFiles }); clear(box).append(zone); };
  const drawPanel = (s) => { panel.el.style.display = draft.source === 'embed' ? 'none' : ''; if (draft.source !== 'embed') panel.update(videoCheckRows(facts(s))); };
  const embedIn = h('input', { value: draft.embedUrl || '', placeholder: t('embedPh'), spellcheck: false, oninput: () => { draft.embedUrl = embedIn.value.trim(); drawEmbed(); ctx.changed(); } });
  const embedPrev = h('div');
  const embedNote = h('div.note', { style: { marginTop: '8px' } });
  let shownId = null;
  const drawEmbed = () => {
    const id = youtubeId(draft.embedUrl);
    const bad = !!draft.embedUrl && !id;
    clear(embedNote).append(icon(bad ? 'warn' : 'link', 14), h('span', bad ? t('embedBad') : siteRules.text('videoForm.embedUrlDescription') || t('embedPh')));
    embedNote.style.color = bad ? 'var(--red)' : '';
    if (id === shownId) return;
    shownId = id;
    clear(embedPrev);
    if (id) embedPrev.append(h('div.stagebox', { style: { marginTop: '12px' } }, h('img.poster', { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, referrerPolicy: 'no-referrer' })));
  };

  function draw(s) {
    drawPanel(s);
    if (draft.source === 'embed') {
      if (mode !== 'embed') { mode = 'embed'; clear(box).append(h('div.field', { style: { height: '48px' } }, icon('link'), embedIn), embedNote, embedPrev); drawEmbed(); setTimeout(() => embedIn.focus(), 60); }
      return;
    }
    if (s.phase === 'idle') return ensureZone();
    if (mode !== 'stage') {
      mode = 'stage';
      const media = s.localUrl ? h('video', { src: s.localUrl, controls: true, muted: true, playsInline: true, preload: 'metadata' })
        : h('img.poster', { src: thumbUrl.video(draft, draft.thumbnail) || '', referrerPolicy: 'no-referrer' });
      stage = h('div.stagebox', media);
      const pick = h('input', { type: 'file', accept: videoAccept(), style: { display: 'none' }, onchange: () => pick.files[0] && onFiles([pick.files[0]]) });
      clear(box).append(stage, h('div.upbar', ring.el, h('div.grow', statusName, statusMeta), pick,
        btn(t('replace'), { sm: true, icon: 'swap', onclick: () => pick.click() }), ibtn('trash', t('remove'), () => uploader.reset())));
    }
    statusName.textContent = s.name || draft.fileName || (draft.file && draft.file.name) || '';
    const f = draft.file;
    if (s.phase === 'uploading') { ring.set('progress', s.progress); statusMeta.textContent = `${t('uploading')} · ${fmtSize(s.loaded || 0)} / ${fmtSize(s.size)}`; }
    else if (s.phase === 'waiting') { ring.set('spin'); statusMeta.textContent = `${t('queued')} · ${fmtClock(s.elapsed || 0)}`; }
    else if (s.phase === 'active') { ring.set('spin'); statusMeta.textContent = `${t('processing')} · ${fmtClock(s.elapsed || 0)}`; }
    else if (s.phase === 'done') { ring.set('done'); statusMeta.textContent = f ? [f.width && `${f.width}×${f.height}`, f.duration && fmtDuration(f.duration), f.size && fmtSize(f.size)].filter(Boolean).join(' · ') : t('ready'); }
    else if (s.phase === 'error') { ring.set('err'); clear(statusMeta).append(s.errorText || t(s.error), ' · ', h('a', { href: '#', style: { color: 'var(--fg)' }, onclick: (e) => { e.preventDefault(); s.retry(); } }, t('retry'))); }
  }
  const off = ctx.bus.on('upload', draw);
  const source = ctx.mode === 'create' && segmented([{ value: 'file', label: t('file'), icon: 'upload' }, { value: 'embed', label: t('embed'), icon: 'link' }], draft.source, (v) => { draft.source = v; mode = null; draw(uploader.state); ctx.changed(); });
  draw(uploader.state);
  return { el: h('div', source && h('div.srcsw', source, ctx.cooldownChip()), box, panel.el, creatorLinks()), dispose: off };
}

function uploadStepImage(ctx) {
  const { images } = ctx;
  const grid = h('div.imgs');
  const zoneBox = h('div');
  const cells = new Map();
  let dragging = null, slim = null;
  function draw(changed) {
    // 快路径只更新进度；预览图刚生成（url 变了）要走下面的完整绘制去换图
    if (changed && cells.has(changed.key) && cells.get(changed.key).url === (changed.url || null)) { const c = cells.get(changed.key); c.bar.style.width = changed.progress * 100 + '%'; return; }
    const wantSlim = images.items.length > 0;
    if (wantSlim !== slim) {
      slim = wantSlim;
      const zone = dropzone({ accept: imageAccept(), multiple: true, slim, label: t('dropImage'), onFiles: (files) => {
        rejected = files.filter((f) => !imageTypeOk(f) || !imageSizeOk(f)).map((f) => ({ name: f.name, type: !imageTypeOk(f) }));
        const bad = images.add(files);
        if (bad.length) { zone.flag([]); toast(t(bad[0]), { error: true }); }
        drawPanel();
      } });
      clear(zoneBox).append(zone);
    }
    for (const [key, c] of cells) if (!images.items.some((x) => x.key === key)) { c.el.remove(); cells.delete(key); }
    images.items.forEach((item, i) => {
      let c = cells.get(item.key);
      if (!c) {
        const bar = h('i');
        const veil = h('div.veil', h('div.spin'), bar);
        const no = h('span.no.mono');
        const ph = h('div.veil', { style: { background: 'none', color: 'var(--fg3)' } }, icon('film', 28));
        const el = h('div.imgc', { draggable: !matchMedia('(hover:none)').matches }, ph, no, veil,
          h('button.rm', { type: 'button', onclick: () => images.remove(item) }, icon('x', 14)));
        el.addEventListener('dragstart', (e) => { dragging = item; el.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; });
        el.addEventListener('dragend', () => { dragging = null; el.classList.remove('drag'); grid.querySelectorAll('.target').forEach((x) => x.classList.remove('target')); });
        el.addEventListener('dragover', (e) => { if (dragging && dragging !== item) { e.preventDefault(); el.classList.add('target'); } });
        el.addEventListener('dragleave', () => el.classList.remove('target'));
        el.addEventListener('drop', (e) => { e.preventDefault(); if (dragging && dragging !== item) flip(() => images.move(images.items.indexOf(dragging), images.items.indexOf(item))); });
        touchReorder(el, item);
        c = { el, bar, veil, no, ph, url: null };
        cells.set(item.key, c);
      }
      // 预览图是异步生成的（见 previewDataUrl），格子先建好，图到了再换上
      if (item.url && c.url !== item.url) { c.url = item.url; c.el.style.backgroundImage = `url(${item.url})`; c.ph.remove(); }
      c.no.textContent = i + 1;
      c.bar.style.width = item.progress * 100 + '%';
      c.veil.style.opacity = item.file ? 0 : 1;
      c.veil.style.pointerEvents = 'none';
      c.el.classList.toggle('err', !!item.error);
      c.el.title = item.error ? t('errUpload') + (item.errorText ? sepColon() + item.errorText : '') : '';
      if (item.error) clear(c.veil).append(icon('warn', 22));
      if (grid.children[i] !== c.el) grid.insertBefore(c.el, grid.children[i] || null);
    });
  }
  /**
   * 触屏排序：HTML 拖放在手机浏览器上靠不住。长按 350ms 拿起格子，跟手移动，松手落到手指下那一格；
   * 长按前手指一动就算滚动页面，不拿起。
   */
  function touchReorder(el, item) {
    let timer = 0, sx = 0, sy = 0, lifted = false, over = null, id = null;
    // 拿起后拦住页面滚动（pointer 事件拦不住，要在 touchmove 上 preventDefault）
    const block = (e) => { if (lifted) e.preventDefault(); };
    const move = (e) => {
      if (e.pointerId !== id) return;
      if (!lifted) { if (Math.hypot(e.clientX - sx, e.clientY - sy) > 8) clean(); return; }
      el.style.transform = `translate(${e.clientX - sx}px,${e.clientY - sy}px) scale(1.04)`;
      el.style.pointerEvents = 'none';
      const hit = ui.root.elementFromPoint(e.clientX, e.clientY);
      el.style.pointerEvents = '';
      const cell = hit && hit.closest && hit.closest('.imgc');
      const next = cell && cell !== el && grid.contains(cell) ? cell : null;
      if (next !== over) { if (over) over.classList.remove('target'); over = next; if (over) over.classList.add('target'); }
    };
    const up = (e) => {
      if (e.pointerId !== id) return;
      const target = lifted && over && [...cells].find(([, c]) => c.el === over);
      clean();
      const other = target && images.items.find((x) => x.key === target[0]);
      if (other) flip(() => images.move(images.items.indexOf(item), images.items.indexOf(other)));
    };
    const cancel = (e) => { if (e.pointerId === id) clean(); };
    // 手势期间才挂全局监听，松手即摘，格子删掉也不留残余
    function clean() {
      clearTimeout(timer); timer = 0;
      if (lifted) { el.classList.remove('drag'); el.style.transform = ''; el.style.zIndex = ''; if (over) over.classList.remove('target'); }
      lifted = false; over = null; id = null;
      removeEventListener('touchmove', block, { capture: true });
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', cancel);
    }
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || e.target.closest('.rm')) return;
      clean();
      id = e.pointerId; sx = e.clientX; sy = e.clientY;
      addEventListener('touchmove', block, { passive: false, capture: true });
      addEventListener('pointermove', move);
      addEventListener('pointerup', up);
      addEventListener('pointercancel', cancel);
      timer = setTimeout(() => { timer = 0; lifted = true; el.classList.add('drag'); el.style.zIndex = '3'; navigator.vibrate && navigator.vibrate(12); }, 350);
    });
    el.addEventListener('contextmenu', (e) => { if (timer || lifted) e.preventDefault(); });
  }
  /** 排序时让其余格子滑到新位置。 */
  function flip(mutate) {
    const before = new Map([...cells].map(([k, c]) => [k, c.el.getBoundingClientRect()]));
    mutate();
    for (const [k, c] of cells) {
      const a = before.get(k), b = c.el.getBoundingClientRect();
      if (a && (a.left !== b.left || a.top !== b.top)) c.el.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  }
  // 检查面板：每张的格式、最大一张的大小、被拒的文件
  const panel = checkPanel();
  let rejected = [];
  const ext = (it) => (it.mime || (it.file && it.file.mime) || '').split('/')[1] || (it.name || '').split('.').pop();
  const imgFmtHint = () => { const r = siteRules.image(); return r ? r.exts.map((x) => x.replace('.', '').toUpperCase()).join(' · ') : ''; };
  const imgSizeHint = () => { const r = siteRules.image(); return r && r.sizeMB ? t('fImgSize', { n: r.sizeMB }) : ''; };
  function drawPanel() {
    const items = images.items.filter((x) => !x.error);
    const has = items.length > 0;
    const counts = {};
    for (const it of items) { const e = String(ext(it) || '?').replace('jpeg', 'jpg').toUpperCase(); counts[e] = (counts[e] || 0) + 1; }
    const sizes = items.map((it) => (it.file && it.file.size) || it.size || 0);
    const biggest = Math.max(0, ...sizes);
    const badType = rejected.filter((x) => x.type), badSize = rejected.filter((x) => !x.type);
    panel.update([
      { key: 'fmt', icon: 'picture', label: t('fFormat'), value: has ? Object.entries(counts).map(([k, n]) => `${k} ×${n}`).join(' · ') : null, hint: imgFmtHint() + (badType.length ? ' — ' + t('fRejected', { n: badType.length }) + badType.map((x) => x.name).join('、') : ''), status: badType.length ? 'no' : has ? 'ok' : null },
      { key: 'size', icon: 'file', label: t('fSize'), value: has && biggest ? t('fBiggest', { n: fmtSize(biggest) }) : null, hint: imgSizeHint() + (badSize.length ? ' — ' + t('fRejected', { n: badSize.length }) + badSize.map((x) => x.name).join('、') : ''), status: badSize.length ? 'no' : has ? 'ok' : null },
      { key: 'count', icon: 'layers', label: t('fCount'), value: has ? String(items.length) : null, hint: t(matchMedia('(hover:none)').matches ? 'fImgOrderTouch' : 'fImgOrder'), status: null },
    ]);
  }
  const off = ctx.bus.on('images', (it) => { draw(it); if (!it) drawPanel(); });
  draw();
  drawPanel();
  return { el: h('div', ctx.mode === 'create' && h('div.srcsw', h('span', { style: { flex: 1 } }), ctx.cooldownChip()), zoneBox, grid, panel.el, creatorLinks()), dispose: off };
}


// ── 文件检查面板：上传前列出每条要求，选了文件后逐条对上实际值 ──────────────
// 规则抄自原版发布页「创作者须知」：编码不符或码率超限不会被拒，但会被 Iwara 重新编码（琥珀色）；硬性要求不符（红色）。
const LINK_ICON = { faq: 'chat', compression: 'film', tutorial: 'bookmark' };
STYLE.push(`
.fchk{margin-top:14px;border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden}
.fchk .fr{display:grid;grid-template-columns:30px 76px minmax(0,1fr) auto;align-items:center;gap:10px;min-height:46px;padding:8px 14px;border-top:1px solid var(--line)}
.fchk .fr:first-child{border-top:0}
.fchk .fi{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--sunk);color:var(--fg2);transition:background .3s,color .3s}
.fchk .fl{font-size:13px;font-weight:500}
.fchk .fv{display:flex;flex-direction:column;min-width:0}
.fchk .fv b{font-weight:600;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fchk .fv small{font-size:12px;color:var(--fg3);line-height:1.45}
.fchk .fs{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 9px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap;animation:pop .4s var(--spring)}
.fchk .fr.ok .fi{background:color-mix(in srgb,var(--green) 12%,transparent);color:var(--green)}
.fchk .fr.ok .fs{color:var(--green);background:color-mix(in srgb,var(--green) 10%,transparent)}
.fchk .fr.warn .fi{background:color-mix(in srgb,var(--amber) 14%,transparent);color:var(--amber)}
.fchk .fr.warn .fs{color:var(--amber);background:color-mix(in srgb,var(--amber) 12%,transparent)}
.fchk .fr.no .fi{background:color-mix(in srgb,var(--red) 12%,transparent);color:var(--red)}
.fchk .fr.no .fs{color:var(--red);background:color-mix(in srgb,var(--red) 10%,transparent)}
.fchk .fr.wait .fs{color:var(--fg3)}
.fchk .fr.wait .fs .spin{width:11px;height:11px}
.fchk .more{justify-self:start;cursor:help;text-decoration:underline dotted;text-underline-offset:3px}
.btable{width:100%;border-collapse:collapse;font-size:12.5px}
.btable th,.btable td{padding:5px 12px;text-align:right;white-space:nowrap}
.btable th{font-weight:600;color:var(--fg3);font-size:11.5px}
.btable td:first-child,.btable th:first-child{text-align:left;font-weight:600}
.btable tr.cur td{background:color-mix(in srgb,var(--amber) 12%,transparent)}
.btable tr+tr td{border-top:1px solid var(--line)}
.clinks{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:12px}
.clinks .label{margin-right:4px}
.clinks a{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:8px;color:var(--fg2);font-size:12.5px;font-weight:500;text-decoration:none;transition:background .15s,color .15s}
.clinks a:hover{background:var(--sunk);color:var(--fg)}
.clinks a .ic{color:var(--fg3)}
`);

/** 创作者链接：地址和文案都取自站点（发布页代码块里的链接 + 对应语言的文案）。 */
function creatorLinks() {
  const links = siteRules.links();
  if (!links.length) return null;
  return h('div.clinks', h('span.label', siteRules.text('videoForm.creatorInformation.creatorLinks') || t('creatorLinks')),
    links.map(({ href, key }) => h('a', { href, target: '_blank', rel: 'noopener' }, icon(LINK_ICON[key.split('.').pop()] || 'external', 14), siteRules.text(key) || key.split('.').pop(), icon('external', 12))));
}

/** rows: [{ key, icon, label, value?, hint, status? ('ok'|'warn'|'no'|'wait'), statusText?, more? }]，按 key 原地更新，不整块重建。 */
function checkPanel() {
  const el = h('div.fchk');
  const rows = new Map();
  function update(list) {
    const keep = new Set(list.map((r) => r.key));
    for (const [k, r] of rows) if (!keep.has(k)) { r.el.remove(); rows.delete(k); }
    list.forEach((r, i) => {
      let row = rows.get(r.key);
      if (!row) {
        row = { el: h('div.fr'), sig: '' };
        rows.set(r.key, row);
      }
      if (el.children[i] !== row.el) el.insertBefore(row.el, el.children[i] || null);
      const sig = JSON.stringify([r.status, r.value, r.hint, r.statusText]);
      if (sig === row.sig) return;
      row.sig = sig;
      row.el.className = 'fr' + (r.status ? '.' + r.status : '').replace('.', ' ');
      const hint = h('small', r.hint);
      if (r.more) { hint.classList.add('more'); hoverPanel(hint, r.more); }
      // 还在测（码率、编码）：值和结论都先摆骨架
      const waiting = r.status === 'wait';
      const badge = waiting ? h('span.fs', { 'aria-label': t('fChecking') }, skel(58, 18, 999)) : r.status && h('span.fs', icon(r.status === 'ok' ? 'check' : 'warn', 12), r.statusText || t(r.status === 'ok' ? 'fOk' : r.status === 'warn' ? 'fReencode' : r.status === 'no' ? 'fBad' : 'fChecking'));
      add(clear(row.el), [h('span.fi', icon(r.icon, 16)), h('span.fl', r.label), h('div.fv', waiting && !r.value ? skel(96, 12) : r.value && h('b', r.value), hint), badge || h('span')]);
    });
  }
  return { el, update };
}

function bitrateTable(B, tier) {
  return () => h('div', { style: { width: '300px', padding: '2px' } }, h('table.btable', h('tr', h('th', ''), B.fps.map((f) => h('th', f + ' FPS'))),
    B.rows.map(([p, ...caps]) => h('tr' + (p === tier ? '.cur' : ''), h('td', p + 'p'), caps.map((c) => h('td.mono', c))))),
    siteRules.text('videoForm.creatorInformation.bitrate.over') && h('div', { style: { padding: '8px 12px 4px', fontSize: '12px', lineHeight: '1.55', color: 'var(--fg3)' } }, siteRules.text('videoForm.creatorInformation.bitrate.over')));
}

/** 视频要求 + 实际值。规则全部取自站点（siteRules）；某条规则读不到，那一行只显示实际值、不判状态。
 *  facts: { size, width, height, duration, codec:{video,audio}, fps, fails:[] } 或 null（还没选文件）。 */
function videoCheckRows(facts) {
  const f = facts || {};
  const has = !!facts, fails = f.fails || [];
  const R = siteRules.video() || {}, B = siteRules.bitrate();
  const st = (rule, bad, warn, unknown) => (!has || !rule ? null : bad ? 'no' : unknown ? 'wait' : warn ? 'warn' : 'ok');
  // 码率：按短边落到哪一档；帧率测出来就取不超过它的那一列，测不出来就看是否落在最低列和最高列之间
  const short = Math.min(f.width || 0, f.height || 0);
  const row = B && (B.rows.find(([p]) => short <= p) || B.rows[B.rows.length - 1]);
  const caps = row ? row.slice(1) : [];
  const col = B && f.fps ? Math.max(0, B.fps.reduce((k, x, i) => (f.fps >= x - 5 ? i : k), 0)) : null;
  const kbps = f.size && f.duration ? Math.round((f.size * 8) / f.duration / 1000) : null;
  const cap = col != null ? caps[col] : null;
  const over = kbps != null && caps.length && (cap != null ? kbps > cap : kbps > caps[caps.length - 1]);
  const maybe = kbps != null && cap == null && caps.length > 1 && kbps > caps[0] && kbps <= caps[caps.length - 1];
  const codecs = R.codecs || [];
  const codecOk = f.codec && codecs.length ? codecs.includes(f.codec.video) && (!f.codec.audio || codecs.includes(f.codec.audio)) : null;
  const sizeMB = svc.sizeLimit ? svc.sizeLimit / MB : null;
  return [
    { key: 'codec', icon: 'film', label: t('fCodec'), value: has && f.codec ? [f.codec.video || '?', f.codec.audio || t('fNoAudio')].join(' · ') : null,
      hint: codecOk === false ? siteRules.text('videoForm.creatorInformation.restrictions.wrongFormat') : [...(R.containers || []).map((x) => x.replace('.', '').toUpperCase()), ...codecs].join(' · '),
      status: fails.includes('type') ? 'no' : f.codec === null ? null : st(codecs.length, false, codecOk === false, f.codec === undefined), statusText: fails.includes('type') ? t('errType') : null },
    { key: 'size', icon: 'file', label: t('fSize'), value: has && f.size ? fmtSize(f.size) : null,
      hint: sizeMB ? `≤ ${sizeMB} MB` + (!svc.isPremium && R.premiumMB ? t('fPremium', { n: R.premiumMB }) : '') : '', status: st(sizeMB, fails.includes('size')) },
    { key: 'res', icon: 'maximize', label: t('fRes'), value: has && f.width ? `${f.width}×${f.height}` : null, hint: R.minW ? `≥ ${R.minW}×${R.minH}` : '', status: st(R.minW, fails.includes('resolution')) },
    { key: 'dur', icon: 'clock', label: t('fDur'), value: has && f.duration ? fmtDuration(f.duration) : null, hint: R.minDur ? t('fDurHint', { n: R.minDur }) : '', status: st(R.minDur, fails.includes('duration')) },
    { key: 'rate', icon: 'gauge', label: t('fRate'), value: kbps != null ? `${kbps} kb/s` + (f.fps ? ` · ${f.fps} FPS` : '') : null,
      hint: !B ? '' : has && row && kbps != null ? t('fRateLimit', { p: row[0], n: cap != null ? cap : caps.join(' / '), fps: cap != null ? B.fps[col] + ' FPS' : B.fps.map((x) => x + '').join(' / ') + ' FPS' }) : t(matchMedia('(hover:none)').matches ? 'fRateHintTouch' : 'fRateHint'),
      more: B ? bitrateTable(B, has && row ? row[0] : null) : null,
      status: !B ? null : has && kbps != null ? (over || maybe ? 'warn' : 'ok') : has ? 'wait' : null, statusText: maybe ? t('fMaybe', { n: B.fps[B.fps.length - 1] }) : null },
  ];
}

// ── 75-wizard.js ────────────────────────────────────────────────
// 分步发布 / 编辑：上传 → 内容 → 标签 → 发布。步骤之间可以随意跳，缺什么在最后一步的清单里点一下就回去补。

STYLE.push(`
.wrap{max-width:920px;margin:0 auto;padding:28px 24px 0;min-height:calc(100vh - 64px);display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:12px;margin-bottom:26px}
.top h1{margin:0;font-size:22px;font-weight:600;letter-spacing:-.03em}
.top .sp{flex:1}
.pill{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;border:1px solid var(--line);color:var(--fg2)}
.pill.amber{color:var(--amber);border-color:color-mix(in srgb,var(--amber) 45%,transparent);background:color-mix(in srgb,var(--amber) 9%,transparent)}
.pill.violet{color:var(--violet);border-color:color-mix(in srgb,var(--violet) 45%,transparent);background:color-mix(in srgb,var(--violet) 9%,transparent)}
.pill.green{color:var(--green);border-color:color-mix(in srgb,var(--green) 45%,transparent);background:color-mix(in srgb,var(--green) 9%,transparent)}
.steps{display:flex;align-items:center;margin:0 0 28px;padding:0;list-style:none}
.steps li{display:flex;align-items:center;gap:10px;cursor:pointer;color:var(--fg3);font-weight:500;font-size:13.5px;transition:color .25s;user-select:none}
.steps li:hover{color:var(--fg2)}
.steps li.cur{color:var(--fg)}
.steps .n{position:relative;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:600;border:1.5px solid var(--line2);background:var(--bg);transition:all .35s var(--ease)}
.steps li.cur .n{border-color:var(--fg);background:var(--fg);color:var(--inv);transform:scale(1.08)}
.steps li.ok:not(.cur) .n{border-color:var(--fg);color:var(--fg)}
.steps li.ok .n .ic{animation:pop .4s var(--spring)}
.steps .n .mini{position:absolute;inset:-4px;border-radius:50%;border:2px solid transparent;border-top-color:var(--blue);animation:spin .9s linear infinite}
.steps .bar{flex:1;height:1.5px;margin:0 14px;background:var(--line2);border-radius:2px;overflow:hidden;min-width:20px}
.steps .bar i{display:block;height:100%;width:100%;background:var(--fg);transform:scaleX(0);transform-origin:left;transition:transform .6s var(--ease)}
.steps .bar.on i{transform:scaleX(1)}
.stage{position:relative;padding-bottom:14px}
.navbar{position:sticky;bottom:0;z-index:5;margin:auto -24px 0;padding:40px 24px 14px;display:flex;align-items:center;gap:10px;isolation:isolate}
.navbar::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px) saturate(1.4);-webkit-mask-image:linear-gradient(to top,#000 0%,#000 38%,transparent 62%);mask-image:linear-gradient(to top,#000 0%,#000 38%,transparent 62%)}
.navbar .sp{flex:1}
.kbd{font:11px "Geist Mono",ui-monospace,Menlo,monospace;padding:1px 5px;border-radius:5px;border:1px solid color-mix(in srgb,currentColor 30%,transparent);opacity:.7}
.titlebox{position:relative;margin-bottom:16px}
.titlebox input,.titlebox .back{font-size:26px;font-weight:600;letter-spacing:-.03em;line-height:1.3;padding:6px 19px;width:100%;border:0;outline:0;background:none;white-space:pre}
.titlebox .back{position:absolute;inset:0;color:transparent;pointer-events:none;overflow:hidden}
.titlebox .back mark{background:color-mix(in srgb,var(--violet) 16%,transparent);color:transparent;border-radius:6px;box-shadow:0 0 0 1px color-mix(in srgb,var(--violet) 45%,transparent)}
.titlebox .back mark.edit{background:color-mix(in srgb,var(--amber) 16%,transparent);box-shadow:0 0 0 1.5px var(--amber);}
.titlebox .back mark.edit.empty{display:inline-block;width:.7em;margin-right:-.7em;vertical-align:-.15em;height:1.1em}
.titlebox input{position:relative;border-bottom:1px solid var(--line);padding-right:96px}
.titlebox .clr{position:absolute;right:11px;top:50%;margin-top:-13px;z-index:1}
.titlebox input:focus{border-color:var(--fg)}
.pub{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:28px;align-items:start}
@media (max-width:820px){.pub{grid-template-columns:minmax(0,1fr)}}
.set{padding:16px 0;border-top:1px solid var(--line)}
.set:first-child{border-top:0;padding-top:0}
.set>.label{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.film{display:flex;gap:6px;overflow-x:auto;padding:3px;margin:-3px;scrollbar-width:thin}
.film button{flex:none;width:112px;aspect-ratio:16/9;border-radius:8px;border:0;padding:0;background:var(--sunk) center/cover;cursor:pointer;opacity:.55;transition:opacity .2s,transform .35s var(--spring),box-shadow .2s}
.film button:hover{opacity:.9}
.film button.on{opacity:1;box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--fg);transform:scale(.94)}
.film .custom{position:relative;overflow:hidden;opacity:1;box-shadow:inset 0 0 0 1.5px var(--line);display:grid;place-items:center;color:var(--mute)}
.film .custom:not(.has){background:transparent;box-shadow:none;outline:1.5px dashed var(--line);outline-offset:-1.5px}
.film .custom:not(.has):hover{color:var(--fg)}
.film .custom .cimg{position:absolute;inset:0;background:center/cover no-repeat}
.film .custom.has:not(.on) .cimg{opacity:.55}
.film .custom.has:not(.on):hover .cimg{opacity:.9}
.film .custom .clbl{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px}
.film .custom.has .clbl{display:none}
.film .custom .cbar{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--fg);transform-origin:left;transform:scaleX(0);transition:transform .2s}
.film .custom:not(.up) .cbar{display:none}
.film .custom .crm{position:absolute;top:4px;right:4px;width:20px;height:20px;border-radius:50%;display:none;place-items:center;background:rgba(0,0,0,.55);color:#fff}
.film .custom.has .crm{display:grid}
.film .custom.on{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--fg)}
.film button:disabled{cursor:not-allowed;opacity:.3}
.film button:disabled:hover{opacity:.3}
.covernote{margin-top:8px;font-size:12px;color:var(--mute);line-height:1.5}
.film .sk{flex:none;width:112px;aspect-ratio:16/9;border-radius:8px;background:linear-gradient(100deg,var(--sunk) 40%,var(--line) 50%,var(--sunk) 60%) 0/300% 100%;animation:shimmer 1.4s infinite linear}
@keyframes shimmer{to{background-position:-150% 0}}
.notes{display:flex;flex-direction:column;gap:7px}
.note{display:flex;align-items:flex-start;gap:8px;font-size:12.5px;line-height:1.55;color:var(--fg2);animation:rise .35s var(--ease)}
.note .ic{flex:none;margin-top:2px;color:var(--fg3)}
.note.warn,.note.warn .ic{color:var(--amber)}
.note b{font-weight:600}
.slotlist{display:flex;flex-direction:column;gap:10px;padding:6px 6px 4px;max-width:300px}
.slotlist .sgh{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;color:var(--fg3);margin-bottom:6px}
.slotlist .sgl{display:flex;flex-wrap:wrap;gap:5px}
.slotlist .slot{font-size:12.5px;padding:1px 7px;outline:0;border:1px dashed color-mix(in srgb,var(--amber) 70%,transparent);background:color-mix(in srgb,var(--amber) 10%,transparent);color:var(--amber);border-radius:6px}
.pcard{border-radius:14px;border:1px solid var(--line);background:var(--card);overflow:hidden;position:sticky;top:16px}
.pcard .shot{position:relative;aspect-ratio:16/9;background:var(--sunk) center/cover;transition:background-image .3s}
.pcard .shot .badge{position:absolute;right:8px;bottom:8px;padding:1px 6px;border-radius:5px;background:rgba(0,0,0,.72);color:#fff;font-size:11px;font-weight:600}
.pcard .shot .rate{position:absolute;left:8px;top:8px;padding:1px 7px;border-radius:5px;background:var(--red);color:#fff;font-size:11px;font-weight:700;animation:pop .4s var(--spring)}
.pcard .shot .vis{position:absolute;right:8px;top:8px;width:24px;height:24px;border-radius:7px;background:rgba(0,0,0,.6);color:#fff;display:grid;place-items:center;animation:pop .4s var(--spring)}
.pcard .info{padding:12px 14px 14px}
.pcard .ttl{font-weight:600;font-size:14px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:20px}
.pcard .ttl:empty::before{content:"";display:block;height:12px;width:70%;border-radius:4px;background:var(--sunk);margin-top:4px}
.pcard .by{color:var(--fg3);font-size:12px;margin-top:4px}
.pcard .tgs{display:flex;flex-wrap:wrap;gap:4px;margin-top:10px}
.pcard .tgs span{font-size:11px;padding:1px 7px;border-radius:999px;background:var(--sunk);color:var(--fg2)}
.checks{margin-top:14px;border:1px solid var(--line);border-radius:12px;background:var(--card);overflow:hidden}
.chk{display:flex;align-items:center;gap:10px;width:100%;height:38px;padding:0 12px;border:0;border-top:1px solid var(--line);background:none;cursor:pointer;font-size:13px;text-align:left}
.chk:first-child{border-top:0}
.chk:hover{background:var(--sunk)}
.chk .st{width:18px;height:18px;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--line2);color:transparent;transition:all .3s var(--ease);flex:none}
.chk.ok .st{background:var(--green);border-color:var(--green);color:#fff}
.chk.wait .st{border-color:var(--blue);border-top-color:transparent;animation:spin .8s linear infinite}
.chk small{margin-left:auto;color:var(--fg3);font-size:12px}
.agree{display:flex;align-items:center;gap:10px;margin-top:14px;padding-left:13px;font-size:13px;cursor:pointer;user-select:none}
.box{width:18px;height:18px;border-radius:5px;border:1.5px solid var(--line2);display:grid;place-items:center;color:transparent;transition:all .25s var(--ease);flex:none}
.agree.on .box{background:var(--fg);border-color:var(--fg);color:var(--inv)}
.agree.nudge{animation:shake .4s}
.sens .chip.on{background:var(--amber);border-color:var(--amber);color:#fff}
.done{display:flex;flex-direction:column;align-items:center;text-align:center;padding:56px 0 20px}
.done .tickc{width:84px;height:84px;border-radius:50%;background:var(--fg);color:var(--inv);display:grid;place-items:center;animation:pop .7s var(--spring)}
.done .tickc path{stroke-dasharray:30;stroke-dashoffset:30;animation:draw .5s .25s var(--ease) forwards}
@keyframes draw{to{stroke-dashoffset:0}}
.done h2{margin:22px 0 6px;font-size:22px;letter-spacing:-.03em;animation:rise .5s .15s var(--ease) backwards}
.done .ttl{color:var(--fg2);max-width:520px;animation:rise .5s .2s var(--ease) backwards}
.done .acts{display:flex;gap:8px;margin-top:26px;flex-wrap:wrap;justify-content:center;animation:rise .5s .3s var(--ease) backwards}
.done .pill{margin-top:16px;height:30px;animation:rise .5s .25s var(--ease) backwards}
.loading{display:grid;place-items:center;min-height:50vh;color:var(--fg3)}
.wsk .wsk-steps{display:flex;align-items:center;gap:10px;margin:0 0 28px}
.wsk .wsk-line{flex:1;height:1px;background:var(--line)}
`);

const DRAFT_FIELDS = ['kind', 'source', 'file', 'files', 'embedUrl', 'thumbnail', 'title', 'body', 'rating', 'private', 'unlisted', 'tags', 'tplId', 'tplTitle', 'tplBody', 'customThumbnail', 'customUpload', 'fileName'];

function newDraft(kind) {
  const last = store.get('last:' + kind) || {};
  return { kind, source: 'file', file: null, files: [], embedUrl: '', thumbnail: 0, title: '', body: '', rating: last.rating || 'ecchi', private: false, unlisted: false, tags: [], tplId: null, tplTitle: null, agreed: false, customThumbnail: null, customUpload: null };
}
function draftFromRemote(kind, d) {
  return { kind, source: d.embedUrl ? 'embed' : 'file', file: d.file || null, files: d.files || [], embedUrl: d.embedUrl || '', thumbnail: typeof d.thumbnail === 'number' ? d.thumbnail : 0, title: d.title || '', body: d.body || '',
    rating: d.rating, private: !!d.private, unlisted: !!d.unlisted, tags: (d.tags || []).map((x) => ({ id: x.id, type: x.type, sensitive: !!x.sensitive })), tplId: null, tplTitle: null, agreed: false, customThumbnail: d.customThumbnail || null, customUpload: d.customThumbnail || null };
}

async function mountWizard(host, { kind, editId, app }) {
  const mode = editId ? 'edit' : 'create';
  // 首屏骨架：页头、四步、上传区的形状先摆出来，数据回来后原位换成真的
  clear(host).append(h('div.wrap.wsk', { 'aria-busy': 'true' },
    h('div.top', skel(120, 28), skel(150, 36, 10), h('span.sp', { style: { flex: 1 } }), skel(86, 36, 8), skel(32, 32, 8)),
    h('div.wsk-steps', [0, 1, 2, 3].map((i) => [i > 0 && h('span.wsk-line'), skel(28, 28, true), skel(36, 12)])),
    skel('100%', 240, 14),
    h('div', { style: { marginTop: '20px', display: 'grid', gap: '10px' } }, [70, 55, 62].map((w) => h('div.row', skel(28, 28, 8), skel(70, 12), skel(w * 3, 12))))));
  let original = null, draft;
  // 站点规则（限制、说明、链接）和标签词库一起取；规则最多等 6 秒，取不到就用上次缓存的
  await Promise.all([tagDict.load(), Promise.race([siteRules.load(), sleep(6000)])]);
  if (editId) {
    try { original = await svc.detail(kind, editId); } catch (e) { clear(host).append(h('div.loading', icon('warn', 24), e.text || e.message)); return () => {}; }
    draft = draftFromRemote(kind, original);
  } else {
    const saved = store.get('draft:' + kind);
    draft = Object.assign(newDraft(kind), saved || {});
    if (saved && (saved.title || saved.body || saved.file || (saved.files || []).length || (saved.tags || []).length)) {
      setTimeout(() => toast(t('draftRestored'), { action: t('discardDraft'), onAction: () => { store.del('draft:' + kind); app.reload(); } }), 500);
    }
  }
  const baseline = JSON.stringify(DRAFT_FIELDS.map((k) => draft[k]));

  const bus = emitter();
  // 上传 / 处理完成会改 draft.file(s)：也要落草稿，否则传完一刷新文件对象就丢了（只能重传）
  const uploader = kind === 'video' ? videoUploader(draft, (s) => { bus.emit('upload', s); bus.emit('change'); persist(); }) : null;
  const images = kind === 'image' ? imageUploader(draft, (item) => { bus.emit('images', item); if (!item) { bus.emit('change'); persist(); } }) : null;
  const order = mode === 'edit' && kind === 'video' ? ['content', 'tags', 'publish'] : ['upload', 'content', 'tags', 'publish'];
  let cur = 0, stepView = null, cooldown = { limited: false, remaining: 0 }, cooldownAt = Date.now(), disposed = false;
  const timers = [];
  // 自定义封面（高级会员 / staff）：上传中的那张，{ url(本地预览), progress, abort }；传完的服务端文件对象进 draft.customUpload，选中时同时进 draft.customThumbnail
  let coverUp = null;
  const coverLocal = new Map(); // 服务端文件 id → 本地预览地址，刚传完的图缩略图可能还没生成，先用本地的

  const persist = debounce(() => { if (mode === 'create' && !disposed) { const out = {}; for (const k of DRAFT_FIELDS) out[k] = draft[k]; store.set('draft:' + kind, out); } }, 400);
  const changed = () => { persist(); bus.emit('change'); };
  const dirty = () => JSON.stringify(DRAFT_FIELDS.map((k) => draft[k])) !== baseline;

  // ── 完成度 ──
  const fileState = () => {
    if (kind === 'image') return images.busy ? 'wait' : draft.files.length ? 'ok' : 'no';
    if (draft.source === 'embed') return youtubeId(draft.embedUrl) ? 'ok' : 'no';
    if (coverUp) return 'wait';
    return draft.file ? 'ok' : uploader.busy ? 'wait' : 'no';
  };
  const slotCount = () => md.slots(draft.title).length + md.slots(draft.body).length;
  const checks = () => ({ file: fileState(), title: draft.title.trim() ? 'ok' : 'no', category: draft.tags.some((x) => x.type === 'category') ? 'ok' : 'no', slots: slotCount() ? 'no' : 'ok', rating: draft.rating ? 'ok' : 'no', rules: svc.isStaff || draft.agreed ? 'ok' : 'no' });
  const stepOk = (name) => { const c = checks(); return name === 'upload' ? c.file === 'ok' : name === 'content' ? c.title === 'ok' && c.slots === 'ok' : name === 'tags' ? c.category === 'ok' : false; };
  const coolLeft = () => (cooldown.limited ? Math.max(0, cooldown.remaining - (Date.now() - cooldownAt) / 1000) : 0);

  // ── 页头 ──
  const kindSeg = mode === 'create' && segmented([{ value: 'video', label: t('video'), icon: 'film' }, { value: 'image', label: t('image'), icon: 'picture' }], kind, (v) => app.go(`/create/${v}`));
  const tplBtn = btn(t('templates'), { icon: 'bookmark', onclick: () => templateGallery(kind, applyTemplate) });
  // 帮助：在内容步打开时直接翻到「填空」，关掉后光标回到填空；别的步骤从「发布流程」开始
  const openHelp = () => (stepView && stepView.guide ? stepView.guide() : showHelp({ at: 'flow' }));
  const moreBtn = ibtn('more', '', () => app.menu(moreBtn, [{ icon: 'help', label: t('help'), onclick: openHelp }]));
  const header = h('div.top', h('h1', t(mode === 'edit' ? (kind === 'video' ? 'editVideo' : 'editImage') : kind === 'video' ? 'publishVideo' : 'publishImage')), kindSeg, h('span.sp'), tplBtn, moreBtn);

  function applyTemplate(tpl) {
    const undo = templates.apply(draft, tpl);
    changed();
    // 文件还没传（或还在传）就停在上传这一步：模板只把标题、简介、标签先填好，等传完再往下走。
    // 视频和图库共用这里；编辑视频没有上传步，up 为 -1，照常跳到内容
    const up = order.indexOf('upload');
    if (!(up >= 0 && cur <= up && !stepOk('upload'))) go(order.indexOf('content'), true);
    toast(t('applied', { n: tpl.name }), { action: t('undo'), onAction: () => { undo(); changed(); go(cur, true); } });
  }

  // ── 步骤条 ──
  const stepEls = order.map((name, i) => {
    const n = h('span.n', String(i + 1));
    const li = h('li', { onclick: () => go(i) }, n, h('span', t('step' + name[0].toUpperCase() + name.slice(1))));
    return { name, li, n };
  });
  const bars = [];
  const stepper = h('ol.steps', stepEls.map((s, i) => { if (!i) return s.li; const bar = h('span.bar', h('i')); bars.push(bar); return [bar, s.li]; }));
  function drawStepper() {
    stepEls.forEach((s, i) => {
      const ok = stepOk(s.name);
      const waiting = s.name === 'upload' && fileState() === 'wait';
      s.li.className = (i === cur ? 'cur ' : '') + (ok ? 'ok' : '');
      const want = ok && i !== cur ? 'check' : waiting ? 'wait' : 'num';
      if (s.n.dataset.s !== want) {
        s.n.dataset.s = want;
        add(clear(s.n), [want === 'check' ? icon('check', 14) : String(i + 1), want === 'wait' && h('span.mini')]);
      }
    });
    bars.forEach((b, i) => b.classList.toggle('on', i < cur));
  }

  // ── 步骤内容 ──
  const stage = h('div.stage');
  const ctx = {
    draft, mode, bus, uploader, images, changed,
    cooldownChip() {
      const chip = h('span.pill.amber', { style: { display: 'none' }, data: { tip: t('cooldown') } }, icon('clock', 13), h('span.mono'));
      const tick = () => { const left = coolLeft(); chip.style.display = left > 0 ? '' : 'none'; chip.lastChild.textContent = fmtClock(left); };
      tick();
      timers.push(setInterval(tick, 1000));
      return chip;
    },
  };

  const builders = {
    upload: () => (kind === 'video' ? uploadStepVideo(ctx) : uploadStepImage(ctx)),
    content() {
      // 标题里的填空位规则和简介一致：点 / Tab 进入橙色编辑区，回车、→、↑、↓、Esc 填完，空着按退格也算填完；
      // 光标停在填空位后面按退格整个删掉。编辑区 = [start, 总长 - tail]：区外的文字不会变，用尾长定位右端。
      const back = h('div.back');
      const input = h('input', { value: draft.title, placeholder: t('titlePh'), maxLength: 255, spellcheck: false });
      const tip = slotTip();
      let act = null; // { start, tail, label }
      const region = () => [act.start, input.value.length - act.tail];
      const segment = (text) => {
        let last = 0;
        for (const m of text.matchAll(SLOT_RE)) { back.append(text.slice(last, m.index), h('mark', m[0])); last = m.index + m[0].length; }
        back.append(text.slice(last));
      };
      const paint = () => {
        clear(back);
        const v = input.value;
        if (act) {
          const [s0, e0] = region();
          segment(v.slice(0, s0));
          const edit = h('mark.edit' + (s0 === e0 ? '.empty' : ''), v.slice(s0, e0));
          back.append(edit);
          segment(v.slice(e0));
          back.scrollLeft = input.scrollLeft;
          if (ui.root.activeElement === input) tip.show(edit.getBoundingClientRect(), act.label); else tip.hide();
        } else { segment(v); back.scrollLeft = input.scrollLeft; tip.hide(); }
        schedBar();
      };
      const nextSlot = (from) => [...input.value.matchAll(SLOT_RE)].find((m) => m.index >= from);
      function enter(m) {
        input.focus();
        input.setSelectionRange(m.index, m.index + m[0].length);
        // p：这一格还是原样的占位符，第一次输入整格替换（见 fixPending），不管光标落在格子里哪儿
        act = { start: m.index, tail: input.value.length - (m.index + m[0].length), label: m[1], p: true };
        paint();
        // 触屏：点按之后系统还会再摆一次光标，把整格选中盖掉；稍后补选一次（补不上有 fixPending 兜底）
        if (matchMedia('(hover:none)').matches) {
          const mine = act;
          setTimeout(() => { if (act === mine && act.p && ui.root.activeElement === input) { const [s0, e0] = region(); if (input.selectionStart !== s0 || input.selectionEnd !== e0) input.setSelectionRange(s0, e0); } }, 80);
        }
      }
      /** 还没改过的占位符被输入改动了（手机上光标常落在 {…} 中间，字插进占位符里）：整格换成这次输入的内容。组字期间不动。 */
      function fixPending() {
        if (!act || !act.p) return;
        const [s0, e0] = region();
        if (e0 < s0) return;
        const P = `{${act.label}}`, X = input.value.slice(s0, e0);
        if (X === P) return;
        act.p = false;
        input.setRangeText(slotEdit(P, X), s0, e0, 'end');
      }
      function finish(toEnd) {
        if (!act) return;
        const [, e0] = region();
        act = null;
        if (toEnd) input.setSelectionRange(e0, e0);
        paint();
      }
      // 光标离开编辑区就结束
      const watch = () => {
        if (!act) return;
        const [s0, e0] = region();
        if (e0 < s0 || input.selectionStart < s0 || input.selectionEnd > e0) finish(false); else paint();
      };
      const titleClr = clearBtn(t('checkTitle'), { read: () => input.value, write: (v) => { act = null; input.value = v; input.dispatchEvent(new Event('input')); input.focus(); } });
      input.addEventListener('input', (e) => { if (!e.isComposing) fixPending(); draft.title = input.value; watch(); paint(); changed(); titleClr.show(!!input.value); });
      // 组字结束后 Chrome 不再补发 input：在这里修占位符，再走一遍 input 的更新
      input.addEventListener('compositionend', () => { if (act && act.p) { fixPending(); input.dispatchEvent(new Event('input')); } });
      input.addEventListener('scroll', () => { back.scrollLeft = input.scrollLeft; });
      input.addEventListener('keyup', watch);
      input.addEventListener('blur', () => tip.hide());
      input.addEventListener('focus', () => act && paint());
      input.addEventListener('mouseup', () => {
        if (input.selectionStart !== input.selectionEnd) return watch();
        const pos = input.selectionStart;
        const m = [...input.value.matchAll(SLOT_RE)].find((x) => pos >= x.index && pos < x.index + x[0].length);
        if (m && !(act && act.start === m.index)) enter(m); else watch();
      });
      input.addEventListener('keydown', (e) => {
        if (e.isComposing) return;
        if (e.key === 'Tab' && !e.shiftKey) {
          const m = nextSlot(act ? region()[1] : input.selectionEnd);
          // 没有下一个填空：正在填的这一格算填完，焦点留在原地，不让 Tab 跑到别的控件上
          if (m) { e.preventDefault(); enter(m); } else if (act) { e.preventDefault(); if (editor.focusFirstSlot()) finish(false); else finish(true); } else if (editor.focusFirstSlot()) e.preventDefault();
          return;
        }
        if (act) {
          if (['Enter', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Escape'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); finish(true); return; }
          if (e.key === 'Backspace') { const [s0, e0] = region(); if (s0 === e0) { e.preventDefault(); finish(false); } }
          return;
        }
        if (e.key === 'Backspace' && input.selectionStart === input.selectionEnd) {
          const pos = input.selectionStart;
          const m = [...input.value.matchAll(SLOT_RE)].find((x) => x.index + x[0].length === pos);
          if (m) { e.preventDefault(); input.setRangeText('', m.index, pos, 'end'); input.dispatchEvent(new Event('input')); }
        } else if (e.key === 'Enter') { e.preventDefault(); editor.focusFirstSlot() || editor.focus(); }
      });
      // ── 手机：键盘上方的填空条 ──
      // 软键盘没有 Tab；安卓输入法的退格、回车常常只给 keyCode 229，按键判断收不到。桌面那套按键在手机上走不通，
      // 触屏改成：进这一步不自动弹键盘，点哪个填空就从哪个开始；
      // 填的时候键盘上沿挂一条：正在填哪一格、还剩几个，「删掉 / 下一个 / 完成」替代退格、Tab、回车。
      const touch = matchMedia('(hover:none)').matches;
      const FULL_SLOT = /^\{[^{}\n]{1,24}\}$/;
      const slotsLeft = () => md.slots(input.value).length + editor.slotCount();
      const curSlot = () => {
        if (act) { const [s0, e0] = region(); return { label: act.label, pending: FULL_SLOT.test(input.value.slice(s0, e0)) }; }
        return editor.activeSlot();
      };
      /** 下一个没填的空：标题往后 → 简介 → 回到标题开头（跳过的空还会轮到）。 */
      function nextAny() {
        fixPending();
        if (act) {
          const m = nextSlot(region()[1]);
          if (m) return enter(m);
          finish(true);
          if (editor.focusFirstSlot()) return;
          const m0 = nextSlot(0);
          if (m0) enter(m0);
          return;
        }
        if (editor.activeSlot()) {
          if (editor.nextSlot()) return;
          editor.finishSlot();
          const m = nextSlot(0);
          if (m) return enter(m);
          editor.focusFirstSlot();
          return;
        }
        focusStart();
      }
      /** 删掉这一格（不需要的空），还有别的就接着去下一个。 */
      function dropCur() {
        if (act) {
          const [s0, e0] = region();
          act = null;
          input.setRangeText('', s0, e0, 'end');
          input.dispatchEvent(new Event('input'));
          paint();
        } else editor.clearSlot();
        if (slotsLeft()) nextAny();
      }
      /** 这一格算填完，收起键盘。 */
      function doneCur() {
        if (act) { fixPending(); finish(true); input.blur(); } else { editor.finishSlot(); editor.blur(); }
        if (ui.root.activeElement && ui.root.activeElement.blur) ui.root.activeElement.blur();
      }
      const keep = { onpointerdown: (e) => e.preventDefault(), onmousedown: (e) => e.preventDefault() }; // 点按钮不抢焦点，键盘不收
      const sbName = h('span.sb-name'), sbInfo = h('span.sb-info');
      const sbDel = h('button.sb-btn.del', { type: 'button', ...keep, onclick: dropCur }, icon('trash', 15), h('span', t('sbDelete')));
      const sbNextLbl = h('span');
      const sbNext = h('button.sb-btn.pri', { type: 'button', ...keep, onclick: nextAny }, sbNextLbl, icon('arrowRight', 15));
      const sbDone = h('button.sb-btn', { type: 'button', ...keep, onclick: doneCur }, icon('check', 15), h('span', t('sbDone')));
      const sbar = touch ? h('div.sbar', { role: 'toolbar' }, h('div.sb-txt', sbName, sbInfo), sbDel, sbNext, sbDone) : null;
      let focused = false, barRaf = 0, lastLeft = -1, okUntil = 0;
      function schedBar() { if (touch && !barRaf) barRaf = requestAnimationFrame(drawBar); }
      function drawBar() {
        barRaf = 0;
        if (disposed || !sbar) return;
        const n = slotsLeft(), c = curSlot();
        if (lastLeft > 0 && n === 0) { okUntil = Date.now() + 1800; setTimeout(schedBar, 1850); }
        lastLeft = n;
        const show = focused && (n > 0 || !!c || Date.now() < okUntil);
        if (!sbar.isConnected) ui.layer.append(sbar);
        sbar.classList.toggle('in', show);
        const nav = ui.root.querySelector('.navbar');
        if (nav) nav.classList.toggle('kb', show);
        if (!show) return;
        const others = n - (c && c.pending ? 1 : 0);
        const ok = !n && !c;
        sbar.classList.toggle('ok', ok);
        clear(sbName).append(icon(ok ? 'check' : 'sparkle', 14), h('span', c ? c.label : ok ? t('sbAllDone') : t('sbHave', { n })));
        sbInfo.textContent = c ? (others ? t('sbLeft', { n: others }) : t('sbLast')) : '';
        sbInfo.hidden = !sbInfo.textContent;
        sbDel.hidden = !c;
        sbNext.hidden = c ? others <= 0 : !n;
        sbNextLbl.textContent = c ? t('sbNext') : t('sbStart');
      }
      const vv = window.visualViewport;
      const fitBar = () => { if (sbar) sbar.style.bottom = (vv ? Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop)) : 0) + 'px'; };
      if (touch && vv) { vv.addEventListener('resize', fitBar); vv.addEventListener('scroll', fitBar); fitBar(); }
      const editor = mdEditor({ help: true, clearLabel: t('keepBody'), value: draft.body, placeholder: t('bodyPh'), onSlot: schedBar, onChange: (v) => { if (v !== draft.body) { draft.body = v; changed(); } } });
      paint();
      titleClr.show(!!input.value);
      const focusStart = () => { if (disposed) return; const m = nextSlot(0); if (m) enter(m); else if (!editor.focusFirstSlot()) input.focus(); };
      // 触屏不自动进填空：程序里 focus 会突然弹出键盘（iOS 干脆不弹，光标停着却没键盘），由用户点填空进入
      const guide = () => showHelp({ at: 'slots', onClose: () => { if (!touch) setTimeout(focusStart, 60); } });
      // 第一次进这一步：先放填空指引，关掉后再把光标放进第一个填空
      setTimeout(() => { if (disposed) return; if (!store.get('slotGuideDone')) guide(); else if (!touch) focusStart(); }, 80);
      const rootEl = h('div', h('div.titlebox', back, input, titleClr.el), editor.el);
      if (touch) {
        rootEl.addEventListener('focusin', () => { focused = true; schedBar(); });
        rootEl.addEventListener('focusout', () => setTimeout(() => { const a = ui.root.activeElement; focused = !!a && rootEl.contains(a); schedBar(); }, 0));
        schedBar();
      }
      return {
        el: rootEl,
        guide,
        dispose: () => {
          tip.remove(); editor.destroy();
          if (sbar) { sbar.remove(); cancelAnimationFrame(barRaf); const nav = ui.root.querySelector('.navbar'); if (nav) nav.classList.remove('kb'); }
          if (touch && vv) { vv.removeEventListener('resize', fitBar); vv.removeEventListener('scroll', fitBar); }
        },
        /** 进入第一个还没填的填空位（标题优先），没有返回 false。 */
        firstSlot: () => { const m = nextSlot(0); if (m) { enter(m); return true; } return editor.focusFirstSlot(); },
      };
    },
    tags() {
      const picker = tagPicker(draft.tags, changed, { required: true, kind }); // 视频、图库都必须恰好一个类别
      setTimeout(() => !disposed && picker.focus(), 80);
      return { el: picker.el, dispose: picker.dispose };
    },
    publish: () => publishStep(),
  };

  function publishStep() {
    const sensitive = svc.config.blacklist || [];
    const hasSens = () => draft.tags.some((x) => x.sensitive);
    // 封面
    const film = h('div.film');
    let frameSrc = [];
    const shot = h('div.shot');
    const rate = h('span.rate', '18+');
    const vis = h('span.vis');
    const badge = h('span.badge.mono');
    shot.append(rate, vis, badge);
    const ttl = h('div.ttl'), tgs = h('div.tgs');
    function frames() {
      if (kind !== 'video' || draft.source === 'embed') return [];
      if (draft.file) return Array.from({ length: draft.file.numThumbnails || 16 }, (_, i) => thumbUrl.video({ file: draft.file }, i));
      return uploader.state.frames || [];
    }
    // 自定义封面保存后不能移除，只能更换（站点本身也只提供「上传 / 更换」）。所以已带自定义封面的视频：候选帧锁住，只能换图。
    const coverLocked = mode === 'edit' && !!(original && original.customThumbnail);
    const coverNote = h('div.covernote');
    // 自定义封面块：排在候选帧最前面。没传过：虚线框「自定义」；传过：显示那张图，点它选中，右上角 × 丢掉
    const customOk = svc.canCustomThumb || !!draft.customUpload;
    const coverInput = h('input', { type: 'file', accept: coverAccept(), style: { display: 'none' }, onchange: () => { const f = coverInput.files[0]; coverInput.value = ''; if (f) pickCover(f); } });
    const cImg = h('span.cimg'), cBar = h('i.cbar');
    const cRm = !coverLocked && h('span.crm', { role: 'button', title: t('coverRemove'), onclick: (e) => { e.stopPropagation(); if (coverUp) { coverUp.abort(); coverUp = null; } draft.customUpload = draft.customThumbnail = null; changed(); } }, icon('x', 12));
    const cLbl = h('span.clbl', icon('upload', 16), h('span', t('coverCustom')));
    const customBtn = customOk && h('button.custom', { type: 'button', title: t('coverCustomTip'), onclick: () => {
      if (coverUp) return;
      if (draft.customUpload && !draft.customThumbnail) { draft.customThumbnail = draft.customUpload; changed(); } else coverInput.click();
    } }, ...[cImg, cLbl, cBar, cRm, coverInput].filter(Boolean));
    const coverSrc = (f) => (f ? coverLocal.get(f.id) || thumbUrl.video({ customThumbnail: f }) : null);
    function drawCustom() {
      if (!customBtn) return;
      const src = coverUp ? coverUp.url : coverSrc(draft.customUpload);
      cImg.style.backgroundImage = src ? `url(${src})` : '';
      customBtn.className = 'custom' + (src ? ' has' : '') + (draft.customThumbnail ? ' on' : '') + (coverUp ? ' up' : '');
      customBtn.title = draft.customUpload && draft.customThumbnail ? t('coverReplaceTip') : t('coverCustomTip');
      coverNote.textContent = coverLocked ? t('coverLockedNote') : draft.customThumbnail || coverUp ? t('coverCustomNote') : '';
      coverNote.style.display = coverNote.textContent ? '' : 'none';
      cBar.style.transform = `scaleX(${coverUp ? coverUp.progress : 0})`;
    }
    function pickCover(f) {
      if (!f.type.startsWith('image/') || !imageTypeOk(f)) return toast(t('errImgType'), { error: true });
      if (!imageSizeOk(f)) return toast(t('errImgSize'), { error: true });
      if (coverUp) coverUp.abort();
      const me = coverUp = { url: null, progress: 0, abort: () => {} };
      previewDataUrl(f, 960).then((u) => { me.url = u; if (coverUp === me) changed(); else if (u && me.fileId) { coverLocal.set(me.fileId, u); changed(); } });
      const job = svc.uploadImage(f, (p) => { if (coverUp === me) { me.progress = p; drawCustom(); } });
      me.abort = job.abort;
      changed();
      job.promise.then((res) => {
        if (coverUp !== me) return;
        const file = res && res.id && res.name ? res : { id: res.id, type: 'image', name: f.name, mime: f.type, size: f.size };
        me.fileId = file.id;
        if (me.url) coverLocal.set(file.id, me.url);
        coverUp = null;
        draft.customUpload = draft.customThumbnail = file;
        changed();
      }, (e) => {
        if (coverUp !== me) return;
        coverUp = null;
        if (e.status !== -1) toast(t('errUpload') + sepColon() + e.text, { error: true });
        changed();
      });
    }
    let frameBtns = [], shownPick = null;
    function drawFilm() {
      if (kind !== 'video' || draft.source === 'embed') return;
      drawCustom();
      const pick = draft.customThumbnail ? -1 : draft.thumbnail;
      const next = frames();
      if (film.firstChild && next.length === frameSrc.length && next[0] === frameSrc[0]) frameBtns.forEach((b, i) => b.classList.toggle('on', i === pick));
      else {
        frameSrc = next;
        frameBtns = next.map((src, i) => h('button' + (i === pick ? '.on' : ''), { type: 'button', disabled: coverLocked, title: coverLocked ? t('coverLockedNote') : null, style: { backgroundImage: `url(${src})` }, onclick: () => { draft.thumbnail = i; draft.customThumbnail = null; changed(); } }));
        clear(film).append(...[customBtn, ...(next.length ? frameBtns : Array.from({ length: 6 }, () => h('div.sk')))].filter(Boolean));
        shownPick = null;
      }
      // 选中项变了（含首次渲染）才滚过去，用户自己拖动候选条时不跟着跳
      if (pick === shownPick) return;
      shownPick = pick;
      const on = film.querySelector('.on');
      if (on) requestAnimationFrame(() => { film.scrollLeft = Math.max(0, on.offsetLeft - film.clientWidth / 2 + on.offsetWidth / 2); });
    }
    function cover() {
      if (kind === 'image') { const f = draft.files[0]; return f ? thumbUrl.file(f) : null; }
      if (draft.source === 'embed') { const id = youtubeId(draft.embedUrl); return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null; }
      if (coverUp) return coverUp.url;
      // 预览卡比候选块大，用 large 档（870 宽）；thumbnail 档只有 220×160
      if (draft.customThumbnail) return coverLocal.get(draft.customThumbnail.id) || thumbUrl.file(draft.customThumbnail, 'large');
      return frames()[draft.thumbnail] || null;
    }
    // 分级 / 可见范围
    const ratingSeg = segmented([{ value: 'general', label: t('ratingGeneral'), icon: 'shield' }, { value: 'ecchi', label: t('ratingEcchi'), icon: 'flame' }], draft.rating, (v) => { draft.rating = v; changed(); }, { wide: true });
    const visValue = () => (draft.private ? 'private' : draft.unlisted ? 'unlisted' : 'public');
    const visSeg = kind === 'video' && segmented([{ value: 'public', label: t('vPublic'), icon: 'globe' }, { value: 'unlisted', label: t('vUnlisted'), icon: 'eyeOff' }, { value: 'private', label: t('vPrivate'), icon: 'lock' }], visValue(),
      (v) => { draft.private = v === 'private'; draft.unlisted = v === 'unlisted'; changed(); }, { wide: true });
    const sensChips = sensitive.map((s) => {
      const c = h('button.chip', { type: 'button', data: { tip: s.id }, onclick: () => { const i = draft.tags.findIndex((x) => x.id === s.id); i >= 0 ? draft.tags.splice(i, 1) : draft.tags.push({ id: s.id, type: s.type, sensitive: true }); changed(); } }, tagDict.name(s.id));
      return [s.id, c];
    });
    // 谁能看到：不可点，只用小字 + 图标说明当前设置会让谁看不到
    const notes = h('div.notes');
    let notesKey = '';
    function drawNotes() {
      const sens = draft.tags.filter((x) => x.sensitive).map((x) => tagDict.name(x.id));
      const lines = [];
      if (draft.private) lines.push(['lock', t('reachPrivate')]);
      else {
        lines.push(draft.unlisted ? ['eyeOff', t('reachUnlisted')] : ['globe', t('reachPublic')]);
        if (sens.length) lines.push(['warn', t('reachSensitive', { n: sens.slice(0, 3).join(sepList()) + (sens.length > 3 ? '…' : '') }), true]);
        if (draft.rating === 'ecchi') lines.push(['eyeOff', t('reachEcchi')]);
      }
      const key = JSON.stringify(lines);
      if (key === notesKey) return;
      notesKey = key;
      clear(notes).append(...lines.map(([ic, text, warn]) => h('div.note' + (warn ? '.warn' : ''), icon(ic, 14), h('span', text))));
    }
    // 「N 处填空未填」悬停：按标题 / 简介列出还没填的空
    const slotPanel = () => {
      const groups = [['heading', t('title'), md.slots(draft.title)], ['pencil', t('keepBody'), md.slots(draft.body)]].filter((g) => g[2].length);
      return groups.length ? h('div.slotlist', groups.map(([ic, name, list]) => h('div', h('div.sgh', icon(ic, 13), name), h('div.sgl', list.map((x) => h('span.slot', x)))))) : null;
    };
    // 清单
    const rows = [['file', kind === 'video' && draft.source === 'embed' ? 'checkEmbed' : 'checkFile', 'upload'], ['title', 'checkTitle', 'content'], ['slots', null, 'content'], ['category', 'checkCategory', 'tags'], ['rating', 'rating', null]]
      .map(([key, label, step]) => {
        const small = h('small'); const text = h('span', label ? t(label) : '');
        const row = h('button.chk', { type: 'button', onclick: () => {
          if (!step || !order.includes(step)) return ratingSeg.scrollIntoView({ behavior: 'smooth', block: 'center' });
          go(order.indexOf(step));
          if (key === 'slots') setTimeout(() => stepView.firstSlot && stepView.firstSlot(), 120);
        } }, h('span.st', icon('check', 12)), text, small);
        if (key === 'slots') hoverPanel(row, slotPanel);
        return [key, row, small, text];
      });
    const agree = !svc.isStaff && h('label.agree', { onclick: (e) => { if (e.target.closest('a')) return; e.preventDefault(); draft.agreed = !draft.agreed; changed(); } },
      h('span.box', icon('check', 13)), h('span', t('rules'), ' ', h('a', { href: location.origin + '/rules', target: '_blank', rel: 'noopener', style: { textDecoration: 'underline', textUnderlineOffset: '3px' } }, t('rulesLink'))));

    function draw() {
      const c = checks();
      drawFilm();
      const cv = cover();
      shot.style.backgroundImage = cv ? `url(${cv})` : '';
      rate.style.display = draft.rating === 'ecchi' ? '' : 'none';
      vis.style.display = draft.private || draft.unlisted ? '' : 'none';
      clear(vis).append(icon(draft.private ? 'lock' : 'eyeOff', 14));
      const dur = kind === 'video' ? (draft.file && draft.file.duration) || (uploader.state.meta && uploader.state.meta.duration) : null;
      badge.style.display = dur || kind === 'image' ? '' : 'none';
      badge.textContent = kind === 'image' ? String(draft.files.length) : fmtDuration(dur);
      ttl.textContent = draft.title;
      clear(tgs).append(...draft.tags.slice(0, 6).map((x) => h('span', tagDict.name(x.id))));
      sensChips.forEach(([id, chip]) => chip.classList.toggle('on', draft.tags.some((x) => x.id === id)));
      drawNotes();
      rows.forEach(([key, row, small, text]) => {
        row.className = 'chk ' + (c[key] === 'ok' ? 'ok' : c[key] === 'wait' ? 'wait' : '');
        if (key === 'slots') { row.style.display = c.slots === 'ok' ? 'none' : ''; text.textContent = t('checkSlots', { n: slotCount() }); }
        if (key === 'file' && kind === 'video' && draft.source === 'file') { const s = uploader.state; small.textContent = s.phase === 'uploading' ? Math.round(s.progress * 100) + '%' : s.phase === 'waiting' ? t('queued') : s.phase === 'active' ? t('processing') : ''; }
        if (key === 'rating') row.style.display = c.rating === 'ok' ? 'none' : '';
      });
      if (agree) agree.classList.toggle('on', !!draft.agreed);
    }
    const off = bus.on('change', draw);
    const offUp = bus.on('upload', draw);
    draw();
    const left = h('div',
      kind === 'video' && draft.source !== 'embed' && h('div.set', h('div.label', t('cover')), film, coverNote),
      h('div.set', h('div.label', t('rating')), ratingSeg),
      visSeg && h('div.set', h('div.label', t('visibility')), visSeg),
      sensChips.length > 0 && h('div.set.sens', h('div.label', icon('warn', 14), t('sensitive')), h('div.chips', sensChips.map((x) => x[1]))),
      h('div.set', h('div.label', t('reach')), notes));
    const right = h('div', h('div.pcard', shot, h('div.info', ttl, h('div.by', env.user.name), tgs)), h('div.checks', rows.map((r) => r[1])), agree);
    return { el: h('div.pub', left, right), dispose: () => { off(); offUp(); }, nudge: () => { if (agree && !draft.agreed) { agree.classList.remove('nudge'); void agree.offsetWidth; agree.classList.add('nudge'); } } };
  }

  // ── 底部导航 ──
  const backBtn = btn(t('back'), { kind: 'ghost', icon: 'arrowLeft', onclick: () => go(cur - 1) });
  backBtn.title = t('keyPrevHint');
  const saveTplBtn = btn(t('saveAsTemplate'), { kind: 'ghost', icon: 'bookmark', onclick: () => saveTemplateSheet(draft) });
  const nextLabel = h('span');
  const nextBtn = h('button.btn.primary', { type: 'button', title: t('keyNextHint'), onclick: () => (cur === order.length - 1 ? submit() : leaveContent() && go(cur + 1)) }, nextLabel);
  /** 在内容这一步按下一步：还有没改的填空位就不走，直接带到第一个。 */
  function leaveContent() {
    const n = slotCount();
    if (order[cur] !== 'content' || !n) return true;
    stepView.firstSlot && stepView.firstSlot();
    toast(t('checkSlots', { n }), { error: true });
    return false;
  }
  const navbar = h('div.navbar', backBtn, h('span.sp'), saveTplBtn, nextBtn);
  let busy = false;
  function drawNav() {
    const last = cur === order.length - 1;
    backBtn.style.visibility = cur ? '' : 'hidden';
    saveTplBtn.style.display = last ? '' : 'none';
    const c = checks();
    const left = mode === 'create' ? coolLeft() : 0;
    const ready = Object.values(c).every((v) => v === 'ok') && left <= 0;
    nextBtn.disabled = busy || (last && !ready && !(c.rules !== 'ok' && Object.entries(c).every(([k, v]) => k === 'rules' || v === 'ok') && left <= 0));
    const label = busy ? t(mode === 'edit' ? 'saving' : 'publishing') : !last ? t('next') : left > 0 ? `${t('cooldown')} ${fmtClock(left)}` : c.file === 'wait' ? t(uploader && uploader.state.phase === 'uploading' ? 'uploading' : 'processing') : t(mode === 'edit' ? 'save' : 'publish');
    add(clear(nextBtn), [busy || (last && c.file === 'wait') ? h('span.spin') : null, h('span', label), !last && icon('arrowRight'), last && !busy && ready && h('span.kbd', navigator.platform.includes('Mac') ? '⌘↵' : 'Ctrl ↵')]);
  }
  timers.push(setInterval(() => { if (cooldown.limited && cur === order.length - 1) drawNav(); }, 1000));

  function go(i, force) {
    i = clamp(i, 0, order.length - 1);
    if (i === cur && stepView && !force) return;
    const dir = i >= cur ? 1 : -1;
    // 先把新的一步建出来再切：建的时候抛错（比如编辑器内核没加载）就留在原地，
    // 不然 cur 已经改了、画面还是旧的，下一步会按错的步骤判断（上传步弹「N 处填空未填」）
    let next;
    try { next = builders[order[i]](); } catch (e) {
      console.error('[iwe] step', order[i], e);
      toast(MK ? e.message || String(e) : t('stepFailed'), { error: true });
      return;
    }
    cur = i;
    if (stepView && stepView.dispose) stepView.dispose();
    stepView = next;
    const old = stage.firstElementChild;
    stage.replaceChildren(stepView.el);
    if (old && !reducedMotion()) stepView.el.animate([{ opacity: 0, transform: `translateX(${dir * 28}px)`, filter: 'blur(6px)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
    drawStepper();
    drawNav();
    if (old && scrollY > 80) scrollTo({ top: 0 });
  }

  // ── 提交 ──
  async function submit() {
    if (busy) return;
    const c = checks();
    if (c.rules !== 'ok') { stepView.nudge && stepView.nudge(); return; }
    if (!Object.values(c).every((v) => v === 'ok')) return;
    busy = true;
    drawNav();
    try {
      let res;
      const fields = { title: draft.title.trim(), body: draft.body, rating: draft.rating, tags: draft.tags };
      if (mode === 'edit') {
        const payload = { ...original, ...fields };
        if (kind === 'video') Object.assign(payload, { private: draft.private, unlisted: draft.unlisted, thumbnail: draft.thumbnail, customThumbnail: draft.customThumbnail || null });
        else payload.files = draft.files;
        res = await svc.update(kind, editId, payload);
      } else {
        const payload = { ...fields, rulesAgreement: true };
        if (kind === 'video') {
          if (draft.source === 'embed') payload.embedUrl = youtubeUrl(youtubeId(draft.embedUrl)); else { payload.file = draft.file; payload.thumbnail = draft.thumbnail; if (draft.customThumbnail) payload.customThumbnail = draft.customThumbnail; }
          if (draft.private) payload.private = true;
          if (draft.unlisted) payload.unlisted = true;
        } else payload.files = draft.files;
        res = await svc.create(kind, payload);
        tagMemory.bump(draft.tags);
        store.set('last:' + kind, { tags: draft.tags.filter((x) => !x.sensitive), rating: draft.rating, private: draft.private, unlisted: draft.unlisted });
        if (draft.tplId) templates.bump(draft.tplId);
        store.del('draft:' + kind);
      }
      showDone(res);
    } catch (e) {
      busy = false;
      if (e.status === 429) { cooldown = await svc.cooldown(kind); cooldownAt = Date.now(); if (!cooldown.limited) toast(e.text, { error: true }); }
      else {
        const key = Object.keys(e.fields || {})[0];
        toast(e.text || t('errNetwork'), { error: true, ms: 6000 });
        if (key === 'tags') go(order.indexOf('tags')); else if (key === 'title' || key === 'body') go(order.indexOf('content'));
      }
      drawNav();
    }
  }

  function showDone(res) {
    disposed = true;
    timers.forEach(clearInterval);
    const id = res.id || editId;
    const path = `/${kind}/${id}`;
    const status = h('span.pill', { style: { display: 'none' } });
    let stop = false;
    if (mode === 'create' && kind === 'video' && res.status === 'processing') {
      const started = Date.now();
      const clock = h('span.mono');
      status.className = 'pill amber';
      status.style.display = '';
      status.append(h('span.spin', { style: { width: '12px', height: '12px' } }), t('transcoding'), clock);
      const tick = setInterval(() => { clock.textContent = fmtClock((Date.now() - started) / 1000); }, 1000);
      (async () => {
        while (!stop) {
          await sleep(8000);
          const live = await api.call(path).catch(() => null);
          if (live && live.status === 'active') break;
        }
        clearInterval(tick);
        if (stop) return;
        status.className = 'pill green';
        clear(status).append(icon('check', 13), t('live'));
        status.animate([{ transform: 'scale(.8)' }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
      })();
    }
    const tick = h('div.tickc');
    tick.innerHTML = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
    const view = h('div.done', tick, h('h2', t(mode === 'edit' ? 'saved' : 'published')), h('div.ttl', draft.title), status,
      mode === 'edit' && h('span.pill', { style: { display: 'inline-flex' } }, icon('clock', 13), t('staleNote')),
      h('div.acts', btn(t('viewPage'), { kind: 'primary', icon: 'external', onclick: () => openTab(path) }),
        btn(t('saveAsTemplate'), { icon: 'bookmark', onclick: () => saveTemplateSheet(draft) }),
        mode === 'create' && btn(t('another'), { icon: 'plus', onclick: () => app.reload() }),
        btn(t('manage'), { kind: 'ghost', icon: 'layers', onclick: () => app.go(`/account/content/${kind}s`) })));
    host.replaceChildren(h('div.wrap', view));
    cleanup.extra = () => { stop = true; };
  }

  // ── 装配 ──
  const offChange = bus.on('change', () => { drawStepper(); drawNav(); });
  // ── 步骤快捷键 ──
  // 没在输入时：→ 下一步、← 上一步（焦点在按钮、分段、复选框上也算没在输入，但按钮自己的回车不抢）。
  // 任何时候（包括正在输入）：⌘/Ctrl+↵ 下一步，⌘/Ctrl+⇧+↵ 上一步。输入法选词中、弹窗/菜单/浮层开着时都不响应。
  // 下一步走和按钮完全相同的闸门：按钮禁用（发布条件没满足、冷却中）或者内容步还有填空没填，就抖一下按钮并说清卡在哪。
  const typing = (el) => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !/^(checkbox|radio|button|submit|range)$/.test(el.type || ''));
  const overlayOpen = () => !!ui.layer.querySelector('.scrim, .pop.in');
  function blockedReason() {
    if (busy) return null;
    const c = checks(), left = mode === 'create' ? coolLeft() : 0;
    if (left > 0) return `${t('cooldown')} ${fmtClock(left)}`;
    const names = { file: kind === 'video' && draft.source === 'embed' ? t('checkEmbed') : t('checkFile'), title: t('checkTitle'), category: t('checkCategory'), slots: t('checkSlots', { n: slotCount() }), rating: t('rating'), rules: t('checkRules') };
    const miss = Object.entries(c).filter(([, v]) => v !== 'ok').map(([k, v]) => names[k] + (v === 'wait' ? ` (${t('fChecking')})` : ''));
    return miss.length ? t('notReady', { n: miss.join('、') }) : null;
  }
  function shakeNext() { nextBtn.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'none' }], { duration: 380, easing: 'ease-out' }); }
  function stepNext() {
    if (busy) return;
    if (nextBtn.disabled) { shakeNext(); const why = blockedReason(); if (why) toast(why, { error: true }); if (stepView && stepView.nudge) stepView.nudge(); return; }
    if (cur < order.length - 1 && order[cur] === 'content' && slotCount()) shakeNext();
    nextBtn.click();
  }
  function stepPrev() { if (!busy && cur > 0) go(cur - 1); }
  // 捕获阶段监听：简介编辑器自己绑了 ⌘↵（ProseMirror 的 exitCode），冒泡阶段根本收不到
  const onKey = (e) => {
    if (disposed || e.isComposing || e.keyCode === 229 || overlayOpen()) return;
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); e.shiftKey ? stepPrev() : stepNext(); return; }
    if (mod || e.altKey || e.shiftKey) return;
    if (typing(ui.root.activeElement) || typing(document.activeElement)) return; // 影子 DOM 里的输入框，或站点自己的搜索框
    if (e.key === 'ArrowRight') { e.preventDefault(); stepNext(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepPrev(); }
  };
  document.addEventListener('keydown', onKey, true);
  const onLeave = (e) => { if (!disposed && ((uploader && uploader.busy) || (images && images.busy) || (mode === 'edit' && dirty()))) { e.preventDefault(); e.returnValue = ''; } };
  addEventListener('beforeunload', onLeave);
  if (mode === 'create') svc.cooldown(kind).then((c) => { cooldown = c; cooldownAt = Date.now(); drawNav(); });

  host.replaceChildren(h('div.wrap', header, stepper, stage, navbar));
  go(0, true);

  function cleanup() {
    disposed = true;
    timers.forEach(clearInterval);
    offChange();
    document.removeEventListener('keydown', onKey, true);
    removeEventListener('beforeunload', onLeave);
    if (stepView && stepView.dispose) stepView.dispose();
    if (uploader && uploader.busy) uploader.reset();
    cleanup.extra && cleanup.extra();
  }
  cleanup.applyTemplate = applyTemplate;
  return cleanup;
}

// ── 80-manage.js ────────────────────────────────────────────────
// 内容管理：把表格换成带封面的卡片墙，带搜索、排序和合计。

STYLE.push(`
.wrap.wide{max-width:1180px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:22px}
.stat{padding:16px 18px;border-radius:14px;border:1px solid var(--line);background:var(--card)}
.stat .v{font-size:28px;font-weight:600;letter-spacing:-.04em;line-height:1.2;overflow:hidden}
.stat .k{display:flex;align-items:center;gap:6px;color:var(--fg2);font-size:12.5px;font-weight:500}
.tools{display:flex;gap:10px;align-items:center;margin-bottom:16px}
.tools .field{height:36px;width:260px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.work2{position:relative;border-radius:14px;border:1px solid var(--line);background:var(--card);overflow:hidden;animation:rise .5s var(--ease) backwards;transition:transform .4s var(--ease),box-shadow .25s,border-color .2s,opacity .25s}
.work2:hover{transform:translateY(-3px);box-shadow:var(--shadow);border-color:var(--line2)}
.work2.gone{opacity:0;transform:scale(.9)}
.work2 .shot{position:relative;display:block;aspect-ratio:16/9;background:var(--sunk) center/cover}
.work2 .shot .ph{position:absolute;inset:0;display:grid;place-items:center;color:var(--fg3)}
.work2 .flags{position:absolute;left:8px;top:8px;display:flex;gap:4px}
.work2 .flag{display:grid;place-items:center;height:22px;min-width:22px;padding:0 6px;border-radius:6px;background:rgba(0,0,0,.66);color:#fff;font-size:11px;font-weight:700;backdrop-filter:blur(6px)}
.work2 .flag.r{background:var(--red)}
.work2 .dur{position:absolute;right:8px;bottom:8px;padding:1px 6px;border-radius:5px;background:rgba(0,0,0,.72);color:#fff;font-size:11px;font-weight:600}
.work2 .acts{position:absolute;right:8px;top:8px;display:flex;gap:4px;opacity:0;transform:translateY(-4px);transition:opacity .2s,transform .35s var(--ease)}
.work2:hover .acts,.work2 .acts:focus-within{opacity:1;transform:none}
.work2 .acts button{display:inline-flex;align-items:center;gap:5px;height:28px;min-width:28px;justify-content:center;padding:0 6px;border-radius:8px;border:0;background:rgba(0,0,0,.66);color:#fff;cursor:pointer;backdrop-filter:blur(6px);font-size:12px;font-weight:600;transition:background .15s,transform .2s var(--ease)}
.work2 .acts button:hover{background:rgba(0,0,0,.85)}
.work2 .acts button:active{transform:scale(.9)}
.work2 .acts button.sure{background:var(--red);padding:0 9px}
.work2 .info{padding:12px 14px}
.work2 .ttl{font-weight:600;font-size:14px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:39px;text-decoration:none;color:inherit}
.work2 .nums{display:flex;align-items:center;gap:12px;margin-top:10px;color:var(--fg2);font-size:12.5px}
.work2 .nums span{display:inline-flex;align-items:center;gap:4px}
.work2 .nums .when{margin-left:auto;color:var(--fg3)}
.empty{display:flex;flex-direction:column;align-items:center;gap:16px;padding:80px 0;color:var(--fg3)}
.sk2{border-radius:14px;aspect-ratio:1.18;background:linear-gradient(100deg,var(--sunk) 40%,var(--line) 50%,var(--sunk) 60%) 0/300% 100%;animation:shimmer 1.4s infinite linear}
`);

async function mountManage(host, { kind, app }) {
  let items = [], count = 0, page = 0, sort = store.get('manageSort', 'new'), query = '', disposed = false;
  const grid = h('div.grid', Array.from({ length: 8 }, () => h('div.sk2')));
  const statEls = { works: h('div.v', '–'), views: h('div.v', '–'), likes: h('div.v', '–') };
  const moreBox = h('div', { style: { display: 'flex', justifyContent: 'center', marginTop: '24px' } });
  const cool = h('span.pill.amber', { style: { display: 'none' }, data: { tip: t('cooldown') } }, icon('clock', 13), h('span.mono'));

  const SORTS = { new: ['sortNew', (a, b) => new Date(b.createdAt) - new Date(a.createdAt)], views: ['sortViews', (a, b) => b.numViews - a.numViews], likes: ['sortLikes', (a, b) => b.numLikes - a.numLikes] };
  const sortLabel = h('span', t(SORTS[sort][0]));
  const sortBtn = h('button.btn.sm', { type: 'button', onclick: () => menu(sortBtn, Object.keys(SORTS).map((k) => ({ label: t(SORTS[k][0]), icon: k === sort ? 'check' : null, onclick: () => { sort = k; store.set('manageSort', k); sortLabel.textContent = t(SORTS[k][0]); draw(); } }))) }, sortLabel, icon('chevronDown', 14));
  const search = h('input', { placeholder: t('searchWorks'), oninput: () => { query = search.value.trim().toLowerCase(); draw(); } });

  function card(it, i) {
    const src = kind === 'video' ? thumbUrl.video(it) : thumbUrl.file(it.thumbnail);
    const path = `/${kind}/${it.id}`;
    const del = h('button', { type: 'button', data: { tip: t('delete') }, onclick: async () => {
      if (!del.classList.contains('sure')) { del.classList.add('sure'); del.append(h('span', t('confirmDelete'))); delete del.dataset.tip; setTimeout(() => { del.classList.remove('sure'); del.lastChild.nodeType === 1 && del.querySelector('span') && del.querySelector('span').remove(); }, 3500); return; }
      el.classList.add('gone');
      try { await svc.remove(kind, it.id); items = items.filter((x) => x !== it); count--; setTimeout(() => { el.remove(); drawStats(); if (!items.length) draw(); }, 260); toast(t('deleted')); refreshCooldown(); }
      catch (e) { el.classList.remove('gone'); toast(e.text || e.message, { error: true }); }
    } }, icon('trash', 14));
    const el = h('div.work2', { style: { animationDelay: Math.min(i, 12) * 30 + 'ms' } },
      h('a.shot', { href: path, target: '_blank', rel: 'noopener', style: src ? { backgroundImage: `url(${src})` } : null },
        !src && h('div.ph', icon(kind === 'video' ? 'film' : 'picture', 28)),
        h('div.flags', it.rating === 'ecchi' && h('span.flag.r', '18+'), it.private && h('span.flag', { data: { tip: t('vPrivate') } }, icon('lock', 13)), it.unlisted && h('span.flag', { data: { tip: t('vUnlisted') } }, icon('eyeOff', 13)), it.status === 'processing' && h('span.flag', h('span.spin', { style: { width: '11px', height: '11px' } }))),
        kind === 'video' ? it.file && it.file.duration && h('span.dur.mono', fmtDuration(it.file.duration)) : it.numImages && h('span.dur.mono', String(it.numImages))),
      h('div.acts', h('button', { type: 'button', data: { tip: t('edit') }, onclick: () => app.go(`${path}/edit`) }, icon('pencil', 14)), del),
      h('div.info', h('a.ttl', { href: path, target: '_blank', rel: 'noopener' }, it.title),
        h('div.nums', h('span', { data: { tip: t('views') } }, icon('eye', 14), fmtCount(it.numViews)), h('span', { data: { tip: t('likes') } }, icon('heart', 14), fmtCount(it.numLikes)), h('span', { data: { tip: t('comments') } }, icon('chat', 14), fmtCount(it.numComments)), h('span.when', fmtDate(it.createdAt)))));
    return el;
  }
  function drawStats() {
    ticker(statEls.works, String(count));
    ticker(statEls.views, fmtCount(items.reduce((s, x) => s + (x.numViews || 0), 0)) + (items.length < count ? '+' : ''));
    ticker(statEls.likes, fmtCount(items.reduce((s, x) => s + (x.numLikes || 0), 0)) + (items.length < count ? '+' : ''));
  }
  function draw() {
    const list = items.filter((x) => !query || (x.title || '').toLowerCase().includes(query)).sort(SORTS[sort][1]);
    clear(grid);
    if (!list.length) {
      grid.style.display = 'block';
      grid.append(h('div.empty', icon(kind === 'video' ? 'film' : 'picture', 36), h('span', t(query ? 'noResult' : 'empty')), !query && btn(t(kind === 'video' ? 'publishVideo' : 'publishImage'), { kind: 'primary', icon: 'plus', onclick: () => app.go(`/create/${kind}`) })));
    } else { grid.style.display = ''; grid.append(...list.map(card)); }
    drawStats();
    clear(moreBox);
    if (items.length < count) moreBox.append(btn(`${items.length} / ${count}`, { icon: 'chevronDown', onclick: () => load(page + 1) }));
  }
  async function load(p) {
    try {
      const res = await svc.myContent(kind, p);
      if (disposed) return;
      page = p;
      count = res.count;
      items = p ? items.concat(res.results) : res.results;
      draw();
    } catch (e) { if (!disposed) clear(grid).append(h('div.empty', icon('warn', 28), e.text || e.message, btn(t('retry'), { onclick: () => load(p) }))); }
  }
  let coolTimer = null;
  async function refreshCooldown() {
    const c = await svc.cooldown(kind);
    if (disposed) return;
    const at = Date.now();
    clearInterval(coolTimer);
    const tick = () => { const left = c.limited ? c.remaining - (Date.now() - at) / 1000 : 0; cool.style.display = left > 0 ? '' : 'none'; cool.lastChild.textContent = fmtClock(left); };
    tick();
    coolTimer = setInterval(tick, 1000);
  }

  const moreBtn = ibtn('more', '', () => app.menu(moreBtn));
  const seg = segmented([{ value: 'video', label: t('video'), icon: 'film' }, { value: 'image', label: t('image'), icon: 'picture' }], kind, (v) => app.go(`/account/content/${v}s`));
  host.replaceChildren(h('div.wrap.wide',
    h('div.top', h('h1', t('manage')), seg, btn(t('posts'), { kind: 'ghost', sm: true, onclick: () => app.go('/account/content/posts') }), btn(t('polls'), { kind: 'ghost', sm: true, onclick: () => app.go('/account/content/polls') }), h('span.sp'), cool,
      btn(t(kind === 'video' ? 'publishVideo' : 'publishImage'), { kind: 'primary', icon: 'plus', onclick: () => app.go(`/create/${kind}`) }), moreBtn),
    h('div.stats.stagger', h('div.stat', h('div.k', icon('layers', 14), t('works')), statEls.works), h('div.stat', h('div.k', icon('eye', 14), t('views')), statEls.views), h('div.stat', h('div.k', icon('heart', 14), t('likes')), statEls.likes)),
    h('div.tools', h('div.field', icon('search'), search), h('span.grow'), sortBtn),
    grid, moreBox));
  load(0);
  refreshCooldown();
  return () => { disposed = true; clearInterval(coolTimer); };
}

// ── 85-tour.js ──────────────────────────────────────────────────
// 首次引导：三张会动的示意，不靠文字解释。

STYLE.push(`
.tour{width:min(520px,100%)}
.tour .body{padding:0!important}
.tslides{position:relative;height:250px;overflow:hidden;background:var(--sunk);border-bottom:1px solid var(--line);border-radius:16px 16px 0 0}
.tslide{position:absolute;inset:0;display:grid;place-items:center;opacity:0;transform:translateX(40px) scale(.96);transition:opacity .35s,transform .6s var(--ease);pointer-events:none}
.tslide.cur{opacity:1;transform:none}
.tslide.prev{transform:translateX(-40px) scale(.96)}
.tcap{padding:22px 24px 4px;font-size:19px;font-weight:600;letter-spacing:-.03em;text-align:center;min-height:54px}
.tfoot{display:flex;align-items:center;gap:8px;padding:14px 20px 20px}
.tdots{display:flex;gap:6px;flex:1}
.tdots i{width:6px;height:6px;border-radius:3px;background:var(--line2);transition:width .4s var(--ease),background .3s}
.tdots i.cur{width:20px;background:var(--fg)}
.d-steps{display:flex;align-items:center;gap:0;width:340px}
.d-steps b{width:38px;height:38px;border-radius:50%;border:1.5px solid var(--line2);background:var(--card);display:grid;place-items:center;font-size:14px;animation:dstep 4s infinite}
.d-steps b:nth-of-type(2){animation-delay:.7s}.d-steps b:nth-of-type(3){animation-delay:1.4s}.d-steps b:nth-of-type(4){animation-delay:2.1s}
.d-steps u{flex:1;height:2px;background:var(--line2);position:relative;overflow:hidden}
.d-steps u::after{content:"";position:absolute;inset:0;background:var(--fg);transform:scaleX(0);transform-origin:left;animation:dline 4s infinite}
.d-steps u:nth-of-type(2)::after{animation-delay:.7s}.d-steps u:nth-of-type(3)::after{animation-delay:1.4s}
@keyframes dstep{0%,6%{background:var(--card);color:var(--fg);border-color:var(--line2);transform:none}12%{transform:scale(1.18)}18%,82%{background:var(--fg);color:var(--inv);border-color:var(--fg);transform:none}92%,100%{background:var(--card);color:var(--fg);border-color:var(--line2)}}
@keyframes dline{0%,16%{transform:scaleX(0)}32%,82%{transform:scaleX(1)}92%,100%{transform:scaleX(0)}}
.d-tags{width:300px}
.d-tags .f{display:flex;align-items:center;gap:8px;height:42px;padding:0 12px;border-radius:10px;border:1px solid var(--line2);background:var(--card);font-size:15px}
.d-tags .f span{overflow:hidden;white-space:nowrap;width:0;animation:dtype 4.5s steps(4) infinite}
.d-tags .f i{width:1.5px;height:18px;background:var(--fg);animation:blink 1s steps(2) infinite}
@keyframes dtype{0%,8%{width:0}30%,88%{width:4em}96%,100%{width:0}}
@keyframes blink{50%{opacity:0}}
.d-tags .o{margin-top:10px;display:flex;gap:8px;flex-wrap:wrap}
.d-tags .o em{font-style:normal;height:30px;padding:0 12px;border-radius:999px;background:var(--fg);color:var(--inv);display:inline-flex;align-items:center;font-size:13px;font-weight:500;opacity:0;animation:dchip 4.5s infinite}
.d-tags .o em:nth-child(2){animation-delay:.25s;background:none;color:var(--fg);box-shadow:inset 0 0 0 1px var(--line2)}
.d-tags .o em:nth-child(3){animation-delay:.4s;background:none;color:var(--fg);box-shadow:inset 0 0 0 1px var(--line2)}
@keyframes dchip{0%,34%{opacity:0;transform:scale(.6)}42%,86%{opacity:1;transform:none}94%,100%{opacity:0}}
.d-tpl{font-size:20px;font-weight:600;letter-spacing:-.02em;display:flex;align-items:center;gap:4px;white-space:nowrap}
.d-tpl .s{position:relative;display:inline-grid;height:34px;padding:0 10px;border-radius:8px;place-items:center;border:1px dashed color-mix(in srgb,var(--violet) 60%,transparent);background:color-mix(in srgb,var(--violet) 10%,transparent);animation:dslot 5s infinite}
.d-tpl .s span{grid-area:1/1;animation:dswap 5s infinite}
.d-tpl .s span:first-child{color:var(--violet);font-size:14px}
.d-tpl .s span:last-child{animation-name:dswap2}
.d-tpl .s:nth-of-type(2),.d-tpl .s:nth-of-type(2) span{animation-delay:.5s}
@keyframes dslot{0%,30%{border-color:color-mix(in srgb,var(--violet) 60%,transparent);background:color-mix(in srgb,var(--violet) 10%,transparent)}40%,88%{border-color:transparent;background:transparent}96%,100%{border-color:color-mix(in srgb,var(--violet) 60%,transparent)}}
@keyframes dswap{0%,30%{opacity:1;transform:none}38%,90%{opacity:0;transform:translateY(-8px)}98%,100%{opacity:1;transform:none}}
@keyframes dswap2{0%,32%{opacity:0;transform:translateY(8px)}42%,88%{opacity:1;transform:none}96%,100%{opacity:0}}
`);

/** 引导动画里的示例文字（defineStrings 是 88-site.js 的函数声明，会提升）。 */
defineStrings(
  { tourDemoQuery: '初音未来', tourDemoMiku: '初音未来', tourDemoDance: '舞蹈', tourDemoWho: '角色', tourDemoMiku2: '初音未来', tourDemoSong: '曲名' },
  { tourDemoQuery: 'miku', tourDemoMiku: 'Hatsune Miku', tourDemoDance: 'Dance', tourDemoWho: 'Who', tourDemoMiku2: 'Miku', tourDemoSong: 'Song' },
  { tourDemoQuery: '初音ミク', tourDemoMiku: '初音ミク', tourDemoDance: 'ダンス', tourDemoWho: 'キャラ', tourDemoMiku2: '初音ミク', tourDemoSong: '曲名' },
);

/** 三张示意动画本体（首次引导和帮助弹窗共用）。 */
function tourDemos() {
  return [
    h('div.d-steps', h('b', icon('upload', 16)), h('u'), h('b', icon('pencil', 16)), h('u'), h('b', icon('tag', 16)), h('u'), h('b', icon('check', 16))),
    h('div.d-tags', h('div.f', icon('search'), h('span', t('tourDemoQuery')), h('i')), h('div.o', h('em', t('tourDemoMiku')), h('em', t('tourDemoDance')), h('em', 'MikuMikuDance'))),
    h('div.d-tpl', '【MMD】', h('span.s', h('span', t('tourDemoWho')), h('span', t('tourDemoMiku2'))), ' - ', h('span.s', h('span', t('tourDemoSong')), h('span', 'Gimme×Gimme'))),
  ];
}

function showTour({ onTry } = {}) {
  const slides = tourDemos().map((d) => h('div.tslide', d));
  const caps = ['tour1', 'tour2', 'tour3'];
  let i = 0;
  const cap = h('div.tcap');
  const dots = h('div.tdots', slides.map(() => h('i')));
  const foot = h('div.tfoot', dots);
  const scrim = h('div.scrim');
  const close = () => { store.set('tourDone', VERSION); unlockScroll(); scrim.classList.remove('in'); setTimeout(() => scrim.remove(), 240); document.removeEventListener('keydown', onKey, true); };
  const show = (n) => {
    i = clamp(n, 0, slides.length - 1);
    slides.forEach((s, j) => { s.className = 'tslide' + (j === i ? ' cur' : j < i ? ' prev' : ''); });
    [...dots.children].forEach((d, j) => d.classList.toggle('cur', j === i));
    cap.textContent = t(caps[i]);
    cap.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    const last = i === slides.length - 1;
    add(clear(foot), [dots, !last && btn(t('tourSkip'), { kind: 'ghost', onclick: close }), last && onTry && btn(t('tourTry'), { icon: 'sparkle', onclick: () => { close(); onTry(); } }),
      btn(t(last ? 'tourStart' : 'next'), { kind: 'primary', iconRight: last ? null : 'arrowRight', onclick: () => (last ? close() : show(i + 1)) })]);
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); i === slides.length - 1 ? close() : show(i + 1); } else if (e.key === 'ArrowLeft') show(i - 1); };
  document.addEventListener('keydown', onKey, true);
  scrim.append(h('div.sheet.tour', h('div.tslides', slides), cap, foot));
  ui.layer.append(scrim);
  lockScroll();
  requestAnimationFrame(() => { scrim.classList.add('in'); show(0); });
}

// ── 86-slotguide.js ─────────────────────────────────────────────
// 填空指引：第一次进「内容」这一步时弹出，四幕会动的演示（假鼠标、假输入框、假输入法候选条、按键提示），
// 讲清楚 填空是什么 → 怎么做一个 → 怎么填 → 多个之间怎么切。每一幕循环播放，可以重播、前后翻。
// 演示全是 DOM + CSS 过渡，脚本按时间线一步步改 DOM；切走或关掉时用令牌作废还在跑的那一轮。

STYLE.push(`
.g-stage{position:relative;height:300px;overflow:hidden;background:var(--sunk);border-bottom:1px solid var(--line);border-radius:16px 16px 0 0}
.g-scene{position:absolute;inset:0;padding:30px 40px;opacity:0;transform:translateX(36px);transition:opacity .35s,transform .6s var(--ease);pointer-events:none;user-select:none}
.g-scene.cur{opacity:1;transform:none}
.g-scene.prev{transform:translateX(-36px)}
.g-lbl{display:flex;align-items:center;gap:6px;margin:0 0 6px;font-size:12px;font-weight:500;color:var(--fg3)}
.g-field{position:relative;display:flex;align-items:center;height:46px;padding:0 14px;border-radius:10px;border:1px solid var(--line2);background:var(--card);font-size:17px;font-weight:500;white-space:pre;transition:border-color .2s,box-shadow .2s}
.g-field.focus{border-color:var(--fg);box-shadow:0 0 0 3px color-mix(in srgb,var(--fg) 9%,transparent)}
.g-field.g-body{height:auto;min-height:58px;align-items:flex-start;padding:12px 14px;font-size:14px;font-weight:400}
.g-ch{border-radius:2px;transition:background .06s}
.g-ch.sel{background:color-mix(in srgb,var(--blue) 26%,transparent)}
.g-slot{display:inline-block;position:relative;padding:0 5px;margin:0 2px;border-radius:6px;line-height:1.5;outline:1px dashed color-mix(in srgb,var(--violet) 60%,transparent);background:color-mix(in srgb,var(--violet) 10%,transparent);color:var(--violet);transition:outline-color .25s,background .25s,color .25s,padding .25s,margin .25s}
.g-slot.g-new{animation:gpop .55s var(--spring)}
.g-slot.glow{animation:gglow .9s ease}
.g-slot.act{outline:1.5px solid var(--amber);background:color-mix(in srgb,var(--amber) 16%,transparent);color:var(--fg)}
.g-slot.fin{outline-color:transparent;background:transparent;color:var(--fg);padding:0;margin:0}
.g-slot.fin.flash{animation:gflash .7s ease}
@keyframes gpop{0%{transform:scale(.3);opacity:0}100%{transform:none;opacity:1}}
@keyframes gglow{40%{box-shadow:0 0 0 5px color-mix(in srgb,var(--violet) 22%,transparent)}}
@keyframes gflash{0%{background:color-mix(in srgb,var(--green) 26%,transparent)}100%{background:transparent}}
.g-caret{display:inline-block;width:1.5px;height:1.1em;margin:0 -.75px;background:var(--fg);vertical-align:-.15em;animation:blink 1s steps(2) infinite}
.g-comp{text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:4px;color:var(--fg)}
.g-ime{position:absolute;z-index:4;display:flex;align-items:center;gap:2px;padding:4px;border-radius:10px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);font-size:14px;font-weight:400;white-space:nowrap;opacity:0;transform:translateY(-4px) scale(.96);transform-origin:left top;transition:opacity .12s,transform .25s var(--ease)}
.g-ime.in{opacity:1;transform:none}
.g-ime span{padding:3px 9px;border-radius:7px;color:var(--fg)}
.g-ime span small{margin-right:5px;font-size:11px;opacity:.5}
.g-ime span.cur{background:var(--blue);color:#fff}
.g-ime span.cur small{opacity:.8}
.g-ime i{width:1px;height:16px;margin:0 4px;background:var(--line2)}
.g-ime em{font-style:normal;font-size:11px;color:var(--fg3);padding:0 6px 0 2px}
.g-pop{position:absolute;z-index:3;display:flex;align-items:center;gap:6px;height:34px;padding:0 10px;border-radius:10px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);font-size:13px;font-weight:500;white-space:nowrap;opacity:0;transform:translateY(5px) scale(.9);transform-origin:center bottom;transition:opacity .15s,transform .38s var(--spring),width .3s var(--ease)}
.g-pop.in{opacity:1;transform:none}
.g-pop.out{opacity:0;transform:scale(.9);transition-duration:.15s}
.g-pop .g-k{padding:1px 5px;border-radius:4px;background:var(--sunk);border:1px solid var(--line);font:600 10.5px "Geist Mono",ui-monospace,monospace;color:var(--fg3)}
.g-pop .in-box{display:flex;align-items:center;gap:6px;min-width:150px;height:26px;padding:0 8px;border-radius:7px;border:1px solid var(--fg);font-weight:400}
.g-pop .in-box .g-ph{color:var(--fg3)}
.g-tip{position:absolute;z-index:3;padding:3px 8px;border-radius:6px;background:var(--amber);color:#fff;font-size:12px;font-weight:600;white-space:nowrap;opacity:0;transform:translateY(4px) scale(.9);transition:opacity .14s,transform .3s var(--spring)}
.g-tip::after{content:"";position:absolute;left:50%;bottom:-4px;width:8px;height:8px;margin-left:-4px;background:inherit;transform:rotate(45deg);border-radius:1px}
.g-tip.in{opacity:1;transform:none}
.g-cur{position:absolute;left:0;top:0;z-index:8;width:22px;height:22px;pointer-events:none;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.35));opacity:0;transition:opacity .3s}
.g-cur.on{opacity:1}
.g-cur svg{display:block;transform-origin:4px 3px;transition:transform .12s}
.g-cur.down svg{transform:scale(.84)}
.g-rip{position:absolute;z-index:7;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:color-mix(in srgb,var(--blue) 30%,transparent);pointer-events:none;animation:grip .55s ease-out forwards}
@keyframes grip{from{transform:scale(.15);opacity:1}to{transform:scale(1.3);opacity:0}}
.g-keys{position:absolute;right:16px;bottom:14px;z-index:8;display:flex;gap:6px}
.g-kbd{display:inline-grid;place-items:center;min-width:36px;height:30px;padding:0 10px;border-radius:7px;background:var(--card);border:1px solid var(--line2);box-shadow:0 2px 0 var(--line2);font:600 12px "Geist Mono",ui-monospace,monospace;color:var(--fg);animation:gkey 1s var(--ease) forwards}
@keyframes gkey{0%{opacity:0;transform:translateY(10px)}14%{opacity:1;transform:none;box-shadow:0 2px 0 var(--line2)}28%{transform:translateY(2px);box-shadow:0 0 0 var(--line2);background:var(--sunk)}44%{transform:none;box-shadow:0 2px 0 var(--line2);background:var(--card)}80%{opacity:1}100%{opacity:0;transform:translateY(-4px)}}
.g-pill{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:600;background:color-mix(in srgb,var(--amber) 14%,transparent);color:var(--amber);transition:background .3s,color .3s,opacity .3s,transform .4s var(--spring)}
.g-pill.ok{background:color-mix(in srgb,var(--green) 14%,transparent);color:var(--green)}
.g-pill.hide{opacity:0;transform:scale(.8)}
.g-pill.bump{animation:gbump .35s var(--spring)}
@keyframes gbump{50%{transform:scale(1.12)}}
.g-btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:8px;background:var(--fg);color:var(--inv);font-size:13px;font-weight:500;opacity:.3;transition:opacity .35s,transform .4s var(--spring)}
.g-btn.on{opacity:1}
.g-btn.press{transform:scale(.95)}
.g-tpl{flex:none;white-space:nowrap;display:inline-flex;flex-direction:column;gap:7px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--card);box-shadow:0 1px 2px rgba(0,0,0,.04);font-size:13px;transition:transform .3s var(--spring),box-shadow .2s}
.g-tpl.press{transform:scale(.96)}
.g-tpl b{display:flex;align-items:center;gap:6px;font-weight:600}
.g-tpl .g-slot{font-size:12px}
.g-row{display:flex;align-items:center;gap:12px}
.g-arrow{color:var(--fg3);opacity:0;transform:translateX(-6px);transition:opacity .3s,transform .4s var(--ease)}
.g-arrow.in{opacity:1;transform:none}
.g-txt{padding:20px 26px 2px;min-height:146px}
.g-txt b{display:block;font-size:18px;font-weight:600;letter-spacing:-.02em}
.g-txt p{margin:6px 0 0;color:var(--fg2);font-size:13.5px;line-height:1.7}
.g-legend{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;font-size:12px;color:var(--fg3)}
.g-legend span{display:inline-flex;align-items:center;gap:5px}
.g-legend kbd{display:inline-grid;place-items:center;min-width:22px;height:20px;padding:0 5px;border-radius:5px;border:1px solid var(--line2);box-shadow:0 1px 0 var(--line2);background:var(--card);font:600 10.5px "Geist Mono",ui-monospace,monospace;color:var(--fg2)}
.g-replay{position:absolute;left:12px;bottom:10px;z-index:9}
/* 触屏版演示：手指点按代替鼠标箭头，键盘上方的填空条代替按键 */
.g-cur.touch svg{display:none}
.g-cur.touch i{position:absolute;left:-10px;top:-10px;width:26px;height:26px;border-radius:50%;background:color-mix(in srgb,var(--fg) 18%,transparent);border:2px solid color-mix(in srgb,var(--fg) 50%,transparent);transition:transform .12s}
.g-cur.touch.down i{transform:scale(.78)}
.g-cur.touch.hold i{transform:scale(.78);background:color-mix(in srgb,var(--blue) 30%,transparent)}
.g-sbar{position:absolute;left:12px;right:12px;bottom:10px;z-index:6;display:flex;align-items:center;gap:5px;padding:5px 5px 5px 10px;border-radius:12px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);opacity:0;transform:translateY(10px);transition:opacity .16s,transform .4s var(--spring)}
.g-sbar.in{opacity:1;transform:none}
.g-sb-txt{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.g-sb-name{font-size:12.5px;font-weight:600;color:var(--amber);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.g-sb-info{font-size:10.5px;color:var(--fg3)}
.g-sb-info[hidden],.g-sb-btn[hidden]{display:none}
.g-sb-btn{display:inline-flex;align-items:center;gap:3px;flex:none;height:30px;padding:0 9px;border-radius:8px;border:1px solid var(--line2);background:var(--card);font-size:12px;font-weight:500;transition:transform .2s var(--ease)}
.g-sb-btn.pri{background:var(--fg);border-color:var(--fg);color:var(--inv)}
.g-sb-btn.del{border-color:transparent;color:var(--fg2);padding:0 6px}
.g-sb-btn.press{transform:scale(.92)}
.g-touch .g-pop .g-k{display:none}
.g-stage:has(.g-touch) .g-replay{left:auto;right:48px;bottom:auto;top:8px}
@media (max-width:640px){.g-scene{padding:22px 16px}.g-field{font-size:15px;padding:0 10px}.g-field.g-body{font-size:13px}}
`);

/** 演示里那只鼠标的箭头。 */
function guideArrow() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 22 22');
  svg.setAttribute('width', '22');
  svg.setAttribute('height', '22');
  const p = document.createElementNS(ns, 'path');
  p.setAttribute('d', 'M4 3 L4 18 L8 14.2 L10.8 20 L13.4 18.8 L10.7 13.2 L16 13.2 Z');
  p.setAttribute('fill', '#111');
  p.setAttribute('stroke', '#fff');
  p.setAttribute('stroke-width', '1.4');
  p.setAttribute('stroke-linejoin', 'round');
  svg.append(p);
  return svg;
}

/** 填空指引动画里的演示文字（defineStrings 是 88-site.js 的函数声明，会提升）。 */
defineStrings({
  sgSpaceKey: '空格', sgTplName: 'MMD 舞蹈', sgA: '角色', sgB: '曲名', sgC: '模型作者', sgWho: '初音ミク', sgWho2: '初音未来', sgAuthor: '某某P', sgModel: '模型：',
  sgEditLbl: '编辑模板 · 标题格式', sgPubLbl: '发布 · 标题', sgBodyLbl: '简介', sgLeft: '{n} 处填空未填', sgAllOk: '填空都已填好', sgNext: '下一步', sgNamePh: '填空名',
}, {
  sgSpaceKey: 'Space', sgTplName: 'MMD dance', sgA: 'Character', sgB: 'Song', sgC: 'Model by', sgWho: 'Miku', sgWho2: 'Hatsune Miku', sgAuthor: 'SomeoneP', sgModel: 'Model: ',
  sgEditLbl: 'Edit template · Title pattern', sgPubLbl: 'Publish · Title', sgBodyLbl: 'Description', sgLeft: '{n} blanks left', sgAllOk: 'All blanks filled', sgNext: 'Next', sgNamePh: 'Blank name',
}, {
  sgSpaceKey: 'スペース', sgTplName: 'MMDダンス', sgA: 'キャラ', sgB: '曲名', sgC: 'モデル作者', sgWho: '初音ミク', sgWho2: '初音ミク', sgAuthor: '○○P', sgModel: 'モデル：',
  sgEditLbl: 'テンプレートを編集 · タイトル形式', sgPubLbl: '投稿 · タイトル', sgBodyLbl: '説明', sgLeft: '未入力の空欄が {n} 個', sgAllOk: '空欄はすべて入力済み', sgNext: '次へ', sgNamePh: '空欄の名前',
});

/** 填空指引的四页：{ pages: [{ title, text, legend, play(root, kit) }], kit(root, alive), STOP }。播放器在帮助弹窗里（87-help.js）。 */
function slotGuidePages() {
  const zh = env.lang === 'zh';
  const touch = matchMedia('(hover:none)').matches; // 触屏：演示与文案换成点按 + 填空条
  const STOP = {};
  let token = 0;

  // ── 每一幕的舞台工具：坐标、鼠标、按键、打字、输入法 ──
  function kit(root, alive) {
    const w = async (ms) => { await sleep(ms); if (!alive()) throw STOP; };
    const scale = () => { const r = root.getBoundingClientRect(); return r.width / (root.offsetWidth || 1) || 1; };
    /** el 相对这一幕的矩形（不受弹层缩放动画影响）。 */
    const box = (el) => {
      const s = root.getBoundingClientRect(), r = el.getBoundingClientRect(), k = scale();
      return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k };
    };
    const cur = h('div.g-cur' + (touch ? '.touch' : ''), guideArrow(), touch && h('i'));
    const keys = h('div.g-keys');
    if (touch) root.classList.add('g-touch');
    root.append(cur, keys);
    let cx = 0, cy = 0;
    const place = (x, y) => { cx = x; cy = y; cur.style.transform = `translate(${x - 4}px,${y - 3}px)`; };
    const api = {
      w, box,
      show(x, y) { cur.style.transition = 'none'; place(x, y); void cur.offsetWidth; cur.classList.add('on'); },
      hideCursor() { cur.classList.remove('on'); },
      async move(x, y, ms = 650) {
        cur.style.transition = `transform ${ms}ms cubic-bezier(.45,.05,.25,1),opacity .3s`;
        place(x, y);
        await w(ms + 40);
      },
      moveTo(el, fx = 0.5, fy = 0.55, ms) { const b = box(el); return api.move(b.x + b.w * fx, b.y + b.h * fy, ms); },
      async click() {
        cur.classList.add('down');
        root.append(h('div.g-rip', { style: { left: cx + 'px', top: cy + 'px' } }));
        await w(130);
        cur.classList.remove('down');
        setTimeout(() => root.querySelectorAll('.g-rip').forEach((r) => r.remove()), 600);
        await w(120);
      },
      /** 触屏长按：手指按住不动一会儿（长按选字用）。 */
      async hold(ms = 600) {
        cur.classList.add('hold');
        root.append(h('div.g-rip', { style: { left: cx + 'px', top: cy + 'px' } }));
        await w(ms);
        cur.classList.remove('hold');
        setTimeout(() => root.querySelectorAll('.g-rip').forEach((r) => r.remove()), 600);
      },
      /** 演示用的填空条（触屏版）：show(名字, 说明, {next}) 摆出来，tap('next'|'del'|'done') 手指去点。 */
      fakeBar() {
        const name = h('span.g-sb-name'), info = h('span.g-sb-info');
        const btns = { del: h('span.g-sb-btn.del', icon('trash', 12), t('sbDelete')), next: h('span.g-sb-btn.pri', t('sbNext'), icon('arrowRight', 12)), done: h('span.g-sb-btn', icon('check', 12), t('sbDone')) };
        const el = h('div.g-sbar', h('div.g-sb-txt', name, info), btns.del, btns.next, btns.done);
        root.append(el);
        return {
          show(label, more, { next = true } = {}) { name.textContent = label; info.textContent = more || ''; info.hidden = !more; btns.next.hidden = !next; el.classList.add('in'); },
          hide() { el.classList.remove('in'); },
          async tap(key) {
            const b = box(btns[key]);
            if (!cur.classList.contains('on')) api.show(Math.min(root.offsetWidth - 16, b.x + b.w / 2 + 40), Math.min(root.offsetHeight - 8, b.y + b.h + 30));
            await api.moveTo(btns[key], 0.5, 0.55, 420);
            btns[key].classList.add('press'); await api.click(); btns[key].classList.remove('press');
          },
        };
      },
      async key(label, hold = 260) { keys.append(h('span.g-kbd', label)); setTimeout(() => keys.firstChild && keys.firstChild.remove(), 1000); await w(hold); },
      caret: () => h('span.g-caret'),
      /** 一个字一个字往 node 里打（直接上屏的文字，比如英文、数字）。 */
      async type(node, text, speed = 75) { for (const ch of text) { node.textContent += ch; await w(speed + Math.random() * 40); } },
      /**
       * 中文输入法：在 host 里 before 节点前面出一段带下划线的拼音，下方出候选条；
       * plan = [[拼音前缀, [候选…]], …]，按空格上屏第一个候选。返回上屏的字。
       */
      async ime(host, before, pinyin, plan, field) {
        const comp = h('span.g-comp');
        host.insertBefore(comp, before);
        const bar = h('div.g-ime');
        root.append(bar);
        const draw = (cands) => {
          clear(bar).append(...cands.map((c, i) => h('span' + (i === 0 ? '.cur' : ''), h('small', String(i + 1)), c)), h('i'), h('em', '‹ ›'));
          const b = box(comp), fb = box(field || host);
          bar.style.left = Math.min(b.x, root.offsetWidth - bar.offsetWidth - 10) + 'px';
          bar.style.top = fb.y + fb.h + 6 + 'px';
        };
        let cands = [];
        for (let i = 1; i <= pinyin.length; i++) {
          comp.textContent = pinyin.slice(0, i);
          const hit = plan.filter(([p]) => pinyin.slice(0, i).startsWith(p)).pop();
          if (hit && hit[1] !== cands) { cands = hit[1]; draw(cands); }
          if (i === 1) requestAnimationFrame(() => bar.classList.add('in'));
          await w(95 + Math.random() * 50);
        }
        await w(380);
        await api.key(t('sgSpaceKey'), 160);
        const out = cands[0];
        comp.replaceWith(document.createTextNode(out));
        bar.classList.remove('in');
        setTimeout(() => bar.remove(), 200);
        await w(260);
        return out;
      },
      /** 在 slot 上方挂橙色提示。 */
      tip(slotEl, label) {
        const tip = h('div.g-tip', label);
        root.append(tip);
        const follow = () => { const b = box(slotEl); tip.style.left = b.x + b.w / 2 - tip.offsetWidth / 2 + 'px'; tip.style.top = b.y - tip.offsetHeight - 8 + 'px'; };
        follow();
        requestAnimationFrame(() => tip.classList.add('in'));
        return { follow, hide() { tip.classList.remove('in'); setTimeout(() => tip.remove(), 200); } };
      },
    };
    return api;
  }
  const slot = (name, extra = '') => h('span.g-slot' + extra, name);
  const chars = (str) => [...str].map((c) => h('span.g-ch', c));

  // 演示内容
  const D = {
    tplName: t('sgTplName'), a: t('sgA'), b: t('sgB'), c: t('sgC'), who: t('sgWho'), song: 'Gimme×Gimme', who2: t('sgWho2'), author: t('sgAuthor'), model: t('sgModel'),
    editLbl: t('sgEditLbl'), pubLbl: t('sgPubLbl'), bodyLbl: t('sgBodyLbl'), apply: t('useTemplate'), left: (n) => t('sgLeft', { n }), allOk: t('sgAllOk'), next: t('sgNext'), maker: t('makeSlot'), namePh: t('sgNamePh'),
  };

  const scenes = [
    // ① 填空是什么：套用模板 → 标题里留下两个空位
    async (root, k) => {
      const card = h('div.g-tpl', h('b', icon('bookmark', 14), D.tplName), h('div', '【MMD】', slot(D.a), ' - ', slot(D.b)));
      const arrow = h('span.g-arrow', icon('arrowRight', 20));
      const field = h('div.g-field', { style: { flex: '1' } });
      const pill = h('span.g-pill.hide', icon('warn', 12), D.left(2));
      root.append(h('div.g-row', { style: { marginTop: '18px' } }, card, arrow, h('div', { style: { flex: 1, minWidth: 0 } }, h('div.g-lbl', D.pubLbl, h('span', { style: { flex: 1 } }), pill), field)));
      await k.w(300);
      k.show(root.offsetWidth - 40, root.offsetHeight - 30);
      await k.moveTo(card, 0.5, 0.45, 800);
      card.classList.add('press'); await k.click(); card.classList.remove('press');
      arrow.classList.add('in');
      await k.w(250);
      field.classList.add('focus');
      field.append(document.createTextNode('【MMD】'));
      await k.w(160);
      const s1 = slot(D.a, '.g-new'); field.append(s1);
      await k.w(140);
      field.append(document.createTextNode(' - '));
      const s2 = slot(D.b, '.g-new'); field.append(s2);
      await k.w(450);
      pill.classList.remove('hide');
      k.hideCursor();
      for (let i = 0; i < 2; i++) {
        for (const s of [s1, s2]) { s.classList.remove('glow'); void s.offsetWidth; s.classList.add('glow'); await k.w(500); }
      }
      await k.w(900);
    },
    // ② 做一个填空：拖选文字 → 浮出「设为填空」→ 起名 → 变成填空
    async (root, k) => {
      const pre = document.createTextNode('【MMD】');
      const sel = chars(D.who), tail = document.createTextNode(' - ' + D.song);
      const field = h('div.g-field.focus', pre, ...sel, tail);
      root.append(h('div', { style: { marginTop: '62px' } }, h('div.g-lbl', icon('pencil', 12), D.editLbl), field));
      await k.w(300);
      k.show(root.offsetWidth - 60, root.offsetHeight - 20);
      // 拖选
      await k.moveTo(sel[0], 0.02, 0.6, 800);
      k.box(sel[0]);
      if (touch) { sel[0].classList.add('sel'); await k.hold(650); } else await k.w(120);
      for (const c of sel) { c.classList.add('sel'); await k.moveTo(c, 1, 0.6, 110); }
      await k.w(250);
      // 浮出「设为填空」
      const fb = k.box(sel[0]), lb = k.box(sel[sel.length - 1]);
      const midX = (fb.x + lb.x + lb.w) / 2;
      const pop = h('div.g-pop', icon('sparkle', 14), h('span', D.maker), h('span.g-k', '↵'));
      root.append(pop);
      const placePop = () => { pop.style.left = midX - pop.offsetWidth / 2 + 'px'; pop.style.top = fb.y - pop.offsetHeight - 10 + 'px'; };
      placePop();
      requestAnimationFrame(() => pop.classList.add('in'));
      await k.w(650);
      await k.moveTo(pop, 0.5, 0.55, 520);
      await k.click();
      // 变成名字输入框
      const ph = h('span.g-ph', D.namePh), caret = k.caret();
      const inBox = h('span.in-box', icon('sparkle', 13), ph, caret);
      clear(pop).append(inBox);
      placePop();
      await k.move(midX + 120, fb.y - 70, 500);
      k.hideCursor();
      await k.w(300);
      ph.remove();
      const text = h('span');
      inBox.insertBefore(text, caret);
      if (zh) await k.ime(text, null, 'jiaose', [['j', ['就', '将', '级']], ['jia', ['家', '加', '价']], ['jiao', ['叫', '教', '角']], ['jiaos', ['角色', '脚色', '叫声']], ['jiaose', ['角色', '脚色', '角', '叫']]], pop); // i18n-ok 拼音输入法演示的候选字，不是界面文案
      else await k.type(text, D.a, 70);
      await k.w(300);
      await k.key('↵', 200);
      pop.classList.add('out');
      // 选中的字换成填空
      const s = slot(D.a, '.g-new');
      sel[0].replaceWith(s);
      sel.slice(1).forEach((c) => c.remove());
      await k.w(700);
      s.classList.add('glow');
      await k.w(1400);
    },
    // ③ 填一个空：点它 → 橙色编辑区 + 上方标签 → 打字替换 → 回车填完
    async (root, k) => {
      const s1 = slot(D.a), s2 = slot(D.b);
      const field = h('div.g-field', '【MMD】', s1, ' - ', s2);
      const pill = h('span.g-pill', icon('warn', 12), D.left(2));
      root.append(h('div', { style: { marginTop: '62px' } }, h('div.g-lbl', D.pubLbl, h('span', { style: { flex: 1 } }), pill), field));
      await k.w(300);
      k.show(root.offsetWidth - 50, root.offsetHeight - 24);
      await k.moveTo(s1, 0.5, 0.6, 800);
      await k.click();
      field.classList.add('focus');
      s1.classList.add('act');
      const label = s1.textContent;
      const selSpan = h('span.g-ch.sel', label);
      clear(s1).append(selSpan);
      const tip = k.tip(s1, label);
      const bar = touch && k.fakeBar();
      if (bar) bar.show(label, t('sbLeft', { n: 1 }));
      await k.move(k.box(s1).x + 40, k.box(s1).y + 70, 500);
      k.hideCursor();
      await k.w(500);
      // 直接打字：先替换掉选中的原文
      clear(s1);
      const text = h('span'), caret = k.caret();
      s1.append(text, caret);
      tip.follow();
      if (zh) {
        const follow = setInterval(tip.follow, 30);
        try {
          await k.ime(text, null, 'chuyin', [['c', ['从', '才', '此']], ['chu', ['出', '处', '初']], ['chuy', ['出于', '初一']], ['chuyin', ['初音', '出音', '处']]], field); // i18n-ok 拼音输入法演示的候选字
          await k.ime(text, null, 'weilai', [['w', ['我', '为', '玩']], ['wei', ['为', '未', '位']], ['weil', ['为了', '未来']], ['weilai', ['未来', '为来', '尾']]], field); // i18n-ok 拼音输入法演示的候选字
        } finally { clearInterval(follow); }
      } else {
        const follow = setInterval(tip.follow, 30);
        try { await k.type(text, D.who2, 70); } finally { clearInterval(follow); }
      }
      tip.follow();
      await k.w(500);
      if (touch) { await bar.tap('done'); bar.hide(); k.hideCursor(); } else await k.key('↵', 200);
      caret.remove();
      s1.classList.remove('act');
      s1.classList.add('fin', 'flash');
      tip.hide();
      field.insertBefore(k.caret(), s1.nextSibling);
      pill.textContent = '';
      pill.append(icon('warn', 12), D.left(1));
      pill.classList.add('bump');
      await k.w(1800);
    },
    // ④ 多个填空：Tab 一格一格往下填，填完「下一步」才亮
    async (root, k) => {
      const s1 = slot(D.a), s2 = slot(D.b), s3 = slot(D.c);
      const title = h('div.g-field', '【MMD】', s1, ' - ', s2);
      const body = h('div.g-field.g-body', D.model, s3);
      const pill = h('span.g-pill', icon('warn', 12), D.left(3));
      root.append(h('div', { style: { marginTop: '22px' } },
        h('div.g-lbl', D.pubLbl, h('span', { style: { flex: 1 } }), pill), title,
        h('div.g-lbl', { style: { marginTop: '12px' } }, D.bodyLbl), body));
      let left = 3;
      const tick = () => {
        left -= 1;
        clear(pill).append(icon(left ? 'warn' : 'check', 12), left ? D.left(left) : D.allOk);
        pill.classList.toggle('ok', !left);
        pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
      };
      const fill = async (s, field, value, speed) => {
        s.classList.add('act');
        const label = s.textContent;
        clear(s).append(h('span.g-ch.sel', label));
        const tip = k.tip(s, label);
        await k.w(450);
        clear(s);
        const text = h('span'), caret = k.caret();
        s.append(text, caret);
        const follow = setInterval(tip.follow, 30);
        try { await k.type(text, value, speed); } finally { clearInterval(follow); }
        tip.follow();
        await k.w(280);
        return () => { caret.remove(); s.classList.remove('act'); s.classList.add('fin', 'flash'); tip.hide(); };
      };
      if (touch) {
        // 触屏：点第一个空进入，填空条挂在下面；「下一个」一格格往下，最后「完成」
        const bar = k.fakeBar();
        await k.w(400);
        k.show(root.offsetWidth - 40, root.offsetHeight - 20);
        await k.moveTo(s1, 0.5, 0.6, 700);
        await k.click();
        title.classList.add('focus');
        bar.show(D.a, t('sbLeft', { n: 2 }));
        k.hideCursor();
        let fin = await fill(s1, title, D.who2, 55);
        await bar.tap('next'); fin(); tick(); k.hideCursor();
        bar.show(D.b, t('sbLeft', { n: 1 }));
        fin = await fill(s2, title, D.song, 50);
        await bar.tap('next'); fin(); tick(); k.hideCursor();
        title.classList.remove('focus'); body.classList.add('focus');
        bar.show(D.c, t('sbLast'), { next: false });
        fin = await fill(s3, body, D.author, 70);
        await bar.tap('done'); fin(); tick();
        bar.hide(); body.classList.remove('focus'); k.hideCursor();
        await k.w(2200);
        return;
      }
      await k.w(500);
      title.classList.add('focus');
      title.insertBefore(k.caret(), title.firstChild);
      await k.w(500);
      await k.key('Tab', 160);
      title.querySelector('.g-caret').remove();
      let done = await fill(s1, title, D.who2, 55);
      await k.key('Tab', 120);
      done(); tick();
      done = await fill(s2, title, D.song, 50);
      await k.key('Tab', 120);
      done(); tick();
      title.classList.remove('focus'); body.classList.add('focus');
      done = await fill(s3, body, D.author, 70);
      await k.key('↵', 160);
      done(); tick();
      await k.w(2200);
    },
  ];
  const copy = [
    { title: t('sg1t'), text: t('sg1s') },
    { title: t('sg2t'), text: t(touch ? 'sg2sT' : 'sg2s') },
    { title: t('sg3t'), text: t(touch ? 'sg3sT' : 'sg3s') },
    { title: t(touch ? 'sg4tT' : 'sg4t'), text: t(touch ? 'sg4sT' : 'sg4s'), legend: true },
  ];
  return { pages: scenes.map((play, i) => ({ ...copy[i], play })), kit, STOP };
}

// ── 87-help.js ──────────────────────────────────────────────────
// 帮助弹窗：左边目录，右边内容。新手指引都收在这里——发布流程、填空（四幕动画）、写简介、快捷键。
// 右上角「?」随时打开；第一次进「内容」这一步时自动打开到「填空」。
// 有动画的页（play）循环播放，切页或关闭时用令牌作废还在跑的那一轮；静态页（build）直接摆出示意。

STYLE.push(`
.sheet.help{width:min(900px,100%);max-height:none;height:min(620px,calc(100vh - 48px));display:grid;grid-template-columns:212px minmax(0,1fr);overflow:hidden}
.help nav{position:relative;display:flex;flex-direction:column;gap:2px;padding:16px 10px;border-right:1px solid var(--line);background:color-mix(in srgb,var(--sunk) 55%,var(--card));overflow:auto}
.help nav h3{display:flex;align-items:center;gap:8px;margin:0 0 10px;padding:4px 10px;font-size:15px;font-weight:600;letter-spacing:-.02em}
.help nav .grp{display:flex;align-items:center;gap:8px;margin-top:10px;padding:6px 10px 4px;font-size:11.5px;font-weight:600;color:var(--fg3);letter-spacing:.02em}
.help nav .grp:first-of-type{margin-top:0}
.help nav button.solo{margin-top:10px;gap:8px;padding-left:30px}
.help nav button.solo .ic{position:absolute;left:12px;color:var(--fg3)}
.help nav button.solo.cur .ic{opacity:0}
.help nav button{position:relative;z-index:1;display:flex;align-items:center;width:100%;min-height:32px;padding:5px 10px 5px 30px;border:0;border-radius:8px;background:none;color:var(--fg2);font-size:13px;line-height:1.35;text-align:left;cursor:pointer;transition:color .15s}
.help nav button:hover{color:var(--fg)}
.help nav button.cur{color:var(--fg);font-weight:500}
.help nav .hl{position:absolute;z-index:0;left:10px;right:10px;top:0;height:32px;border-radius:8px;background:var(--card);box-shadow:0 0 0 1px var(--line),0 1px 2px rgba(0,0,0,.05);transition:transform .38s var(--ease),height .38s var(--ease);pointer-events:none}
.help nav .hl::before{content:"";position:absolute;left:12px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;background:var(--fg)}
.help .main{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0}
.help .main .g-stage{flex:none;border-radius:0 16px 0 0}
.help .main .g-txt{flex:1;min-height:0;overflow:auto}
.help .x{position:absolute;right:10px;top:10px;z-index:10}
.help .tfoot{border-top:1px solid var(--line)}
.help .pageno{flex:1;font-size:12px;color:var(--fg3)}
.g-static{position:absolute;inset:0;display:grid;place-items:center;padding:24px 36px;opacity:0;transform:translateX(36px);transition:opacity .35s,transform .6s var(--ease);user-select:none}
.g-static.cur{opacity:1;transform:none}
.g-static.prev{transform:translateX(-36px)}
.h-demo{display:grid;gap:14px;width:100%;max-width:600px}
.h-demo .pair{display:grid;grid-template-columns:minmax(0,1fr) 22px minmax(0,1.25fr);align-items:center;gap:10px}
.h-demo .pair>.ic{color:var(--fg3)}
.h-demo .g-field{height:42px;font-size:14px;font-weight:400;overflow:hidden}
.h-demo .g-field>*{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.h-demo .src{font-family:"Geist Mono",ui-monospace,Menlo,monospace;font-size:12.5px;color:var(--fg2)}
.h-demo .lk{color:var(--blue);font-weight:500}
.h-demo .lk .ic{display:inline-block;vertical-align:-2px;margin-right:3px}
.h-demo .wait{color:var(--fg3);background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--blue) 18%,transparent),transparent) 0 0/200% 100%;animation:lkwait 1.1s linear infinite;border-radius:4px}
.h-doc{flex:1;min-height:0;overflow:auto;padding:22px 26px 18px}
.md-help h4{display:flex;align-items:center;gap:6px;margin:18px 0 8px;font-size:14px;font-weight:600}
.md-help h4:first-child{margin-top:0}
.md-help h4 a{display:inline-flex;align-items:center;gap:5px;color:inherit;text-decoration:none}
.md-help h4 a:hover{text-decoration:underline}
.md-help .row3{display:grid;grid-template-columns:128px minmax(0,1fr) minmax(0,1fr);gap:14px;padding:12px 0;border-top:1px solid var(--line);align-items:start;font-size:13px}
.md-help .c0 .lbl{display:inline-flex;align-items:center;gap:5px;padding:0;border:0;background:none;font-weight:600;color:var(--fg);cursor:pointer;text-align:left}
.md-help .c0 .lbl .ic{opacity:0;color:var(--fg3);transition:opacity .15s}
.md-help .c0 .lbl:hover .ic{opacity:1}
.md-help .c0 small{display:block;margin-top:3px;color:var(--fg3);font-size:11.5px}
.md-help .c1{line-height:2;color:var(--fg2)}
.md-help .c1 kbd{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;margin:0 2px 0 0;border-radius:5px;border:1px solid var(--line2);box-shadow:0 1px 0 var(--line2);background:var(--card);font:600 10.5px "Geist Mono",ui-monospace,monospace;color:var(--fg)}
.md-help .c1 code{font:12px "Geist Mono",ui-monospace,monospace;padding:1px 5px;border-radius:5px;background:var(--sunk);border:1px solid var(--line);margin-right:2px}
.md-help .c2>span{display:flex;flex-wrap:wrap;gap:4px 12px}
.md-help .c2 p{margin:0 0 6px}.md-help .c2 h1{font-size:20px;margin:0 0 4px}.md-help .c2 h2{font-size:16px;margin:0}
.md-help .c2 img{max-width:100%;max-height:160px;border-radius:8px;border:1px solid var(--line)}
.md-help a.fake{display:inline-flex;align-items:center;gap:4px;color:var(--blue);cursor:default}
.md-help .note{display:flex;gap:8px;color:var(--fg3)}
@media (max-width:720px){.md-help .row3{grid-template-columns:1fr}}
.h-keys{display:grid;grid-template-columns:auto 1fr;gap:10px 16px;align-items:center;font-size:13px;color:var(--fg2)}
.h-keys .k{display:flex;gap:4px;justify-content:flex-end}
.h-keys kbd{display:inline-grid;place-items:center;min-width:26px;height:24px;padding:0 7px;border-radius:6px;border:1px solid var(--line2);box-shadow:0 1.5px 0 var(--line2);background:var(--card);font:600 11.5px "Geist Mono",ui-monospace,monospace;color:var(--fg)}
@media (max-width:720px){.sheet.help{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr)}.help nav{flex-direction:row;flex-wrap:nowrap;overflow-x:auto;border-right:0;border-bottom:1px solid var(--line);padding:10px}.help nav h3,.help nav .grp,.help nav .hl{display:none}.help nav button{flex:none;width:auto;padding:5px 12px;border-radius:999px}.help nav button.cur{background:var(--card);box-shadow:0 0 0 1px var(--line)}.help .main .g-stage{border-radius:0}}
`);

/** 站点官方的格式说明（发布页编辑框旁「格式」弹窗）：结构和示例与站点弹窗一致（siteRules.mdHelp），文案按界面语言取站点原文。 */
function mdHelpDoc(L, tried) {
  const tree = siteRules.mdHelp();
  if (!tree) {
    // 格式说明是从站点自己的代码里读出来、按站点缓存的（主站和 AI 站的 localStorage 不互通）。原来只有打开创作工作台才会去读，
    // 没开过工作台的站点上这里永远是「没读到」：现在就读一次（当前页面带编辑框，站点的格式说明代码已经加载），读完换掉这一块
    if (tried) return h('div.md-help', h('p.note', icon('warn', 14), h('span', L.formatFail)));
    const box = h('div.md-help', h('p.note', h('span.spin', { style: { width: '14px', height: '14px' } }), h('span', L.formatLoading)));
    Promise.race([siteRules.load(), sleep(20000)]).catch(() => {}).then(() => { if (box.isConnected) box.replaceWith(mdHelpDoc(L, true)); });
    return box;
  }
  const dark = ui.root.querySelector('.app') && ui.root.querySelector('.app').dataset.theme === 'dark';
  const txtOf = (id) => siteRules.text(id) || id.split('.').pop();
  const ICON = { profile: 'user', video: 'film', image: 'picture', forum: 'chat', playlist: 'list', rule: 'shield', page: 'file' };
  const TAGS = /^(p|strong|em|del|s|h[1-6]|blockquote|ul|ol|li|code|pre|kbd|hr|br|span|b|i)$/;
  function render(n) {
    if (typeof n === 'string') return n;
    if (n.t === 'C') {
      if (n.name) return icon(ICON[n.name] || 'link', 14);
      if (n.to) return h('a', { href: new URL(n.to, location.origin).href, target: '_blank', rel: 'noopener' }, n.k.map(render));
      if (n.id) return h('span', txtOf(n.id));
      return h('span', n.k.map(render));
    }
    if (n.t === 'a') return h('a.fake', n.k.map(render));
    if (n.t === 'img') {
      const src = n.src || (n.srcTpl && n.srcTpl[0] + (dark ? 'dark' : 'light') + n.srcTpl[1]);
      return src && src.startsWith('/') ? h('img', { src: location.origin + src, alt: '' }) : null;
    }
    if (TAGS.test(n.t)) return h(n.t, n.k.map(render));
    return h('span', n.k.map(render));
  }
  const find = (n, fn) => { if (!n || typeof n === 'string') return null; if (fn(n)) return n; for (const k of n.k) { const r = find(k, fn); if (r) return r; } return null; };
  const out = h('div.md-help');
  for (const n of tree.k) {
    if (typeof n === 'string') continue;
    if (n.t === 'C' && n.size === 'h3') continue; // 「格式」大标题：页面已有
    if (n.t === 'C' && (n.id || n.to)) {
      const id = n.id || (find(n, (x) => x.id) || {}).id;
      out.append(h('h4', n.to ? h('a', { href: n.to, target: '_blank', rel: 'noopener' }, txtOf(id), icon('external', 12)) : txtOf(id)));
      continue;
    }
    if (n.className === 'row' && n.k.length >= 3) {
      const [c0, c1, c2] = n.k;
      const labelNode = find(c0, (x) => x.id && !/Description$/.test(x.id));
      const descNode = find(c0, (x) => x.id && /Description$/.test(x.id));
      const copyNode = find(c0, (x) => typeof x.copy === 'string');
      const label = h(copyNode ? 'button.lbl' : 'span.lbl', copyNode ? { type: 'button', onclick: () => { navigator.clipboard.writeText(copyNode.copy).then(() => toast(txtOf('markdownField.help.copiedToClipboard'))); } } : null,
        labelNode ? txtOf(labelNode.id) : '', copyNode && icon('copy', 12));
      out.append(h('div.row3', h('div.c0', label, descNode && h('small', txtOf(descNode.id))), h('div.c1', render(c1)), h('div.c2.prose', render(c2))));
    }
  }
  return out;
}

/** 帮助弹窗的文案（defineStrings 是 88-site.js 的函数声明，会提升）。 */
defineStrings({
  hpTitle: '帮助', hpNav1: '什么是填空', hpNav2: '怎么设置填空', hpNav3: '怎么填写', hpNav4: '多个填空怎么切换', hpFlow: '发布流程', hpSlots: '模板填空', hpEditor: '写简介', hpKeys: '快捷键',
  hpFlow1: '发布拆成四步：上传 → 内容 → 标签 → 发布。顶部的步骤条可以随时点回去改；每一步都会自动存草稿，关掉页面再回来还在。',
  hpFlow2: '用中文搜标签，站点上的英文标签会自动对上。用过的标签会留在下面，下次一点就加；不想再看到的可以移除。',
  hpFlow3: '把常用的标题格式、简介、标签、分级存成模板，下次右上角「模板」一键套用，只需要填几个空。',
  hpLink: '链接', hpLinkTxt: '打 [文字](网址) 时，打完右括号就变成链接；裸网址后面接一个空格就变成链接。贴进来的 Iwara 站内链接（视频、图片、用户、播放列表、论坛帖）会自动换成作品名。按住 ⌘ / Ctrl 点链接可以打开。',
  hpMention: '提及', hpMentionTxt: '打 @ 加用户名会弹出用户列表，↑↓ 选择、回车确认。提及会显示成蓝色，按住 ⌘ / Ctrl 点它可以打开对方主页。',
  hpFormat: '格式', hpFormatLoading: '正在从站点读取官方的格式说明…', hpFormatFail: '这次没能从站点读到官方的格式说明。可以在原版发布页编辑框旁点「格式」查看。',
  hpKeysTxt: '这些按键在发布页里随时可用。弹窗、菜单开着或者输入法正在选词时不响应。还不能进下一步时（比如填空没填完、发布条件没满足），按钮会抖一下并提示卡在哪。',
  hpKey1: '下一步（没在输入时）', hpKey2: '上一步（没在输入时）', hpKey3: '下一步 / 发布（输入时也能用）', hpKey4: '上一步（输入时也能用）', hpKey5: '跳到下一个填空', hpKey6: '这一格填完', hpKey7: '空填空里：退出；填空后面：整个删掉', hpKey8: '关闭弹窗、菜单', hpKey9: '提及用户',
  hpPrev: '上一页', hpNext: '下一页', hpClose: '关闭',
  hpDemoMd: '[示例](https://example.com)', hpDemoLinkText: '示例', hpDemoFetching: '正在取作品名…', hpDemoTitle: '【MMD】初音未来 - Gimme×Gimme', hpDemoCmd: '（⌘ 点击打开主页）',
}, {
  hpTitle: 'Help', hpNav1: 'What a blank is', hpNav2: 'Set up a blank', hpNav3: 'Fill in a blank', hpNav4: 'Switch between blanks', hpFlow: 'Publishing', hpSlots: 'Template blanks', hpEditor: 'Description', hpKeys: 'Shortcuts',
  hpFlow1: 'Publishing takes four steps: upload → content → tags → publish. Click the stepper to go back at any time; drafts save automatically.',
  hpFlow2: 'Search tags in your own language and they map to the site’s tags. Tags you used stay below for one-click reuse; remove the ones you don’t want.',
  hpFlow3: 'Save your usual title pattern, description, tags and rating as a template, then apply it from “Templates” and just fill in the blanks.',
  hpLink: 'Links', hpLinkTxt: 'Typing [text](url) turns into a link as soon as you close the parenthesis; a bare URL becomes a link once you type a space after it. Iwara links (videos, images, users, playlists, forum threads) are replaced with their titles. ⌘/Ctrl-click to open.',
  hpMention: 'Mentions', hpMentionTxt: 'Type @ and a name to pick a user — ↑↓ to choose, Enter to confirm. Mentions turn blue; ⌘/Ctrl-click opens their profile.',
  hpFormat: 'Formatting', hpFormatLoading: 'Reading the site’s formatting guide…', hpFormatFail: 'Couldn’t read the site’s formatting guide this time. Open the original upload page and click “Formatting” next to the editor.',
  hpKeysTxt: 'These keys work anywhere on the publish page, except while a dialog or menu is open or an input method is composing. If you can’t move on yet, the button shakes and tells you what’s missing.',
  hpKey1: 'Next step (when not typing)', hpKey2: 'Previous step (when not typing)', hpKey3: 'Next / publish (works while typing)', hpKey4: 'Previous step (works while typing)', hpKey5: 'Next blank', hpKey6: 'Done with this blank', hpKey7: 'Leave an empty blank; delete a blank right before the cursor', hpKey8: 'Close dialogs and menus', hpKey9: 'Mention a user',
  hpPrev: 'Previous', hpNext: 'Next', hpClose: 'Close',
  hpDemoMd: '[Example](https://example.com)', hpDemoLinkText: 'Example', hpDemoFetching: 'Fetching title…', hpDemoTitle: 'Miku - Gimme×Gimme', hpDemoCmd: '(⌘-click to open)',
}, {
  hpTitle: 'ヘルプ', hpNav1: '空欄とは', hpNav2: '空欄の作り方', hpNav3: '空欄の埋め方', hpNav4: '複数の空欄の切り替え', hpFlow: '投稿の流れ', hpSlots: 'テンプレートの空欄', hpEditor: '説明の書き方', hpKeys: 'ショートカット',
  hpFlow1: '投稿は「アップロード → 内容 → タグ → 投稿」の4ステップです。上のステップバーからいつでも戻って直せます。各ステップで下書きが自動保存されるので、ページを閉じても続きから再開できます。',
  hpFlow2: '日本語でタグを検索すると、サイト上の英語タグに自動で対応します。使ったタグは下に残り、次回はワンクリックで追加できます。不要なタグは削除できます。',
  hpFlow3: 'よく使うタイトル形式・説明・タグ・レーティングをテンプレートとして保存しておくと、次回は右上の「テンプレート」からワンクリックで適用でき、空欄を埋めるだけで済みます。',
  hpLink: 'リンク', hpLinkTxt: '[テキスト](URL) と入力して右カッコを閉じると、リンクになります。URLだけを貼り付けた場合は、後ろにスペースを入れるとリンクになります。貼り付けたIwara内のリンク（動画・画像・ユーザー・プレイリスト・フォーラム投稿）は、作品名などに自動で置き換わります。⌘ / Ctrl を押しながらクリックすると開けます。',
  hpMention: 'メンション', hpMentionTxt: '@ に続けてユーザー名を入力すると、ユーザー一覧が表示されます。↑↓で選んでEnterで確定します。メンションは青く表示され、⌘ / Ctrl を押しながらクリックすると相手のプロフィールを開けます。',
  hpFormat: '書式', hpFormatLoading: 'サイトの公式な書式の説明を読み込んでいます…', hpFormatFail: '今回はサイトの公式な書式の説明を読み込めませんでした。元の投稿ページのエディタ横にある「書式」から確認できます。',
  hpKeysTxt: 'これらのキーは投稿ページでいつでも使えます。ダイアログやメニューが開いているときや、日本語入力（IME）で変換中のときは反応しません。まだ次へ進めない場合（空欄が未入力、投稿の条件が未達など）は、ボタンが揺れて原因を表示します。',
  hpKey1: '次のステップ（入力中以外）', hpKey2: '前のステップ（入力中以外）', hpKey3: '次のステップ / 投稿（入力中も有効）', hpKey4: '前のステップ（入力中も有効）', hpKey5: '次の空欄へ', hpKey6: 'この空欄を完了', hpKey7: '空の空欄では抜ける。空欄の直後なら丸ごと削除', hpKey8: 'ダイアログやメニューを閉じる', hpKey9: 'ユーザーをメンション',
  hpPrev: '前へ', hpNext: '次へ', hpClose: '閉じる',
  hpDemoMd: '[例](https://example.com)', hpDemoLinkText: '例', hpDemoFetching: '作品名を取得中…', hpDemoTitle: '【MMD】初音ミク - Gimme×Gimme', hpDemoCmd: '（⌘クリックでプロフィールを開く）',
});

function helpPages() {
  const L = {
    title: t('hpTitle'), slotNav: [t('hpNav1'), t('hpNav2'), t('hpNav3'), t('hpNav4')], flow: t('hpFlow'), slots: t('hpSlots'), editor: t('hpEditor'), keys: t('hpKeys'),
    flow1: t('hpFlow1'), flow2: t('hpFlow2'), flow3: t('hpFlow3'),
    link: t('hpLink'), linkTxt: t('hpLinkTxt'), mention: t('hpMention'), mentionTxt: t('hpMentionTxt'),
    format: t('hpFormat'), formatLoading: t('hpFormatLoading'), formatFail: t('hpFormatFail'), keysTxt: t('hpKeysTxt'),
    keyList: [[['→'], t('hpKey1')], [['←'], t('hpKey2')], [['⌘', '↵'], t('hpKey3')], [['⌘', '⇧', '↵'], t('hpKey4')], [['Tab'], t('hpKey5')], [['↵'], t('hpKey6')], [['⌫'], t('hpKey7')], [['Esc'], t('hpKey8')], [['@'], t('hpKey9')]],
    prev: t('hpPrev'), next: t('hpNext'), page: (a, b) => `${a} / ${b}`, close: t('hpClose'),
  };
  if (!navigator.platform.includes('Mac')) for (const row of L.keyList) row[0] = row[0].map((k) => (k === '⌘' ? 'Ctrl' : k));
  const demos = tourDemos();
  const slot = slotGuidePages();
  const pair = (src, out) => h('div.pair', h('div.g-field', src), icon('arrowRight', 18), h('div.g-field', out));
  const iwLink = (name, wait) => h('span.lk' + (wait ? '.wait' : ''), icon('film', 13), name);
  const groups = [
    { key: 'flow', icon: 'layers', title: L.flow, pages: [
      { nav: t('tour1'), title: t('tour1'), text: L.flow1, build: () => demos[0] },
      { nav: t('tour2'), title: t('tour2'), text: L.flow2, build: () => demos[1] },
      { nav: t('tour3'), title: t('tour3'), text: L.flow3, build: () => demos[2] },
    ] },
    { key: 'slots', icon: 'sparkle', title: L.slots, pages: slot.pages.map((p, j) => ({ ...p, nav: L.slotNav[j] })) },
    { key: 'editor', icon: 'pencil', title: L.editor, pages: [
      { nav: L.link, title: L.link, text: L.linkTxt, build: () => h('div.h-demo',
        pair(h('span.src', t('hpDemoMd')), h('span.lk', t('hpDemoLinkText'))),
        pair(h('span.src', location.origin + '/video/…␣'), iwLink(t('hpDemoFetching'), true)),
        pair(h('span.src', location.origin + '/video/…'), iwLink(t('hpDemoTitle')))) },
      { nav: L.mention, title: L.mention, text: L.mentionTxt, build: () => h('div.h-demo',
        pair(h('span.src', '@exam'), h('span', h('span.lk', '@example_user'), ' ', h('span', { style: { color: 'var(--fg3)' } }, t('hpDemoCmd'))))) },
      { key: 'format', nav: L.format, title: L.format, doc: () => mdHelpDoc(L) },
    ] },
    { key: 'keys', icon: 'grip', title: L.keys, pages: [
      { nav: L.keys, title: L.keys, text: L.keysTxt, build: () => h('div.h-keys', L.keyList.flatMap(([ks, v]) => [h('span.k', ks.map((k) => h('kbd', k))), h('span', v)])) },
    ] },
  ].filter((g) => !(g.key === 'keys' && matchMedia('(hover:none)').matches)); // 触屏没有实体键盘，快捷键页不放
  return { L, groups, slot };
}

/** at：从哪一组开始（'flow' | 'slots' | 'editor' | 'keys'），或者直接到某一页（'format'）。onClose：关掉后调用。 */
function showHelp({ at = 'flow', onClose } = {}) {
  const { L, groups, slot } = helpPages();
  const pages = groups.flatMap((g) => g.pages.map((p) => ({ ...p, group: g.key })));
  let token = 0, i = 0, closed = false;

  const views = pages.map((p) => h(p.play ? 'div.g-scene' : 'div.g-static'));
  const replay = ibtn('swap', t('sgReplay'), () => show(i, true));
  replay.classList.add('g-replay');
  const stage = h('div.g-stage', views, replay);
  const txt = h('div.g-txt');
  const docBox = h('div.h-doc', { style: { display: 'none' } });
  const pageno = h('span.pageno');
  const prevBtn = btn(L.prev, { kind: 'ghost', icon: 'arrowLeft', onclick: () => show(i - 1) });
  const nextBtn = btn(L.next, { kind: 'primary', iconRight: 'arrowRight', onclick: () => (i === pages.length - 1 ? close() : show(i + 1)) });
  const foot = h('div.tfoot', pageno, prevBtn, nextBtn);
  const hl = h('div.hl');
  const navBtns = [];
  const nav = h('nav', h('h3', icon('help', 16), L.title), hl, groups.map((g) => [
    g.pages.length > 1 && h('div.grp', icon(g.icon, 13), g.title), // 只有一页的组不另起组名，免得和条目重复
    g.pages.map((p) => { const j = pages.findIndex((x) => x.group === g.key && x.nav === p.nav); const solo = g.pages.length === 1;
      const b = h('button' + (solo ? '.solo' : ''), { type: 'button', onclick: () => show(j) }, solo && icon(g.icon, 13), p.nav); navBtns[j] = b; return b; }),
  ]));
  const main = h('div.main', stage, txt, docBox, foot, ibtn('x', L.close, () => close()));
  main.lastChild.classList.add('x');
  const scrim = h('div.scrim');

  async function loop(n, my) {
    const alive = () => my === token && !closed;
    const root = views[n];
    await sleep(420); // 等换页的过渡走完再量坐标
    while (alive()) {
      clear(root);
      try { await pages[n].play(root, slot.kit(root, alive)); } catch (e) { if (e !== slot.STOP) { console.error('[iwe] help', e); return; } }
      if (!alive()) return;
      root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
      await sleep(320);
      if (!alive()) return;
      root.getAnimations().forEach((a) => a.cancel());
    }
  }
  // 触屏没有这些键：图例换成键盘上方填空条的三个按钮
  const legend = () => (matchMedia('(hover:none)').matches
    ? h('div.g-legend', h('span', h('kbd', t('sbNext')), t('sgTouchNext')), h('span', h('kbd', t('sbDelete')), t('sgTouchDel')), h('span', h('kbd', t('sbDone')), t('sgTouchDone')))
    : h('div.g-legend',
      h('span', h('kbd', 'Tab'), t('sgKeyTab')), h('span', h('kbd', '↵'), h('kbd', '→'), t('sgKeyDone')), h('span', h('kbd', '⌫'), t('sgKeyBack'))));
  function show(n, again) {
    const from = i;
    i = clamp(n, 0, pages.length - 1);
    const my = ++token;
    views.forEach((v, j) => { v.className = (pages[j].play ? 'g-scene' : 'g-static') + (j === i ? ' cur' : j < i ? ' prev' : ''); });
    const p = pages[i];
    // 文档页（官方格式说明）：整块可滚动的正文，不要演示区
    stage.style.display = txt.style.display = p.doc ? 'none' : '';
    docBox.style.display = p.doc ? '' : 'none';
    if (p.doc) { if (!docBox.firstChild || docBox.dataset.page !== String(i)) { clear(docBox).append(p.doc()); docBox.dataset.page = String(i); docBox.scrollTop = 0; } docBox.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }); }
    else if (!p.play && (again || !views[i].firstChild)) clear(views[i]).append(p.build());
    if (p.play) loop(i, my);
    replay.style.visibility = p.play ? '' : 'hidden';
    if (!p.doc && (from !== i || again !== true)) {
      add(clear(txt), [h('b', p.title), h('p', p.text), p.legend && legend()]);
      txt.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    navBtns.forEach((b, j) => b && b.classList.toggle('cur', j === i));
    const b = navBtns[i];
    if (b) { hl.style.transform = `translateY(${b.offsetTop}px)`; hl.style.height = b.offsetHeight + 'px'; b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    pageno.textContent = L.page(i + 1, pages.length);
    prevBtn.disabled = i === 0;
    const last = i === pages.length - 1;
    clear(nextBtn).append(h('span', last ? t('sgDone') : L.next), !last ? icon('arrowRight') : '');
  }
  function close() {
    if (closed) return;
    closed = true;
    token++;
    store.set('slotGuideDone', VERSION);
    unlockScroll();
    scrim.classList.remove('in');
    setTimeout(() => scrim.remove(), 240);
    document.removeEventListener('keydown', onKey, true);
    onClose && onClose();
  }
  const onKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); show(i + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); show(i - 1); }
    else if (e.key === 'Enter' && !(e.target && e.target.closest && e.target.closest('button'))) { e.preventDefault(); e.stopPropagation(); i === pages.length - 1 ? close() : show(i + 1); }
    else if (e.key === 'Tab' || e.key.length === 1 || e.key === 'Backspace') { if (e.key !== 'Tab') { e.preventDefault(); e.stopPropagation(); } } // 别让按键漏到身后的标题框里
  };
  document.addEventListener('keydown', onKey, true);
  if (ui.root.activeElement) ui.root.activeElement.blur();
  scrim.append(h('div.sheet.help', { role: 'dialog', 'aria-label': L.title }, nav, main));
  scrim.addEventListener('click', (e) => { if (e.target === scrim) close(); });
  ui.layer.append(scrim);
  lockScroll();
  const byKey = pages.findIndex((p) => p.key === at);
  const start = byKey >= 0 ? byKey : Math.max(0, pages.findIndex((p) => p.group === at));
  requestAnimationFrame(() => { scrim.classList.add('in'); show(start); });
  return close;
}

// ── 88-site.js ──────────────────────────────────────────────────
// 站点增强：在原版页面上就地做的改造（不接管页面）。每个功能是一个 site.register(...)。
//
// 约定：
// - scan(ctx) 会被反复调用（页面 DOM 变化、路由变化时，按帧合并），必须幂等：
//   处理过的节点打上 data-iwe-<功能名> 标记，下次跳过。
// - css 注入到 document.head（这些改造在站点自己的 DOM 里，不在工作台的 Shadow DOM 里）。
// - 工作台接管的页面（发布 / 编辑 / 内容管理）里，站点内容区是藏起来的；功能照常跑不影响。
// - 每个功能都能在设置里单独关掉（store 'siteOff' 里记关掉的名字）。

/** 追加文案（中文、英文、日文三份，键要一致；日文缺的键退回英文）。键名请带功能前缀，避免和别的功能撞名。 */
function defineStrings(zh, en, ja) { Object.assign(STR.zh, zh); Object.assign(STR.en, en); Object.assign(STR.ja, ja || {}); }

/**
 * 右栏整列钉在顶栏下面（订阅页、视频 / 图库列表页、作者页的右栏在用）。
 *
 * - 栏始终钉在顶栏下（top = TOP）；栏比视口高时，栏的最大高度 = 它在视口里实际能占的高度，栏内可以滚。
 * - 不切断滚动链（不写 overscroll-behavior:contain）：栏内滚到底 / 滚到顶后继续滚，带动的就是整个页面，
 *   不再是「怎么滑都和外面页面没关系」的独立小容器（用户 2026-11-24 两次反馈后定的：顶部钉住 + 滚到头带动页面）。
 * - 最大高度按栏当前的实际顶边算（页面在顶部时栏顶还在标题下面），栏底始终在视口里。
 *
 * 哪些情况算「要钉」由样式决定：要钉的媒体查询里同时写 position:sticky 和 --iwe-sticky:1，窄屏不写，这里就把内联样式清掉。
 * 同一个元素重复登记无副作用；元素离开文档后自动不再管。
 */
const stickySidebar = (() => {
  const TOP = 80, GAP = 16;
  const els = new Set();
  let queued = false;
  const wants = (el) => getComputedStyle(el).getPropertyValue('--iwe-sticky').trim() === '1';
  function update() {
    queued = false;
    for (const el of els) {
      if (!el.isConnected) { els.delete(el); continue; }
      if (!wants(el)) { el.style.removeProperty('max-height'); el.style.removeProperty('overflow-y'); continue; }
      const top = Math.max(TOP, el.getBoundingClientRect().top);
      el.style.maxHeight = Math.max(160, Math.floor(innerHeight - top - GAP)) + 'px';
      el.style.overflowY = 'auto';
    }
  }
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  return (el) => { if (!els.has(el)) els.add(el); schedule(); };
})();

/**
 * 列表页改筛选参数后跳过去：改地址再发 popstate，站点路由按新参数重拉列表，不刷新页面。
 * 订阅页上站点自己拼的参数靠不住（会沿用旧参数），那里由 99-subfilter.js 在请求发出前按地址栏改写，所以这里一视同仁。
 */
function listNavigate(url) {
  const next = new URL(url, location.href);
  history.pushState(null, '', next.href);
  dispatchEvent(new PopStateEvent('popstate'));
}

/**
 * 横向滚动条（手机上的类型标签、筛选胶囊、作者页入口胶囊…）两端的渐隐：哪一侧还有藏着的内容就把那一侧淡出，
 * 让人看得出「还能往这边滑」；滑到头那一侧就不淡。样式见 iwe-site-tokens 里的 [data-iwe-fade]。
 * 同一个元素重复登记无副作用。
 */
const scrollFade = (() => {
  const seen = new WeakSet();
  const paint = (el) => {
    const max = el.scrollWidth - el.clientWidth;
    const v = max <= 1 ? '' : [el.scrollLeft > 1 && 'l', el.scrollLeft < max - 1 && 'r'].filter(Boolean).join(' ');
    if (v) el.setAttribute('data-iwe-fade', v); else el.removeAttribute('data-iwe-fade');
  };
  return (el) => {
    if (!el) return;
    if (!seen.has(el)) {
      seen.add(el);
      el.addEventListener('scroll', () => paint(el), { passive: true });
      new ResizeObserver(() => paint(el)).observe(el);
      new MutationObserver(() => paint(el)).observe(el, { childList: true, subtree: true });
    }
    paint(el);
  };
})();

/**
 * 列表的「顶部」：翻页、作者页切栏目后滚到这里，而不是整页顶端。
 * 作者页 = 头部（横幅 + 头像栏）下沿贴住顶栏的位置，列表正好从右栏钉住的高度开始（用户 2026-11-24 要求）；其余页面 = 0。
 */
function listTopY() {
  const hdr = document.querySelector('.page-profile__header');
  if (!hdr) return 0;
  const nav = document.querySelector('header.header');
  const navH = nav && getComputedStyle(nav).position === 'fixed' ? nav.offsetHeight : 0;
  return Math.max(0, Math.round(hdr.getBoundingClientRect().bottom + scrollY - navH));
}

/**
 * 换页 / 换栏目后滚到列表顶部：已经在它上面（还看得到头部）就留在原处，在它下面就回到它。
 * 站点路由随后会把页面滚回 0、新内容出来前高度会塌，所以接下来 1.8 秒内被拉上去就再压回来；
 * 用户自己滚动 / 触摸 / 按键立刻放手，不和用户抢。
 */
const scrollListTop = (() => {
  let hold = null, raf = 0;
  const stop = () => { hold = null; cancelAnimationFrame(raf); };
  const tick = () => {
    if (!hold) return;
    if (Date.now() > hold.until) { hold = null; return; }
    if (Math.abs(scrollY - hold.y) > 4 && document.documentElement.scrollHeight - innerHeight >= hold.y - 4) scrollTo({ top: hold.y, behavior: 'instant' });
    raf = requestAnimationFrame(tick);
  };
  for (const ev of ['wheel', 'touchstart', 'keydown']) addEventListener(ev, stop, { passive: true, capture: true });
  return () => {
    cancelAnimationFrame(raf);
    const y = Math.min(scrollY, listTopY());
    hold = { y, until: Date.now() + 1800 };
    scrollTo({ top: y, behavior: 'instant' });
    raf = requestAnimationFrame(tick);
  };
})();

/**
 * 站点自己请求回来的数据：页面加载列表、评论、帖子时，接口响应里本来就带着用户资料和原文。
 * 在这里旁听（包一层 fetch / XHR，只读响应副本），各功能直接查，省得再打一遍接口。
 * 少数功能会在 GET 请求发出前改参数（siteData.rewrite，例如首页热门改道、订阅页筛选），写请求一律不碰。
 * 脚本启动前已经发出的请求听不到，查不到时各功能自己再调接口兜底。
 *
 * siteData.user(idOrUsername) → 站点返回的 user 对象（含 premium、role 等）或 null
 * siteData.onApi(fn)          → fn(url, json) 每个 api.iwara.tv 的 JSON 响应都会回调；返回取消函数
 * siteData.onWrite(fn)        → fn(url, method, statusPromise) 每个 api.iwara.tv 的写请求（非 GET）发出时回调；状态 0 = 网络失败
 * siteData.replace(fn)         → fn(URL) 认领一个站点的 GET 请求时返回 async (get) => json：由它自己去取（get(url) 带着站点原来的请求头），
 *                                拼好的 JSON 当成这次请求的响应交给站点（例如评论倒序）。只管 fetch；出错时退回原请求
 */
const siteData = (() => {
  const users = new Map();
  const listeners = new Set();
  // 站点自己的请求写的是不带协议的 `//api.iwara.tv/...`：两种都认，回调里统一给绝对地址
  const isApi = (u) => /^(https:)?\/\/api\.iwara\.tv\//.test(String(u || ''));
  const abs = (u) => (String(u).startsWith('//') ? 'https:' + u : String(u));
  /** 请求头里 Authorization: Bearer 后面的值（fetch 的 init.headers 或 Request 自带的 headers）；取不到返回 null */
  const bearerOf = (input, init) => { try { const m = /^Bearer\s+(.+)$/i.exec(new Headers((init && init.headers) || (input && input.headers) || undefined).get('Authorization') || ''); return m ? m[1] : null; } catch { return null; } };
  function walk(o, depth) {
    if (!o || typeof o !== 'object' || depth > 6) return;
    if (Array.isArray(o)) { for (const x of o) walk(x, depth + 1); return; }
    if (typeof o.username === 'string' && typeof o.id === 'string' && 'name' in o) {
      const prev = users.get(o.id);
      const merged = prev ? { ...prev, ...o } : o;
      users.set(o.id, merged); users.set(o.username.toLowerCase(), merged);
    }
    for (const k in o) if (o[k] && typeof o[k] === 'object') walk(o[k], depth + 1);
  }
  function feed(url, json) {
    try { walk(json, 0); } catch { /* 忽略 */ }
    for (const fn of listeners) { try { fn(url, json); } catch (e) { console.error('[iwe] onApi', e); } }
  }
  // 写请求（POST / PUT / DELETE …）的起止：fn(url, method, statusPromise)；状态 0 = 网络失败。登录 / 注册按钮的转圈靠它知道何时结束
  const writeListeners = new Set();
  const writes = (url, method, statusP) => { for (const fn of writeListeners) { try { fn(url, method, statusP); } catch (e) { console.error('[iwe] onWrite', e); } } };
  // fetch
  // 首页「热门视频 / 热门图片」：站点用的 /trending/{video|image} 接口会混进好几年前的老帖，和「热门」列表页（?sort=trending）口径不一致。
  // 这里把这两个请求改道到 /videos|/images?sort=trending（返回结构相同，站点原样渲染）。
  const TREND = /^((?:https:)?\/\/api\.iwara\.tv)\/trending\/(video|image)(\?|$)/;
  const trend = (u) => (TREND.test(u) && store.get('homeTrending', true) !== false
    ? u.replace(TREND, (m, host, k, q) => `${host}/${k}s?sort=trending${q === '?' ? '&' : ''}`) : u);
  // 各功能登记的 GET 改写：fn(URL) 原地改参数，返回 true 表示改过（见 siteData.rewrite）
  const rewriters = [];
  const retarget = (u) => {
    if (typeof u !== 'string' || !isApi(u)) return u;
    const out = trend(u);
    if (!rewriters.length) return out;
    const url = new URL(abs(out));
    let changed = false;
    for (const fn of rewriters) { try { if (fn(url)) changed = true; } catch (e) { console.error('[iwe] rewrite', e); } }
    return changed ? url.href : out;
  };
  // 各功能登记的 GET 接管：fn(URL) 返回 async (get) => json 表示由它来拼这次的响应（见 siteData.replace）
  const replacers = [];
  const origFetch = window.fetch;
  window.fetch = function (input, init) {
    const method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    if (method === 'GET') { // 只改读请求
      if (typeof input === 'string') arguments[0] = input = retarget(input);
      else if (input && typeof input.url === 'string' && retarget(input.url) !== input.url) arguments[0] = input = new Request(retarget(input.url), input);
      const url0 = typeof input === 'string' ? input : input && input.url;
      if (replacers.length && isApi(url0)) {
        let run = null;
        for (const fn of replacers) { try { run = fn(new URL(abs(url0))); } catch (e) { console.error('[iwe] replace', e); } if (run) break; }
        if (run) {
          const self = this, args = arguments;
          const get = (u) => origFetch.call(window, typeof input === 'string' ? u : new Request(u, input), init)
            .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
          return Promise.resolve().then(() => run(get)).then((json) => {
            feed(abs(url0), json);
            return new Response(JSON.stringify(json), { status: 200, headers: { 'content-type': 'application/json' } });
          }).catch((e) => {
            if (e && e.name === 'AbortError') throw e;
            console.warn('[iwe] replace failed, falling back', e);
            return origFetch.apply(self, args);
          });
        }
      }
    }
    const p = origFetch.apply(this, arguments);
    const url = typeof input === 'string' ? input : input && input.url;
    if (method !== 'GET' && isApi(url)) writes(abs(url), method, p.then((r) => r.status, () => 0));
    // 站点自己换令牌被拒（刷新令牌过期 / 失效）：站点会按未登录显示，但不删 localStorage.token。我们跟着记成失效（见 api.signedIn）
    if (method === 'POST' && isApi(url) && /\/user\/token(\?|$)/.test(url)) {
      // 记下被拒的是哪一个：以这次请求实际带的令牌为准（别的标签页可能已经换了 localStorage 里的令牌）
      const rt = bearerOf(input, init) || localStorage.getItem('token'); // token-ok
      p.then((r) => { if (r.status === 401 || r.status === 403) { api.markDead(rt); site.schedule(); } }, () => {});
    }
    if (isApi(url)) p.then((r) => { if (r.ok && /json/.test(r.headers.get('content-type') || '')) r.clone().json().then((j) => feed(abs(url), j), () => {}); }, () => {});
    return p;
  };
  // XHR
  const XO = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, url) {
    if (typeof url === 'string' && String(m).toUpperCase() === 'GET') { const u2 = retarget(url); if (u2 !== url) { arguments[1] = url = u2; } }
    if (String(m).toUpperCase() !== 'GET' && isApi(url)) {
      const u3 = abs(url), mm = String(m).toUpperCase();
      const XS = this.send;
      this.send = function () { writes(u3, mm, new Promise((res) => { this.addEventListener('loadend', () => res(this.status)); })); return XS.apply(this, arguments); };
    }
    if (isApi(url)) this.addEventListener('load', () => {
      if (this.status >= 200 && this.status < 300 && (this.responseType === '' || this.responseType === 'text' || this.responseType === 'json')) {
        try { feed(abs(url), this.responseType === 'json' ? this.response : JSON.parse(this.responseText)); } catch { /* 不是 JSON */ }
      }
    });
    return XO.apply(this, arguments);
  };
  return {
    user: (key) => (key ? users.get(String(key)) || users.get(String(key).toLowerCase()) || null : null),
    remember: (json) => { try { walk(json, 0); } catch { /* 忽略 */ } },
    onApi(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    /** 登记一个 GET 请求改写：fn(URL) 在请求发出前原地改它的参数，改了返回 true。只在站点本来就要发的请求上改，不额外发请求 */
    rewrite(fn) { rewriters.push(fn); },
    onWrite(fn) { writeListeners.add(fn); return () => writeListeners.delete(fn); },
    replace(fn) { replacers.push(fn); },
  };
})();

const site = (() => {
  const features = [];
  let queued = false, lastPath = null, started = false, langReady = false;
  const pendingCss = [];
  // 脚本在 document-start 就运行（为了尽早旁听站点请求），那时还没有 <head>：样式攒到 start() 再插
  const addCss = (id, css) => { const el = h('style', { id }, css); started ? document.head.append(el) : pendingCss.push(el); };
  const isOff = (name) => (store.get('siteOff', []) || []).includes(name);
  const isDark = () => document.body.classList.contains('dark');

  // 站点的界面语言 = localStorage.locale → 账号语言（账号没设就是英文）→ 英文；它的浏览器语言分支读错了属性名，走不到。
  // localStorage.locale 由站点侧栏的语言选项写：手动切换时写，拿到账号语言后也会写回一次——所以缺它的只有「已登录、本机第一次打开」。
  // 缺的时候先用上次记下的账号语言（按站点分开记）；连这个也没有，就等语言有着落再开始扫描（最多 3 秒）。
  // 首次扫描之后这一场不再换语言：大部分界面只挂一次、不跟着重画，标签词库也是按当时的语言载入的，中途换只会中英混杂
  function siteLang() {
    const fixed = localStorage.getItem('locale');
    const known = api.signedIn() && store.get('acctLocale');
    if (!env.user) detectLang(fixed || known || null);
    if (fixed || !api.signedIn()) return Promise.resolve();
    let acct = null; // 这次 /user 拿到的账号语言；记下给下次用
    api.call('/user') // 必须登录：令牌失效时直接失败，不发一次注定 401 的匿名请求
      .then((me) => { if (me && me.user) { acct = me.user.locale || 'en'; store.set('acctLocale', acct); } }, () => {});
    if (known) return Promise.resolve();
    // 有着落 = 站点写进了 locale（它自己的换令牌发得早，常比我们先拿到账号）/ 我们拿到了账号语言 / 令牌被拒（站点按未登录显示英文）。
    // /user 临时失败不算，接着等站点
    return new Promise((res) => {
      const t0 = Date.now();
      const tick = () => {
        const f = localStorage.getItem('locale');
        if (!f && !acct && api.signedIn() && Date.now() - t0 < 3000) { setTimeout(tick, 100); return; }
        if (!env.user) detectLang(f || (api.signedIn() ? acct : null));
        res();
      };
      tick();
    });
  }
  function ctx() {
    return { path: location.pathname, search: new URLSearchParams(location.search), routeChanged: lastPath !== location.pathname + location.search, dark: isDark() };
  }
  // 站点语言是在页面里直接切的（侧栏底部的语言选项），站点自己的字当场换了，我们挂上去的界面大多只画一次、不会跟着变，
  // 留下中英混杂。切了就整页刷新一次，让所有界面按新语言重新生成。写 locale 的时机：手动切换、或拿到账号语言后补写——后者语言没变，不刷新。
  function reloadOnLangSwitch() {
    const f = localStorage.getItem('locale');
    if (!f || langOf(f) === env.lang) return false;
    try {
      const last = +sessionStorage.getItem('iweLangReload') || 0;
      if (Date.now() - last < 5000) return false; // 防止刷新后仍对不上时反复刷新
      sessionStorage.setItem('iweLangReload', String(Date.now()));
    } catch { /* 没有 sessionStorage 也照刷 */ }
    location.reload();
    return true;
  }
  function run() {
    queued = false;
    if (reloadOnLangSwitch()) return;
    const c = ctx();
    lastPath = location.pathname + location.search;
    for (const f of features) {
      if (isOff(f.name) || (f.match && !f.match(c.path, c.search))) { if (f.active && f.leave) { try { f.leave(); } catch (e) { console.error('[iwe]', f.name, e); } } f.active = false; continue; }
      f.active = true;
      try { f.scan(c); } catch (e) { console.error('[iwe]', f.name, e); }
    }
  }
  // 启动前、界面语言定下来之前不扫描：页面可能还没有 body、样式还没插（见 siteLang）
  const schedule = () => { if (!started || !langReady || queued) return; queued = true; requestAnimationFrame(run); };

  return {
    /**
     * name：功能名（英文短词，用于标记与开关）
     * match(path, search)：可选，只在匹配的页面跑
     * css：可选，全局样式字符串
     * scan(ctx)：幂等的改造函数；ctx = { path, search, routeChanged, dark }
     * leave()：可选，离开匹配页面时的清理
     */
    register(name, def) {
      const f = { name, ...def, active: false };
      features.push(f);
      if (def.css) addCss('iwe-css-' + name, def.css);
    },
    isOff,
    setOff(name, off) {
      const list = new Set(store.get('siteOff', []) || []);
      off ? list.add(name) : list.delete(name);
      store.set('siteOff', [...list]);
      location.reload();
    },
    schedule,
    start() {
      started = true;
      document.head.append(...pendingCss.splice(0));
      // 站点页面上的改造共用一套配色变量（与工作台同名同值）：挂在所有 iwe- 开头的类上，子元素继承。
      // 不挂 :root，免得和站点自己的同名变量打架
      document.head.append(h('style', { id: 'iwe-site-tokens' }, `[class^="iwe-"],[class*=" iwe-"]{--bg:#fafafa;--card:#fff;--sunk:#f4f4f5;--fg:#171717;--fg2:#666;--fg3:#8f8f8f;--line:#eaeaea;--line2:#d9d9d9;--inv:#fff;--blue:#0070f3;--red:#e5484d;--amber:#d97706;--green:#16a34a;--violet:#7c3aed;--shadow:0 1px 2px rgba(0,0,0,.04),0 8px 24px rgba(0,0,0,.08);--ease:cubic-bezier(.22,1,.36,1)}
body.dark [class^="iwe-"],body.dark [class*=" iwe-"]{--bg:#0a0a0a;--card:#111;--sunk:#1a1a1a;--fg:#ededed;--fg2:#a1a1a1;--fg3:#6f6f6f;--line:#242424;--line2:#333;--inv:#0a0a0a;--blue:#3b9eff;--red:#ff6369;--amber:#f5a524;--green:#3dd68c;--violet:#a78bfa;--shadow:0 1px 2px rgba(0,0,0,.4),0 12px 32px rgba(0,0,0,.5)}`));
      document.head.append(h('style', { id: 'iwe-scroll-fade' }, `[data-iwe-fade=r]{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 32px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 32px),transparent)}
[data-iwe-fade=l]{-webkit-mask-image:linear-gradient(90deg,transparent,#000 32px);mask-image:linear-gradient(90deg,transparent,#000 32px)}
[data-iwe-fade="l r"]{-webkit-mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent);mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent)}`));
      // 站点没登录也要能用：界面语言按站点自己的取法定（见 siteLang），定下来再扫描、再载入标签词库（词库按载入时的语言瘦身、缓存）
      const ready = () => { langReady = true; tagDict.load().then(schedule); schedule(); };
      siteLang().then(ready, ready);
      // 本地有刷新令牌不等于已登录（过期的站点不删）。站点自己换令牌常在脚本注入前就发出去了（实测第 136ms），上面的钩子听不到结果：
      // 这里自己换一次——成功就留着用（之后带登录的请求不用再换），被拒就记成失效并重扫（侧栏「订阅」等登录才有的东西撤掉）
      if (api.signedIn()) api.token().catch(() => { if (!api.signedIn()) schedule(); });
      new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      addEventListener('popstate', schedule);
      schedule();
    },
  };
})();

/**
 * 列表请求与地址栏同步（订阅页、视频 / 图库列表页在用）。
 *
 * 站点按地址栏参数拉列表的逻辑在好几个页面上靠不住（实测）：
 * - 整页打开时地址里的参数会被带进请求，之后改地址再 popstate，只有「站点自己算出的请求」变了才重拉——
 *   只改 rating、删掉某个参数时它算出来的请求不变，于是不发请求，列表停在旧条件上；
 * - 订阅页还会沿用打开时的旧参数、切 tab 时拿上一个地址的参数发请求、空的 tags= 原样发出导致 500。
 *
 * 做法：
 * 1. 改写：列表请求发出前，由登记的 rewrite(URL, 地址栏参数) 按当前地址栏重写筛选参数（地址栏是唯一事实源）；
 * 2. 看门狗：地址变化后 450ms 内没见到这个地址的列表请求，就往地址里临时塞 _r=<序号> 再 popstate 一次——
 *    站点会把地址里任意参数带进请求，算出的请求变了就会重拉；改写时去掉 _r，请求一发出即把地址栏还原。
 *    推的那次地址键不变，不会循环；每次地址变化最多推一次。浏览器前进 / 后退同样适用。
 *
 * listSync.register({ feature, api(pathname) → 接口路径 | null, accept?(URL) → 是否主列表请求, rewrite(URL, URLSearchParams) })
 * listSync.watch()：站点自己的路由跳转不发 popstate，功能在 scan 里调一下补看
 */
const listSync = (() => {
  const NUDGE = '_r';
  const routes = [];
  let lastReqKey = null, lastKey = null, timer = 0;
  const locKey = () => { const sp = new URLSearchParams(location.search); sp.delete(NUDGE); return location.pathname + '?' + sp.toString(); };
  const active = () => routes.find((r) => !site.isOff(r.feature) && r.api(location.pathname));
  function stripNudge() {
    const url = new URL(location.href);
    if (!url.searchParams.has(NUDGE)) return;
    url.searchParams.delete(NUDGE);
    history.replaceState(history.state, '', url.href);
  }
  siteData.rewrite((u) => {
    const r = active();
    if (!r || u.pathname !== r.api(location.pathname) || (r.accept && !r.accept(u))) return false;
    lastReqKey = locKey();
    const before = u.search;
    const sp = new URLSearchParams(location.search);
    u.searchParams.delete(NUDGE);
    if (sp.has(NUDGE)) { sp.delete(NUDGE); queueMicrotask(stripNudge); } // 站点已按带 _r 的地址算完请求，地址栏可以还原
    r.rewrite(u, sp);
    return u.search !== before;
  });
  function watch() {
    if (!active()) return;
    const key = locKey();
    if (key === lastKey) return;
    lastKey = key;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (lastReqKey === key || lastKey !== key || !active()) return;
      const url = new URL(location.href);
      url.searchParams.set(NUDGE, String(Date.now() % 1e6));
      history.replaceState(history.state, '', url.href);
      dispatchEvent(new PopStateEvent('popstate'));
      setTimeout(stripNudge, 1500); // 兜底：这次也没发请求的话，地址栏也别一直挂着 _r
    }, 450);
  }
  addEventListener('popstate', () => setTimeout(watch, 0));
  return { register(r) { routes.push(r); }, watch };
})();

// ── 89-studio-mobile.js ─────────────────────────────────────────
// 创作工作台（内容管理 / 发布 / 编辑，视频与图库）的手机与触屏适配。
// 单独一段、排在各页样式之后：窄屏规则集中在这里，覆盖前面各段的桌面写法。

STYLE.push(`
/* 任何宽度：分段、步骤、标题都不许被挤成一字一行 */
.seg button,.steps li,.top h1{white-space:nowrap}

/* 触屏没有悬停：只在悬停时出现的操作改为常显，键盘快捷键提示不显示 */
@media (hover:none){
  .work2 .acts{opacity:1;transform:none}
  .work2:hover{transform:none;box-shadow:none}
  .imgc .rm{opacity:1}
  .tpl .ibtn{opacity:1}
  .tpl:hover{transform:none;box-shadow:none}
  .kbd{display:none}
  /* 图库格子长按拿起排序：不弹系统长按菜单、不选中文字；拿起的那格跟着手指，要看得清 */
  .imgc{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;cursor:default}
  .imgc.drag{opacity:.92;box-shadow:var(--shadow);transition:none}
}

@media (max-width:640px){
  .wrap{padding:14px 16px 0}
  .top{flex-wrap:wrap;gap:8px 8px;margin-bottom:18px}
  .top h1{font-size:19px}
  .top .btn{height:32px;padding:0 10px;font-size:13px}
  .top .seg button{height:28px;padding:0 10px}
  .top .seg .thumb{height:28px}

  /* 内容管理：第一行标题 + 类型 + 帖子/投票，第二行发布与菜单靠右 */
  .wide>.top{row-gap:0}
  .wide>.top .sp{flex-basis:100%;height:0}
  .wide>.top .sp~*{margin-top:8px}
  .wide>.top .btn.primary{margin-left:auto}
  .stats{gap:8px;margin-bottom:16px}
  .stat{padding:10px 12px;border-radius:12px}
  .stat .v{font-size:20px}
  .stat .k{font-size:12px}
  .tools{margin-bottom:12px}
  .tools .field{flex:1;width:auto;min-width:0}
  .tools>.grow{display:none}
  .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .work2{border-radius:12px}
  .work2 .info{padding:8px 10px 10px}
  .work2 .ttl{font-size:13px;min-height:36px}
  .work2 .nums{gap:8px;margin-top:6px;font-size:11.5px;flex-wrap:wrap}
  .work2 .nums span:nth-child(3){display:none}
  .work2 .nums .when{margin-left:0;width:100%}
  .work2 .acts button{height:30px;min-width:30px}
  .empty{padding:48px 0}

  /* 发布：步骤条只留当前步的名字，其余只留圆点 */
  .steps{margin-bottom:20px}
  .steps .bar{margin:0 8px;min-width:12px}
  .steps li:not(.cur)>span:last-child{display:none}
  .titlebox input,.titlebox .back{font-size:20px;padding:6px 12px}
  .titlebox input{padding-right:84px}
  /* 发布步的预览卡：单栏时整宽 16:9 占掉大半屏，改成左图右文的一行 */
  .pcard{position:static;display:grid;grid-template-columns:128px minmax(0,1fr);align-items:start}
  .pcard .shot{border-radius:0 0 10px 0}
  .pcard .info{padding:8px 12px 10px}
  .pcard .ttl{font-size:13px}
  .pcard .shot .badge,.pcard .shot .rate{font-size:10px}
  .drop{min-height:200px}
  .drop .hint{font-size:14px;padding:0 16px;text-align:center}
  .stagebox video,.stagebox img.poster{max-height:240px}
  .imgs{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  .fchk .fr{grid-template-columns:28px 52px minmax(0,1fr) auto;padding:8px 12px;gap:8px}
  .film button,.film .sk{width:96px}
  .navbar{margin:auto -16px 0;padding:32px 16px calc(12px + env(safe-area-inset-bottom))}
  .navbar .btn.ghost>span{display:none}
  .navbar .btn.ghost{width:36px;padding:0}
  .done{padding-top:32px}

  /* 弹层：从底部升起，占满宽度 */
  .scrim{place-items:end center;padding:0}
  .sheet{width:100%!important;max-height:90vh;border-radius:16px 16px 0 0;border-bottom:0;transform:translateY(40px)}
  .sheet>header{padding:14px 12px 0 16px}
  .sheet>.body{padding:14px 16px 16px}
  .sheet>footer{padding:12px 16px calc(12px + env(safe-area-inset-bottom));border-radius:0;flex-wrap:wrap}
  .tpls{grid-template-columns:1fr}

  /* 提示条抬到底栏上方，不挡「下一步」 */
  .toasts{bottom:calc(76px + env(safe-area-inset-bottom));width:calc(100% - 32px)}
  .toast{max-width:100%}
  .toast>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
}

/* 触屏填空：键盘上沿的填空条（只在触屏上创建，见 75-wizard.js） */
.sbar{position:fixed;left:8px;right:8px;bottom:0;margin-bottom:8px;display:flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;border-radius:14px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);
  opacity:0;transform:translateY(14px);pointer-events:none!important;transition:opacity .16s,transform .4s var(--spring)}
.sbar.in{opacity:1;transform:none;pointer-events:auto!important}
.sb-txt{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}
.sb-name{display:flex;align-items:center;gap:5px;min-width:0;font-weight:600;font-size:13.5px;color:var(--amber)}
.sb-name span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sbar.ok .sb-name{color:var(--green)}
.sb-info{font-size:11.5px;color:var(--fg3)}
.sb-info[hidden]{display:none}
.sb-btn{display:inline-flex;align-items:center;gap:4px;flex:none;height:38px;padding:0 11px;border-radius:10px;border:1px solid var(--line2);background:var(--card);font-size:13.5px;font-weight:500;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .2s var(--ease)}
.sb-btn:active{transform:scale(.94)}
.sb-btn[hidden]{display:none}
.sb-btn.pri{background:var(--fg);border-color:var(--fg);color:var(--inv)}
.sb-btn.del{border-color:transparent;background:none;color:var(--fg2);padding:0 8px}
.navbar.kb{visibility:hidden}
@media (max-width:360px){.sb-btn.del span{display:none}}
/* 很窄的屏（≤380）：发布页顶栏的「模板」只留图标，和标题、类型切换挤在一行 */
@media (max-width:380px){.wrap:not(.wide)>.top .btn:not(.primary){width:32px;padding:0}.wrap:not(.wide)>.top .btn:not(.primary)>span{display:none}.top h1{font-size:18px}}
`);

// ── 90-main.js ──────────────────────────────────────────────────
// 入口：盯着站内路由，在发布 / 编辑 / 内容管理这几页把原内容藏起来，换上工作台。
// 只藏不删：原页面的节点一个都不动，随时能切回去。

const HOST_ID = 'iwe-host';

function matchRoute(path) {
  let m;
  if ((m = path.match(/^\/create\/(video|image)\/?$/))) return { view: 'wizard', kind: m[1] };
  if ((m = path.match(/^\/(video|image)\/([^/]+)(?:\/[^/]+)?\/edit\/?$/))) return { view: 'wizard', kind: m[1], editId: m[2] };
  if ((m = path.match(/^\/account\/content\/(video|image)s\/?$/))) return { view: 'manage', kind: m[1] };
  return null;
}

const studio = (() => {
  // gen：每次挂载加一。sync() 里有 await，期间可能又被触发一次（站点刷新时会重渲染内容区）；
  // 旧的那次醒来时路由 key 跟新的一样，只比 key 会让两次都把界面插进去——必须比代次。
  let host = null, appEl = null, cleanup = null, currentKey = null, booted = null, backPill = null, retryAt = 0, gen = 0;
  const off = () => sessionStorage.getItem(NS + 'off') === '1';

  function ensureGlobalStyle() {
    if (document.getElementById('iwe-global')) return;
    document.head.append(h('style', { id: 'iwe-global' }, `section.content.iwe-on>:not(#${HOST_ID}){display:none!important}section.content.iwe-on{padding:0!important;margin-bottom:0!important;display:block!important}#${HOST_ID}{display:block;width:100%}.page.iwe-page>footer.footer{display:none!important}
#iwe-back{position:fixed;right:20px;bottom:20px;z-index:99999;height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(128,128,128,.4);background:#111;color:#fff;font:500 13px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25)}`));
  }

  function mountHost(section) {
    host = h('div', { id: HOST_ID });
    const root = host.attachShadow({ mode: 'open' });
    appEl = h('div.app');
    ui.layer = h('div.layer');
    appEl.append(ui.layer);
    root.append(h('style', STYLE.join('\n')), appEl);
    ui.root = root;
    installTips(appEl);
    section.append(host);
    section.classList.add('iwe-on');
    section.closest('.page') && section.closest('.page').classList.add('iwe-page');
    theme();
  }
  function theme() {
    if (!appEl) return;
    appEl.dataset.theme = document.body.classList.contains('dark') ? 'dark' : 'light';
    // 站点左侧菜单是浮在内容上的：给它让出位置
    const side = document.querySelector('.page > .menu');
    const r = side && getComputedStyle(side).position === 'fixed' ? side.getBoundingClientRect() : null;
    const pad = r && r.width < innerWidth * 0.5 && r.right > 0 ? Math.round(r.right) : 0;
    if (appEl.dataset.pad !== String(pad)) { appEl.dataset.pad = pad; appEl.style.paddingLeft = pad + 'px'; }
    // 站点顶栏也是固定浮着的：有的页面（发布页）站点自己留了顶部空间，有的（内容管理页）没留，内容会压在顶栏底下。
    // 按顶栏底边和我们在文档里的起点算差多少补多少
    const hdr = document.querySelector('header.header, .page > header, header');
    const hb = hdr && getComputedStyle(hdr).position === 'fixed' ? hdr.getBoundingClientRect().bottom : 0;
    const padTop = host ? Math.max(0, Math.round(hb - (host.getBoundingClientRect().top + scrollY))) : 0;
    if (appEl.dataset.padTop !== String(padTop)) { appEl.dataset.padTop = padTop; appEl.style.paddingTop = padTop + 'px'; }
  }
  function unmount() {
    gen++; // 让还在 await 的那次 sync 醒来后作废
    if (cleanup) { try { cleanup(); } catch { /* 忽略 */ } cleanup = null; }
    document.querySelectorAll('.iwe-on').forEach((el) => el.classList.remove('iwe-on'));
    document.querySelectorAll('.iwe-page').forEach((el) => el.classList.remove('iwe-page'));
    if (host) host.remove();
    host = appEl = null;
    currentKey = null;
  }

  const app = {
    go(path) {
      // 离开工作台的链接（站外，或站内不归工作台管的页面，比如帖子）一律新开页签
      if (/^https?:/.test(path) || !matchRoute(new URL(path, location.origin).pathname)) { openTab(path); return; }
      history.pushState({}, '', path);
      dispatchEvent(new PopStateEvent('popstate'));
      scrollTo(0, 0);
      sync();
    },
    reload() { currentKey = null; sync(); },
    /** 右上角「…」菜单；extra 是当前页面自己的条目，放在最前面。页面没给「帮助」就补一条通用的（内容管理页等），每个接管页都有帮助入口。 */
    menu(anchor, extra = []) {
      if (!extra.some((it) => it && it.icon === 'help')) extra = [{ icon: 'help', label: t('help'), onclick: () => showHelp({ at: 'flow' }) }, ...extra];
      menu(anchor, [
        ...extra,
        extra.length && '-',
        { icon: 'swap', label: t('original'), onclick: () => { sessionStorage.setItem(NS + 'off', '1'); sync(); } },
      ]);
    },
  };

  async function sync() {
    ensureGlobalStyle();
    const route = matchRoute(location.pathname);
    const key = route ? JSON.stringify(route) : null;
    // 「原版页面」开着时：不接管，只留一个回来的按钮
    if (route && off()) {
      if (host) unmount();
      if (!backPill) { backPill = h('button', { id: 'iwe-back', onclick: () => { sessionStorage.removeItem(NS + 'off'); sync(); } }, '← ' + t('backToStudio')); document.body.append(backPill); }
      return;
    }
    if (backPill) { backPill.remove(); backPill = null; }
    if (!route) { if (host) unmount(); return; }
    if (!api.signedIn()) return; // 未登录（含令牌已失效）：交给原页面处理
    const section = document.querySelector('section.content');
    if (!section) return;
    if (key === currentKey && host && host.isConnected && section.contains(host)) return;
    unmount();
    currentKey = key;
    const my = ++gen;
    mountHost(section);
    try {
      await (booted || (booted = svc.boot()));
    } catch (e) {
      booted = null;
      retryAt = Date.now() + 5000; // 取用户信息失败：过几秒再试，别连着打接口
      if (my === gen) unmount();
      return;
    }
    if (my !== gen || !appEl) return;
    const stageEl = h('div');
    appEl.insertBefore(stageEl, ui.layer);
    const mounted = route.view === 'manage' ? await mountManage(stageEl, { kind: route.kind, app }) : await mountWizard(stageEl, { kind: route.kind, editId: route.editId, app });
    if (my !== gen) { mounted && mounted(); return; }
    cleanup = mounted;
    if (route.view === 'wizard' && !route.editId && !store.get('tourDone')) {
      setTimeout(() => my === gen && showTour({ onTry: () => cleanup && cleanup.applyTemplate && cleanup.applyTemplate(templates.samples()[0]) }), 500);
    }
  }

  function start() {
    let last = location.pathname;
    const tick = () => {
      const section = document.querySelector('section.content');
      const lost = currentKey && (!host || !host.isConnected || !section || !section.contains(host));
      // 脚本启动时站点可能还没把页面渲染出来（没有内容区可挂）：只要该接管而还没接管，就一直重试
      const pending = !currentKey && !off() && Date.now() >= retryAt && section && matchRoute(location.pathname) && api.signedIn();
      if (location.pathname !== last || lost || pending) { last = location.pathname; if (lost) currentKey = null; sync(); }
      theme();
    };
    addEventListener('popstate', () => setTimeout(tick, 0));
    setInterval(tick, 300);
    sync();
  }
  return { start, app };
})();

// document-start 时页面还没有 body：等 DOM 就绪再启动界面（siteData 的请求旁听在加载时就已装好）
const bootAll = () => { initVendor(); studio.start(); site.start(); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootAll, { once: true });
else bootAll();

// ── 91-search.js ────────────────────────────────────────────────
// 搜索：顶栏搜索框（所有页面）+ 搜索页的搜索栏、类型标签、筛选条（排序、标签、作者、发布时间、时长、分级、精确匹配）。
//
// 地址栏是唯一事实源：/search?type=&query=&sort=。筛选条件编码在 query 的花括号里（buildQuery / parseQuery 互为反向），
// 关键词在前、花括号在后——引擎会静默丢掉花括号后面的文字。
// 跳转一律 pushState + popstate：站点搜索页对 type / query / sort 的任何变化都会重新请求（2026-11-24 实测），不整页刷新。
// 站点顶栏表单自带 onSubmit（按当前页面猜板块后站内跳转），所以在 document 捕获阶段拦下 submit，不让它跑；
// 以前这里拦了还 location.assign，于是先站内跳一次、紧接着整页刷新一次。
// 空关键词且没有筛选时站点不发请求、页面停在旧结果上，所以这种状态下只改本地，不跳转。
(() => {

defineStrings(
  {
    'search.types.videos': '视频',
    'search.types.images': '图片',
    'search.types.posts': '发布',
    'search.types.users': '用户',
    'search.types.playlists': '播放列表',
    'search.types.forum_threads': '论坛主题',
    'search.types.forum_posts': '论坛回复',
    'search.ph': '搜索{type}',
    'search.go': '搜索',
    'search.clear': '清空',
    'search.type': '搜索范围',
    'search.filters': '筛选',
    'search.filters.title': '筛选条件',
    'search.filters.in': '在「{type}」中',
    'search.reset': '重置',
    'search.close': '关闭',
    'search.done': '完成',
    'search.clearAll': '清除筛选',
    'search.clearOne': '清除',
    'search.any': '不限',
    'search.results': '{n} 个结果',
    'search.results.none': '没有结果',
    'search.recent': '最近搜索',
    'search.recent.clear': '清空',
    'search.recent.remove': '删除这条',
    'search.recent.empty': '还没有搜索记录。在任何页面按 / 都能直接开始搜索。',
    'search.sg.text': '搜索“{q}”',
    'search.sg.tags': '按标签找（比只搜文字更全）',
    'search.sg.tagAct': '按标签',
    'search.f.sort': '排序',
    'search.f.tags': '标签',
    'search.f.author': '作者',
    'search.f.date': '发布时间',
    'search.f.dur': '时长',
    'search.f.rating': '分级',
    'search.f.exact': '精确匹配',
    'search.sort.relevance': '相关度',
    'search.sort.date': '最新发布',
    'search.sort.views': '观看最多',
    'search.sort.likes': '点赞最多',
    'search.sort.needKw': '按相关度排序需要关键词',
    'search.tags.ph': '输入标签，中英日都能搜',
    'search.tags.hint': '回车 = 包含　Shift + 回车 = 排除',
    'search.tags.hintTouch': '点选 = 包含　点右侧「排除」= 排除',
    'search.tags.mode': '选了多个标签时',
    'search.tags.all': '全部都要有',
    'search.tags.any': '有一个就行',
    'search.tags.none': '没有匹配的标签',
    'search.tags.loading': '标签词库加载中…',
    'search.tags.exclude': '排除',
    'search.tags.excluded': '排除：{name}',
    'search.author.ph': '输入用户名或昵称',
    'search.author.hint': '可以加多位作者，满足其一即可',
    'search.author.searching': '正在查找…',
    'search.author.none': '没找到，回车按用户名「{q}」添加',
    'search.author.login': '登录后能联想用户；也可以直接回车按用户名添加',
    'search.date.1d': '24 小时内',
    'search.date.7d': '7 天内',
    'search.date.30d': '30 天内',
    'search.date.1y': '一年内',
    'search.date.custom': '自定义',
    'search.date.from': '开始日期',
    'search.date.to': '结束日期',
    'search.date.since': '{d} 起',
    'search.date.until': '截至 {d}',
    'search.dur.s1': '1 分钟内',
    'search.dur.s4': '1–4 分钟',
    'search.dur.mid': '4–20 分钟',
    'search.dur.long': '20 分钟以上',
    'search.rating.general': '全年龄',
    'search.rating.ecchi': '成人',
    'search.exact.hint': '给关键词加引号：只看完整包含这句话的结果，不拆词',
    'search.exact.hintKw': '只看完整包含“{q}”的结果',
    'search.exact.needKw': '先输入关键词',
  },
  {
    'search.types.videos': 'Videos',
    'search.types.images': 'Images',
    'search.types.posts': 'Posts',
    'search.types.users': 'Users',
    'search.types.playlists': 'Playlists',
    'search.types.forum_threads': 'Forum threads',
    'search.types.forum_posts': 'Forum replies',
    'search.ph': 'Search {type}',
    'search.go': 'Search',
    'search.clear': 'Clear',
    'search.type': 'Search in',
    'search.filters': 'Filters',
    'search.filters.title': 'Filters',
    'search.filters.in': 'in {type}',
    'search.reset': 'Reset',
    'search.close': 'Close',
    'search.done': 'Done',
    'search.clearAll': 'Clear filters',
    'search.clearOne': 'Clear',
    'search.any': 'Any',
    'search.results': '{n} results',
    'search.results.none': 'No results',
    'search.recent': 'Recent searches',
    'search.recent.clear': 'Clear',
    'search.recent.remove': 'Remove',
    'search.recent.empty': 'No searches yet. Press / on any page to start one.',
    'search.sg.text': 'Search “{q}”',
    'search.sg.tags': 'Find by tag (catches more than text)',
    'search.sg.tagAct': 'By tag',
    'search.f.sort': 'Sort',
    'search.f.tags': 'Tags',
    'search.f.author': 'Author',
    'search.f.date': 'Upload date',
    'search.f.dur': 'Duration',
    'search.f.rating': 'Rating',
    'search.f.exact': 'Exact match',
    'search.sort.relevance': 'Relevance',
    'search.sort.date': 'Newest',
    'search.sort.views': 'Most viewed',
    'search.sort.likes': 'Most liked',
    'search.sort.needKw': 'Relevance needs a keyword',
    'search.tags.ph': 'Type a tag in any language',
    'search.tags.hint': 'Enter = include · Shift + Enter = exclude',
    'search.tags.hintTouch': 'Tap = include · tap “Exclude” = exclude',
    'search.tags.mode': 'With several tags',
    'search.tags.all': 'Must have all',
    'search.tags.any': 'Any of them',
    'search.tags.none': 'No matching tags',
    'search.tags.loading': 'Loading tag list…',
    'search.tags.exclude': 'Exclude',
    'search.tags.excluded': 'Excluded: {name}',
    'search.author.ph': 'Username or display name',
    'search.author.hint': 'Add several authors to match any of them',
    'search.author.searching': 'Searching…',
    'search.author.none': 'Not found. Press Enter to add “{q}” as a username',
    'search.author.login': 'Sign in for suggestions, or press Enter to add a username',
    'search.date.1d': 'Past 24 hours',
    'search.date.7d': 'Past week',
    'search.date.30d': 'Past month',
    'search.date.1y': 'Past year',
    'search.date.custom': 'Custom',
    'search.date.from': 'From',
    'search.date.to': 'To',
    'search.date.since': 'Since {d}',
    'search.date.until': 'Until {d}',
    'search.dur.s1': 'Under 1 min',
    'search.dur.s4': '1–4 min',
    'search.dur.mid': '4–20 min',
    'search.dur.long': 'Over 20 min',
    'search.rating.general': 'General',
    'search.rating.ecchi': 'Ecchi',
    'search.exact.hint': 'Quote the keywords: only results containing the whole phrase',
    'search.exact.hintKw': 'Only results containing “{q}”',
    'search.exact.needKw': 'Type a keyword first',
  },
  {
    'search.types.videos': '動画',
    'search.types.images': '画像',
    'search.types.posts': '投稿',
    'search.types.users': 'ユーザー',
    'search.types.playlists': 'プレイリスト',
    'search.types.forum_threads': 'フォーラムのスレッド',
    'search.types.forum_posts': 'フォーラムの返信',
    'search.ph': '{type}を検索',
    'search.go': '検索',
    'search.clear': 'クリア',
    'search.type': '検索対象',
    'search.filters': '絞り込み',
    'search.filters.title': '絞り込み条件',
    'search.filters.in': '「{type}」内',
    'search.reset': 'リセット',
    'search.close': '閉じる',
    'search.done': '完了',
    'search.clearAll': '絞り込みを解除',
    'search.clearOne': '解除',
    'search.any': '指定なし',
    'search.results': '{n} 件の結果',
    'search.results.none': '結果がありません',
    'search.recent': '最近の検索',
    'search.recent.clear': 'クリア',
    'search.recent.remove': 'この履歴を削除',
    'search.recent.empty': '検索履歴はまだありません。どのページでも / を押すとすぐに検索できます。',
    'search.sg.text': '「{q}」を検索',
    'search.sg.tags': 'タグで探す（文字検索より網羅的）',
    'search.sg.tagAct': 'タグで探す',
    'search.f.sort': '並び替え',
    'search.f.tags': 'タグ',
    'search.f.author': '投稿者',
    'search.f.date': '投稿日',
    'search.f.dur': '長さ',
    'search.f.rating': '評価',
    'search.f.exact': '完全一致',
    'search.sort.relevance': '関連度',
    'search.sort.date': '新着',
    'search.sort.views': '再生数が多い順',
    'search.sort.likes': 'いいねが多い順',
    'search.sort.needKw': '関連度順にはキーワードが必要です',
    'search.tags.ph': 'タグを入力（日本語・英語・中国語に対応）',
    'search.tags.hint': 'Enter = 含める　Shift + Enter = 除外',
    'search.tags.hintTouch': 'タップ = 含める　右側の「除外」をタップ = 除外',
    'search.tags.mode': '複数のタグを選んだとき',
    'search.tags.all': 'すべて含む',
    'search.tags.any': 'いずれかを含む',
    'search.tags.none': '一致するタグがありません',
    'search.tags.loading': 'タグ辞書を読み込み中…',
    'search.tags.exclude': '除外',
    'search.tags.excluded': '除外：{name}',
    'search.author.ph': 'ユーザー名または表示名',
    'search.author.hint': '複数の投稿者を追加できます（いずれかに該当すれば表示）',
    'search.author.searching': '検索中…',
    'search.author.none': '見つかりません。Enter でユーザー名「{q}」として追加',
    'search.author.login': 'ログインすると候補が表示されます。Enter でユーザー名を直接追加することもできます',
    'search.date.1d': '24 時間以内',
    'search.date.7d': '7 日以内',
    'search.date.30d': '30 日以内',
    'search.date.1y': '1 年以内',
    'search.date.custom': 'カスタム',
    'search.date.from': '開始日',
    'search.date.to': '終了日',
    'search.date.since': '{d} 以降',
    'search.date.until': '{d} まで',
    'search.dur.s1': '1 分以内',
    'search.dur.s4': '1～4 分',
    'search.dur.mid': '4～20 分',
    'search.dur.long': '20 分以上',
    'search.rating.general': '一般',
    'search.rating.ecchi': 'エッチ',
    'search.exact.hint': 'キーワードを引用符で囲むと、そのフレーズ全体を含む結果だけを表示します',
    'search.exact.hintKw': '「{q}」をそのまま含む結果のみ',
    'search.exact.needKw': '先にキーワードを入力してください',
  }
);

Object.assign(ICONS, {
  sSliders: 'M4 6h8m4 0h4M4 12h2m4 0h10M4 18h10m4 0h2M14 4v4M8 10v4M16 16v4',
  sSort: 'M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3',
  sCalendar: 'M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm-1 4h16M8 4v4m8-4v4',
  sHistory: 'M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4M12 8v4l3 2',
});

// ── 类型与字段 ───────────────────────────────────────────────────────
const TYPES = ['videos', 'images', 'posts', 'users', 'playlists', 'forum_threads', 'forum_posts'];
const TYPE_ICON = { videos: 'film', images: 'picture', posts: 'file', users: 'user', playlists: 'list', forum_threads: 'chat', forum_posts: 'quote' };
const MEDIA = ['videos', 'images'];
// 各类型能用的筛选（按引擎的字段表：用户没有 author，只有视频有 duration，只有视频 / 图片有 tags、rating）
const FIELDS = {
  videos: ['sort', 'tags', 'author', 'date', 'dur', 'rating', 'exact'],
  images: ['sort', 'tags', 'author', 'date', 'rating', 'exact'],
  users: ['sort', 'date', 'exact'],
};
const CHIP_ORDER = ['sort', 'tags', 'author', 'date', 'dur', 'rating', 'exact'];
const fieldsOf = (type) => FIELDS[type] || ['sort', 'author', 'date', 'exact'];
const has = (type, f) => fieldsOf(type).includes(f);
const sortOpts = (type) => (MEDIA.includes(type) ? ['relevance', 'date', 'views', 'likes'] : ['relevance', 'date']);
const typeName = (tp) => t('search.types.' + tp);
const typeFromPath = (p) => (/^\/images?(\/|$)/.test(p) ? 'images' : /^\/forum/.test(p) ? 'forum_threads' : /^\/posts?(\/|$)/.test(p) ? 'posts'
  : /^\/playlists?(\/|$)/.test(p) ? 'playlists' : 'videos');
const FDEF = {
  sort: { ic: 'sSort', label: 'search.f.sort' },
  tags: { ic: 'tag', label: 'search.f.tags' },
  author: { ic: 'at', label: 'search.f.author' },
  date: { ic: 'sCalendar', label: 'search.f.date' },
  dur: { ic: 'clock', label: 'search.f.dur' },
  rating: { ic: 'shield', label: 'search.f.rating' },
  exact: { ic: 'quote', label: 'search.f.exact' },
};

// ── 状态 ─────────────────────────────────────────────────────────────
const DAY = 86400;
const nowSec = () => Math.floor(Date.now() / 1000);
const DATE_PRESETS = [['1d', 1], ['7d', 7], ['30d', 30], ['1y', 365]];
// 「近 N 天」取整到小时：同一小时里重复搜不会因为秒数不同变成另一条地址
const presetFrom = (n) => Math.floor((nowSec() - n * DAY) / 3600) * 3600;
const DURS = { s1: [0, 60], s4: [60, 240], mid: [240, 1200], long: [1200, 0] };
const pad2 = (n) => String(n).padStart(2, '0');
const ymd = (sec) => { const d = new Date(sec * 1000); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
const localMidnight = (s) => { const [y, m, d] = s.split('-').map(Number); return Math.floor(new Date(y, m - 1, d).getTime() / 1000); };

const blank = (type = 'videos') => ({ type, keyword: '', exact: false, tags: [], excludeTags: [], tagMode: 'all', authors: [], from: 0, to: 0, dur: '', rating: '', sort: '' });
function resetFilters(s) { Object.assign(s, { exact: false, tags: [], excludeTags: [], tagMode: 'all', authors: [], from: 0, to: 0, dur: '', rating: '', sort: '' }); }

/** 发布时间是哪一档：'' 不限 / 预设键 / 'custom'。离预设差两小时以内都算（地址是绝对时间，几分钟后再看也认得出来） */
function datePreset(s) {
  if (!s.from && !s.to) return '';
  if (s.to) return 'custom';
  const ago = nowSec() - s.from;
  const hit = DATE_PRESETS.find(([, n]) => Math.abs(ago - n * DAY) <= 2 * 3600);
  return hit ? hit[0] : 'custom';
}
function dateLabel(s) {
  const p = datePreset(s);
  if (!p) return null;
  if (p !== 'custom') return t('search.date.' + p);
  if (s.from && s.to) return `${ymd(s.from)} – ${ymd(s.to - DAY)}`;
  return s.from ? t('search.date.since', { d: ymd(s.from) }) : t('search.date.until', { d: ymd(s.to - DAY) });
}

/** 当前类型下生效的筛选（不含排序）。 */
function activeFilters(s) {
  const out = [];
  if (has(s.type, 'tags') && (s.tags.length || s.excludeTags.length)) out.push('tags');
  if (has(s.type, 'author') && s.authors.length) out.push('author');
  if (s.from || s.to) out.push('date');
  if (has(s.type, 'dur') && s.dur) out.push('dur');
  if (has(s.type, 'rating') && s.rating) out.push('rating');
  if (s.exact && s.keyword.trim()) out.push('exact');
  return out;
}

const userName = (u) => { const x = siteData.user(u); return x && x.name ? x.name : u; };
/** 条件的简短文字（chip 上、最近搜索里用）；没设返回 null。 */
function fieldValue(f, s) {
  switch (f) {
    case 'tags': {
      const all = [...s.tags.map((id) => '#' + tagDict.name(id)), ...s.excludeTags.map((id) => '−#' + tagDict.name(id))];
      return all.length ? all[0] + (all.length > 1 ? ` +${all.length - 1}` : '') : null;
    }
    case 'author': return s.authors.length ? '@' + userName(s.authors[0]) + (s.authors.length > 1 ? ` +${s.authors.length - 1}` : '') : null;
    case 'date': return dateLabel(s);
    case 'dur': return s.dur ? t('search.dur.' + s.dur) : null;
    case 'rating': return s.rating ? t('search.rating.' + s.rating) : null;
    case 'exact': return s.exact ? t('search.f.exact') : null;
    default: return null;
  }
}
function filterLabels(s) {
  const out = [];
  if (has(s.type, 'tags')) { s.tags.forEach((id) => out.push('#' + tagDict.name(id))); s.excludeTags.forEach((id) => out.push('−#' + tagDict.name(id))); }
  if (has(s.type, 'author')) s.authors.forEach((a) => out.push('@' + userName(a)));
  for (const f of ['date', 'dur', 'rating']) if (has(s.type, f) || f === 'date') { const v = fieldValue(f, s); if (v) out.push(v); }
  return out;
}

/** 实际用的排序：没选时有关键词按相关度、没有按最新（没有关键词时相关度没有意义）。 */
function effSort(s) {
  const kw = s.keyword.trim();
  let v = sortOpts(s.type).includes(s.sort) ? s.sort : '';
  if (!v || (v === 'relevance' && !kw)) v = kw ? 'relevance' : 'date';
  return v;
}

function buildQuery(s) {
  const parts = [];
  // 关键词里认不出的花括号原样保留，但要排在文字后面，精确匹配也只给文字加引号
  const raw = s.keyword.trim();
  const braces = raw.match(/\{[^{}]*\}/g) || [];
  const text = raw.replace(/\{[^{}]*\}/g, ' ').replace(/\s+/g, ' ').trim();
  if (text) parts.push(s.exact ? `"${text.replace(/"/g, '')}"` : text);
  parts.push(...braces);
  if (has(s.type, 'tags')) {
    if (s.tags.length > 1 && s.tagMode === 'any') parts.push(`{tags:[${s.tags.join(',')}]}`);
    else s.tags.forEach((id) => parts.push(`{tags:[${id}]}`)); // 每个标签一对花括号 = 全部都要有
    s.excludeTags.forEach((id) => parts.push(`{tags!=[${id}]}`));
  }
  if (has(s.type, 'author') && s.authors.length) parts.push(s.authors.length === 1 ? `{author:${s.authors[0]}}` : `{author:[${s.authors.join(',')}]}`);
  if (s.from) parts.push(`{date>=${s.from}}`);
  if (s.to) parts.push(`{date<${s.to}}`);
  if (has(s.type, 'dur') && DURS[s.dur]) { const [a, b] = DURS[s.dur]; if (a) parts.push(`{duration>=${a}}`); if (b) parts.push(`{duration<${b}}`); }
  if (has(s.type, 'rating') && s.rating) parts.push(`{rating:${s.rating}}`);
  return parts.join(' ');
}

// buildQuery 的反向：把 query 拆回关键词和各项条件。认不出的花括号原样留在关键词里，不丢。
function parseQuery(q) {
  const out = { keyword: '', exact: false, tags: [], excludeTags: [], tagMode: 'all', authors: [], from: 0, to: 0, dur: '', rating: '' };
  const groups = [], keep = [], durRaw = [];
  let dmin = 0, dmax = 0;
  const list = (x) => x.split(',').map((y) => y.trim()).filter(Boolean);
  const text = String(q || '').replace(/\{([^{}]*)\}/g, (all, body) => {
    const b = body.trim();
    let m;
    if ((m = b.match(/^tags\s*:\s*\[([^\]]*)\]$/)) || (m = b.match(/^tags\s*:\s*([^[\]]+)$/))) { groups.push(list(m[1])); return ' '; }
    if ((m = b.match(/^tags\s*!=\s*\[([^\]]*)\]$/)) || (m = b.match(/^tags\s*!=\s*([^[\]]+)$/))) { out.excludeTags.push(...list(m[1])); return ' '; }
    if ((m = b.match(/^author\s*:\s*\[([^\]]*)\]$/)) || (m = b.match(/^author\s*:\s*([^[\]]+)$/))) { out.authors.push(...list(m[1]).map((x) => x.replace(/^@/, ''))); return ' '; }
    if ((m = b.match(/^date\s*>=\s*(\d+)$/))) { out.from = +m[1]; return ' '; }
    if ((m = b.match(/^date\s*<\s*(\d+)$/))) { out.to = +m[1]; return ' '; }
    if ((m = b.match(/^duration\s*>=\s*(\d+)$/))) { dmin = +m[1]; durRaw.push(all); return ' '; }
    if ((m = b.match(/^duration\s*<\s*(\d+)$/))) { dmax = +m[1]; durRaw.push(all); return ' '; }
    if ((m = b.match(/^rating\s*:\s*(general|ecchi)$/))) { out.rating = m[1]; return ' '; }
    keep.push(all);
    return ' ';
  });
  // 一对花括号里有多个标签 = 有一个就行；其余（每个标签一对花括号）= 全部都要有
  if (groups.length === 1 && groups[0].length > 1) { out.tagMode = 'any'; out.tags = groups[0]; } else out.tags = [...new Set(groups.flat())];
  out.excludeTags = [...new Set(out.excludeTags)];
  out.authors = out.authors.filter((a, i) => out.authors.findIndex((b) => b.toLowerCase() === a.toLowerCase()) === i);
  if (durRaw.length) { const k = Object.keys(DURS).find((x) => DURS[x][0] === dmin && DURS[x][1] === dmax); if (k) out.dur = k; else keep.push(...durRaw); }
  let tx = text.replace(/\s+/g, ' ').trim();
  const qm = tx.match(/^"([^"]+)"$/);
  if (qm) { out.exact = true; tx = qm[1].trim(); }
  out.keyword = [tx, ...keep].filter(Boolean).join(' ');
  return out;
}

/** 输入框里的文字并进状态：手打的花括号条件（{author:x} 之类）也认，并进对应的筛选。 */
function absorb(s, text) {
  const p = parseQuery(text);
  s.keyword = p.keyword;
  if (p.exact) s.exact = true;
  for (const id of p.tags) if (!s.tags.includes(id)) s.tags.push(id);
  if (p.tagMode === 'any') s.tagMode = 'any';
  for (const id of p.excludeTags) if (!s.excludeTags.includes(id)) s.excludeTags.push(id);
  for (const a of p.authors) if (!s.authors.some((x) => x.toLowerCase() === a.toLowerCase())) s.authors.push(a);
  if (p.from) s.from = p.from;
  if (p.to) s.to = p.to;
  if (p.dur) s.dur = p.dur;
  if (p.rating) s.rating = p.rating;
}

const urlSig = (sp) => [sp.get('type') || 'videos', sp.get('query') || '', sp.get('sort') || ''].join('\n');
function stateFromUrl(sp) {
  const ty = sp.get('type');
  return { ...blank(TYPES.includes(ty) ? ty : 'videos'), ...parseQuery(sp.get('query') || ''), sort: sp.get('sort') || '' };
}
function paramsOf(s) {
  const sp = new URLSearchParams();
  sp.set('type', s.type);
  sp.set('query', buildQuery(s));
  sp.set('sort', effSort(s));
  return sp;
}
const isEmpty = (s) => !s.keyword.trim() && !activeFilters(s).length;

/** 跳到这次搜索（站内跳转，不刷新）。和当前地址一样就不再压一条历史。 */
function go(s, o = {}) {
  const sp = paramsOf(s);
  if (o.record) remember(s);
  if (!(location.pathname === '/search' && new URLSearchParams(location.search).toString() === sp.toString())) {
    history.pushState(null, '', '/search?' + sp.toString());
    dispatchEvent(new PopStateEvent('popstate'));
  }
  if (o.scroll) scrollTo({ top: 0 });
}

// ── 最近搜索（只存在本机）────────────────────────────────────────────
const RECENT_KEY = 'searchRecent', RECENT_MAX = 12;
const recentList = () => (store.get(RECENT_KEY, []) || []).filter((r) => r && TYPES.includes(r.type) && typeof r.q === 'string' && r.q.trim());
function remember(s) {
  const q = buildQuery(s);
  if (!q.trim()) return;
  const list = recentList().filter((r) => !(r.type === s.type && r.q === q));
  list.unshift({ type: s.type, q, sort: s.sort || '' });
  store.set(RECENT_KEY, list.slice(0, RECENT_MAX));
}
const forget = (r) => store.set(RECENT_KEY, recentList().filter((x) => !(x.type === r.type && x.q === r.q)));
const fromRecent = (r) => ({ ...blank(r.type), ...parseQuery(r.q), sort: r.sort || '' });

// ── 浮层：同一时刻只开一个（联想、类型菜单、筛选面板、chip 弹层）──────────────
// o: { width: 数字 | 'anchor', align: 'start' | 'end', rect()（定位用的矩形，默认锚点）, sheet（手机上改成底部抽屉）,
//      keep: [不算「外面」的元素], returnFocus, onClose, cls, role, label }
const pop = (() => {
  let cur = null, raf = 0;
  const narrow = () => matchMedia('(max-width: 600px)').matches;
  function place() {
    raf = 0;
    if (!cur || cur.sheet) return;
    if (!cur.anchor.isConnected) { close(true); return; }
    const { el, o } = cur;
    const a = o.rect ? o.rect() : cur.anchor.getBoundingClientRect();
    if (o.width === 'anchor') el.style.width = a.width + 'px';
    else if (o.width) el.style.width = Math.min(o.width, innerWidth - 16) + 'px';
    // 清掉 max-height 量自然高度时，里面可滚的区域会瞬间撑开、scrollTop 被夹回 0：先记下，量完还原
    const keep = [...el.querySelectorAll('*')].filter((n) => n.scrollTop > 0).map((n) => [n, n.scrollTop]);
    el.style.maxHeight = '';
    const w = el.offsetWidth, natural = el.offsetHeight;
    const below = innerHeight - a.bottom - 14, above = a.top - 14;
    const up = natural > below && above > below + 40;
    const room = Math.max(160, up ? above : below);
    el.style.maxHeight = room + 'px';
    const hgt = Math.min(natural, room);
    const left = Math.max(8, Math.min(o.align === 'end' ? a.right - w : a.left, innerWidth - w - 8));
    el.style.left = left + 'px';
    el.style.top = (up ? a.top - 6 - hgt : a.bottom + 6) + 'px';
    el.classList.toggle('up', up);
    for (const [n, y] of keep) n.scrollTop = y;
  }
  const schedule = () => { if (!raf) raf = requestAnimationFrame(place); };
  // 浮层自己里面的滚动（筛选面板的 .body）不会挪动锚点，不用重新定位
  const onScroll = (e) => { if (cur && e.target instanceof Node && cur.el.contains(e.target)) return; schedule(); };
  // 手机上的底部抽屉：软键盘弹出时（iOS、新版安卓 Chrome 都不缩布局视口）抽屉会被键盘盖住，输入框看不见。
  // 按可视视口把抽屉底边抬到键盘上沿，最大高度也按可视视口算。
  function fitKeyboard(c) {
    const vv = window.visualViewport;
    if (!vv) return;
    const fit = () => {
      const kb = Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop));
      c.el.style.bottom = kb + 'px';
      c.el.style.setProperty('max-height', Math.round(Math.min(innerHeight * 0.86, vv.height - 12)) + 'px', 'important');
    };
    vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit);
    c.unfit = () => { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); };
    fit();
  }
  function open(anchor, content, o = {}) {
    close(true);
    const sheet = !!o.sheet && narrow();
    const el = h('div.iwe-pop' + (sheet ? '.sheet' : ''), { role: o.role || 'dialog', 'aria-label': o.label || null });
    if (o.cls) el.classList.add(...o.cls.split(' '));
    if (sheet) el.append(h('div.grab'));
    el.append(content);
    const scrim = sheet ? h('div.iwe-pop-scrim') : null;
    if (scrim) scrim.addEventListener('click', () => close());
    document.body.append(...(scrim ? [scrim, el] : [el]));
    cur = { el, scrim, anchor, o, sheet };
    if (sheet) fitKeyboard(cur);
    place();
    el.getBoundingClientRect(); // 先落定初始样式，再加 show，进场过渡才会播
    el.classList.add('show');
    if (scrim) scrim.classList.add('show');
    document.addEventListener('pointerdown', onDown, true);
    document.addEventListener('keydown', onKey);
    addEventListener('scroll', onScroll, true);
    addEventListener('resize', schedule);
    return cur;
  }
  function close(instant) {
    const c = cur;
    if (!c) return;
    cur = null;
    if (c.unfit) c.unfit();
    document.removeEventListener('pointerdown', onDown, true);
    document.removeEventListener('keydown', onKey);
    removeEventListener('scroll', onScroll, true);
    removeEventListener('resize', schedule);
    c.el.classList.remove('show');
    if (c.scrim) c.scrim.classList.remove('show');
    const kill = () => { c.el.remove(); if (c.scrim) c.scrim.remove(); };
    if (instant || reducedMotion()) kill(); else setTimeout(kill, 240);
    try { if (c.o.onClose) c.o.onClose(); } catch (e) { console.error('[iwe] search', e); }
  }
  function onDown(e) {
    const c = cur;
    if (!c) return;
    const tg = e.target;
    if (c.el.contains(tg) || c.anchor.contains(tg) || (c.o.keep || []).some((k) => k && k.contains(tg))) return;
    close();
  }
  // 冒泡阶段：输入框自己先处理 Esc（收起联想列表之类），处理了就 preventDefault，这里不再关浮层
  function onKey(e) {
    if (e.key !== 'Escape' || !cur || e.defaultPrevented) return;
    e.preventDefault();
    const back = cur.o.returnFocus;
    close();
    if (back && back.isConnected) back.focus({ preventScroll: true });
  }
  return { open, close, reposition: schedule, get cur() { return cur; }, isOn: (anchor) => !!cur && cur.anchor === anchor };
})();

const hoverDevice = () => matchMedia('(hover: hover)').matches;
function nudge(el) { el.classList.remove('iwe-sx-nudge'); void el.offsetWidth; el.classList.add('iwe-sx-nudge'); }

// ── 小积木 ───────────────────────────────────────────────────────────
/** 单选药丸：options = [[value, label, icon?]]；o.disabled(v) 置灰。 */
function pills(options, get, set, o = {}) {
  const btns = options.map(([v, label, ic]) => h('button.iwe-sx-pill', { type: 'button', role: 'radio', onclick: () => { if (!btns[options.findIndex((x) => x[0] === v)].disabled) { set(v); sync(); } } },
    ic ? icon(ic, 14) : null, h('span', label)));
  const el = h('div.iwe-sx-pills', { role: 'radiogroup' }, btns);
  function sync() {
    const cur = get();
    btns.forEach((b, i) => {
      const on = options[i][0] === cur;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', String(on));
      b.disabled = !!(o.disabled && o.disabled(options[i][0]));
    });
  }
  sync();
  el.__sync = sync;
  return el;
}

const avatarOf = (u) => (u && u.avatar && u.avatar.id ? `//i.iwara.tv/image/avatar/${u.avatar.id}/${String(u.avatar.name || u.avatar.id).replace(/\.[^.]+$/, '')}.jpg` : '/images/default-avatar.jpg');

/**
 * 「带联想的多选框」：已选的条目和输入框在同一个框里；候选列表在框下面（文档流里，不会被面板的滚动裁掉）。
 * cfg: { ph, label, items() → [{ key, text, cls, img, title }], remove(key), removeLast(), query(q, done) 拉候选,
 *        row(hit) → { main, sub, img }, pick(hit, shift), enterText(q) 没候选时回车, enterEmpty(), exclude? }
 */
function multiBox(cfg) {
  const input = h('input', { type: 'text', placeholder: cfg.ph, autocomplete: 'off', spellcheck: false, autocapitalize: 'off', enterkeyhint: 'done', 'aria-label': cfg.label });
  const box = h('div.iwe-sx-box', input);
  box.addEventListener('mousedown', (e) => { if (e.target === box) { e.preventDefault(); input.focus(); } });
  const lst = h('div.lst', { role: 'listbox' });
  const res = h('div.iwe-sx-res', h('div', lst));
  const chips = new Map();
  let hits = [], hi = 0, timer = 0, seq = 0;

  function renderChips() {
    const want = cfg.items();
    const keys = new Set(want.map((x) => x.key));
    for (const [k, el] of chips) {
      if (keys.has(k)) continue;
      chips.delete(k);
      el.classList.add('out');
      setTimeout(() => el.remove(), reducedMotion() ? 0 : 160);
    }
    for (const it of want) {
      if (chips.has(it.key)) continue;
      const chip = h('span.iwe-sx-chip' + (it.cls ? '.' + it.cls : ''), { title: it.title || it.text },
        it.img ? h('img', { src: it.img, alt: '', loading: 'lazy' }) : null,
        h('span', it.text),
        h('button', { type: 'button', 'aria-label': t('search.clearOne') + ' ' + it.text, onclick: (e) => { e.stopPropagation(); cfg.remove(it.key); renderChips(); input.focus(); } }, icon('x', 12)));
      chips.set(it.key, chip);
      box.insertBefore(chip, input);
    }
  }
  const hide = () => { res.classList.remove('show'); hits = []; };
  function setHi(i) {
    hi = i;
    [...lst.querySelectorAll('.it')].forEach((el, n) => { el.classList.toggle('hi', n === i); if (n === i) el.scrollIntoView({ block: 'nearest' }); });
  }
  function draw(list, emptyText) {
    hits = list;
    lst.replaceChildren();
    if (!list.length) lst.append(h('div.empty', emptyText));
    list.forEach((hit, n) => {
      const r = cfg.row(hit);
      const it = h('div.it', { role: 'option' },
        r.img ? h('img', { src: r.img, alt: '', loading: 'lazy' }) : null,
        h('span.nm', r.main), r.sub ? h('span.id', r.sub) : null,
        cfg.exclude ? h('button.ex', { type: 'button', onmousedown: (e) => e.preventDefault(), onclick: (e) => { e.stopPropagation(); choose(hit, true); } }, t('search.tags.exclude')) : null);
      it.onmousedown = (e) => e.preventDefault(); // 点候选时输入框不失焦
      it.onmousemove = () => { if (hi !== n) setHi(n); };
      it.onclick = () => choose(hit, false);
      lst.append(it);
    });
    res.classList.add('show');
    setHi(list.length ? 0 : -1);
  }
  function choose(hit, shift) { cfg.pick(hit, shift); input.value = ''; hide(); renderChips(); input.focus(); }
  function lookup() {
    const q = input.value.trim();
    if (!q) { hide(); return; }
    const my = ++seq;
    cfg.query(q, (list, emptyText) => { if (my === seq && input.value.trim() === q) draw(list, emptyText); });
  }
  input.oninput = () => { clearTimeout(timer); timer = setTimeout(lookup, cfg.delay || 120); };
  input.onfocus = () => { if (input.value.trim()) lookup(); };
  input.onblur = () => setTimeout(() => { if (document.activeElement !== input) hide(); }, 120);
  input.onkeydown = (e) => {
    if (e.isComposing || e.keyCode === 229) return; // 输入法选词中
    const open = res.classList.contains('show') && hits.length;
    if (e.key === 'ArrowDown' && open) { e.preventDefault(); setHi((hi + 1) % hits.length); }
    else if (e.key === 'ArrowUp' && open) { e.preventDefault(); setHi((hi - 1 + hits.length) % hits.length); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      const q = input.value.trim();
      if (open && hits[hi]) choose(hits[hi], e.shiftKey);
      else if (q && cfg.enterText) { if (cfg.enterText(q)) { input.value = ''; hide(); renderChips(); } }
      else if (!q && cfg.enterEmpty) cfg.enterEmpty();
    } else if (e.key === 'Escape' && res.classList.contains('show')) { e.preventDefault(); hide(); }
    else if (e.key === 'Backspace' && !input.value) { if (cfg.removeLast()) renderChips(); }
  };
  renderChips();
  return { el: h('div.iwe-sx-sug', box, res), sync: renderChips, focus: () => input.focus({ preventScroll: true }) };
}

// ── 各项条件的编辑器：S() 取当前状态，changed(字段, { done }) 通知改动（done = 一次选完，chip 弹层可以收起）──
function editorFor(f, S, changed, o = {}) {
  if (f === 'sort') {
    const p = pills(sortOpts(S().type).map((v) => [v, t('search.sort.' + v)]), () => effSort(S()), (v) => { S().sort = v; changed('sort', { done: true }); },
      { disabled: (v) => v === 'relevance' && !S().keyword.trim() });
    const hint = h('div.iwe-sx-hint', t('search.sort.needKw'));
    const sync = () => { p.__sync(); hint.hidden = !!S().keyword.trim(); };
    sync();
    return { el: h('div', p, hint), sync };
  }
  if (f === 'tags') {
    const mode = pills([['all', t('search.tags.all')], ['any', t('search.tags.any')]], () => S().tagMode, (v) => { S().tagMode = v; changed('tags', {}); });
    const modeBox = h('div.iwe-sx-col', h('div', h('div.iwe-sx-cap', t('search.tags.mode')), mode));
    const mb = multiBox({
      ph: t('search.tags.ph'), label: t('search.f.tags'), exclude: true,
      items: () => [...S().tags.map((id) => ({ key: 'in:' + id, text: tagDict.name(id), title: `${tagDict.name(id)} · ${id}` })),
        ...S().excludeTags.map((id) => ({ key: 'ex:' + id, text: tagDict.name(id), cls: 'ex', title: t('search.tags.excluded', { name: tagDict.name(id) }) }))],
      remove: (key) => { const [k, id] = [key.slice(0, 2), key.slice(3)]; const s = S(); if (k === 'ex') s.excludeTags = s.excludeTags.filter((x) => x !== id); else s.tags = s.tags.filter((x) => x !== id); after(); },
      removeLast: () => { const s = S(); if (s.excludeTags.length) s.excludeTags.pop(); else if (s.tags.length) s.tags.pop(); else return false; after(); return true; },
      query: (q, done) => done(tagDict.search(q, 30).filter((id) => !S().tags.includes(id) && !S().excludeTags.includes(id)), tagDict.size ? t('search.tags.none') : t('search.tags.loading')),
      row: (id) => ({ main: tagDict.name(id), sub: id }),
      pick: (id, ex) => { const s = S(); if (s.tags.includes(id) || s.excludeTags.includes(id)) return; (ex ? s.excludeTags : s.tags).push(id); after(); },
      enterEmpty: o.enterEmpty,
    });
    function after() { modeBox.classList.toggle('open', S().tags.length >= 2); changed('tags', {}); }
    const sync = () => { mb.sync(); mode.__sync(); modeBox.classList.toggle('open', S().tags.length >= 2); };
    sync();
    return { el: h('div', mb.el, h('div.iwe-sx-hint', t(hoverDevice() ? 'search.tags.hint' : 'search.tags.hintTouch')), modeBox), sync, focus: mb.focus };
  }
  if (f === 'author') {
    const known = new Map(); // username（小写）→ 接口返回的用户，chip 上显示昵称和头像
    const find = (u) => known.get(u.toLowerCase()) || siteData.user(u);
    const mb = multiBox({
      ph: t('search.author.ph'), label: t('search.f.author'), delay: 220,
      items: () => S().authors.map((u) => { const x = find(u); return { key: u.toLowerCase(), text: x && x.name ? x.name : '@' + u, img: x ? avatarOf(x) : null, title: '@' + u }; }),
      remove: (key) => { S().authors = S().authors.filter((a) => a.toLowerCase() !== key); changed('author', {}); },
      removeLast: () => { if (!S().authors.length) return false; S().authors.pop(); changed('author', {}); return true; },
      query: (q, done) => {
        if (!api.signedIn()) { done([], t('search.author.login')); return; }
        done([], [h('span.iwe-sx-spin'), t('search.author.searching')]); // 这个接口常要 3–4 秒
        svc.searchUsers(q.replace(/^@/, '')).then((users) => {
          const taken = new Set(S().authors.map((a) => a.toLowerCase()));
          const ql = q.replace(/^@/, '').toLowerCase();
          const rank = (u) => (u.username.toLowerCase() === ql ? 0 : u.username.toLowerCase().startsWith(ql) || String(u.name || '').toLowerCase().startsWith(ql) ? 1 : 2);
          const list = users.filter((u) => u && u.username && u.status !== 'banned' && !taken.has(u.username.toLowerCase())).sort((a, b) => rank(a) - rank(b)).slice(0, 8);
          done(list, t('search.author.none', { q: q.replace(/^@/, '') }));
        });
      },
      row: (u) => ({ main: u.name || u.username, sub: '@' + u.username, img: avatarOf(u) }),
      pick: (u) => { known.set(u.username.toLowerCase(), u); add(u.username); },
      enterText: (q) => { const name = q.replace(/^@/, '').trim(); if (!/^[\w.-]+$/.test(name)) return false; add(name); return true; },
      enterEmpty: o.enterEmpty,
    });
    function add(name) { const s = S(); if (s.authors.some((a) => a.toLowerCase() === name.toLowerCase())) return; s.authors.push(name); changed('author', {}); }
    return { el: h('div', mb.el, h('div.iwe-sx-hint', t('search.author.hint'))), sync: mb.sync, focus: mb.focus };
  }
  if (f === 'date') {
    let mode = datePreset(S());
    const today = ymd(nowSec());
    const from = h('input', { type: 'date', max: today, 'aria-label': t('search.date.from') });
    const to = h('input', { type: 'date', max: today, 'aria-label': t('search.date.to') });
    const col = h('div.iwe-sx-col', h('div', h('div.iwe-sx-dates', from, h('span.dash', '–'), to)));
    const seg = pills([['', t('search.any')], ...DATE_PRESETS.map(([k]) => [k, t('search.date.' + k)]), ['custom', t('search.date.custom')]], () => mode, (v) => {
      mode = v;
      const s = S();
      if (!v) { s.from = s.to = 0; }
      else if (v !== 'custom') { s.from = presetFrom(DATE_PRESETS.find((x) => x[0] === v)[1]); s.to = 0; }
      fill();
      changed('date', { done: v !== 'custom' });
      if (v === 'custom' && hoverDevice()) setTimeout(() => from.focus({ preventScroll: true }), 60);
    });
    function fill() {
      const s = S();
      from.value = s.from ? ymd(s.from) : '';
      to.value = s.to ? ymd(s.to - DAY) : '';
      from.max = to.value || today;
      to.min = from.value || '';
      col.classList.toggle('open', mode === 'custom');
    }
    from.onchange = () => { const s = S(); s.from = from.value ? localMidnight(from.value) : 0; fill(); changed('date', {}); };
    to.onchange = () => { const s = S(); s.to = to.value ? localMidnight(to.value) + DAY : 0; fill(); changed('date', {}); }; // 结束日含当天：接口是「早于」，取次日零点
    const sync = () => { const p = datePreset(S()); if (!(mode === 'custom' && !p)) mode = p; seg.__sync(); fill(); };
    sync();
    return { el: h('div', seg, col), sync };
  }
  if (f === 'dur' || f === 'rating') {
    const opts = f === 'dur' ? Object.keys(DURS).map((k) => [k, t('search.dur.' + k)]) : [['general', t('search.rating.general')], ['ecchi', t('search.rating.ecchi')]];
    const p = pills([['', t('search.any')], ...opts], () => S()[f], (v) => { S()[f] = v; changed(f, { done: true }); });
    return { el: p, sync: p.__sync };
  }
  if (f === 'exact') {
    const sub = h('small');
    const sw = h('button.iwe-sx-switch', { type: 'button', role: 'switch', onclick: () => { S().exact = !S().exact; sync(); changed('exact', {}); } },
      h('span.tg'), h('span.tx', h('b', t('search.f.exact')), sub));
    function sync() {
      sw.setAttribute('aria-checked', String(!!S().exact));
      const kw = S().keyword.replace(/\{[^{}]*\}/g, ' ').replace(/"/g, '').trim();
      sub.textContent = kw ? t('search.exact.hintKw', { q: kw }) : t('search.exact.hint');
    }
    sync();
    return { el: sw, sync };
  }
  return { el: h('div'), sync() {} };
}

/** 顶栏的筛选面板：所有条件一屏列完，改完点搜索才生效（顶栏是「先写好再搜」）。 */
function filterPanel(S, ctl) {
  const s0 = S();
  const eds = [];
  const sections = fieldsOf(s0.type).map((f) => {
    const ed = editorFor(f, S, () => { ctl.onChange(); paintReset(); }, { enterEmpty: ctl.apply });
    eds.push(ed);
    return h('section.iwe-sx-sec', f === 'exact' ? null : h('div.lb', icon(FDEF[f].ic, 14), h('span', t(FDEF[f].label))), ed.el);
  });
  const reset = h('button.iwe-sx-btn', { type: 'button', onclick: () => { resetFilters(S()); eds.forEach((e) => e.sync()); ctl.onChange(); paintReset(); } }, t('search.reset'));
  const apply = h('button.iwe-sx-btn.primary', { type: 'button', onclick: ctl.apply }, icon('search', 15), h('span', t('search.go')));
  const body = h('div.body', sections);
  // 日期框里回车也直接搜（标签、作者框的回车各自处理）
  body.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && e.target.type === 'date') { e.preventDefault(); ctl.apply(); } });
  const el = h('div.iwe-fp',
    h('header', h('h3', t('search.filters.title')), h('span.scope', icon(TYPE_ICON[s0.type], 13), h('span', t('search.filters.in', { type: typeName(s0.type) }))),
      h('button.x', { type: 'button', 'aria-label': t('search.close'), title: t('search.close'), onclick: () => pop.close() }, icon('x', 16))),
    body,
    h('footer', reset, apply));
  function paintReset() { reset.disabled = !activeFilters(S()).length && !S().sort && !S().exact; }
  paintReset();
  return { el, focusFirst: () => { if (!hoverDevice()) return; const i = body.querySelector('input'); if (i) i.focus({ preventScroll: true }); } };
}

/** 板块菜单（顶栏）。 */
function openTypeMenu(btn, cur, pick) {
  const items = TYPES.map((tp) => h('button.it', { type: 'button', role: 'option', 'aria-selected': String(tp === cur), onclick: () => { pop.close(true); pick(tp); } },
    icon(TYPE_ICON[tp], 16), h('span.lb', typeName(tp)), h('span.ck', icon('check', 14))));
  const menu = h('div.iwe-menu', { role: 'listbox', 'aria-label': t('search.type') }, items);
  menu.addEventListener('keydown', (e) => {
    const i = items.indexOf(document.activeElement);
    const to = e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : null;
    if (to == null) return;
    e.preventDefault();
    items[(to + items.length) % items.length].focus();
  });
  btn.setAttribute('aria-expanded', 'true');
  pop.open(btn, menu, { width: 200, role: 'presentation', returnFocus: btn, onClose: () => btn.setAttribute('aria-expanded', 'false') });
  (items[TYPES.indexOf(cur)] || items[0]).focus({ preventScroll: true });
}

/**
 * 输入框通用行为（顶栏和搜索页共用）：清空钮、联想下拉（最近搜索 + 标签直达）、键盘上下选、回车搜。
 * f: { root, input, clear, state(), submit(), pickTag(id), pickRecent(r) }
 */
function wireField(f) {
  const sg = { open: false, box: null, rows: [], hi: -1 };
  const paintClear = () => f.root.classList.toggle('has-text', !!f.input.value);
  f.clear.addEventListener('mousedown', (e) => e.preventDefault());
  // 清空也发一次 input 事件：听输入框的地方（清空钮、联想、搜索页「精确匹配」变灰）都按「被清空了」处理
  f.clear.addEventListener('click', () => { f.input.value = ''; f.input.dispatchEvent(new Event('input', { bubbles: true })); f.input.focus(); });

  function setHi(i) {
    sg.hi = i;
    sg.rows.forEach((r, n) => { r.el.classList.toggle('hi', n === i); if (n === i) r.el.scrollIntoView({ block: 'nearest' }); });
  }
  function row(ic, main, sub, tail, act, extra) {
    const el = h('div.iwe-sg-row', { role: 'option' }, icon(ic, 15), h('span.main', main), sub ? h('span.sub', sub) : null, tail || null, extra || null);
    const r = { el, act };
    el.onmousedown = (e) => e.preventDefault();
    el.onmousemove = () => { const n = sg.rows.indexOf(r); if (sg.hi !== n) setHi(n); };
    el.onclick = () => act();
    return r;
  }
  function recentRow(r, removable) {
    const s = fromRecent(r);
    const labels = filterLabels(s);
    const main = s.keyword ? (s.exact ? `“${s.keyword}”` : s.keyword) : labels.shift() || '';
    const rm = removable ? h('button.rm', { type: 'button', 'aria-label': t('search.recent.remove'), title: t('search.recent.remove'),
      onmousedown: (e) => e.preventDefault(), onclick: (e) => { e.stopPropagation(); forget(r); render(); } }, icon('x', 13)) : null;
    return row(TYPE_ICON[r.type] || 'sHistory', main, [typeName(r.type), ...labels].join(' · '), null, () => f.pickRecent(r), rm);
  }
  function render() {
    if (!sg.open) return;
    const s = f.state();
    const q = f.input.value.trim();
    const nodes = [], rows = [];
    const sec = (text, btn) => nodes.push(h('div.sec', h('span', text), btn || null));
    const add = (r) => { rows.push(r); nodes.push(r.el); };
    if (q) {
      add(row('search', t('search.sg.text', { q }), null, h('kbd', '↵'), () => f.submit()));
      if (has(s.type, 'tags') && tagDict.size) {
        const ids = tagDict.search(q, 8).filter((id) => !s.tags.includes(id) && !s.excludeTags.includes(id)).slice(0, 5);
        if (ids.length) {
          sec(t('search.sg.tags'));
          ids.forEach((id) => add(row('tag', tagDict.name(id), id, h('span.act', t('search.sg.tagAct')), () => f.pickTag(id))));
        }
      }
      const ql = q.toLowerCase();
      const rec = recentList().filter((r) => r.q.toLowerCase().includes(ql) && r.q.trim() !== q).slice(0, 4);
      if (rec.length) { sec(t('search.recent')); rec.forEach((r) => add(recentRow(r, false))); }
    } else {
      const rec = recentList().slice(0, 8);
      if (rec.length) {
        sec(t('search.recent'), h('button', { type: 'button', onmousedown: (e) => e.preventDefault(), onclick: () => { store.set(RECENT_KEY, []); render(); } }, t('search.recent.clear')));
        rec.forEach((r) => add(recentRow(r, true)));
      } else nodes.push(h('div.empty', t('search.recent.empty')));
    }
    sg.box.replaceChildren(...nodes);
    sg.rows = rows;
    setHi(-1);
    pop.reposition();
  }
  function openSg() {
    if (sg.open) { render(); return; }
    // 顶栏的筛选面板开着时，在搜索框里改关键词不弹联想（不然面板会被换掉）
    if (pop.cur && pop.cur.o.noSuggest) return;
    sg.box = h('div.iwe-sg', { role: 'listbox' });
    sg.open = true;
    const c = pop.open(f.root, sg.box, { width: 'anchor', role: 'presentation', cls: 'iwe-pop-sg', onClose: () => { sg.open = false; sg.box = null; sg.rows = []; sg.hi = -1; f.root.classList.remove('sg-open'); } });
    sg.pop = c;
    f.root.classList.add('sg-open');
    render();
  }
  const closeSg = () => { if (sg.open && pop.cur === sg.pop) pop.close(); };

  f.input.addEventListener('focus', openSg);
  f.input.addEventListener('input', () => { paintClear(); if (sg.open) render(); else openSg(); });
  f.input.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== f.input) closeSg(); }, 0));
  f.input.addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!sg.open) openSg(); else if (sg.rows.length) setHi(Math.min(sg.rows.length - 1, sg.hi + 1)); }
    else if (e.key === 'ArrowUp') { if (sg.open) { e.preventDefault(); setHi(Math.max(-1, sg.hi - 1)); } }
    else if (e.key === 'Enter') { e.preventDefault(); if (sg.open && sg.rows[sg.hi]) sg.rows[sg.hi].act(); else f.submit(); }
    else if (e.key === 'Escape') { if (sg.open) { e.preventDefault(); closeSg(); } else if (!f.input.value) f.input.blur(); }
    else if (e.key === 'Tab') closeSg();
  });
  return { paintClear, closeSg };
}

// ── 顶栏搜索框 ───────────────────────────────────────────────────────
function mountHeader(form, ctx) {
  const input = form.querySelector('input[name=query]');
  const submitBtn = form.querySelector('button[type=submit]');
  if (!input || !submitBtn) return;
  form.classList.add('iwe-hs');
  let S = blank(typeFromPath(ctx.path));
  let sig = null, typePicked = false;

  const typeIc = h('span.ti'), typeLb = h('span.tl');
  const typeBtn = h('button.iwe-hs-type', { type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', title: t('search.type') }, typeIc, typeLb, icon('chevronDown', 12));
  const clear = h('button.iwe-sx-clear', { type: 'button', tabindex: -1, 'aria-label': t('search.clear'), title: t('search.clear') }, icon('x', 14));
  const badge = h('span.iwe-sx-badge');
  const filterBtn = h('button.iwe-hs-filter', { type: 'button', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', 'aria-label': t('search.filters'), title: t('search.filters') }, icon('sSliders', 17), badge);
  input.before(typeBtn);
  input.after(clear);
  submitBtn.before(filterBtn);
  submitBtn.setAttribute('aria-label', t('search.go'));
  submitBtn.title = t('search.go');
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('spellcheck', 'false');
  input.setAttribute('enterkeyhint', 'search');

  function paintType() { typeIc.replaceChildren(icon(TYPE_ICON[S.type], 15)); typeLb.textContent = typeName(S.type); input.placeholder = t('search.ph', { type: typeName(S.type) }); }
  function paintBadge() { const n = activeFilters(S).length; badge.textContent = n || ''; badge.classList.toggle('on', n > 0); filterBtn.classList.toggle('on', n > 0); }
  const setInput = (v) => { input.value = v; field.paintClear(); };

  function submit() {
    absorb(S, input.value);
    setInput(S.keyword);
    paintBadge();
    if (isEmpty(S)) { input.focus(); nudge(form); return; }
    pop.close(true);
    go(S, { record: true, scroll: true });
    input.blur();
  }
  form.__iweSubmit = submit;
  const field = wireField({
    root: form, input, clear, state: () => S, submit,
    pickTag: (id) => { S.keyword = ''; if (!S.tags.includes(id)) S.tags.push(id); setInput(''); paintBadge(); pop.close(true); go(S, { record: true, scroll: true }); input.blur(); },
    pickRecent: (r) => { S = fromRecent(r); setInput(S.keyword); paintType(); paintBadge(); pop.close(true); go(S, { record: true, scroll: true }); input.blur(); },
  });

  typeBtn.onclick = () => {
    if (pop.isOn(typeBtn)) { pop.close(); return; }
    openTypeMenu(typeBtn, S.type, (tp) => { S.type = tp; typePicked = true; paintType(); paintBadge(); input.focus(); });
  };
  filterBtn.onclick = () => {
    if (pop.isOn(filterBtn)) { pop.close(); return; }
    absorb(S, input.value);
    setInput(S.keyword);
    const panel = filterPanel(() => S, { onChange: paintBadge, apply: submit });
    filterBtn.setAttribute('aria-expanded', 'true');
    form.classList.add('open');
    pop.open(filterBtn, panel.el, {
      width: 420, align: 'end', rect: () => form.getBoundingClientRect(), sheet: true, noSuggest: true, label: t('search.filters.title'), returnFocus: filterBtn, keep: [form],
      onClose: () => { filterBtn.setAttribute('aria-expanded', 'false'); form.classList.remove('open'); },
    });
    panel.focusFirst();
  };

  // 搜索页上跟地址栏同步（关键词、板块、条件都按地址还原）；只在地址变了的时候同步，不打断正在输入。
  // 别的页面上：没输入过、没设条件、没手动选过板块时，板块跟着当前栏目走（看图片时默认搜图片）。
  form.__iweSync = (c) => {
    if (c.path !== '/search') {
      sig = null;
      if (c.routeChanged && !typePicked && !input.value && isEmpty(S) && S.type !== typeFromPath(c.path)) { S.type = typeFromPath(c.path); paintType(); paintBadge(); }
      return;
    }
    const ns = urlSig(c.search);
    if (ns === sig) return;
    sig = ns;
    S = stateFromUrl(c.search);
    typePicked = false;
    setInput(S.keyword);
    paintType();
    paintBadge();
    if (pop.isOn(filterBtn)) pop.close(true);
  };
  paintType();
  paintBadge();
  form.__iweSync(ctx);
}

// ── 搜索页：搜索栏 + 类型标签 + 筛选条（取代站点自己的那一块表单）──────────────────
// 筛选条上改什么都立刻生效（站内跳转、不刷新），每个条件一枚 chip：没设时显示条件名，设了显示值、带 × 一键清掉。
let hero = null;
let lastHeard = null; // 最近一次 /search 响应：{ type, query, count }，结果数从这里来
siteData.onApi((url, json) => {
  if (!json || typeof json.count !== 'number') return;
  let u;
  try { u = new URL(url); } catch { return; }
  if (u.pathname !== '/search') return;
  lastHeard = { type: u.searchParams.get('type') || 'videos', query: u.searchParams.get('query') || '', count: json.count };
  if (hero) hero.heard();
});

function buildHero() {
  let S = blank(), sig = null;
  const input = h('input.iwe-sp-input', { type: 'text', autocomplete: 'off', spellcheck: false, enterkeyhint: 'search', 'aria-label': t('search.go') });
  const clear = h('button.iwe-sx-clear', { type: 'button', tabindex: -1, 'aria-label': t('search.clear'), title: t('search.clear') }, icon('x', 15));
  const goBtn = h('button.iwe-sp-go', { type: 'submit' }, icon('search', 16), h('span', t('search.go')));
  const form = h('form.iwe-sp-field', { role: 'search' }, h('span.lead', icon('search', 18)), input, clear, goBtn);
  form.__iweSubmit = submit;

  const tabs = TYPES.map((tp) => h('button.iwe-sp-tab', { type: 'button', role: 'tab', 'aria-selected': 'false', onclick: () => pickType(tp) }, icon(TYPE_ICON[tp], 15), h('span', typeName(tp))));
  const ink = h('span.iwe-sp-ink');
  const tabBar = h('div.iwe-sp-tabs', { role: 'tablist', 'aria-label': t('search.type') }, tabs, ink);

  const chips = {};
  for (const f of CHIP_ORDER) chips[f] = makeChip(f);
  const clearAll = h('button.iwe-sp-clearall', { type: 'button', onclick: () => { const keep = { type: S.type, keyword: S.keyword, sort: S.sort }; resetFilters(S); Object.assign(S, keep); commit(); } },
    icon('x', 13), h('span', t('search.clearAll')));
  const countEl = h('span.iwe-sp-count', { 'aria-live': 'polite' });
  const pagerSlot = h('div.iwe-sp-pager'); // 92-pager.js 把「传统分页 / 瀑布流」开关放进来
  const bar = h('div.iwe-sp-bar', h('div.iwe-sp-chips', CHIP_ORDER.map((f) => chips[f].wrap), clearAll), h('div.iwe-sp-meta', countEl, pagerSlot));
  const root = h('div.iwe-sp', form, tabBar, bar);
  scrollFade(tabBar); scrollFade(bar.firstChild); // 手机上这两排横向滑动：边缘渐隐提示还有内容
  input.addEventListener('input', () => chips.exact.chip.classList.toggle('dim', !input.value.trim()));

  const field = wireField({
    root: form, input, clear, state: () => S, submit,
    pickTag: (id) => { S.keyword = ''; if (!S.tags.includes(id)) S.tags.push(id); input.value = ''; field.paintClear(); pop.close(true); commit({ record: true }); input.blur(); },
    pickRecent: (r) => { S = fromRecent(r); input.value = S.keyword; field.paintClear(); pop.close(true); commit({ record: true }); input.blur(); },
  });

  // 关键词以输入框为准：框里删掉了、改了但没按回车，接着点筛选 / 切板块，搜的也是框里现在的字。
  // （2026-11-25 以前关键词另存一份、只在回车时更新：清空输入框后改筛选，地址和顶栏里还是旧关键词）
  function readInput() {
    absorb(S, input.value);
    if (input.value !== S.keyword) input.value = S.keyword;
    field.paintClear();
  }
  function submit() {
    readInput();
    if (isEmpty(S)) { input.focus(); nudge(form); return; }
    pop.close(true);
    commit({ record: true });
    input.blur();
  }
  /** 按当前状态跳转并重画（自己发起的跳转先记下地址签名，scan 回来时就不会再按地址重建一遍）。 */
  function commit(o = {}) {
    readInput();
    paintAll();
    const sp = paramsOf(S);
    const ns = urlSig(sp);
    if (ns !== sig) { sig = ns; paintCount(null); }
    go(S, o);
    paintEmpty();
  }
  // query 为空时站点不发请求、列表停在上一次的结果上：这时把结果区藏起来（CSS 看 data-empty）
  const paintEmpty = () => root.toggleAttribute('data-empty', !new URLSearchParams(location.search).get('query'));
  function pickType(tp) {
    if (tp === S.type) return;
    S.type = tp;
    commit();
  }

  function makeChip(f) {
    const val = h('span.v');
    const cv = h('span.cv', icon('chevronDown', 12));
    const main = h('button.main', { type: 'button', 'aria-haspopup': f === 'exact' ? null : 'dialog', 'aria-expanded': f === 'exact' ? null : 'false' }, icon(FDEF[f].ic, 15), val, f === 'exact' ? null : cv);
    const x = h('button.x', { type: 'button', 'aria-label': t('search.clearOne') + ' ' + t(FDEF[f].label), title: t('search.clearOne') }, icon('x', 12));
    const chip = h('div.iwe-sp-chip', { 'data-f': f }, main, x);
    const wrap = h('div.iwe-sp-cw', chip);
    main.onclick = () => {
      if (f !== 'exact') { openChip(f, main); return; }
      readInput();
      if (!S.keyword.trim()) { input.focus(); nudge(form); return; }
      S.exact = !S.exact;
      commit();
    };
    x.onclick = () => { clearField(f); commit(); };
    return { wrap, chip, main, val, x };
  }
  function clearField(f) {
    if (f === 'tags') Object.assign(S, { tags: [], excludeTags: [], tagMode: 'all' });
    else if (f === 'author') S.authors = [];
    else if (f === 'date') S.from = S.to = 0;
    else if (f === 'dur' || f === 'rating') S[f] = '';
    else if (f === 'exact') S.exact = false;
  }
  function openChip(f, anchor) {
    if (pop.isOn(anchor)) { pop.close(); return; }
    const clr = h('button.clr', { type: 'button' }, t('search.clearOne'));
    const ed = editorFor(f, () => S, (ff, o = {}) => { commit(); paintClr(); if (o.done) pop.close(); }, { enterEmpty: () => pop.close() });
    clr.onclick = () => { clearField(f); commit(); ed.sync(); paintClr(); };
    function paintClr() { clr.classList.toggle('show', f !== 'sort' && fieldValue(f, S) != null); }
    paintClr();
    const body = h('div.iwe-cp',
      h('div.head', icon(FDEF[f].ic, 15), h('span', t(FDEF[f].label)), clr),
      h('div.bd', ed.el),
      h('button.iwe-sx-btn.primary.done', { type: 'button', onclick: () => pop.close() }, t('search.done')));
    anchor.setAttribute('aria-expanded', 'true');
    pop.open(anchor, body, { width: f === 'tags' || f === 'author' ? 360 : f === 'date' ? 340 : null, sheet: true, label: t(FDEF[f].label), returnFocus: anchor, cls: 'iwe-pop-cp',
      onClose: () => anchor.setAttribute('aria-expanded', 'false') });
    if (ed.focus && hoverDevice()) ed.focus();
  }

  function paintTabs() {
    tabs.forEach((b, i) => b.setAttribute('aria-selected', String(TYPES[i] === S.type)));
    input.placeholder = t('search.ph', { type: typeName(S.type) });
    paintInk();
  }
  function paintInk() {
    const b = tabs[TYPES.indexOf(S.type)];
    if (!b || !b.offsetWidth) return;
    ink.style.width = b.offsetWidth + 'px';
    ink.style.transform = `translateX(${b.offsetLeft}px)`;
    if (!ink.classList.contains('ready')) requestAnimationFrame(() => ink.classList.add('ready')); // 第一次直接落位，之后切换才滑过去
  }
  if (typeof ResizeObserver === 'function') new ResizeObserver(paintInk).observe(tabBar);
  function paintChips() {
    for (const f of CHIP_ORDER) {
      const c = chips[f];
      const ok = has(S.type, f);
      c.wrap.classList.toggle('gone', !ok);
      c.wrap.inert = !ok;
      const v = f === 'sort' ? t('search.sort.' + effSort(S)) : fieldValue(f, S);
      c.chip.classList.toggle('on', f !== 'sort' && v != null);
      c.val.textContent = v != null ? v : t(FDEF[f].label);
      if (f === 'exact') {
        c.main.setAttribute('aria-pressed', String(!!S.exact));
        c.chip.classList.toggle('dim', !S.keyword.trim());
        c.main.title = S.keyword.trim() ? t('search.exact.hint') : t('search.exact.needKw');
      } else c.main.title = t(FDEF[f].label);
    }
    clearAll.classList.toggle('show', activeFilters(S).length > 0);
    clearAll.inert = !activeFilters(S).length;
  }
  function paintAll() { paintTabs(); paintChips(); }
  function paintCount(n) {
    if (n == null) { countEl.classList.add('wait'); return; }
    countEl.classList.remove('wait');
    countEl.textContent = n ? t('search.results', { n: n.toLocaleString(uiLocale()) }) : t('search.results.none');
  }
  function heard() {
    const sp = new URLSearchParams(location.search);
    if (lastHeard && lastHeard.type === (sp.get('type') || 'videos') && lastHeard.query === (sp.get('query') || '')) paintCount(lastHeard.count);
  }

  function sync(c) {
    const ns = urlSig(c.search);
    if (ns === sig) return;
    sig = ns;
    S = stateFromUrl(c.search);
    input.value = S.keyword;
    field.paintClear();
    if (pop.cur && root.contains(pop.cur.anchor)) pop.close(true);
    paintAll();
    paintEmpty();
    countEl.textContent = '';
    paintCount(null);
    heard();
    // 从侧栏「查找」进来、还什么都没搜：直接把光标放进搜索框
    if (isEmpty(S) && hoverDevice() && !document.activeElement?.matches?.('input, textarea, [contenteditable]')) setTimeout(() => input.focus({ preventScroll: true }), 0);
  }
  return { root, sync, heard, paintInk };
}

function mountHero(ctx) {
  const siteForm = document.querySelector('section.content form.searchForm');
  if (!siteForm) return;
  if (!(hero && hero.root.isConnected && hero.root.nextElementSibling === siteForm)) {
    if (hero) hero.root.remove();
    hero = buildHero();
    siteForm.before(hero.root); // 站点表单只藏不删（CSS：.iwe-sp + form.searchForm），站点自己还要管它
  }
  hero.sync(ctx);
  hero.paintInk();
}

// ── 全局：拦提交、/ 快捷键 ───────────────────────────────────────────
document.addEventListener('submit', (e) => {
  const f = e.target;
  if (!f || typeof f.__iweSubmit !== 'function' || site.isOff('search')) return;
  e.preventDefault();
  e.stopImmediatePropagation(); // 不让站点顶栏表单自己的 onSubmit 再跳一次
  f.__iweSubmit();
}, true);
document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || site.isOff('search')) return;
  if (isTypingIn(keyTarget(e))) return; // 不用 document.activeElement：影子 DOM 里的编辑器只会给出宿主
  const target = [document.querySelector('.iwe-sp-input'), document.querySelector('.header__search.iwe-hs input[name=query]')].find((el) => el && el.offsetParent);
  if (!target) return;
  e.preventDefault();
  target.focus();
  target.select();
});

const CSS = `
/* ── 顶栏搜索框 ── */
.header__search.iwe-hs{height:40px;align-items:stretch;border-radius:10px;background:var(--body);box-shadow:inset 0 0 0 1px rgba(128,128,128,.2);transition:box-shadow .18s,opacity .2s,transform .26s cubic-bezier(.22,1,.36,1),visibility 0s}
/* 搜索页上收起（页面里有自己的搜索栏）：淡出后再 visibility:hidden，占位留着，顶栏两侧不跳 */
.header__search.iwe-hs.iwe-hs-away{opacity:0;transform:translateY(-4px) scale(.98);visibility:hidden;pointer-events:none;transition:box-shadow .18s,opacity .2s,transform .26s cubic-bezier(.22,1,.36,1),visibility 0s .26s}
.header__search.iwe-hs:hover{box-shadow:inset 0 0 0 1px rgba(128,128,128,.36)}
.header__search.iwe-hs:focus-within,.header__search.iwe-hs.open,.header__search.iwe-hs.sg-open{box-shadow:inset 0 0 0 1.5px var(--primary),0 0 0 4px var(--primary-faded)}
.header__search.iwe-hs input[name=query]{min-width:0;height:auto;padding:0 4px 0 10px;font:14px Roboto,Arial,sans-serif;color:var(--text)}
.header__search.iwe-hs input[name=query]::placeholder{color:var(--muted)}
.header__search.iwe-hs button{appearance:none;margin:0;border:0;font:inherit;cursor:pointer}
.header__search.iwe-hs .iwe-hs-type{position:relative;display:inline-flex;align-items:center;gap:6px;flex:none;padding:0 10px 0 12px;background:transparent;color:var(--text);font:13px Roboto,Arial,sans-serif;white-space:nowrap;transition:background .15s}
.header__search.iwe-hs .iwe-hs-type::after{content:'';position:absolute;right:0;top:10px;bottom:10px;width:1px;background:rgba(128,128,128,.32)}
.header__search.iwe-hs .iwe-hs-type:hover,.header__search.iwe-hs .iwe-hs-type[aria-expanded=true]{background:rgba(128,128,128,.12)}
.iwe-hs-type .ti{display:grid;opacity:.7}
.iwe-hs-type>.ic{opacity:.55;transition:transform .2s}
.iwe-hs-type[aria-expanded=true]>.ic{transform:rotate(180deg)}
.header__search.iwe-hs .iwe-hs-filter{position:relative;flex:none;align-self:center;display:grid;place-items:center;width:32px;height:32px;padding:0;border-radius:7px;background:transparent;color:var(--text);opacity:.7;transition:background .15s,opacity .15s,color .15s}
.header__search.iwe-hs .iwe-hs-filter:hover,.header__search.iwe-hs .iwe-hs-filter[aria-expanded=true]{background:rgba(128,128,128,.14);opacity:1}
.header__search.iwe-hs .iwe-hs-filter.on{color:var(--primary);opacity:1}
.header__search.iwe-hs button[type=submit]{flex:none;align-self:center;display:grid;place-items:center;width:32px;height:32px;margin:0 4px 0 2px;padding:0;border-radius:7px;background:var(--primary);color:#fff;transition:filter .15s,transform .1s}
.header__search.iwe-hs button[type=submit]:hover{background:var(--primary);filter:brightness(1.08)}
.header__search.iwe-hs button[type=submit]:active{transform:scale(.94)}
.header__search.iwe-hs button[type=submit] .icon{margin:0;color:#fff}
.header__search.iwe-hs button[type=submit] svg{width:14px;height:14px}
.header__search.iwe-hs button:focus-visible{outline:2px solid var(--primary);outline-offset:-2px}
.header__search.iwe-hs .iwe-sx-clear{padding:0;background:transparent}
.header__search.iwe-hs .iwe-sx-clear:hover{background:rgba(128,128,128,.16)}

/* 清空钮、角标、抖一下（顶栏与搜索页共用） */
.iwe-sx-clear{appearance:none;flex:none;align-self:center;display:grid;place-items:center;width:26px;height:26px;margin:0 2px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--muted);cursor:pointer;opacity:0;transform:scale(.6);pointer-events:none;transition:opacity .15s,transform .2s cubic-bezier(.34,1.56,.64,1),background .15s}
.has-text>.iwe-sx-clear{opacity:1;transform:none;pointer-events:auto}
.iwe-sx-clear:hover{background:rgba(128,128,128,.16);color:var(--text)}
.iwe-sx-badge{position:absolute;top:0;right:0;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:var(--primary);color:#fff;font:600 10px/15px Arial,sans-serif;text-align:center;transform:scale(0);transition:transform .25s cubic-bezier(.34,1.56,.64,1);pointer-events:none}
.iwe-sx-badge.on{transform:scale(1)}
.iwe-sx-nudge{animation:iwe-sx-nudge .32s}
@keyframes iwe-sx-nudge{20%{transform:translateX(-4px)}45%{transform:translateX(4px)}70%{transform:translateX(-2px)}}

/* ── 浮层 ── */
.iwe-pop{position:fixed;top:0;left:0;z-index:10040;box-sizing:border-box;display:flex;flex-direction:column;min-width:180px;max-width:calc(100vw - 16px);background:#fff;color:var(--text);border:1px solid rgba(128,128,128,.22);border-radius:12px;box-shadow:0 14px 36px rgba(0,0,0,.14),0 2px 6px rgba(0,0,0,.06);font:13px/1.45 Roboto,Arial,sans-serif;overflow:hidden;opacity:0;transform:translateY(-6px) scale(.98);transform-origin:top center;transition:opacity .16s,transform .22s cubic-bezier(.22,1,.36,1)}
.iwe-pop.up{transform-origin:bottom center;transform:translateY(6px) scale(.98)}
.iwe-pop.show{opacity:1;transform:none}
body.dark .iwe-pop{background:var(--body-dark);border-color:rgba(255,255,255,.09);box-shadow:0 16px 40px rgba(0,0,0,.55)}
.iwe-pop *{box-sizing:border-box}
.iwe-pop.sheet{top:auto!important;left:0!important;right:0;bottom:0;width:auto!important;max-width:none;max-height:86dvh!important;border-radius:16px 16px 0 0;border-width:1px 0 0;padding-bottom:env(safe-area-inset-bottom);transform:translateY(100%);transition:transform .32s cubic-bezier(.22,1,.36,1),opacity .2s}
.iwe-pop.sheet.show{transform:none}
.iwe-pop .grab{flex:none;width:36px;height:4px;margin:8px auto 2px;border-radius:2px;background:rgba(128,128,128,.4)}
.iwe-pop-scrim{position:fixed;inset:0;z-index:10039;background:rgba(0,0,0,.36);opacity:0;transition:opacity .2s}
.iwe-pop-scrim.show{opacity:1}
/* 输入框的聚焦效果由外面那层框（:focus-within）负责，这里不再给输入框本身加描边，否则是两层框 */
.iwe-pop :focus-visible:not(input):not(textarea){outline:2px solid var(--primary);outline-offset:2px}
.iwe-pop input:focus-visible{outline:0}

/* 板块菜单 */
.iwe-menu{padding:6px;overflow-y:auto}
.iwe-menu .it{display:flex;align-items:center;gap:10px;width:100%;height:34px;padding:0 10px;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.iwe-menu .it:hover,.iwe-menu .it:focus{background:rgba(128,128,128,.13);outline:0}
.iwe-menu .it>.ic{flex:none;opacity:.65}
.iwe-menu .it .lb{flex:1}
.iwe-menu .it .ck{display:grid;color:var(--primary);opacity:0}
.iwe-menu .it[aria-selected=true]{font-weight:600}
.iwe-menu .it[aria-selected=true] .ck{opacity:1}

/* 联想下拉 */
.iwe-sg{padding:6px;overflow-y:auto;overscroll-behavior:contain}
.iwe-sg .sec{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px 4px;color:var(--muted);font-size:12px}
.iwe-sg .sec button{appearance:none;padding:2px 6px;border:0;border-radius:5px;background:none;color:var(--muted);font:inherit;cursor:pointer}
.iwe-sg .sec button:hover{background:rgba(128,128,128,.14);color:var(--text)}
.iwe-sg .iwe-sg-row{display:flex;align-items:center;gap:10px;min-height:36px;padding:4px 6px 4px 10px;border-radius:8px;cursor:pointer}
.iwe-sg .iwe-sg-row.hi{background:rgba(128,128,128,.13)}
.iwe-sg .iwe-sg-row>.ic{flex:none;opacity:.55}
.iwe-sg .iwe-sg-row .main{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iwe-sg .iwe-sg-row .sub{flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--muted);font-size:12px}
.iwe-sg .iwe-sg-row kbd,.iwe-sg .iwe-sg-row .act{flex:none;margin-left:auto;padding:1px 6px;border-radius:4px;background:rgba(128,128,128,.14);color:var(--muted);font:11px/16px Roboto,Arial,sans-serif}
.iwe-sg .iwe-sg-row .act{opacity:0;transition:opacity .12s}
.iwe-sg .iwe-sg-row.hi .act{opacity:1}
.iwe-sg .iwe-sg-row .rm{appearance:none;flex:none;display:grid;place-items:center;width:24px;height:24px;margin-left:auto;padding:0;border:0;border-radius:6px;background:none;color:var(--muted);cursor:pointer;opacity:0;transition:opacity .12s,background .12s}
.iwe-sg .iwe-sg-row.hi .rm,.iwe-sg .iwe-sg-row:hover .rm{opacity:1}
.iwe-sg .iwe-sg-row .rm:hover{background:rgba(128,128,128,.18);color:var(--text)}
.iwe-sg .empty{padding:14px 12px;color:var(--muted);font-size:12.5px;line-height:1.6}
@media (hover:none){.iwe-sg .iwe-sg-row .rm{opacity:1}}

/* 顶栏筛选面板 */
.iwe-pop>.iwe-fp,.iwe-pop>.iwe-cp{flex:1 1 auto;min-height:0}
.iwe-fp{display:flex;flex-direction:column}
.iwe-fp header{flex:none;display:flex;align-items:center;gap:10px;padding:14px 12px 8px 16px}
.iwe-fp header h3{margin:0;font-size:15px;font-weight:600;line-height:1.2}
.iwe-fp header .scope{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border-radius:999px;background:rgba(128,128,128,.14);color:var(--muted);font-size:12px}
.iwe-fp header .x{appearance:none;margin-left:auto;display:grid;place-items:center;width:30px;height:30px;padding:0;border:0;border-radius:8px;background:none;color:var(--muted);cursor:pointer}
.iwe-fp header .x:hover{background:rgba(128,128,128,.14);color:var(--text)}
.iwe-fp .body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 16px 6px}
.iwe-fp footer{flex:none;display:flex;gap:8px;padding:12px 16px;border-top:1px solid rgba(128,128,128,.18)}
.iwe-fp footer .iwe-sx-btn{flex:1}
.iwe-fp footer .iwe-sx-btn.primary{flex:2}
.iwe-sx-sec{padding:12px 0}
.iwe-sx-sec+.iwe-sx-sec{border-top:1px solid rgba(128,128,128,.14)}
.iwe-sx-sec>.lb{display:flex;align-items:center;gap:6px;margin-bottom:8px;font-weight:600}
.iwe-sx-sec>.lb>.ic{opacity:.55}

/* chip 弹层 */
.iwe-cp{display:flex;flex-direction:column;max-width:400px}
.iwe-pop.sheet .iwe-cp{max-width:none}
.iwe-cp .head{flex:none;display:flex;align-items:center;gap:6px;padding:14px 12px 10px 16px;font-weight:600}
.iwe-cp .head>.ic{opacity:.55}
.iwe-cp .clr{appearance:none;margin-left:auto;padding:2px 8px;border:0;border-radius:6px;background:none;color:var(--muted);font:inherit;font-weight:400;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .15s}
.iwe-cp .clr.show{opacity:1;pointer-events:auto}
.iwe-cp .clr:hover{background:rgba(128,128,128,.14);color:var(--text)}
.iwe-cp .bd{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 16px 16px}
.iwe-cp .done{display:none}
.iwe-pop.sheet .iwe-cp .done{display:flex;flex:none;margin:0 16px 16px}

/* 按钮、药丸、开关 */
.iwe-sx-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 16px;border:0;border-radius:8px;background:var(--body-darker);color:var(--text);font:inherit;font-weight:500;cursor:pointer;transition:filter .15s,opacity .15s,transform .1s}
.iwe-sx-btn:hover:not(:disabled){filter:brightness(.95)}
body.dark .iwe-sx-btn:hover:not(:disabled){filter:brightness(1.2)}
.iwe-sx-btn:active:not(:disabled){transform:scale(.98)}
.iwe-sx-btn:disabled{opacity:.45;cursor:default}
.iwe-sx-btn.primary{background:var(--primary);color:#fff}
.iwe-sx-pills{display:flex;flex-wrap:wrap;gap:6px}
.iwe-sx-pill{appearance:none;display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:0;border-radius:6px;background:var(--body-darker);color:var(--text);font:inherit;white-space:nowrap;cursor:pointer;transition:background .15s,opacity .15s}
.iwe-sx-pill:hover:not(.on):not(:disabled){background:var(--body)}
body:not(.dark) .iwe-pop .iwe-sx-pill:hover:not(.on):not(:disabled){background:var(--body-dark)}
.iwe-sx-pill.on{background:var(--primary-dark);font-weight:600;cursor:default}
.iwe-sx-pill:disabled{opacity:.4;cursor:not-allowed}
.iwe-sx-hint{margin-top:6px;color:var(--muted);font-size:12px}
.iwe-sx-hint[hidden]{display:none}
.iwe-sx-cap{margin-bottom:6px;color:var(--muted);font-size:12px}
.iwe-sx-switch{appearance:none;display:flex;align-items:flex-start;gap:10px;width:100%;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.iwe-sx-switch .tg{flex:none;position:relative;width:34px;height:20px;margin-top:1px;border-radius:999px;background:var(--body-darker);transition:background .2s}
.iwe-sx-switch .tg::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .22s cubic-bezier(.34,1.4,.64,1)}
.iwe-sx-switch[aria-checked=true] .tg{background:var(--primary)}
.iwe-sx-switch[aria-checked=true] .tg::after{transform:translateX(14px)}
.iwe-sx-switch b{display:block;font-weight:600}
.iwe-sx-switch small{display:block;margin-top:2px;color:var(--muted);font-size:12px}

/* 折叠区（多个标签时的匹配方式、自定义日期） */
.iwe-sx-col{display:grid;grid-template-rows:0fr;opacity:0;margin-top:0;transition:grid-template-rows .26s cubic-bezier(.22,1,.36,1),opacity .2s,margin-top .26s}
.iwe-sx-col.open{grid-template-rows:1fr;opacity:1;margin-top:10px}
.iwe-sx-col>div{min-height:0;overflow:hidden}
.iwe-sx-dates{display:flex;align-items:center;gap:8px;padding:2px}
.iwe-sx-dates input{flex:1;min-width:0;height:34px;padding:0 10px;border:0;border-radius:8px;background:var(--body);box-shadow:inset 0 0 0 1px rgba(128,128,128,.3);color:var(--text);font:inherit;font-variant-numeric:tabular-nums;color-scheme:light}
body.dark .iwe-sx-dates input{color-scheme:dark}
.iwe-sx-dates input:focus{outline:0;box-shadow:inset 0 0 0 1.5px var(--primary)}
.iwe-sx-dates .dash{color:var(--muted)}

/* 带联想的多选框（标签、作者） */
.iwe-sx-box{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-height:38px;padding:4px 6px;border-radius:8px;background:var(--body);box-shadow:inset 0 0 0 1px rgba(128,128,128,.3);cursor:text;transition:box-shadow .15s}
.iwe-sx-box:focus-within{box-shadow:inset 0 0 0 1.5px var(--primary),0 0 0 3px var(--primary-faded)}
.iwe-sx-box input{flex:1 1 120px;min-width:80px;height:28px;padding:0 6px;border:0;background:transparent;color:var(--text);font:inherit;outline:0}
.iwe-sx-box input::placeholder{color:var(--muted)}
.iwe-sx-chip{display:inline-flex;align-items:center;gap:2px;max-width:100%;height:26px;padding:0 3px 0 10px;border-radius:6px;background:var(--primary-dark);color:var(--text);font-size:12.5px;font-weight:500;animation:iwe-sx-in .22s cubic-bezier(.34,1.56,.64,1)}
.iwe-sx-chip>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iwe-sx-chip>img{width:18px;height:18px;margin:0 2px 0 -6px;border-radius:50%;object-fit:cover}
.iwe-sx-chip.ex{background:transparent;box-shadow:inset 0 0 0 1px var(--error);color:var(--error)}
.iwe-sx-chip.ex>span{text-decoration:line-through}
.iwe-sx-chip.out{animation:iwe-sx-out .16s ease-in forwards}
.iwe-sx-chip button{appearance:none;display:grid;place-items:center;width:20px;height:20px;padding:0;border:0;border-radius:50%;background:none;color:inherit;opacity:.65;cursor:pointer;transition:opacity .15s,background .15s}
.iwe-sx-chip button:hover{opacity:1;background:rgba(128,128,128,.28)}
@keyframes iwe-sx-in{from{opacity:0;transform:scale(.8)}}
@keyframes iwe-sx-out{to{opacity:0;transform:scale(.8)}}
.iwe-sx-res{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s cubic-bezier(.22,1,.36,1)}
.iwe-sx-res.show{grid-template-rows:1fr}
.iwe-sx-res>div{min-height:0;overflow:hidden}
.iwe-sx-res .lst{margin-top:6px;max-height:232px;overflow-y:auto;overscroll-behavior:contain;padding:4px;border-radius:8px;background:var(--body);box-shadow:inset 0 0 0 1px rgba(128,128,128,.2)}
.iwe-sx-res .it{display:flex;align-items:center;gap:8px;min-height:34px;padding:4px 6px 4px 10px;border-radius:6px;cursor:pointer}
.iwe-sx-res .it.hi{background:rgba(128,128,128,.15)}
.iwe-sx-res .it>img{flex:none;width:22px;height:22px;border-radius:50%;object-fit:cover}
.iwe-sx-res .it .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.iwe-sx-res .it .id{flex:none;max-width:42%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--muted);font:11px ui-monospace,monospace}
.iwe-sx-res .it .ex{appearance:none;flex:none;height:24px;padding:0 8px;border:0;border-radius:6px;background:rgba(128,128,128,.16);color:var(--text);font:inherit;font-size:12px;cursor:pointer;opacity:0;transition:opacity .12s,color .12s}
.iwe-sx-res .it.hi .ex,.iwe-sx-res .it:hover .ex,.iwe-sx-res .it .ex:focus-visible{opacity:1}
.iwe-sx-res .it .ex:hover{color:var(--error)}
.iwe-sx-res .empty{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px;color:var(--muted);font-size:12px;text-align:center}
.iwe-sx-spin{flex:none;width:12px;height:12px;border-radius:50%;border:2px solid rgba(128,128,128,.3);border-top-color:var(--primary);animation:iwe-sx-spin .8s linear infinite}
@keyframes iwe-sx-spin{to{transform:rotate(360deg)}}
@media (hover:none){.iwe-sx-res .it .ex{opacity:1}}

/* ── 搜索页 ── */
.iwe-sp+form.searchForm{display:none!important}
.col-12:has(>.iwe-sp){margin-bottom:4px!important}
.col-12:has(>.iwe-sp[data-empty])~*,.container-fluid>.row:has(>.col-12>.iwe-sp[data-empty])~*{display:none!important}
.iwe-sp[data-empty] .iwe-sp-meta{display:none}
.col-12:has(>.iwe-sp)+.col-12>.row.mt-4{margin-top:0!important}
/* 结果卡片与视频 / 图片列表页同款：手机两列、平板三列、桌面四列（站点搜索页默认手机单列） */
.col-12:has(>.iwe-sp)+.col-12>.row>.col-12.col-sm-6.col-md-4.col-lg-3{flex:0 0 50%;max-width:50%;margin-top:16px}
@media (min-width:576px){.col-12:has(>.iwe-sp)+.col-12>.row>.col-12.col-sm-6.col-md-4.col-lg-3{flex-basis:33.3333%;max-width:33.3333%}}
@media (min-width:768px){.col-12:has(>.iwe-sp)+.col-12>.row>.col-12.col-sm-6.col-md-4.col-lg-3{flex-basis:25%;max-width:25%}}
.iwe-sp{color:var(--text);font:14px Roboto,Arial,sans-serif}
.iwe-sp *{box-sizing:border-box}
.iwe-sp-field{display:flex;align-items:center;height:52px;padding:0 6px 0 16px;border-radius:12px;background:var(--body-dark);box-shadow:inset 0 0 0 1px rgba(128,128,128,.16);transition:box-shadow .18s}
.iwe-sp-field:hover{box-shadow:inset 0 0 0 1px rgba(128,128,128,.3)}
.iwe-sp-field:focus-within,.iwe-sp-field.sg-open{box-shadow:inset 0 0 0 1.5px var(--primary),0 0 0 4px var(--primary-faded)}
.iwe-sp-field .lead{flex:none;display:grid;color:var(--muted)}
.iwe-sp-input{flex:1;min-width:0;height:100%;padding:0 10px;border:0;background:transparent;color:var(--text);font:17px Roboto,Arial,sans-serif;outline:0}
.iwe-sp-input::placeholder{color:var(--muted)}
.iwe-sp-go{appearance:none;flex:none;display:inline-flex;align-items:center;gap:6px;height:40px;margin-left:4px;padding:0 18px;border:0;border-radius:8px;background:var(--primary);color:#fff;font:600 14px Roboto,Arial,sans-serif;cursor:pointer;transition:filter .15s,transform .1s}
.iwe-sp-go:hover{filter:brightness(1.08)}
.iwe-sp-go:active{transform:scale(.97)}
.iwe-sp-go:focus-visible,.iwe-sp-tab:focus-visible,.iwe-sp-chip button:focus-visible,.iwe-sp-clearall:focus-visible{outline:2px solid var(--primary);outline-offset:2px}
.iwe-sp-tabs{position:relative;display:flex;gap:2px;margin-top:12px;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid rgba(128,128,128,.22)}
.iwe-sp-tabs::-webkit-scrollbar{display:none}
.iwe-sp-tab{appearance:none;flex:none;display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 12px;border:0;background:none;color:var(--muted);font:inherit;cursor:pointer;transition:color .15s}
.iwe-sp-tab:hover{color:var(--text)}
.iwe-sp-tab[aria-selected=true]{color:var(--text);font-weight:600}
.iwe-sp-tab>.ic{opacity:.75}
.iwe-sp-ink{position:absolute;left:0;bottom:0;height:2px;border-radius:2px;background:var(--primary);pointer-events:none}
.iwe-sp-ink.ready{transition:transform .3s cubic-bezier(.22,1,.36,1),width .3s cubic-bezier(.22,1,.36,1)}
.iwe-sp-bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:12px}
.iwe-sp-chips{display:flex;flex-wrap:wrap;align-items:center;row-gap:8px;flex:1 1 auto;min-width:0}
.iwe-sp-cw{flex:none;display:grid;grid-template-columns:1fr;margin-right:8px;transition:grid-template-columns .26s cubic-bezier(.22,1,.36,1),opacity .2s,margin-right .26s}
.iwe-sp-cw.gone{grid-template-columns:0fr;opacity:0;margin-right:0}
.iwe-sp-cw>.iwe-sp-chip{min-width:0;overflow:hidden}
.iwe-sp-chip{display:inline-flex;align-items:center;height:32px;border-radius:8px;background:var(--body-dark);white-space:nowrap;box-shadow:inset 0 0 0 1px rgba(128,128,128,.14);transition:background .15s,box-shadow .15s,opacity .15s}
.iwe-sp-chip:hover{background:var(--body-darker)}
.iwe-sp-chip button{appearance:none;display:inline-flex;align-items:center;height:100%;margin:0;border:0;background:none;color:var(--text);font:13px Roboto,Arial,sans-serif;cursor:pointer}
.iwe-sp-chip .main{gap:6px;padding:0 10px;border-radius:8px}
.iwe-sp-chip .main>.ic{flex:none;opacity:.6;transition:color .15s,opacity .15s}
.iwe-sp-chip .v{max-width:180px;overflow:hidden;text-overflow:ellipsis}
.iwe-sp-chip .cv{display:grid;opacity:.5;transition:transform .2s}
.iwe-sp-chip .main[aria-expanded=true] .cv{transform:rotate(180deg)}
.iwe-sp-chip .x{display:none;width:24px;padding:0;margin-left:-6px;justify-content:center;border-radius:0 8px 8px 0;opacity:.6}
.iwe-sp-chip .x:hover{opacity:1}
.iwe-sp-chip.on{background:var(--primary-faded);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--primary) 55%,transparent)}
.iwe-sp-chip.on .main>.ic{color:var(--primary);opacity:1}
.iwe-sp-chip.on .v{font-weight:600}
.iwe-sp-chip.on:not([data-f=exact]) .cv{display:none}
.iwe-sp-chip.on:not([data-f=exact]):not([data-f=sort]) .x{display:inline-flex}
.iwe-sp-chip.dim{opacity:.55}
.iwe-sp-clearall{appearance:none;flex:none;white-space:nowrap;display:inline-flex;align-items:center;gap:4px;height:32px;padding:0 8px;border:0;border-radius:8px;background:none;color:var(--muted);font:13px Roboto,Arial,sans-serif;cursor:pointer;opacity:0;transform:translateX(-6px);pointer-events:none;transition:opacity .2s,transform .26s cubic-bezier(.22,1,.36,1),background .15s,color .15s}
.iwe-sp-clearall.show{opacity:1;transform:none;pointer-events:auto}
.iwe-sp-clearall:hover{background:rgba(128,128,128,.14);color:var(--text)}
.iwe-sp-meta{display:flex;align-items:center;gap:12px;flex:none;margin-left:auto}
.iwe-sp-count{color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums;white-space:nowrap;transition:opacity .2s}
.iwe-sp-count.wait{opacity:.35}
.iwe-sp-pager:empty{display:none}
.iwe-sp-pager .iwe-pager-seg{display:inline-flex;width:auto}
.iwe-sp-pager .iwe-pager-seg button{flex:none;height:30px}
@media (max-width:600px){
  .iwe-sp-field{height:46px;padding-left:12px}
  .iwe-sp-input{font-size:16px}
  .iwe-sp-go{width:36px;height:36px;padding:0;justify-content:center}
  .iwe-sp-go span{display:none}
  .iwe-sp-tabs{margin:10px -15px 0;padding:0 9px}
  .iwe-sp-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -15px;padding:0 15px}
  .iwe-sp-chips::-webkit-scrollbar{display:none}
  .iwe-sp-meta{width:100%;justify-content:space-between;margin-left:0}
  .iwe-sp-pager .iwe-pager-seg span{display:none}
}
@media (prefers-reduced-motion:reduce){.header__search.iwe-hs,.iwe-pop,.iwe-pop-scrim,.iwe-sx-col,.iwe-sx-res,.iwe-sx-chip,.iwe-sp-cw,.iwe-sp-ink,.iwe-sp-clearall,.iwe-sx-badge,.iwe-sx-clear{transition:none!important;animation:none!important}}
`;

site.register('search', {
  css: CSS,
  scan(ctx) {
    if (ctx.path === '/search') mountHero(ctx);
    else hero = null; // 搜索页已经卸掉，节点随站点一起没了
    const form = document.querySelector('.header__search');
    if (form) {
      if (form.__iweSync) form.__iweSync(ctx); else mountHeader(form, ctx);
      // 搜索页自己有一整条搜索栏：顶栏那个收起来，免得两个框各写各的关键词（2026-11-25 用户提议）
      const away = !!(hero && hero.root.isConnected);
      if (form.classList.contains('iwe-hs-away') !== away) {
        if (away && form.contains(document.activeElement)) document.activeElement.blur();
        form.classList.toggle('iwe-hs-away', away);
        form.inert = away;
      }
    }
    if (pop.cur && !pop.cur.anchor.isConnected) pop.close(true);
  },
});

})();

// ── 92-pager.js ─────────────────────────────────────────────────
// 分页栏：把站点的分页栏换成「首页 / 上一页 / 页码 / 下一页 / 末页 / 跳页 / 第 X/Y 页」，
// 并提供「传统分页 / 瀑布流」两种模式（记在 store 'pagerMode'，切换不刷新页面）。
//
// 总页数从哪来：站点自己请求列表时，我们旁听响应（siteData.onApi）。响应里的 count 分两类：
// - 真实总数：/search（视频 15449 条、最后一页 482 正好 25 条，对得上）、/forum/<板块>（general 1325 条，
//   最后一页 41 有 13 条，对得上）。这类显示「第 X/Y 页」和末页按钮。
// - 哨兵：/videos、/images（含 tags=、user= 作者作品）。count 恒等于「page×limit + 本页条数 + 1」
//   （第 0 页 33、第 3 页 129），只说明后面还有没有，不是总数。这类只显示当前页、隐藏末页。
// 两类统一用「count > page×limit + 本页条数」判断还有没有下一页：哨兵正好多出 1，真实总数自然成立。
//
// 站点 URL 里的 page 从 0 开始（?page=2 是第 3 页）；界面上的页码一律从 1 开始。

// 给侧栏「最近」页复用的分页条（在本文件末尾赋值）；别的文件只通过它用分页条，不要再写第二份
let iwePagerKit = null;

(() => {

defineStrings(
  {
    pager_traditional: '传统分页',
    pager_waterfall: '瀑布流',
    pager_mode: '翻页方式',
    pager_prev: '上一页',
    pager_next: '下一页',
    pager_jump: '跳至页码',
    pager_go: '跳转',
    pager_pageN: '第 {n} 页',
    pager_loading: '加载中…',
    pager_noMore: '没有更多了',
    pager_failed: '加载失败，点击重试',
    pager_loaded: '已加载到第 {cur} 页',
    pager_loadedOf: '已加载到第 {cur}/{total} 页',
  },
  {
    pager_traditional: 'Pages',
    pager_waterfall: 'Infinite',
    pager_mode: 'Paging',
    pager_prev: 'Previous page',
    pager_next: 'Next page',
    pager_jump: 'Go to page',
    pager_go: 'Go',
    pager_pageN: 'Page {n}',
    pager_loading: 'Loading…',
    pager_noMore: 'No more items',
    pager_failed: 'Failed to load. Click to retry',
    pager_loaded: 'Loaded up to page {cur}',
    pager_loadedOf: 'Loaded up to page {cur} of {total}',
  },
  {
    pager_traditional: 'ページ分割',
    pager_waterfall: '無限スクロール',
    pager_mode: 'ページ送り',
    pager_prev: '前のページ',
    pager_next: '次のページ',
    pager_jump: 'ページへ移動',
    pager_go: '移動',
    pager_pageN: '{n} ページ目',
    pager_loading: '読み込み中…',
    pager_noMore: 'これ以上ありません',
    pager_failed: '読み込みに失敗しました。クリックで再試行',
    pager_loaded: '{cur} ページ目まで読み込み済み',
    pager_loadedOf: '{cur} / {total} ページ目まで読み込み済み',
  },
);

const SVG_NS = 'http://www.w3.org/2000/svg';
// 页码栏用的小图标（框架图标里没有合适的）：内联画
function svgIcon(d, size = 16) {
  const s = document.createElementNS(SVG_NS, 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', String(size)); s.setAttribute('height', String(size));
  s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2');
  s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
  const p = document.createElementNS(SVG_NS, 'path'); p.setAttribute('d', d); s.append(p);
  return s;
}
const D_LEFT = 'M15 6l-6 6 6 6', D_RIGHT = 'M9 6l6 6-6 6';
const D_PAGES = 'M4 7h16M4 12h16M4 17h16', D_FLOW = 'M12 4v13m0 0l-5-5m5 5l5-5M5 21h14';

const mode = () => (store.get('pagerMode', 'pages') === 'waterfall' ? 'waterfall' : 'pages');
const urlPage = () => Math.max(0, parseInt(new URLSearchParams(location.search).get('page') || '0', 10) || 0);
const locKey = () => location.pathname + location.search;
const items = (json) => (json && (Array.isArray(json.results) ? json.results : Array.isArray(json.threads) ? json.threads : null));

// ── 旁听列表响应 ─────────────────────────────────────────────────────
// 最近听到的列表响应（新的在前）。只留少量，按「是否对得上当前页面」挑
let heard = [];
function hear(url, json) {
  if (!json || typeof json.count !== 'number' || typeof json.limit !== 'number' || !items(json)) return;
  let u; try { u = new URL(url, location.href); } catch { return; }
  heard = [{ u, json, own: ownFetch.has(u.href) }, ...heard.filter((x) => x.u.href !== u.href)].slice(0, 30);
  site.schedule();
}
siteData.onApi(hear);
// 瀑布流自己发的请求也会被旁听到；记下来，免得被当成「页面当前列表」
const ownFetch = new Set();

/** 这条列表接口是不是当前页面的主列表（侧栏的「最新帖子」之类不算）。 */
function matchesPage(u) {
  const path = location.pathname, sp = new URLSearchParams(location.search), ap = u.searchParams;
  let m;
  if (path === '/videos' || path === '/images') { if (u.pathname !== path || ap.has('user')) return false; }
  else if (path === '/search') { if (u.pathname !== '/search' || (ap.get('type') || 'videos') !== (sp.get('type') || 'videos') || (ap.get('query') || '') !== (sp.get('query') || '')) return false; }
  else if ((m = path.match(/^\/subscriptions\/(videos|images|posts)$/))) { // 订阅页：接口是 /videos?subscribed=true（页面地址里没有这个参数），每页条数也是站点自己带的
    if (u.pathname !== '/' + m[1] || ap.get('subscribed') !== 'true') return false;
    for (const [k, v] of sp) if (k !== 'page' && ap.has(k) && ap.get(k) !== v) return false;
    return true;
  }
  else if ((m = path.match(/^\/forum\/([^/]+)$/))) { if (u.pathname !== '/forum/' + m[1]) return false; }
  else if ((m = path.match(/^\/forum\/([^/]+)\/([^/]+)(?:\/[^/]+)?$/))) { if (u.pathname !== '/forum/' + m[1] + '/' + m[2]) return false; } // 主题页地址末尾可能还有标题 slug，接口里没有
  else if ((m = path.match(/^\/dashboard\/(donations|transactions)$/))) { if (u.pathname !== '/user/' + m[1]) return false; }
  else if ((m = path.match(/^\/profile\/([^/]+)\/(videos|images|posts)$/))) {
    if (u.pathname !== '/' + m[2] || !ap.has('user')) return false;
    const who = siteData.user(decodeURIComponent(m[1]));
    if (who && who.id !== ap.get('user')) return false;
  } else if (u.pathname !== path) return false;
  // 页面上有、接口上也有的参数（sort、tags、date…）必须一致：用户刚换了排序时别拿旧排序的数据
  for (const [k, v] of sp) if (k !== 'page' && ap.has(k) && ap.get(k) !== v) return false;
  // 页面没带 limit 而接口带了，多半是侧栏的小列表
  if (ap.has('limit') && !sp.has('limit')) return false;
  return true;
}
const SENTINEL_PATHS = ['/videos', '/images'];

/** 当前页面的分页信息：{ cur(1 起), total|null, hasNext|null, api(URL)|null } */
function info() {
  const page = urlPage();
  const cand = heard.filter((x) => !x.own && matchesPage(x.u));
  const exact = cand.find((x) => (parseInt(x.u.searchParams.get('page') || '0', 10) || 0) === page);
  const any = exact || cand[0];
  const res = { cur: page + 1, total: null, hasNext: null, api: any ? any.u : null };
  if (!any) return res;
  const { count, limit } = any.json;
  if (!SENTINEL_PATHS.includes(any.u.pathname) && limit > 0) res.total = Math.max(1, Math.ceil(count / limit));
  if (exact) res.hasNext = count > page * limit + items(exact.json).length;
  else if (res.total) res.hasNext = page + 1 < res.total;
  return res;
}

function goTo(n) {
  const sp = new URLSearchParams(location.search);
  sp.set('page', String(Math.max(0, n - 1)));
  history.pushState({}, '', location.pathname + '?' + sp.toString());
  dispatchEvent(new PopStateEvent('popstate'));
  scrollListTop(); // 作者页回到头部下面，其余页面回到顶端
}

// ── 分页条（传统分页 / 瀑布流状态行）──────────────────────────────────
// 这一块不依赖具体页面，侧栏「最近」页也用（见文件末尾的 iwePagerKit），不要在别处再写一份。
const SLOT = 36; // 一个页码按钮 32 + 间隙 4
const GAP = null;

/**
 * 页码列表：数字或 GAP（省略号）。slots 是放得下的格子数（含首页、末页、省略号）。
 * 总页数已知：首页 + 末页 + 当前页前后各 sib 个，省略处补 GAP，总格数恒定，翻页时按钮不乱跳。
 * 总页数未知（只知道还有没有下一页）：首页 + 当前页前后 + 一个「后面还有」的省略号。
 */
function pageItems(cur, total, hasNext, slots) {
  if (slots < 5) return [cur]; // 窄到放不下首/末页：只留当前页，靠上一页/下一页翻
  const sib = Math.floor((slots - 5) / 2);
  if (!total) {
    const lo = Math.max(1, cur - sib), hi = cur + (hasNext ? 1 : 0);
    const out = [];
    if (lo > 1) { out.push(1); if (lo > 2) out.push(lo === 3 ? 2 : GAP); }
    for (let i = lo; i <= hi; i++) out.push(i);
    if (hasNext) out.push(GAP);
    return out;
  }
  if (total <= slots) return Array.from({ length: total }, (_, i) => i + 1);
  const start = Math.max(Math.min(cur - sib, total - 2 * sib - 2), 3);
  const end = Math.min(Math.max(cur + sib, 2 * sib + 3), total - 2);
  const out = [1];
  out.push(start > 3 ? GAP : 2);
  for (let i = start; i <= end; i++) out.push(i);
  out.push(end < total - 2 ? GAP : total - 1);
  out.push(total);
  return out;
}

// 当前页高亮色：取站点自己的强调色（侧栏当前项 / 主按钮），随站点明暗走；取不到用框架的蓝
function modeSwitch() {
  const m = mode();
  const opt = (v, d, label) => h('button' + (m === v ? '.on' : ''), { type: 'button', title: label, 'aria-pressed': String(m === v), onclick: () => kit.setMode(v) }, svgIcon(d, 14), h('span', label));
  return h('div.iwe-pager-seg', { role: 'group' }, opt('pages', D_PAGES, t('pager_traditional')), opt('waterfall', D_FLOW, t('pager_waterfall')));
}

/** 按条的实际宽度定版式：宽度够用才带文字、跳页；页码格子数跟着剩余宽度走，永远一行放得下。 */
function layoutOf(bar, withSeg) {
  const W = bar.clientWidth || (bar.parentElement && bar.parentElement.clientWidth) || 800;
  const roomy = W >= 640, jump = W >= 440;
  const fixed = (withSeg ? (roomy ? 170 : 66) : 0) + (jump ? 120 : 0) + 12 * ((withSeg ? 1 : 0) + (jump ? 1 : 0)) + 2 * SLOT;
  return { roomy, jump, slots: Math.max(1, Math.min(9, Math.floor((W - fixed) / SLOT))) };
}

/**
 * 画传统分页条。o = { cur(1 起), total|null, hasNext|null, go(n), canWaterfall, counter? }
 * 条的宽度变了（窗口缩放、侧栏展开）会自己按新宽度重画。
 */
function fillBar(bar, o) {
  const { cur, total, hasNext, go, canWaterfall } = o;
  bar.__iweFill = o;
  const lay = layoutOf(bar, canWaterfall);
  bar.__iweKey = lay.roomy + '|' + lay.jump + '|' + lay.slots;
  bar.classList.remove('wf'); bar.classList.toggle('compact', !lay.roomy);
  const noNext = hasNext === false || (total != null && cur >= total);
  // counter：窄到放不下跳页框时（手机上的评论分页），页码换成「2 / 9」，两侧照常前后翻
  const nums = o.counter && !lay.jump && total ? [h('span.iwe-pager-count', { 'aria-current': 'page' }, `${cur} / ${total}`)] : pageItems(cur, total, hasNext, lay.slots).map((n) => (n == null ? h('span.iwe-pager-gap', '…')
    : h('button.iwe-pager-btn' + (n === cur ? '.on' : ''), { type: 'button', title: t('pager_pageN', { n }), 'aria-current': n === cur ? 'page' : null, disabled: n === cur, onclick: () => go(n) }, String(n))));
  const arrow = (label, d, target, disabled) => h('button.iwe-pager-btn.nav', { type: 'button', title: label, 'aria-label': label, disabled, onclick: () => go(target) }, svgIcon(d));
  let jump = null;
  if (lay.jump) {
    const input = h('input', { type: 'number', min: 1, max: total || null, placeholder: String(cur), 'aria-label': t('pager_jump'), title: t('pager_jump'),
      onkeydown: (e) => { if (e.key === 'Enter') submit(); } });
    const submit = () => {
      const n = parseInt(input.value, 10);
      if (n >= 1) go(total ? Math.min(n, total) : n);
    };
    jump = h('div.iwe-pager-jump', input, h('button.iwe-pager-btn.nav', { type: 'button', title: t('pager_go'), 'aria-label': t('pager_go'), onclick: submit }, svgIcon(D_RIGHT)));
  }
  bar.replaceChildren(...[
    canWaterfall ? modeSwitch() : null,
    h('div.iwe-pager-main', arrow(t('pager_prev'), D_LEFT, cur - 1, cur <= 1), ...nums, arrow(t('pager_next'), D_RIGHT, cur + 1, noNext)),
    jump,
  ].filter(Boolean));
  if (!bar.__iweRO && typeof ResizeObserver === 'function') {
    bar.__iweRO = new ResizeObserver(() => {
      if (!bar.isConnected || !bar.__iweFill || bar.classList.contains('wf')) return;
      const l = layoutOf(bar, bar.__iweFill.canWaterfall);
      if (l.roomy + '|' + l.jump + '|' + l.slots !== bar.__iweKey) fillBar(bar, bar.__iweFill);
    });
    bar.__iweRO.observe(bar);
  }
}

/** 瀑布流状态行：o = { loading, failed, done, text, retry }。 */
function fillMore(bar, o) {
  bar.__iweFill = null; bar.classList.add('wf');
  bar.replaceChildren(h('button.iwe-pager-more' + (o.failed ? '.fail' : ''), { type: 'button', disabled: !o.failed, onclick: o.retry },
    o.loading ? h('span.iwe-pager-spin') : null, o.text));
}

// ── 瀑布流 ───────────────────────────────────────────────────────────
// 追加的卡片是我们克隆出来的节点：站点重新渲染列表（换排序、翻页）时整体清掉、页码重置
const wf = { key: null, next: 0, loading: false, done: false, failed: false, total: null, cards: [], io: null };

function canWaterfall() {
  const p = location.pathname;
  if (p === '/videos' || p === '/images' || /^\/subscriptions\/(videos|images)$/.test(p)) return true;
  if (/^\/profile\/[^/]+\/(videos|images)\/?$/.test(p)) return true; // 作者页的视频 / 图片页
  if (p === '/search') return ['videos', 'images'].includes(new URLSearchParams(location.search).get('type') || 'videos');
  return false;
}

function resetWaterfall() {
  for (const c of wf.cards) c.remove();
  wf.cards = []; wf.key = null; wf.loading = false; wf.done = false; wf.failed = false; wf.total = null;
}

/** 主列表容器：分页栏往上找，前一个兄弟里放着卡片的那一层。 */
function listOf(pager) {
  let a = pager;
  for (let i = 0; i < 5 && a; i++, a = a.parentElement) {
    const prev = a.previousElementSibling;
    const teaser = prev && prev.querySelector('.videoTeaser, .imageTeaser');
    if (teaser) return teaser.parentElement.parentElement;
  }
  return null;
}

async function loadMore(bar) {
  if (wf.loading || wf.done) return;
  const inf = info();
  if (!inf.api) return;
  if (wf.key !== locKey()) { resetWaterfall(); wf.key = locKey(); wf.next = urlPage() + 1; }
  if (inf.hasNext === false && wf.next === urlPage() + 1) { wf.done = true; paint(bar); return; }
  wf.loading = true; wf.failed = false; paint(bar);
  const key = wf.key;
  const u = new URL(inf.api.href);
  u.searchParams.set('page', String(wf.next));
  ownFetch.add(u.href);
  try {
    const json = await api.call(u.pathname + u.search, { auth: 'auto' });
    if (wf.key !== key) return; // 等待期间列表已经换了
    const list = listOf(bar.__iweAnchor);
    const rows = items(json) || [];
    if (list) for (const it of rows) { const c = buildCard(list, it); if (c) { list.append(c); wf.cards.push(c); } }
    if (!SENTINEL_PATHS.includes(u.pathname) && json.limit > 0) wf.total = Math.ceil(json.count / json.limit);
    wf.done = !rows.length || !(json.count > wf.next * json.limit + rows.length);
    wf.next++;
  } catch (e) {
    console.error('[iwe] pager', e);
    if (wf.key === key) wf.failed = true;
  } finally {
    if (wf.key === key) wf.loading = false;
    paint(bar);
    // 一屏没填满时哨兵还在视口里，观察器不会再触发：主动再拉一页
    if (wf.key === key && !wf.done && !wf.failed) requestAnimationFrame(() => {
      const r = bar.getBoundingClientRect();
      if (r.top < innerHeight + 600 && bar.isConnected) loadMore(bar);
    });
  }
}

function paint(bar) {
  if (bar.__iweMode !== 'waterfall') return;
  const loaded = wf.key === locKey() ? wf.next : urlPage() + 1;
  const text = wf.failed ? t('pager_failed') : wf.loading ? t('pager_loading') : wf.done ? t('pager_noMore')
    : wf.total ? t('pager_loadedOf', { cur: loaded, total: wf.total }) : t('pager_loaded', { cur: loaded });
  fillMore(bar, { loading: wf.loading, failed: wf.failed, text, retry: () => loadMore(bar) });
}

function renderWaterfall(bar) {
  paint(bar);
  if (wf.io) wf.io.disconnect();
  wf.io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) loadMore(bar); }, { rootMargin: '600px 0px' });
  wf.io.observe(bar);
}

// ── 克隆卡片 ─────────────────────────────────────────────────────────
const fmtNum = (n) => {
  n = +n || 0;
  if (n < 1000) return String(n);
  if (n < 1e6) return (n / 1e3).toFixed(1) + 'K';
  return (n / 1e6).toFixed(1) + 'M';
};
const fmtDur = (s) => {
  s = Math.round(+s || 0);
  const hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = String(s % 60).padStart(2, '0');
  return hh ? `${hh}:${String(mm).padStart(2, '0')}:${ss}` : `${mm}:${ss}`;
};
// 与站点卡片一致：30 天内显示「N 天前」之类的相对时间，更早的显示本地日期 YYYY-MM-DD
function fmtAgo(iso) {
  const t0 = new Date(iso);
  const d = (Date.now() - t0.getTime()) / 1000;
  if (!isFinite(d)) return '';
  if (d >= 30 * 86400) return `${t0.getFullYear()}-${String(t0.getMonth() + 1).padStart(2, '0')}-${String(t0.getDate()).padStart(2, '0')}`;
  let rtf;
  try { rtf = new Intl.RelativeTimeFormat(uiLocale(), { numeric: 'always' }); } catch { rtf = new Intl.RelativeTimeFormat('en'); }
  for (const [u, sec] of [['day', 86400], ['hour', 3600], ['minute', 60]]) if (d >= sec) return rtf.format(-Math.floor(d / sec), u);
  return rtf.format(-Math.max(1, Math.floor(d)), 'second');
}
// 站点只给 R-18 打角标，全年龄的不显示
const ratingText = (r) => (r === 'ecchi' ? 'R-18' : '');

/** 只替换元素里的文字节点（保留里面的图标）。 */
function setText(el, text, before) {
  if (!el) return;
  [...el.childNodes].filter((n) => n.nodeType === 3).forEach((n) => n.remove());
  before ? el.prepend(text + ' ') : el.append(' ' + text);
}

// 站点的缩略图一律是「原文件名换成 .jpg」
const jpgOf = (kind, f) => `//i.iwara.tv/image/${kind}/${f.id}/${String(f.name || f.id).replace(/\.[^.]+$/, '')}.jpg`;
function thumbOf(it, isImage) {
  if (isImage) return it.thumbnail && it.thumbnail.id ? jpgOf('thumbnail', it.thumbnail) : '';
  if (it.customThumbnail && it.customThumbnail.id) return jpgOf('thumbnail', it.customThumbnail);
  if (it.file && it.file.id) return `//i.iwara.tv/image/thumbnail/${it.file.id}/thumbnail-${String(it.thumbnail || 0).padStart(2, '0')}.jpg`;
  if (it.embedUrl) { const m = it.embedUrl.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/); if (m) return `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`; }
  return '';
}

/** 头像 / 用户名上的身份修饰类（--premium、--moderator…）：先去掉模板作者的，再按这一条的作者补上。 */
function badge(el, base, u) {
  for (const c of [...el.classList]) if (c.startsWith(base + '--')) el.classList.remove(c);
  if (u.premium) el.classList.add(base + '--premium');
  if (u.role && u.role !== 'user') el.classList.add(base + '--' + u.role);
}

function buildCard(list, it) {
  const isImage = !!list.querySelector('.imageTeaser');
  const T = isImage ? 'imageTeaser' : 'videoTeaser';
  // 克隆一张站点自己渲染的卡片做模板（选带齐了这一条需要的角标的那张）
  const own = [...list.children].filter((c) => !c.hasAttribute('data-iwe-pager-card') && c.querySelector('.' + T));
  if (!own.length) return null;
  const wantDur = !isImage && !!(it.file && it.file.duration);
  const wantGallery = isImage && it.numImages > 1;
  // 私有视频的卡片结构不一样（缩略图上是「私有视频」遮罩、标题前多一把锁），只能拿同类卡片当模板
  const wantPriv = !!it.private;
  const score = (c) => (!!c.querySelector('.duration') === wantDur) + (!!c.querySelector('.gallery') === wantGallery) + (!!c.querySelector('.hidden') === wantPriv) * 4;
  const tpl = own.reduce((best, c) => (score(c) > score(best) ? c : best), own[0]);
  const card = tpl.cloneNode(true);
  card.setAttribute('data-iwe-pager-card', '');
  // 别的增强功能在模板上留下的标记与节点不能带过来，否则它们会以为这张卡已经处理过：
  // 我们自己插的节点（类名全是 iwe-*）整个删掉；站点自己的节点上被加了 iwe-* 类的，只摘掉这些类、节点留着。
  // （以前一律整个删：预览浮窗给站点的底部行 .videoTeaser__bottom 加了 iwe-pv-host，结果翻页后的卡片连头像、作者名一起没了）
  for (const e of card.querySelectorAll('[class^="iwe-"],[class*=" iwe-"]')) {
    if (!card.contains(e)) continue; // 外层已整个删掉（克隆件不在文档里，不能用 isConnected 判断）
    const mine = [...e.classList].filter((c) => c.startsWith('iwe-'));
    if (mine.length === e.classList.length) e.remove(); else e.classList.remove(...mine);
  }
  for (const c of [...card.classList]) if (c.startsWith('iwe-')) card.classList.remove(c);
  for (const e of [card, ...card.querySelectorAll('*')]) for (const a of [...e.attributes]) if (a.name.startsWith('data-iwe-') && a.name !== 'data-iwe-pager-card') e.removeAttribute(a.name);

  const href = `/${isImage ? 'image' : 'video'}/${it.id}${it.slug ? '/' + it.slug : ''}`;
  const thumbA = card.querySelector(`.${T}__thumbnail`);
  if (thumbA) {
    thumbA.setAttribute('href', href);
    // 缩略图换一只新的 <img>：在克隆来的那只上改 src，浏览器会一直显示模板（上一页）的图，直到新图下载完。
    // 新图按模板图的宽高比先占住位置（没加载的 <img> 高度是 0，卡片会塌），缩略图位置先显示占位，加载完淡入
    const old = thumbA.querySelector('img');
    if (old) {
      const src0 = tpl.querySelector(`.${T}__thumbnail img`);
      const ratio = src0 && src0.naturalWidth && src0.naturalHeight ? src0.naturalWidth / src0.naturalHeight : null;
      const img = old.cloneNode(false);
      img.removeAttribute('src'); img.removeAttribute('srcset');
      if (ratio) img.style.aspectRatio = String(ratio);
      thumbA.classList.add('iwe-pager-thumb');
      const done = () => { img.style.removeProperty('aspect-ratio'); thumbA.classList.add('iwe-pager-thumb-in'); };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
      img.setAttribute('src', thumbOf(it, isImage));
      old.replaceWith(img);
      if (img.complete && img.naturalWidth) done(); // 缓存里已经有：不闪占位
    }
    setText(thumbA.querySelector('.views .text'), fmtNum(it.numViews));
    setText(thumbA.querySelector('.likes .text'), fmtNum(it.numLikes));
    const dur = thumbA.querySelector('.duration');
    if (dur) wantDur ? setText(dur.querySelector('.text'), fmtDur(it.file.duration)) : dur.remove();
    const rt = thumbA.querySelector('.rating .text');
    if (rt) { const r = ratingText(it.rating); r ? (rt.textContent = r) : rt.closest('.rating').remove(); }
    const gal = thumbA.querySelector('.gallery');
    if (gal) wantGallery ? setText(gal.querySelector('.text'), String(it.numImages), true) : gal.remove();
  }
  const title = card.querySelector(`.${T}__title`);
  if (title) {
    title.setAttribute('href', href); title.setAttribute('title', it.title || '');
    const tx = title.querySelector('.text');
    if (tx) { [...tx.childNodes].filter((n) => n.nodeType === 3).forEach((n) => n.remove()); tx.append(it.title || ''); } else title.textContent = it.title || '';
  }
  const u = it.user || {};
  const prof = `/profile/${u.username || ''}`;
  const av = card.querySelector('a.avatar');
  if (av) {
    av.setAttribute('href', prof);
    const img = av.querySelector('img');
    if (img) img.setAttribute('src', u.avatar && u.avatar.id ? jpgOf('avatar', u.avatar) : '/images/default-avatar.jpg');
    badge(av, 'avatar', u);
  }
  const un = card.querySelector('a.username');
  if (un) { badge(un, 'username', u); un.setAttribute('href', prof); un.setAttribute('title', u.name || ''); const tx = un.querySelector('.text'); (tx || un).textContent = u.name || ''; }
  const when = card.querySelector('.byline > .text:not(a)');
  if (when) when.textContent = fmtAgo(it.createdAt);
  return card;
}

// 克隆卡片没有站点的点击处理：站内链接交给站点路由，不整页刷新
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest('[data-iwe-pager-card] a[href^="/"]');
  if (!a) return;
  e.preventDefault();
  history.pushState({}, '', a.getAttribute('href'));
  dispatchEvent(new PopStateEvent('popstate'));
  scrollTo({ top: 0 });
}, true);

// ── 翻页方式开关放进侧边的筛选 / 菜单面板（桌面是右栏，手机是「过滤器」浮窗）──
// 有这样的面板就放进去，列表上方 / 分页条里不再放；没有面板的页面（论坛、作者页帖子…）仍用分页条里的开关。
const sideHosts = () => {
  const out = [];
  // 搜索页没有右栏：91-search.js 在筛选条右侧留了一个位置，开关放那里
  const slot = document.querySelector('.iwe-sp-pager');
  if (slot) return [{ el: slot, kind: 'slot' }];
  const modal = document.querySelector('.modal .modal__content__inner');
  if (modal) out.push({ el: modal, kind: 'modal' });
  const sub = document.querySelector('.page-subscriptions__menu');
  const subBlock = sub && sub.closest('.block');
  if (subBlock) out.push({ el: subBlock, kind: 'after' });
  // 作者页：右栏整栏已经钉住（99-profile.js），开关单独一张卡，贴在「筛选」卡下面，不再另外钉
  const pfFilter = document.querySelector('.iwe-pf-side > [data-iwe-subfilter="filter"]');
  if (pfFilter) out.push({ el: pfFilter, kind: 'next' });
  const col = document.querySelector('.iwe-filter-sticky') || (document.querySelector('.page .sortFilter') && document.querySelector('.page .sortFilter').closest('.col-lg-3 > .row'));
  if (col) out.push({ el: col, kind: 'col' });
  return out;
};
function placeSide() {
  const hosts = sideHosts();
  for (const { el, kind } of hosts) {
    if (kind === 'slot') {
      if (!el.querySelector('[data-iwe-pager-side]')) el.append(h('div.iwe-pager-side.slot', { 'data-iwe-pager-side': '', title: t('pager_mode') }, modeSwitch()));
      continue;
    }
    if (kind === 'next') {
      const n = el.nextElementSibling;
      if (!(n && n.hasAttribute('data-iwe-pager-side'))) el.after(h('div.block.block--padding.block--margin.iwe-pager-side', { 'data-iwe-pager-side': '' }, h('div.block__content', h('div.text.mb-2.text--bold', t('pager_mode')), modeSwitch())));
      continue;
    }
    if (kind === 'after') {
      // 订阅页：开关单独成一张卡，贴在菜单卡下面，跟着一起钉住（top = 菜单卡的 top + 高度 + 间距）
      let n = el.nextElementSibling;
      if (!(n && n.hasAttribute('data-iwe-pager-side'))) {
        n = h('div.block.block--padding.block--margin.iwe-pager-side.iwe-pager-after', { 'data-iwe-pager-side': '' }, h('div.block__content', h('div.text.mb-2.text--bold', t('pager_mode')), modeSwitch()));
        el.after(n);
      }
      n.style.setProperty('--iwe-after-top', `${80 + el.offsetHeight + 16}px`);
      continue;
    }
    if (el.querySelector(':scope > [data-iwe-pager-side], :scope > * > [data-iwe-pager-side]')) continue;
    const head = h('div.text.mb-2.text--bold', t('pager_mode'));
    const node = kind === 'col'
      ? h('div.block.block--padding.block--margin.iwe-pager-side', { 'data-iwe-pager-side': '' }, h('div.block__content', head, modeSwitch()))
      : h('div.iwe-pager-side.' + kind + (kind === 'modal' ? '.mt-4' : ''), { 'data-iwe-pager-side': '' }, head, modeSwitch());
    // 右栏里放在「排列方式」后面（标签区很长，放最后要在栏里滑到底才看得到）；其余追加到末尾
    if ((kind === 'col' || kind === 'modal') && el.firstElementChild) el.firstElementChild.after(node); else el.append(node);
  }
  return hosts.length > 0;
}

// ── 模式切换与扫描 ───────────────────────────────────────────────────
function onModeChange() {
  resetWaterfall();
  if (wf.io) { wf.io.disconnect(); wf.io = null; }
  for (const bar of document.querySelectorAll('.iwe-pager[data-iwe-pager-bar]')) bar.__iweSig = null;
  document.querySelectorAll('.iwe-pager-top[data-iwe-pager-top], [data-iwe-pager-side]').forEach((e) => e.remove());
  site.schedule();
}

// 分页条给别的功能复用（侧栏的「最近」页）：模式、切换钮、条的画法只此一份
const modeListeners = new Set();
const kit = {
  items,
  buildCard,
  // 卡片上用的格式化 / 地址小工具（卡片预览弹窗复用，别再写第二份）
  fmt: { num: fmtNum, dur: fmtDur, ago: fmtAgo, thumbOf, jpgOf, setText },
  mode,
  modeSwitch,
  fillBar,
  fillMore,
  setMode(m) { store.set('pagerMode', m); onModeChange(); for (const fn of modeListeners) { try { fn(m); } catch (e) { console.error('[iwe] pager', e); } } },
  onMode(fn) { modeListeners.add(fn); return () => modeListeners.delete(fn); },
};
iwePagerKit = kit;

addEventListener('resize', () => site.schedule());

/**
 * 接管范围（只换这一种分页栏）：主内容区里、由地址栏 ?page= 驱动的整页列表。
 * 路由白名单（都是站点用 useFilters 把页码放进地址栏 ?page= 的列表）：/videos /images /search /subscriptions[/类型]
 *   /forum/<板块> /forum/<板块>/<主题> /favorites/<类型> /profile/<人>/videos|images|posts /dashboard/donations|transactions。
 * 瀑布流只支持视频 / 图库（见 canWaterfall）；其余路由只换成统一的传统分页栏。
 * 其余页面上出现的 .pagination 一律保持站点原样，包括：
 *  - 视频 / 图库详情页右侧的「点赞」小列表（.pagination--compact，只有 240px 宽，页码是组件内部状态，改地址栏没用）；
 *  - 详情页、个人主页、帖子页的评论分页（同样是组件内部状态）；
 *  - 弹窗、侧栏里的分页。
 */
const LIST_ROUTE = new RegExp([
  '^/(videos|images|search|subscriptions)/?$',
  '^/subscriptions/[^/]+/?$',            // 订阅（按类型分的）
  '^/forum/[^/]+/?$',                    // 论坛板块（主题列表）
  '^/forum/[^/]+/[^/]+(/[^/]+)?/?$',     // 论坛主题里的帖子（?page=N 驱动；站点用同一个 useFilters）。地址可带末尾的标题 slug：/forum/<板块>/<id>/<slug>
  '^/favorites/[^/]+/?$',                // 最爱
  '^/profile/[^/]+/(videos|images|posts)/?$',
  '^/dashboard/(donations|transactions)/?$',
].join('|'));
function takesOver(pg) {
  return LIST_ROUTE.test(location.pathname)
    && !pg.classList.contains('pagination--compact')
    && !!pg.closest('section.content')
    && !pg.closest('.likesList, .comments, [role="dialog"], .modal, .menu');
}

site.register('pager', {
  css: `
.iwe-pager-hidden{display:none!important}
/* .iwe-pager 是 display:flex，会盖掉 hidden 属性（只有一页时本该藏起来的分页条照样摆着） */
.iwe-pager[hidden]{display:none!important}
.iwe-pager-count{min-width:72px;padding:0 8px;text-align:center;font-variant-numeric:tabular-nums;color:var(--fg)}
/* 翻页克隆出来的卡片：缩略图加载前是带微光的占位，加载完淡入 */
.iwe-pager-thumb{background:rgba(127,127,127,.16) linear-gradient(100deg,transparent 30%,rgba(255,255,255,.28) 50%,transparent 70%) 0 0/200% 100% no-repeat;animation:iwe-pager-shine 1.2s linear infinite}
body.dark .iwe-pager-thumb{background-image:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.06) 50%,transparent 70%)}
.iwe-pager-thumb>img{opacity:0;transition:opacity .25s ease}
.iwe-pager-thumb.iwe-pager-thumb-in{background:none;animation:none}
.iwe-pager-thumb.iwe-pager-thumb-in>img{opacity:1}
@keyframes iwe-pager-shine{from{background-position:150% 0}to{background-position:-50% 0}}
@media (prefers-reduced-motion:reduce){.iwe-pager-thumb{animation:none}.iwe-pager-thumb>img{transition:none}}
.iwe-pager{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:nowrap;width:100%;min-width:0;margin:20px 0;color:var(--fg);font:14px/1 Roboto,Arial,sans-serif}
.iwe-pager.wf{justify-content:center}
.iwe-pager button,.iwe-pager input,.iwe-pager-top button{appearance:none;font:inherit;margin:0;box-sizing:border-box}
.iwe-pager-main{display:flex;flex:1 1 auto;min-width:0;align-items:center;justify-content:center;gap:4px}
.iwe-pager-btn{display:inline-grid;place-items:center;flex:none;min-width:32px;height:32px;padding:0 8px;border:0;border-radius:5px;background:rgba(128,128,128,.14);color:var(--fg);cursor:pointer;font-variant-numeric:tabular-nums;transition:background .15s var(--ease)}
.iwe-pager-btn.nav{padding:0;width:32px}
.iwe-pager-btn:hover:not(:disabled){background:rgba(128,128,128,.28)}
.iwe-pager-btn:disabled{opacity:.35;cursor:default}
.iwe-pager-btn.on,.iwe-pager-btn.on:hover:not(:disabled){background:var(--primary,#1abc9c);color:#fff;font-weight:600;opacity:1}
.iwe-pager-btn:focus-visible,.iwe-pager-seg button:focus-visible,.iwe-pager-more:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:2px}
.iwe-pager-gap{flex:none;width:20px;text-align:center;color:var(--fg3)}
.iwe-pager-jump{display:flex;flex:none;align-items:center;gap:4px}
.iwe-pager-jump input{width:56px;height:32px;padding:0 4px;border:0;border-radius:5px;background:transparent;box-shadow:inset 0 0 0 1px rgba(128,128,128,.4);color:inherit;text-align:center;outline:0;-moz-appearance:textfield;transition:box-shadow .15s var(--ease)}
.iwe-pager-jump input::placeholder{color:var(--fg3)}
.iwe-pager-jump input::-webkit-inner-spin-button,.iwe-pager-jump input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.iwe-pager-jump input:focus{box-shadow:inset 0 0 0 1.5px var(--primary,#1abc9c)}
.iwe-pager-seg{display:inline-flex;flex:none;padding:2px;gap:2px;border-radius:7px;background:rgba(128,128,128,.14)}
.iwe-pager-seg button{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:0;border-radius:5px;background:transparent;color:var(--fg2);cursor:pointer;white-space:nowrap;font-size:13px;line-height:1;transition:background .15s var(--ease),color .15s var(--ease)}
.iwe-pager-seg button:hover:not(.on){color:var(--fg)}
.iwe-pager-seg button.on{background:var(--card);color:var(--fg);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.2)}
.iwe-pager-seg svg{flex:none}
.iwe-pager.compact .iwe-pager-seg button{padding:0 8px}
.iwe-pager.compact .iwe-pager-seg span{display:none}
.iwe-pager-side.block{width:100%;flex:0 0 100%}
.iwe-pager-side .iwe-pager-seg{display:flex;width:100%}
.iwe-pager-side .iwe-pager-seg button{flex:1;justify-content:center;height:34px}
@media (min-width:992px){.iwe-pager-after{position:sticky;top:var(--iwe-after-top,180px);z-index:2}}
.iwe-pager-top{display:flex;justify-content:flex-end;width:100%;margin:0 0 12px}
.iwe-pager-more{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 16px;border:0;background:transparent;color:var(--fg3);font-size:13px}
.iwe-pager-more.fail{color:var(--red);cursor:pointer;border-radius:5px;background:rgba(128,128,128,.14)}
.iwe-pager-spin{width:14px;height:14px;border-radius:50%;border:2px solid rgba(128,128,128,.35);border-top-color:var(--fg2);animation:iwe-pager-spin .8s linear infinite}
@keyframes iwe-pager-spin{to{transform:rotate(360deg)}}
`,
  scan() {
    // 站点重渲染换掉了原分页栏、或这一条已不在接管范围：留下的我们的栏跟着摘掉，原栏还给站点
    for (const bar of document.querySelectorAll('.iwe-pager[data-iwe-pager-bar]')) {
      const a = bar.__iweAnchor;
      if (!a || !a.isConnected || bar.previousElementSibling !== a || !takesOver(a)) { if (a && a.isConnected && !takesOver(a)) a.classList.remove('iwe-pager-hidden'); bar.remove(); }
    }
    if (wf.key && wf.key !== locKey()) resetWaterfall();
    const m = canWaterfall() ? mode() : 'pages';
    const side = canWaterfall() && placeSide(); // 开关在侧边面板里：分页条 / 列表上方不再放
    if (!side) document.querySelectorAll('[data-iwe-pager-side]').forEach((e) => e.remove());
    const inf = info();
    let any = false;
    for (const pg of document.querySelectorAll('.pagination')) {
      if (!pg.querySelector('.pagination__item') || !takesOver(pg)) continue;
      any = true;
      pg.classList.add('iwe-pager-hidden'); // 只藏不删：站点自己还要管它
      pg.setAttribute('data-iwe-pager', '');
      let bar = pg.nextElementSibling;
      if (!bar || !bar.hasAttribute('data-iwe-pager-bar')) { bar = h('nav.iwe-pager', { 'aria-label': t('pager_traditional'), 'data-iwe-pager-bar': '' }); bar.__iweAnchor = pg; pg.after(bar); }
      const w = Math.round(bar.clientWidth / 40);
      const sig = [m, locKey(), inf.total, inf.hasNext, env.lang, w, side].join('|');
      if (bar.__iweSig === sig) continue;
      bar.__iweSig = sig; bar.__iweMode = m;
      if (m === 'waterfall') {
        renderWaterfall(bar);
        const list = listOf(pg);
        if (!side && list && !(list.previousElementSibling && list.previousElementSibling.classList.contains('iwe-pager-top'))) {
          document.querySelectorAll('.iwe-pager-top[data-iwe-pager-top]').forEach((e) => e.remove());
          list.before(h('div.iwe-pager-top', { 'data-iwe-pager-top': '' }, modeSwitch()));
        }
      } else {
        fillBar(bar, { cur: inf.cur, total: inf.total, hasNext: inf.hasNext, go: goTo, canWaterfall: canWaterfall() && !side });
      }
    }
    if (m !== 'waterfall' || !any) document.querySelectorAll('.iwe-pager-top[data-iwe-pager-top]').forEach((e) => e.remove());
  },
  leave() {
    resetWaterfall();
    if (wf.io) { wf.io.disconnect(); wf.io = null; }
    document.querySelectorAll('.pagination.iwe-pager-hidden').forEach((e) => e.classList.remove('iwe-pager-hidden'));
    document.querySelectorAll('.iwe-pager[data-iwe-pager-bar], .iwe-pager-top[data-iwe-pager-top], [data-iwe-pager-side]').forEach((e) => e.remove());
  },
});

})();

// ── 93-user.js ──────────────────────────────────────────────────
// 用户身份标识：头像发光/描边（高级会员、管理员、版主等），用户详情页标签
//
// 用到的字段：
// - user.premium (bool): 高级会员，紫蓝粉渐变背景
// - user.role (string):
//   - 'admin': 管理员，红色边框
//   - 'officer': 官员，绿色边框
//   - 'moderator': 版主，绿色边框
//   - 'limited': 受限用户，灰色环（与应用一致）
// - user.creatorProgram (bool): 创作者

(() => {
  defineStrings(
    {
      // 用户标签
      userBadgePremium: '高级会员',
      userBadgeCreator: '创作者',
      userBadgeAdmin: '管理员',
      userBadgeModerator: '版主',
      userBadgeOfficer: '官员',
      userBadgeLimited: '受限用户',
      userTipPremium: 'Iwara 高级会员',
      userTipCreator: '已加入 Iwara 创作者计划',
      userTipAdmin: '站点管理员',
      userTipModerator: '站点版主',
      userTipOfficer: '站点官员',
      userTipLimited: '受限用户：账号的部分功能受到限制',
      userCopyHint: '点击复制',
      userCopied: '已复制',
      userCopyFail: '复制失败',
    },
    {
      // User badges
      userBadgePremium: 'Premium',
      userBadgeCreator: 'Creator',
      userBadgeAdmin: 'Admin',
      userBadgeModerator: 'Moderator',
      userBadgeOfficer: 'Officer',
      userBadgeLimited: 'Limited',
      userTipPremium: 'Iwara Premium member',
      userTipCreator: 'Joined the Iwara Creator Program',
      userTipAdmin: 'Site administrator',
      userTipModerator: 'Site moderator',
      userTipOfficer: 'Site officer',
      userTipLimited: 'Restricted user: some account features are limited',
      userCopyHint: 'Click to copy',
      userCopied: 'Copied',
      userCopyFail: 'Copy failed',
    },
    {
      // ユーザーバッジ
      userBadgePremium: 'プレミアム会員',
      userBadgeCreator: 'クリエイター',
      userBadgeAdmin: '管理者',
      userBadgeModerator: 'モデレーター',
      userBadgeOfficer: 'オフィサー',
      userBadgeLimited: '制限中',
      userTipPremium: 'Iwara プレミアム会員',
      userTipCreator: 'Iwara クリエイタープログラムに参加中',
      userTipAdmin: 'サイト管理者',
      userTipModerator: 'サイトモデレーター',
      userTipOfficer: 'サイトオフィサー',
      userTipLimited: '制限付きユーザー：アカウントの一部機能が制限されています',
      userCopyHint: 'クリックでコピー',
      userCopied: 'コピーしました',
      userCopyFail: 'コピーに失敗しました',
    }
  );

  // 用户数据缓存：{ userId: { data, timestamp } }
  const userDataCache = new Map();
  const CACHE_TTL = 5 * 60 * 1000; // 5分钟

  // 并发控制
  const MAX_CONCURRENT = 2; // 最多同时2个API请求
  let activeRequests = 0;
  const requestQueue = []; // { userId, username, resolve, reject }

  /**
   * 获取用户数据（先查siteData，再调接口兜底）
   * @param {string} userId - 用户ID
   * @param {string} username - 用户名（可选）
   * @returns {Promise<Object|null>} 用户数据
   */
  async function getUserData(userId, username) {
    const key = userId || username;
    if (!key) return null;

    // 检查缓存
    const cached = userDataCache.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      return cached.data;
    }

    // 先查siteData
    const siteUser = siteData.user(key);
    if (siteUser) {
      userDataCache.set(key, { data: siteUser, timestamp: Date.now() });
      return siteUser;
    }

    // 兜底：调接口
    return fetchUserFromApi(userId, username);
  }

  /**
   * 从API获取用户数据（带并发控制）
   */
  function fetchUserFromApi(userId, username) {
    return new Promise((resolve, reject) => {
      const key = userId || username;

      // 检查缓存（可能在排队期间被其他请求填上了）
      const cached = userDataCache.get(key);
      if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        resolve(cached.data);
        return;
      }

      // 加入队列
      requestQueue.push({ userId, username, resolve, reject });
      processQueue();
    });
  }

  /**
   * 处理请求队列
   */
  async function processQueue() {
    if (activeRequests >= MAX_CONCURRENT || requestQueue.length === 0) return;

    const req = requestQueue.shift();
    if (!req) return;

    activeRequests++;

    try {
      const key = req.userId || req.username;

      // 再次检查缓存（排队期间可能已被填充）
      const cached = userDataCache.get(key);
      if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        req.resolve(cached.data);
        return;
      }

      let userData = null;

      // /profile/{username} 返回 { user, header, body }，/user/{id} 返回 user 本身：统一取出 user
      const res = req.userId ? await api.call(`/user/${req.userId}`, { auth: 'auto' }) : req.username ? await api.call(`/profile/${req.username}`, { auth: 'auto' }) : null;
      userData = res && res.user ? res.user : res;
      if (userData) siteData.remember(userData);

      if (userData) {
        userDataCache.set(key, { data: userData, timestamp: Date.now() });
        req.resolve(userData);
      } else {
        req.resolve(null);
      }
    } catch (e) {
      // 静默失败
      req.resolve(null);
    } finally {
      activeRequests--;
      // 处理下一个
      setTimeout(processQueue, 0);
    }
  }

  /**
   * 从页面元素中提取用户信息
   * @param {Element} avatarEl - 头像元素
   * @returns {Object|null} { userId, username, userLink }
   */
  function extractUserInfo(avatarEl) {
    // 尝试从父链接获取用户信息
    let link = avatarEl.closest('a[href*="/profile/"]');
    if (link) {
      const match = link.href.match(/\/profile\/([^/?#]+)/);
      if (match) {
        return {
          username: match[1],
          userLink: link
        };
      }
    }

    // 用户页头部的大头像外面没有链接：用户就是路由里的那位
    if (avatarEl.closest('.page-profile__header__avatar')) {
      const m = location.pathname.match(/^\/profile\/([^/?#]+)/);
      if (m) return { username: decodeURIComponent(m[1]) };
    }

    // 尝试从data属性获取
    const userId = avatarEl.dataset.userId || avatarEl.closest('[data-user-id]')?.dataset.userId;
    if (userId) {
      return { userId };
    }

    return null;
  }

  /**
   * 根据用户数据确定头像样式：
   * 高级会员 = 紫蓝粉渐变环（这里再加一圈柔和的光）；管理员红环；版主/官员绿环；受限用户灰环。
   */
  function getAvatarStyle(userData) {
    if (!userData) return null;
    if (userData.premium === true) return 'premium';
    if (userData.role === 'admin' || userData.isAdmin) return 'admin';
    if (userData.role === 'officer' || userData.role === 'moderator') return 'mod';
    if (userData.role === 'limited') return 'limited';
    return null;
  }

  const AVATAR_CLASSES = ['iwe-av-premium', 'iwe-av-admin', 'iwe-av-mod', 'iwe-av-limited'];
  /**
   * 样式直接挂在站点的 img 上：不包新节点、不挪动站点的节点（站点重渲染/卸载时会按原父子关系删节点，挪过就会报错）。
   */
  function applyAvatarStyle(avatarEl, style) {
    avatarEl.classList.remove(...AVATAR_CLASSES);
    if (style) avatarEl.classList.add('iwe-av-' + style);
  }

  // ── 悬停提示 / 点击复制 ────────────────────────────────────────────
  // 站点页面上自己的一个小气泡（应用 UI 的那套提示只在应用层里能用）：挂在 body、固定定位，淡入淡出 + 轻微缩放。
  // 鼠标悬停 / 键盘聚焦显示；触屏没有悬停，点一下显示 2.5 秒。
  let utip = null, utipTimer = 0, utipFor = null;
  function tipEl() {
    if (!utip || !utip.isConnected) { utip = h('div', { class: 'iwe-utip', role: 'tooltip' }); document.body.append(utip); }
    return utip;
  }
  function showTip(el, text) {
    clearTimeout(utipTimer);
    const tip = tipEl();
    utipFor = el;
    tip.textContent = text;
    const r = el.getBoundingClientRect(), w = tip.offsetWidth, hh = tip.offsetHeight;
    const above = r.top > hh + 14;
    tip.style.left = Math.max(6, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 6)) + 'px';
    tip.style.top = (above ? r.top - hh - 8 : r.bottom + 8) + 'px';
    tip.classList.add('in');
  }
  function hideTip(el) {
    if (el && utipFor !== el) return;
    clearTimeout(utipTimer);
    utipFor = null;
    if (utip) utip.classList.remove('in');
  }
  /** 给元素绑悬停提示。getText 每次显示时取，文字可以变 */
  function bindTip(el, getText) {
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') showTip(el, getText()); });
    el.addEventListener('pointerleave', () => hideTip(el));
    el.addEventListener('focus', () => showTip(el, getText()));
    el.addEventListener('blur', () => hideTip(el));
    el.addEventListener('click', (e) => { // 触屏：点一下显示几秒
      if (e.pointerType === 'mouse' || (e.detail !== 0 && matchMedia('(hover:hover)').matches)) return;
      showTip(el, getText());
      utipTimer = setTimeout(() => hideTip(el), 2500);
    });
  }
  async function copyText(text) {
    // 页面没有焦点 / 没有权限时 writeText 可能一直不返回：最多等 600ms，之后走老办法
    try { await Promise.race([navigator.clipboard.writeText(text), new Promise((_, no) => setTimeout(no, 600))]); return true; } catch (e) { /* fall through */ }
    const ta = h('textarea', { value: text, style: { position: 'fixed', opacity: '0', top: '0' } });
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  /** 点一下复制元素上的文字；悬停提示「点击复制」，复制后气泡变成「已复制」停 1.2 秒。拖选文字时不触发复制 */
  function bindCopy(el, getText) {
    if (el.dataset.iweCopy) return;
    el.dataset.iweCopy = '1';
    el.style.cursor = 'copy';
    el.removeAttribute('title'); // 站点给名字加了原生 title，和我们的气泡重复
    bindTip(el, () => t('userCopyHint'));
    el.addEventListener('click', async () => {
      if (String(getSelection()).trim()) return;
      const ok = await copyText(getText());
      showTip(el, t(ok ? 'userCopied' : 'userCopyFail'));
      utipTimer = setTimeout(() => hideTip(el), 1200);
    });
  }

  /**
   * 创建用户标签元素
   * @param {Object} userData - 用户数据
   * @returns {Element|null} 标签容器元素
   */
  function createUserBadges(userData, opts = {}) {
    if (!userData) return null;

    const badges = [];

    // 高级会员
    if (userData.premium === true && !opts.skipPremium) { // 站点已经在 @用户名 旁边显示高级会员标签时不重复出
      badges.push({
        text: t('userBadgePremium'),
        class: 'iwe-badge-premium',
        tip: t('userTipPremium'),
        icon: icon('star', 14)
      });
    }

    // 创作者
    if (userData.creatorProgram === true) {
      badges.push({
        text: t('userBadgeCreator'),
        class: 'iwe-badge-creator',
        tip: t('userTipCreator'),
        icon: icon('film', 14)
      });
    }

    // 角色标签
    if (userData.role === 'admin') {
      badges.push({
        text: t('userBadgeAdmin'),
        class: 'iwe-badge-admin',
        tip: t('userTipAdmin'),
        icon: icon('shield', 14)
      });
    } else if (userData.role === 'moderator') {
      badges.push({
        text: t('userBadgeModerator'),
        class: 'iwe-badge-moderator',
        tip: t('userTipModerator'),
        icon: icon('shield', 14)
      });
    } else if (userData.role === 'officer') {
      badges.push({
        text: t('userBadgeOfficer'),
        class: 'iwe-badge-officer',
        tip: t('userTipOfficer'),
        icon: icon('shield', 14)
      });
    } else if (userData.role === 'limited') {
      badges.push({
        text: t('userBadgeLimited'),
        class: 'iwe-badge-limited',
        tip: t('userTipLimited'),
        icon: icon('warn', 14)
      });
    }

    if (badges.length === 0) return null;

    // 创建标签容器
    const container = h('div', { class: 'iwe-user-badges' });

    for (const badge of badges) {
      const badgeEl = h('span', { class: `iwe-badge ${badge.class}`, tabindex: 0 }, [
        badge.icon ? h('span', { class: 'iwe-badge-icon' }, badge.icon) : null, // icon() 返回的是 SVG 元素，不是 HTML 字符串
        h('span', { class: 'iwe-badge-text' }, badge.text)
      ].filter(Boolean));
      bindTip(badgeEl, () => badge.tip);
      container.appendChild(badgeEl);
    }

    return container;
  }

  site.register('user', {
    css: `
      /* 头像身份环：直接画在站点的 img 上（padding 露出背景当作环）。不做无限动画：列表页几十个头像常驻转圈会让页面空闲也一直重绘 */
      img.iwe-av-premium, img.iwe-av-admin, img.iwe-av-mod, img.iwe-av-limited {
        box-sizing: border-box; border-radius: 50%; padding: 2px; object-fit: cover;
      }
      img.iwe-av-premium {
        background: linear-gradient(135deg, #ce93d8, #64b5f6, #f48fb1);
        box-shadow: 0 0 8px rgba(186, 104, 200, .55);
      }
      body.dark img.iwe-av-premium { box-shadow: 0 0 10px rgba(206, 147, 216, .6); }
      img.iwe-av-admin { background: #f44336; }
      img.iwe-av-mod { background: #66bb6a; }
      img.iwe-av-limited { background: #bdbdbd; }

      /* 悬停提示 / 复制反馈气泡 */
      .iwe-utip {
        position: fixed; z-index: 10060; padding: 5px 9px; border-radius: 6px;
        background: rgba(30, 30, 30, .92); color: #fff; font-size: 12px; font-weight: 500; line-height: 1.4;
        white-space: nowrap; pointer-events: none;
        opacity: 0; transform: translateY(3px) scale(.96);
        transition: opacity .12s, transform .2s cubic-bezier(.2, .8, .2, 1);
      }
      .iwe-utip.in { opacity: 1; transform: none; }
      @media (prefers-reduced-motion: reduce) { .iwe-utip { transition: none; transform: none; } }
      .iwe-badge { cursor: help; }
      .iwe-badge:focus-visible { outline: 2px solid var(--primary, #1ab795); outline-offset: 2px; }

      /* 用户标签容器：放在 @用户名 那一行、站点自己的标签（高级会员等）后面，和站点标签同一套尺寸。
         名字很长会换行，所以不能再和名字挤在同一个横排里 */
      .iwe-user-badges { display: inline; }

      /* 单个标签：和站点的 .badge 同一套结构（行内块、8px 左外边距、基线对齐），尺寸、圆角、字号一致（11.2px、2px 4px 内边距、2px 圆角），
         这样和站点标签的中线、高度逐像素对齐；用弹性布局的话会差 1~2px */
      .iwe-badge {
        display: inline-block;
        margin-left: 8px;
        padding: 2px 4px;
        border-radius: 2px;
        font-size: 11.2px;
        font-weight: 500;
        line-height: 14.4px;
        white-space: nowrap;
      }

      .iwe-badge-icon {
        display: inline-block;
        width: 11px;
        height: 11px;
        margin-right: 3px;
        vertical-align: -1px;
      }

      .iwe-badge-icon svg {
        display: block;
        width: 100%;
        height: 100%;
      }

      /* 高级会员标签（站点没显示高级会员标签时才会出现）：用站点的高级会员色 */
      .iwe-badge-premium {
        background: var(--premium-color, rgb(255, 98, 205));
        color: white;
      }

      /* 创作者标签 */
      .iwe-badge-creator {
        background: rgb(96, 165, 250);
        color: white;
      }

      body.dark .iwe-badge-creator {
        background: rgb(59, 130, 246);
      }

      /* 管理员标签 */
      .iwe-badge-admin {
        background: rgb(239, 68, 68);
        color: white;
      }

      body.dark .iwe-badge-admin {
        background: rgb(220, 38, 38);
      }

      /* 版主标签 */
      .iwe-badge-moderator {
        background: rgb(74, 222, 128);
        color: white;
      }

      body.dark .iwe-badge-moderator {
        background: rgb(34, 197, 94);
      }

      /* 官员标签 */
      .iwe-badge-officer {
        background: rgb(74, 222, 128);
        color: white;
      }

      body.dark .iwe-badge-officer {
        background: rgb(34, 197, 94);
      }

      /* 受限用户标签 */
      .iwe-badge-limited {
        background: rgb(156, 163, 175);
        color: white;
      }

      body.dark .iwe-badge-limited {
        background: rgb(107, 114, 128);
      }
    `,

    scan(ctx) {
      // 处理头像发光/描边
      scanAvatars();

      // 在用户详情页添加标签
      if (ctx.path.startsWith('/profile/')) {
        scanProfilePage(ctx);
      }
    }
  });

  // 只处理可见的头像；观察器全局共用一个（scan 会被反复调用，每次新建会越攒越多）
  const observed = new WeakSet();
  const avatarObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        avatarObserver.unobserve(entry.target);
        observed.delete(entry.target);
        if (entry.target.isConnected && !entry.target.dataset.iweUser) processAvatar(entry.target);
      }
    }
  }, { rootMargin: '50px' });

  /**
   * 扫描并处理页面上的所有头像
   */
  function scanAvatars() {
    // 查找所有头像图片（包括i.iwara.tv和默认头像）
    const avatars = document.querySelectorAll('img[src*="/image/avatar/"], img[src*="/images/default-avatar.jpg"]');
    // 过滤掉已处理的
    for (const avatar of avatars) {
      if (!avatar.dataset.iweUser && !observed.has(avatar)) { observed.add(avatar); avatarObserver.observe(avatar); }
    }
  }

  /**
   * 处理单个头像
   * @param {Element} avatarEl - 头像元素
   */
  async function processAvatar(avatarEl) {
    // 标记为已处理
    avatarEl.dataset.iweUser = 'processing';

    // 提取用户信息
    const userInfo = extractUserInfo(avatarEl);
    if (!userInfo) {
      avatarEl.dataset.iweUser = 'no-info';
      return;
    }

    try {
      // 获取用户数据
      const userData = await getUserData(userInfo.userId, userInfo.username);
      if (!userData) {
        avatarEl.dataset.iweUser = 'no-data';
        return;
      }

      // 确定并应用头像样式
      const style = getAvatarStyle(userData);
      applyAvatarStyle(avatarEl, style);

      avatarEl.dataset.iweUser = 'done';
    } catch (e) {
      avatarEl.dataset.iweUser = 'error';
    }
  }

  /**
   * 扫描并处理用户详情页
   * @param {Object} ctx - 上下文
   */
  async function scanProfilePage(ctx) {
    // 查找用户名区域
    const usernameEl = document.querySelector('.page-profile .profile__username, .page-profile .username, .page-profile h1');
    if (!usernameEl) return;
    // 名字和 @用户名：点击复制（不依赖用户数据，先绑）
    const nameText = usernameEl.querySelector('.text') || usernameEl;
    usernameEl.removeAttribute('title'); // 站点的原生 title 在外层 .username 上，会和我们的气泡重复
    bindCopy(nameText, () => nameText.textContent.trim());
    const handleEl = [...document.querySelectorAll('.page-profile__header__middle .text--muted')].find((e) => e.textContent.trim().startsWith('@'));
    if (handleEl) bindCopy(handleEl, () => handleEl.textContent.trim());
    if (usernameEl.dataset.iweUserBadges) return;

    usernameEl.dataset.iweUserBadges = 'processing';

    // 从URL提取用户名
    const match = ctx.path.match(/\/profile\/([^/?#]+)/);
    if (!match) return;

    const username = match[1];

    try {
      // 获取用户数据
      const userData = await getUserData(null, username);
      if (!userData) {
        usernameEl.dataset.iweUserBadges = 'no-data';
        return;
      }

      // 创建标签
      const mid = usernameEl.closest('.page-profile__header__middle') || usernameEl.parentElement;
      const badges = createUserBadges(userData, { skipPremium: !!mid.querySelector('.badge--premium') });
      if (!badges) {
        usernameEl.dataset.iweUserBadges = 'no-badges';
        return;
      }

      // 插到 @用户名 那一行的末尾（跟在站点自己的标签后面），不再挤进名字那一行
      mid.append(badges);

      usernameEl.dataset.iweUserBadges = 'done';
    } catch (e) {
      usernameEl.dataset.iweUserBadges = 'error';
    }
  }
})();

// ── 94-markup.js ────────────────────────────────────────────────
// 应用用户发出的评论/论坛帖子中的特殊结构渲染：表情、论坛引用、小尾巴。
// 只做渲染，不改发送侧（不加表情选择器、不改输入框）。

(() => {

defineStrings({
  markupEmojiAlt: '表情',
}, {
  markupEmojiAlt: 'Emoji',
}, {
  markupEmojiAlt: '絵文字',
});

// ---- 配置 ----
const EMOJI_SIZE_MAP = {
  'icon-i': 'icon',
  'text-i': 'small',
  'mid-i': 'mid',
  'large-i': 'large',
  'xl-i': 'xl',
};

// ---- 表情 ----
// 只认 alt：作者写 ![emo](图片地址) 或 ![emo:large-i](图片地址) 就是在声明「这是表情」，图片放在哪个站都一样
// （评论里确有放在论坛图床上的表情图，按图床域名过滤会让它们以原图大小撑满整行）。
function getEmojiSize(img) {
  const alt = img.dataset.iweAlt || img.alt || '';
  if (alt === 'emo') return 'mid';
  if (alt.startsWith('emo:')) {
    const suffix = alt.slice(4);
    return EMOJI_SIZE_MAP[suffix] || 'mid';
  }
  return null;
}

function transformEmoji(img) {
  const size = getEmojiSize(img);
  if (!size) return;
  // 站点重渲染可能把同一个 img 的 alt 改回原值：先记下作者写的原始 alt，免得第二次扫描认不出来
  if (!img.dataset.iweAlt) img.dataset.iweAlt = img.alt;
  img.classList.add('iwe-emo', size);
  img.alt = t('markupEmojiAlt');
}

// ---- 论坛引用 ----
const QUOTE_PATTERN = /^\s*Reply\s*#(\d+)\s*[:：]?\s*@(\S+)/i;

function parseQuoteFromBlockquote(blockquote) {
  const text = blockquote.textContent || '';
  const lines = text.split('\n').map(l => l.trim()).filter(l => l);
  if (!lines.length) return null;

  const match = lines[0].match(QUOTE_PATTERN);
  if (!match) return null;

  return {
    floor: parseInt(match[1], 10),
    username: match[2],
    excerpt: lines.slice(1).join(' ').trim() || null,
  };
}

function parseQuoteFromH2(h2) {
  const text = h2.textContent || '';
  const match = text.match(QUOTE_PATTERN);
  if (!match) return null;

  return {
    floor: parseInt(match[1], 10),
    username: match[2],
    excerpt: null,
  };
}

// 构造引用条（不负责放到哪里）
async function buildQuote(quote) {
  // 查用户资料
  let profile = siteData.user(quote.username);
  if (!profile) {
    try {
      const data = await api.call('/profile/' + encodeURIComponent(quote.username), { auth: 'auto' });
      profile = data?.user || { name: quote.username, username: quote.username };
    } catch {
      profile = { name: quote.username, username: quote.username };
    }
  }

  const container = h('div.iwe-quote');

  // 头像
  const avatar = h('div.iwe-quote-av');
  // 头像文件名是 <文件名去扩展名>.jpg，不是固定的 avatar.jpg：走统一的 thumbUrl
  const avatarUrl = thumbUrl.avatar(profile);
  if (avatarUrl) avatar.style.backgroundImage = `url(${avatarUrl})`;
  container.append(avatar);

  // 昵称与用户名
  const names = h('div');
  const displayName = profile.name !== quote.username ? profile.name : quote.username;
  names.append(h('span.iwe-quote-name', displayName));
  if (profile.name !== quote.username) {
    names.append(' ', h('span.iwe-quote-user', '@' + quote.username));
  }
  container.append(names);

  // 楼层号链接
  const floorEl = h('span.iwe-quote-floor', '#' + quote.floor);

  // 判断是否在论坛主题页
  const isForumThread = /^\/forum\/[^/]+\/[a-f0-9-]+/.test(location.pathname);
  if (isForumThread) {
    // 论坛页：尝试跳到对应楼层
    const link = h('a.iwe-quote-link', {
      href: location.pathname + '#post-' + quote.floor, // 新标签打开时也能自己翻到那一页
      onclick: (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        jumpToFloor(quote.floor);
      },
    });
    link.append(floorEl);
    container.append(link);
  } else {
    // 其他页面：跳到用户页
    const link = h('a.iwe-quote-link', { href: `/profile/${quote.username}` });
    link.append(floorEl);
    container.append(link);
  }

  return container;
}

async function transformQuote(element, quote) {
  const container = await buildQuote(quote);
  if (element.isConnected) element.replaceWith(container);
}

// 站点把「Reply #N: @x」后紧跟的 --- 当 setext 标题时，标题不是 <h2> 而是 <div class="text text--h2">
const QUOTE_HEAD_SEL = 'h2, .text--h2';

// 站点另一种渲染：「Reply #N: @x」与正文在同一个段落里，@x 被渲染成资料页链接，--- 留在下一行开头：
// <p>Reply #1: <a href="/profile/x">@x</a>\n---正文</p>
// 命中则返回 { quote, rest }：rest 是去掉引用头与 --- 之后剩下的段落内容；不是这种结构返回 null
function parseQuoteFromParagraph(p) {
  const head = p.firstChild, link = head && head.nextSibling, tail = link && link.nextSibling;
  if (!head || head.nodeType !== 3 || !link || link.nodeName !== 'A' || !tail || tail.nodeType !== 3) return null;
  const m = head.nodeValue.match(/^\s*Reply\s*#(\d+)\s*[:：]?\s*$/i);
  const href = link.getAttribute('href') || '';
  const u = href.match(/^\/profile\/([^/?#]+)/);
  if (!m || !u || !/^\s*\n---/.test(tail.nodeValue)) return null;
  return { quote: { floor: parseInt(m[1], 10), username: decodeURIComponent(u[1]), excerpt: null }, nodes: [head, link], tail };
}

// ── 论坛楼层（#post-N）──────────────────────────────────────────────
// 站点每条帖子的头部有个「#N」链接，指向 #post-N，但帖子节点本身没有 id="post-N"，浏览器和站点路由都找不到目标，
// 点了没反应；楼层又按页分（每页 limit 条，楼号 replyNum 从 0 起），目标常常根本不在当前页。以前我们的引用条用
// `.comment` 当选择器（论坛帖子根本不是 .comment）并且把楼号当成本页第几条，所以也是坏的。
// 修法：给每条帖子补上 id；楼号 → 页码 = floor(楼号 / limit)，不在当前页就先翻页再滚过去；带 #post-N 的地址打开时同样处理。
const THREAD_PATH = /^\/forum\/([^/]+)\/([^/]+)(?:\/[^/]+)?\/?$/; // 末尾可带标题 slug
let threadMeta = null; // { key: '<板块>/<主题 id>', limit }
siteData.onApi((url, json) => {
  try {
    const m = new URL(url).pathname.match(/^\/forum\/([^/]+)\/([^/]+)$/);
    if (m && json && typeof json.limit === 'number' && json.limit > 0) threadMeta = { key: m[1] + '/' + m[2], limit: json.limit };
  } catch { /* 忽略 */ }
});
async function threadLimit() {
  const m = location.pathname.match(THREAD_PATH);
  if (!m) return 0;
  const key = m[1] + '/' + m[2];
  if (threadMeta && threadMeta.key === key) return threadMeta.limit;
  try {
    const j = await api.call(`/forum/${key}?page=0`, { auth: 'auto' });
    if (j && j.limit > 0) { threadMeta = { key, limit: j.limit }; return j.limit; }
  } catch { /* 拿不到就不翻页 */ }
  return 0;
}
const floorNum = (a) => { const m = (a.getAttribute('href') || '').match(/#post-(\d+)$/); return m ? parseInt(m[1], 10) : null; };
/** 给页面上的帖子补 id="post-N"（N 取自头部的「#N」链接）；返回本页的楼号列表。 */
function tagFloors() {
  const nums = [];
  for (const post of document.querySelectorAll('.forumPost')) {
    const a = post.querySelector('.forumPost__header a[href*="#post-"]');
    const n = a ? floorNum(a) : null;
    if (n == null) continue;
    nums.push(n);
    if (post.id !== 'post-' + n) post.id = 'post-' + n;
  }
  return nums;
}
function waitFor(fn, ms) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    (function tick() {
      const v = fn();
      if (v) return resolve(v);
      if (Date.now() - t0 > ms) return resolve(null);
      setTimeout(tick, 100);
    })();
  });
}
function revealFloor(el) {
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  el.classList.remove('iwe-floor-hit'); void el.offsetWidth; // 重新触发动画
  el.classList.add('iwe-floor-hit');
  setTimeout(() => el.classList.remove('iwe-floor-hit'), 2000);
}
let floorHandled = null; // 已经按这个地址处理过的 #post-N，免得每次扫描都重来
/** 跳到第 floor 楼：在本页就直接滚，不在就先翻到所在页。返回是否成功。 */
async function jumpToFloor(floor) {
  const hash = '#post-' + floor;
  await waitFor(() => document.querySelector('.forumPost'), 8000);
  tagFloors();
  let el = document.getElementById('post-' + floor);
  for (let tries = 0; !el && tries < 3; tries++) {
    const limit = await threadLimit();
    if (!limit) return false;
    const cur = Math.max(0, parseInt(new URLSearchParams(location.search).get('page') || '0', 10) || 0);
    const nums = tagFloors();
    // 第一次按楼号 / limit 算；翻过页还不在，就按本页实际的楼号范围往前 / 后挪一页（楼号并不总是正好整除）
    let page = tries === 0 ? Math.floor(floor / limit) : (nums.length && floor < Math.min(...nums) ? cur - 1 : floor > Math.max(...nums) ? cur + 1 : cur);
    page = Math.max(0, page);
    if (page === cur && tries > 0) break;
    if (page !== cur) {
      const href = location.pathname + (page ? '?page=' + page : '') + hash;
      floorHandled = href;
      history.pushState({}, '', href);
      dispatchEvent(new PopStateEvent('popstate'));
      el = await waitFor(() => { tagFloors(); return document.getElementById('post-' + floor); }, 8000);
    } else break;
  }
  if (!el) return false;
  if (location.hash !== hash) history.replaceState(history.state, '', location.pathname + location.search + hash);
  revealFloor(el);
  return true;
}

site.register('forumFloors', {
  match: (p) => THREAD_PATH.test(p),
  css: `
.forumPost{scroll-margin-top:84px}
.forumPost.iwe-floor-hit{animation:iwe-floor-flash 1.9s ease-out}
@keyframes iwe-floor-flash{0%,18%{background-color:rgba(26,179,148,.30);box-shadow:0 0 0 3px rgba(26,179,148,.55)}100%{background-color:transparent;box-shadow:0 0 0 3px rgba(26,179,148,0)}}
@media (prefers-reduced-motion:reduce){.forumPost.iwe-floor-hit{animation:none;outline:2px solid var(--primary,#1ab394)}}
`,
  scan() {
    tagFloors();
    const m = location.hash.match(/^#post-(\d+)$/);
    if (m && floorHandled !== location.pathname + location.search + location.hash) {
      floorHandled = location.pathname + location.search + location.hash;
      jumpToFloor(parseInt(m[1], 10));
    }
  },
});
// 点站点头部的「#N」：站点的路由会把它当普通跳转处理（没有目标就什么也不发生）。这里在它之前接管
document.addEventListener('click', (e) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const a = e.target.closest && e.target.closest('.forumPost__header a[href*="#post-"]');
  const n = a ? floorNum(a) : null;
  if (n == null) return;
  e.preventDefault(); e.stopPropagation();
  floorHandled = location.pathname + location.search + '#post-' + n;
  jumpToFloor(n);
}, true);

// ---- 小尾巴 ----
// 页面上只有渲染后的文字、认不出哪条 hr 是小尾巴记号：用 siteData.onApi 拿到的原文来认。
// 原文里最后一条分隔线若带「行尾至少两个空格」（`---  `），它之后就是小尾巴。
// 比对只用分隔线「之前」的正文开头：小尾巴里的链接在页面上会被渲染成带标题的卡片，文字对不上原文，不能拿来比。
const sigBodies = new Set(); // 带小尾巴记号的原文，其「分隔线之前」正文的指纹

const THEMATIC = /^ {0,3}(?:-{3,}|\*{3,}|_{3,})[ \t]*$/;

// 原文是 markdown，页面上是渲染后的文字：两边都去掉图片、链接地址、标点空白，只留字母数字比较开头一段
function fingerprint(text, isSource) {
  let s = String(text || '');
  if (isSource) s = s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  return s.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 40);
}

/** 原文里的小尾巴记号：返回「分隔线之前的正文」，没有则 null */
function bodyBeforeSignature(body) {
  const lines = body.split('\n');
  let last = -1;
  for (let i = 0; i < lines.length; i++) if (THEMATIC.test(lines[i])) last = i;
  if (last < 0 || !/[ \t]{2,}$/.test(lines[last].replace(/\r$/, ''))) return null;
  return lines.slice(0, last).join('\n');
}

// 监听 API 响应：评论、帖子列表
siteData.onApi((url, json) => {
  const items = (json && (json.results || json.comments)) || [];
  if (!Array.isArray(items)) return;
  let added = false;
  for (const item of items) {
    if (!item || typeof item.body !== 'string') continue;
    const pre = bodyBeforeSignature(item.body);
    const key = pre == null ? '' : fingerprint(pre, true);
    if (key) { sigBodies.add(key); added = true; }
  }
  // 站点多半已经把正文画出来了：通知扫描补一遍
  if (added) site.schedule();
});

// 站点渲染正文时，我们对响应副本的解析可能还没完成（原文还没收进来）：没对上不立刻放弃，限时内每次扫描再试
const sigFirstSeen = new WeakMap();
const SIG_RETRY_MS = 6000;

/** 返回 true 表示已有定论（改造完 / 确定没有小尾巴），false 表示原文可能还没到、稍后再试 */
function transformSignature(markdown) {
  const hrs = [...markdown.querySelectorAll('hr')].filter((hr) => !hr.closest('.iwe-sig'));
  if (!hrs.length) return true;
  const lastHr = hrs[hrs.length - 1];
  // 只处理正文这一层的 hr（嵌在引用、列表里的不是小尾巴）
  if (lastHr.parentElement !== markdown) return true;

  // 分隔线之前的页面文字（跳过我们自己插的译文块、引用条；被译文顶替藏起来的原文照算）
  let before = '';
  for (let n = markdown.firstChild; n && n !== lastHr; n = n.nextSibling) {
    if (n.nodeType === 1 && n.matches('[data-iwe-tr-out], .iwe-quote')) continue;
    before += n.textContent || '';
  }
  if (!sigBodies.has(fingerprint(before, false))) {
    if (!sigFirstSeen.has(markdown)) sigFirstSeen.set(markdown, Date.now());
    return Date.now() - sigFirstSeen.get(markdown) > SIG_RETRY_MS;
  }

  const afterNodes = [];
  for (let n = lastHr.nextSibling; n; n = n.nextSibling) afterNodes.push(n);
  if (!afterNodes.length) return true;

  const container = h('div.iwe-sig');
  afterNodes.forEach((n) => container.append(n));
  lastHr.replaceWith(container);
  return true;
}

// ---- 扫描 ----
// 表情每轮扫描都过一遍：站点重渲染评论时会补进新的 img 节点，只在第一次扫描时处理会漏掉
function scanEmoji(markdown) {
  markdown.querySelectorAll('img').forEach(img => {
    // 标记记的是图片地址：同一个 img 节点被换成另一张图时，地址变了就重新判断
    if (img.dataset.iweEmoji !== img.src) {
      if (img.classList.contains('iwe-emo')) img.classList.remove('iwe-emo', ...Object.values(EMOJI_SIZE_MAP));
      delete img.dataset.iweAlt;
      transformEmoji(img);
      img.dataset.iweEmoji = img.src;
    }
  });
}

async function scanMarkdown(markdown) {
  // 1. 表情
  scanEmoji(markdown);

  // 2. 小尾巴（要在引用改写之前做：引用条会改掉正文开头的文字，原文对不上）
  if (!markdown.dataset.iweSig && transformSignature(markdown)) markdown.dataset.iweSig = '1';

  // 3. 引用（blockquote）
  const quotes = [...markdown.querySelectorAll('blockquote')];
  for (const q of quotes) {
    if (!q.dataset.iweQuote) {
      const quote = parseQuoteFromBlockquote(q);
      if (quote) {
        q.dataset.iweQuote = '1';
        await transformQuote(q, quote);
      }
    }
  }

  // 3b. 引用（同一段落里的写法）
  for (const p of markdown.querySelectorAll('p:not([data-iwe-quote])')) {
    const hit = parseQuoteFromParagraph(p);
    if (!hit) continue;
    p.dataset.iweQuote = '1';
    // 先同步改掉段落内容（防止异步等待期间被重复处理），再把引用条插到段落前
    hit.nodes.forEach((n) => n.remove());
    hit.tail.nodeValue = hit.tail.nodeValue.replace(/^\s*\n---[ \t]*/, '');
    const bar = await buildQuote(hit.quote);
    if (p.isConnected) p.before(bar);
    if (!p.textContent.trim() && !p.querySelector('img,a')) p.remove();
  }

  // 4. 引用（setext 标题写法）
  const h2s = [...markdown.querySelectorAll(QUOTE_HEAD_SEL)];
  for (const h2 of h2s) {
    if (!h2.dataset.iweQuote) {
      const quote = parseQuoteFromH2(h2);
      if (quote) {
        h2.dataset.iweQuote = '1';
        await transformQuote(h2, quote);
      }
    }
  }
}

site.register('markup', {
  css: `
/* 表情 */
.iwe-emo{display:inline-block;vertical-align:-.25em;border-radius:4px;object-fit:contain}
.iwe-emo.icon{width:16px;height:16px;margin:0 2px 0 0}
.iwe-emo.small{width:24px;height:24px;margin:1px}
.iwe-emo.mid{width:40px;height:40px;margin:2px}
.iwe-emo.large{width:56px;height:56px;margin:3px 4px}
.iwe-emo.xl{width:72px;height:72px;margin:4px 6px}

/* 引用条 */
.iwe-quote{display:flex;align-items:center;gap:8px;padding:6px 10px;margin:8px 0;border-left:3px solid var(--line2);background:color-mix(in srgb,var(--line2) 10%,transparent);border-radius:4px;font-size:13px}
.iwe-quote-av{width:24px;height:24px;border-radius:50%;background:var(--sunk) center/cover;flex:none}
.iwe-quote-name{font-weight:500;color:var(--fg)}
.iwe-quote-user{color:var(--fg3);font-size:12px}
.iwe-quote-floor{margin-left:auto;color:var(--fg3);font-size:12px}
.iwe-quote-link{color:inherit;text-decoration:none;cursor:pointer}
.iwe-quote-link:hover .iwe-quote-floor{color:var(--blue)}

/* 小尾巴 */
.iwe-sig{margin-top:12px;padding-left:9px;border-left:2px solid var(--line2);font-size:11px;color:var(--fg3);line-height:1.6}
.iwe-sig hr{border-color:var(--line2);opacity:0.45}
.iwe-sig a{color:var(--fg3)}
.iwe-sig a:hover{color:var(--blue)}
.iwe-sig p{margin:0.3em 0}
`,
  scan() {
    const markdowns = [...document.querySelectorAll('.markdown')];
    markdowns.forEach(md => {
      // 小尾巴原文可能晚到：已扫过但还没定论的，在时限内补试
      if (md.dataset.iweMarkup) scanEmoji(md);
      if (md.dataset.iweMarkup && !md.dataset.iweSig) { if (transformSignature(md)) md.dataset.iweSig = '1'; return; }
      if (!md.dataset.iweMarkup) {
        md.dataset.iweMarkup = '1';
        scanMarkdown(md).catch(e => console.error('[iwe:markup]', e));
      }
    });
  },
});

})();

// ── 95-tagi18n.js ───────────────────────────────────────────────
// 标签国际化：站点页面上的标签链接显示成用户语言的译名，原 id 放在悬浮提示里。
//
// 站点的标签链接是它自己渲染、会被复用的节点（详情页换一个作品时，同一个 <a> 会被改成别的标签）：
// - 只改链接里的文字节点的内容，不换节点、不动结构（站点之后还要在同一个文字节点上写新标签）；
// - 标记记的是标签 id，同时核对当前文字：站点把文字写回原样、或把节点换成别的标签时，都会重新处理；
// - 换成词库里没有的标签时，把我们加过的悬浮提示撤掉，免得留着上一个标签的 id。

(() => {

// 词库里的译名；没有译名（或译名就是 id 本身）就当没有，保持站点原文
function localName(id) {
  if (!tagDict.tag(id)) return null;
  const name = tagDict.name(id);
  if (!name || name === id) return null;
  return name;
}

function setLinkText(link, text) {
  const node = [...link.childNodes].find((n) => n.nodeType === 3);
  if (node) { if (node.nodeValue !== text) node.nodeValue = text; } else link.append(text);
}

site.register('tagi18n', {
  match: (path) => /^\/(video|image|videos|images|search|profile)/.test(path),

  scan() {
    if (env.tagLang === 'en') return;
    // 词库没加载好就先不动：框架在词库加载完后会再扫一遍（这里别自己排队重扫，加载失败时会空转）
    if (!tagDict.size) return;

    for (const link of document.querySelectorAll('a[href*="?tags="], a[href*="&tags="]')) {
      if (link.closest('.iwe-nav-pop')) continue; // 侧栏悬停菜单自己带译名
      let id;
      try { id = new URL(link.href, location.origin).searchParams.get('tags'); } catch { continue; }
      if (!id) continue;
      // 只处理词库里认识的单个标签（多个标签的链接、未知标签保持原样）
      const name = localName(id);
      if (!name) {
        if (link.dataset.iweTagi18n) { delete link.dataset.iweTagi18n; if (link.dataset.iweTagTitle) { link.removeAttribute('title'); delete link.dataset.iweTagTitle; } }
        continue;
      }
      if (link.dataset.iweTagi18n === id && link.textContent === name) continue;
      link.dataset.iweTagi18n = id;
      link.title = id; link.dataset.iweTagTitle = '1';
      setLinkText(link, name);
    }
  },
});

// 侧栏「视频 / 图片」下的分类链接（/videos?tags=xxx&page=0）：站点用 tag.<id> 去查自己的译文，查不到就把 "tag.ai_generated"
// 这样的键名原样显示出来，其余的只有英文名。这里换成词库里的译名。
// 这些链接在每个页面的侧栏里都有，所以不限路径；文字在链接里的 .text--inline 里（旁边还有图标，不能当成整个链接的文字）。
site.register('tagi18nMenu', {
  scan() {
    if (env.tagLang === 'en') return;
    if (!tagDict.size) return;
    for (const link of document.querySelectorAll('.page > .menu a[href*="?tags="]')) {
      const label = link.querySelector('.text--inline') || link.querySelector('.text');
      const node = label && [...label.childNodes].find((n) => n.nodeType === 3);
      if (!node) continue;
      let id;
      try { id = new URL(link.href, location.origin).searchParams.get('tags'); } catch { continue; }
      const name = id && localName(id);
      if (!name) continue; // 词库里没有：保持站点原文
      if (link.dataset.iweTagi18n === id && node.nodeValue === name) continue;
      link.dataset.iweTagi18n = id;
      link.title = id;
      node.nodeValue = name;
    }
  },
});

})();

// ── 96-sidebar.js ───────────────────────────────────────────────
// 侧栏增强：
// A. 展开态侧栏里「语言 / 评级 / 主题」三组单选占了大半屏：收进侧栏底部一排图标按钮，点开小菜单切换；主题多一个「跟随系统」。
//    切换一律去点站点自己藏起来的单选（让站点自己保存、自己生效），不直接改它的存储。
//    收起态站点本来就只显示三个小图标，点了会展开侧栏，展开后看到的就是这排按钮，所以收起态不动。
// B. 侧栏「论坛」像「视频」「图片」一样加一个子菜单，里面是「最近」：全站最新的帖子列表。
//
// 站点侧栏结构：.page > .menu（展开时多 menu--open，点 .header__menu 切换）。
// 展开态三组单选各在一个 .menu > form.menu__form 里：input[name=locale|rating|theme]。
// 「视频」项：li > div.menu__item > (a + button)，点 button 后 li 里出现 ul.menu__children。

(() => {
  defineStrings(
    {
      sb_lang: '语言', sb_langNote: '切换语言会刷新页面', sb_rating: '评级', sb_theme: '主题',
      sb_rating_all: '全部', sb_rating_general: '普通', sb_rating_ecchi: '成人',
      sb_theme_system: '跟随系统', sb_theme_light: '白天', sb_theme_dark: '夜晚', sb_theme_auto_short: '自动',
      sb_recent: '最近', sb_recent_title: '最近', sb_recent_empty: '暂无帖子', sb_recent_failed: '加载失败',
      sb_col_thread: '主题', sb_col_posts: '发布', sb_col_views: '观看人数', sb_col_last: '最新发布', sb_by: '由', sb_last_page: '查看最后一页',
    },
    {
      sb_lang: 'Language', sb_langNote: 'Switching language reloads the page', sb_rating: 'Rating', sb_theme: 'Theme',
      sb_rating_all: 'All', sb_rating_general: 'General', sb_rating_ecchi: 'Ecchi',
      sb_theme_system: 'System', sb_theme_light: 'Light', sb_theme_dark: 'Dark', sb_theme_auto_short: 'Auto',
      sb_recent: 'Recent', sb_recent_title: 'Recent', sb_recent_empty: 'No threads yet', sb_recent_failed: 'Failed to load',
      sb_col_thread: 'Thread', sb_col_posts: 'Posts', sb_col_views: 'Views', sb_col_last: 'Last post', sb_by: 'by', sb_last_page: 'Last page',
    },
    {
      sb_lang: '言語', sb_langNote: '言語を切り替えるとページが再読み込みされます', sb_rating: 'レーティング', sb_theme: 'テーマ',
      sb_rating_all: 'すべて', sb_rating_general: '一般', sb_rating_ecchi: '成人向け',
      sb_theme_system: 'システム', sb_theme_light: 'ライト', sb_theme_dark: 'ダーク', sb_theme_auto_short: '自動',
      sb_recent: '最近', sb_recent_title: '最近', sb_recent_empty: 'まだ投稿がありません', sb_recent_failed: '読み込みに失敗しました',
      sb_col_thread: 'スレッド', sb_col_posts: '投稿', sb_col_views: '閲覧数', sb_col_last: '最新の投稿', sb_by: '投稿者：', sb_last_page: '最後のページを見る',
    }
  );

  const LANGS = [['en', 'English'], ['ja', '日本語'], ['zh', '中文']];
  const RATINGS = ['all', 'general', 'ecchi'];
  const darkQuery = matchMedia('(prefers-color-scheme: dark)');

  // ── 主题「跟随系统」──────────────────────────────────────────────
  // 这段在 document-start 执行：站点还没读自己的主题设置，先把它改成系统当前的明暗，打开页面就是对的，不会闪一下。
  const themeMode = () => store.get('themeMode', 'system'); // system：跟随系统（默认）；site：照站点自己的设置（用户手选白天 / 夜晚后写入）
  if (themeMode() === 'system') {
    try { localStorage.setItem('theme', darkQuery.matches ? 'dark' : 'light'); } catch { /* 忽略 */ }
  }
  // 页面开着时系统切了明暗：去点站点的主题单选（收起态时单选不在页面上，临时展开一下）
  darkQuery.addEventListener('change', () => { if (themeMode() === 'system') pickRadio('theme', darkQuery.matches ? 'dark' : 'light'); });

  const menuEl = () => document.querySelector('.page > .menu');
  const radio = (name, value) => document.querySelector(`.menu input[type=radio][name="${name}"][value="${value}"]`);
  const current = (name) => (document.querySelector(`.menu input[type=radio][name="${name}"]:checked`) || {}).value || localStorage.getItem(name);

  function pickRadio(name, value) {
    const el = radio(name, value);
    if (el) { if (!el.checked) el.click(); return; }
    // 收起态单选不在页面上：临时展开、点选、再收起，让站点自己保存。期间关掉过渡并藏起侧栏，免得闪一下
    const toggle = document.querySelector('.header__menu');
    if (!toggle) return;
    const root = document.documentElement;
    root.classList.add('iwe-sb-quiet');
    toggle.click();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const r = radio(name, value);
      if (r && !r.checked) r.click();
      toggle.click();
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('iwe-sb-quiet')));
    }));
  }

  // ── 小菜单 ─────────────────────────────────────────────────────────
  let popover = null;
  let hoverTimer = 0;
  // 有鼠标的设备：悬停就开菜单、移开收起；触屏：点一下开、再点收起
  const canHover = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  function closePopover(instant) {
    clearTimeout(hoverTimer);
    if (!popover) return;
    const p = popover;
    popover = null;
    removeEventListener('pointerdown', onOutside, true);
    removeEventListener('keydown', onKey, true);
    if (instant === true || reduced()) { p.remove(); return; }
    p.classList.add('out'); // 收起也有动画，播完再摘
    p.addEventListener('animationend', () => p.remove(), { once: true });
    setTimeout(() => p.remove(), 300);
  }
  const holdPopover = () => clearTimeout(hoverTimer);
  const releasePopover = () => { clearTimeout(hoverTimer); hoverTimer = setTimeout(closePopover, 200); };
  const onOutside = (e) => { if (popover && !popover.contains(e.target) && !e.target.closest('.iwe-sb-btn')) closePopover(); };
  const onKey = (e) => { if (e.key === 'Escape') closePopover(); };

  function openPopover(anchor, items, toggle) {
    const again = popover && popover.dataset.for === anchor.dataset.kind;
    if (again) { if (toggle) closePopover(); else holdPopover(); return; } // 点同一个按钮 = 收起；悬停时已经开着就不动
    closePopover(true);
    document.querySelectorAll('.iwe-sb-pop.out').forEach((e) => e.remove());
    popover = h('div.iwe-sb-pop', { role: 'menu', onpointerenter: holdPopover, onpointerleave: (e) => { if (e.pointerType === 'mouse') releasePopover(); } }, items.map((it) => it.note ? h('div.iwe-sb-note', { role: 'note' }, it.note) :
      h('button.iwe-sb-item' + (it.on ? '.on' : ''), { type: 'button', role: 'menuitemradio', 'aria-checked': String(!!it.on), onclick: () => { closePopover(); it.pick(); } },
        h('span.iwe-sb-ico', it.icon), h('span.iwe-sb-label', it.label), h('span.iwe-sb-check', it.on ? icon('check', 14) : null))));
    popover.dataset.for = anchor.dataset.kind;
    popover.dataset.open = String(!anchor.closest('.menu:not(.menu--open)'));
    document.body.append(popover);
    // 展开态按钮在侧栏底部：菜单往上开、左边与按钮对齐；收起态按钮是窄窄一列图标：菜单开在它右边。放不下就换方向，并夹在视口内
    const r = anchor.getBoundingClientRect(), pr = popover.getBoundingClientRect();
    const side = !!anchor.closest('.menu:not(.menu--open)');
    let top, left;
    if (side) { top = Math.min(r.top, innerHeight - pr.height - 8); left = r.right + 8; }
    else {
      top = r.top - pr.height - 6;
      if (top < 8) top = Math.min(r.bottom + 6, innerHeight - pr.height - 8);
      left = Math.max(8, Math.min(r.left, innerWidth - pr.width - 8));
    }
    popover.style.top = Math.max(8, top) + 'px';
    popover.style.left = left + 'px';
    addEventListener('pointerdown', onOutside, true);
    addEventListener('keydown', onKey, true);
  }

  const svg = (s) => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild; };
  // 实心图标：与站点自己侧栏的图标同一套（Font Awesome Free 6 · Solid，CC BY 4.0，https://fontawesome.com/license/free），大小与笔画粗细才会一致
  const FA = {
    clock: [512, 512, 'M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z'],
    globe: [512, 512, 'M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z'],
    layers: [576, 512, 'M264.5 5.2c14.9-6.9 32.1-6.9 47 0l218.6 101c8.5 3.9 13.9 12.4 13.9 21.8s-5.4 17.9-13.9 21.8l-218.6 101c-14.9 6.9-32.1 6.9-47 0L45.9 149.8C37.4 145.8 32 137.3 32 128s5.4-17.9 13.9-21.8L264.5 5.2zM476.9 209.6l53.2 24.6c8.5 3.9 13.9 12.4 13.9 21.8s-5.4 17.9-13.9 21.8l-218.6 101c-14.9 6.9-32.1 6.9-47 0L45.9 277.8C37.4 273.8 32 265.3 32 256s5.4-17.9 13.9-21.8l53.2-24.6 152 70.2c23.4 10.8 50.4 10.8 73.8 0l152-70.2zm-152 198.2l152-70.2 53.2 24.6c8.5 3.9 13.9 12.4 13.9 21.8s-5.4 17.9-13.9 21.8l-218.6 101c-14.9 6.9-32.1 6.9-47 0L45.9 405.8C37.4 401.8 32 393.3 32 384s5.4-17.9 13.9-21.8l53.2-24.6 152 70.2c23.4 10.8 50.4 10.8 73.8 0z'],
    half: [512, 512, 'M448 256c0-106-86-192-192-192V448c106 0 192-86 192-192zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z'],
    sun: [24, 24, '<circle cx="12" cy="12" r="5.2"/><path d="M12 1.6a1.4 1.4 0 0 1 1.4 1.4v2.6a1.4 1.4 0 0 1-2.8 0V3A1.4 1.4 0 0 1 12 1.6Z" transform="rotate(0 12 12)"/><path d="M12 1.6a1.4 1.4 0 0 1 1.4 1.4v2.6a1.4 1.4 0 0 1-2.8 0V3A1.4 1.4 0 0 1 12 1.6Z" transform="rotate(45 12 12)"/><path d="M12 1.6a1.4 1.4 0 0 1 1.4 1.4v2.6a1.4 1.4 0 0 1-2.8 0V3A1.4 1.4 0 0 1 12 1.6Z" transform="rotate(90 12 12)"/><path d="M12 1.6a1.4 1.4 0 0 1 1.4 1.4v2.6a1.4 1.4 0 0 1-2.8 0V3A1.4 1.4 0 0 1 12 1.6Z" transform="rotate(135 12 12)"/><path d="M12 1.6a1.4 1.4 0 0 1 1.4 1.4v2.6a1.4 1.4 0 0 1-2.8 0V3A1.4 1.4 0 0 1 12 1.6Z" transform="rotate(180 12 12)"/><path d="M12 1.6a1.4 1.4 0 0 1 1.4 1.4v2.6a1.4 1.4 0 0 1-2.8 0V3A1.4 1.4 0 0 1 12 1.6Z" transform="rotate(225 12 12)"/><path d="M12 1.6a1.4 1.4 0 0 1 1.4 1.4v2.6a1.4 1.4 0 0 1-2.8 0V3A1.4 1.4 0 0 1 12 1.6Z" transform="rotate(270 12 12)"/><path d="M12 1.6a1.4 1.4 0 0 1 1.4 1.4v2.6a1.4 1.4 0 0 1-2.8 0V3A1.4 1.4 0 0 1 12 1.6Z" transform="rotate(315 12 12)"/>'], // 自画的实心太阳：Font Awesome 的 sun 缩小后像齿轮，会被当成「设置」
    moon: [384, 512, 'M223.5 32C100 32 0 132.3 0 256S100 480 223.5 480c60.6 0 115.5-24.2 155.8-63.4c5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6c-96.9 0-175.5-78.8-175.5-176c0-65.8 36-123.1 89.3-153.3c6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z'],
    eye: [576, 512, 'M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z'],
    flame: [448, 512, 'M159.3 5.4c7.8-7.3 19.9-7.2 27.7 .1c27.6 25.9 53.5 53.8 77.7 84c11-14.4 23.5-30.1 37-42.9c7.9-7.4 20.1-7.4 28 .1c34.6 33 63.9 76.6 84.5 118c20.3 40.8 33.8 82.5 33.8 111.9C448 404.2 348.2 512 224 512C98.4 512 0 404.1 0 276.5c0-38.4 17.8-85.3 45.4-131.7C73.3 97.7 112.7 48.6 159.3 5.4zM225.7 416c25.3 0 47.7-7 68.8-21c42.1-29.4 53.4-88.2 28.1-134.4c-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5c-16.5-21-46-58.5-62.8-79.8c-6.3-8-18.3-8.1-24.7-.1c-33.8 42.5-50.8 69.3-50.8 99.4C112 375.4 162.6 416 225.7 416z'],
  };
  const fa = (name, n) => { const [w, h, d] = FA[name]; return svg(`<svg viewBox="0 0 ${w} ${h}" width="${n}" height="${n}" fill="currentColor" aria-hidden="true" focusable="false">${d[0] === '<' ? d : `<path d="${d}"/>`}</svg>`); };
  const THEME_ICON = { system: 'half', light: 'sun', dark: 'moon' };
  const RATING_ICON = { all: 'layers', general: 'eye', ecchi: 'flame' };

  function langLabel(v) { return (LANGS.find((x) => x[0] === v) || [v, v])[1]; }

  function buildBar() {
    const bar = h('div.iwe-sb-bar');
    const btn = (kind, title, build) => {
      const b = h('button.iwe-sb-btn', { type: 'button', title, 'aria-label': title, 'aria-haspopup': 'menu',
        onclick: (e) => openPopover(e.currentTarget, build(), !canHover()),
        onpointerenter: (e) => { if (e.pointerType === 'mouse') { holdPopover(); openPopover(e.currentTarget, build(), false); } },
        onpointerleave: (e) => { if (e.pointerType === 'mouse') releasePopover(); } });
      b.dataset.kind = kind;
      return b;
    };
    const lang = btn('lang', t('sb_lang'), () => (LANGS.map(([v, label]) => ({ label, icon: fa('globe', 16), on: current('locale') === v, pick: () => pickRadio('locale', v) })).concat([{ note: t('sb_langNote') }])));
    const rating = btn('rating', t('sb_rating'), () => (RATINGS.map((v) => ({ label: t('sb_rating_' + v), icon: fa(RATING_ICON[v], 16), on: current('rating') === v, pick: () => pickRadio('rating', v) }))));
    const theme = btn('theme', t('sb_theme'), () => {
      const mode = themeMode();
      return ([
        { label: t('sb_theme_system'), icon: fa('half', 16), on: mode === 'system', pick: () => { store.set('themeMode', 'system'); pickRadio('theme', darkQuery.matches ? 'dark' : 'light'); refresh(); } },
        { label: t('sb_theme_light'), icon: fa('sun', 16), on: mode !== 'system' && current('theme') === 'light', pick: () => { store.set('themeMode', 'site'); pickRadio('theme', 'light'); } },
        { label: t('sb_theme_dark'), icon: fa('moon', 16), on: mode !== 'system' && current('theme') === 'dark', pick: () => { store.set('themeMode', 'site'); pickRadio('theme', 'dark'); } },
      ]);
    });
    bar.append(lang, rating, theme);
    // 按钮上显示当前值，扫一眼就知道现在是什么设置
    function refresh() {
      const lv = current('locale'), rv = current('rating'), tv = current('theme'), sys = themeMode() === 'system';
      const tk = sys ? 'system' : tv === 'dark' ? 'dark' : 'light';
      lang.replaceChildren(fa('globe', 18), h('span', langLabel(lv)));
      rating.replaceChildren(fa(RATING_ICON[RATINGS.includes(rv) ? rv : 'all'], 18), h('span', t('sb_rating_' + (RATINGS.includes(rv) ? rv : 'all'))));
      theme.replaceChildren(fa(THEME_ICON[tk], 18), h('span', t(sys ? 'sb_theme_auto_short' : 'sb_theme_' + tk)));
      bar.dataset.sig = [lv, rv, tv, sys].join('|');
    }
    refresh();
    bar.refresh = refresh;
    return bar;
  }

  // 收起态没有单选，站点只放三个会展开侧栏的图标钮；这里换成我们的竖排图标（站点那三个只用样式藏起来）。
  // 收起态下选完一项要借「展开→点单选→收起」才能让站点自己保存：这一瞬间用 iwe-sb-quiet 关掉过渡并藏起侧栏，免得闪一下
  site.register('sidebar', {
    css: `
.page > .menu.menu--open > form.menu__form,.page > .menu:not(.menu--open) > ul.menu__option__toggle{display:none!important}
html.iwe-sb-quiet .page > .menu,html.iwe-sb-quiet .page > .menu *{transition:none!important;animation:none!important}
html.iwe-sb-quiet .page > .menu.menu--open{visibility:hidden}
/* 侧栏是固定定位的滚动容器：改成纵向弹性布局，底栏 margin-top:auto 贴底；内容比屏幕长时靠 sticky 仍钉在可视区底部。
   只在站点自己显示侧栏的时候改（≥992px，或手机上点开后 menu--open）：站点在窄屏默认 display:none，不能被我们盖掉 */
@media (min-width:992px){.page > .menu{display:flex;flex-direction:column}}
.page > .menu.menu--open{display:flex;flex-direction:column}
.page > .menu > *{flex:none}
.iwe-sb-bar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:8px 8px 16px;margin-top:auto;position:sticky;bottom:0;background:inherit;border-top:1px solid rgba(128,128,128,.28)}
.iwe-sb-btn{appearance:none;display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;height:40px;padding:0 4px;border:0;border-radius:5px;background:transparent;color:inherit;font:13px/1 Roboto,Arial,sans-serif;cursor:pointer;transition:background .15s}
.iwe-sb-btn:hover,.iwe-sb-btn[aria-expanded=true]{background:rgba(128,128,128,.22)}
.iwe-sb-btn:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}
.iwe-sb-btn span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iwe-sb-btn svg{flex:none}
.page > .menu:not(.menu--open) .iwe-sb-bar{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0 16px;border-top:0}
.page > .menu:not(.menu--open) .iwe-sb-btn{width:44px;padding:0}
@media (min-width:992px){.iwe-sb-bar,.page > .menu:not(.menu--open) .iwe-sb-bar{padding-bottom:0}}
.page > .menu:not(.menu--open) .iwe-sb-btn span{display:none}
.iwe-sb-pop{position:fixed;z-index:10050;min-width:164px;padding:4px;border-radius:10px;background:var(--card);color:var(--fg);border:1px solid var(--line);box-shadow:var(--shadow);font-size:14px;animation:iwe-sb-in .14s var(--ease)}
@keyframes iwe-sb-in{from{opacity:0;transform:translateY(4px) scale(.98)}}
@keyframes iwe-sb-out{to{opacity:0;transform:translateY(4px) scale(.98)}}
.iwe-sb-pop.out{animation:iwe-sb-out .12s var(--ease) forwards;pointer-events:none}
@media (prefers-reduced-motion:reduce){.iwe-sb-pop,.iwe-sb-pop.out{animation:none}}
.iwe-sb-item{appearance:none;display:flex;align-items:center;gap:10px;width:100%;height:36px;padding:0 10px;border:0;border-radius:5px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.iwe-sb-note{padding:6px 10px 4px;margin-top:2px;border-top:1px solid var(--line,rgba(128,128,128,.25));font-size:12px;opacity:.65}
.iwe-sb-item:hover{background:var(--sunk)}
.iwe-sb-item.on{font-weight:600}
.iwe-sb-ico{display:inline-flex;flex:none;color:var(--fg2)}
.iwe-sb-label{flex:1;white-space:nowrap}
.iwe-sb-check{display:inline-flex;flex:none;width:14px;color:var(--blue)}
.page > .menu:not(.menu--open) .iwe-forum-toggle,.page > .menu:not(.menu--open) .iwe-forum-children{display:none}
.iwe-forum-toggle{cursor:pointer}
`,
    scan() {
      const menu = menuEl();
      if (!menu) { closePopover(); return; }
      // 侧栏展开 / 收起时按钮挪了位置：开着的弹层跟不上，直接关掉
      if (popover && popover.dataset.open !== String(menu.classList.contains('menu--open'))) closePopover();
      let bar = menu.querySelector(':scope > .iwe-sb-bar');
      if (!bar) { bar = buildBar(); menu.append(bar); }
      // 站点把单选的值改了（包括我们点的）：按钮上的文字跟着变。收起态单选不在页面上，取本地存的值
      const sig = [current('locale'), current('rating'), current('theme'), themeMode() === 'system'].join('|');
      if (bar.dataset.sig !== sig) bar.refresh();
      if (menu.lastElementChild !== bar) menu.append(bar); // 站点重渲染后可能在后面又插了东西：保持在最底下
    },
    leave: () => closePopover(true),
  });

  // ── 论坛子菜单 ───────────────────────────────────────────────────
  const RECENT_HREF = '/forum?iwe=recent';
  const isRecent = () => location.pathname === '/forum' && new URLSearchParams(location.search).get('iwe') === 'recent';
  const recentPage = () => Math.max(0, parseInt(new URLSearchParams(location.search).get('page') || '0', 10) || 0);
  const recentHref = (page) => RECENT_HREF + (page > 0 ? '&page=' + page : '');
  function go(href) {
    history.pushState({}, '', href);
    dispatchEvent(new PopStateEvent('popstate'));
    scrollTo(0, 0);
    site.schedule();
  }

  // ── 页脚「最近的论坛帖子」：标题变成链接，点了进我们的「最近」页 ────────────────
  // 站点页脚结构：卡片里依次是 图标(.icon)、标题(.text，加粗)、ul.footer__threads。标题不是 <a>，
  // 所以这里不换节点（站点以后还要在上面更新文字），只加样式、点击和键盘处理；Ctrl / Cmd / 中键仍在新标签打开。
  site.register('footerRecent', {
    css: `
.iwe-footer-recent{cursor:pointer;color:var(--primary,#1ab394)!important}
.iwe-footer-recent:hover,.iwe-footer-recent:focus-visible{text-decoration:underline}
.iwe-footer-recent:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:3px}
`,
    scan() {
      const ul = document.querySelector('.footer ul.footer__threads');
      const title = ul && ul.previousElementSibling;
      if (!title || title.dataset.iweRecent) return;
      title.dataset.iweRecent = '1';
      const icon = title.previousElementSibling && title.previousElementSibling.classList.contains('icon') ? title.previousElementSibling : null;
      const open = (e) => {
        if (e.type === 'auxclick' ? e.button !== 1 : e.button !== 0) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.type === 'auxclick') { window.open(RECENT_HREF, '_blank'); return; }
        e.preventDefault(); e.stopPropagation();
        go(RECENT_HREF);
      };
      for (const el of [title, icon].filter(Boolean)) {
        el.classList.add('iwe-footer-recent');
        el.setAttribute('role', 'link'); el.tabIndex = 0;
        el.addEventListener('click', open);
        el.addEventListener('auxclick', open);
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(RECENT_HREF); } });
      }
    },
  });

  site.register('forumMenu', {
    // 子项缩进：站点自己「视频」下的子项和上一级同样从 24px 起（只有一个空图标位撑出 8px），看不出层级。
    // 「最近」让图标对齐到上一级文字的起点（24px 内边距 + 25px 图标列 + 16px 间距 = 65px），一眼就是下一层。
    css: `
.page > .menu ul.iwe-forum-children > li > a{padding-left:65px}
.iwe-forum-children .icon{display:inline-flex;align-items:center;justify-content:center;width:16px;opacity:.8}
`,
    scan() {
      const menu = menuEl();
      const link = menu && menu.querySelector('.menu__item > a[href="/forum"]');
      if (!link || !menu.classList.contains('menu--open')) return;
      const item = link.parentElement, li = item.parentElement;
      if (!item.querySelector(':scope > .iwe-forum-toggle')) {
        // 箭头照抄「视频」项那个按钮的图标，样式由站点的 .menu__item > button 规则管
        const videoBtn = menu.querySelector('.menu__item > a[href="/videos"] + button');
        const btn = h('button.iwe-forum-toggle', { type: 'button', 'aria-label': t('sb_recent'), onclick: (e) => { e.preventDefault(); store.set('forumSubOpen', !store.get('forumSubOpen', false)); site.schedule(); } });
        if (videoBtn) btn.innerHTML = videoBtn.innerHTML; else btn.append(icon('chevronDown', 16));
        item.append(btn);
      }
      const open = store.get('forumSubOpen', false) || isRecent();
      let sub = li.querySelector(':scope > .iwe-forum-children');
      if (open && !sub) {
        const a = h('a', { href: RECENT_HREF, onclick: (e) => { e.preventDefault(); go(RECENT_HREF); } },
          h('div.icon.mr-2', fa('clock', 20)), h('div.text.text--inline', t('sb_recent')));
        sub = h('ul.menu__children.iwe-forum-children', h('li', a));
        li.append(sub);
      } else if (!open && sub) sub.remove();
      const btn = item.querySelector(':scope > .iwe-forum-toggle');
      if (btn) btn.style.transform = open ? 'rotate(180deg)' : '';
      // 在「最近」页时，子项高亮、论坛项不再显示为当前页
      if (sub) sub.querySelector('a').classList.toggle('active', isRecent());
    },
  });

  // ── 「最近」页 ─────────────────────────────────────────────────────
  // 地址是 /forum?iwe=recent[&page=N]（N 从 0 起，和站点其余列表的 page 一致）：
  // 站点照常渲染论坛首页，我们把内容区里站点的东西藏起来（只藏不删），换上自己的整页：
  // 面包屑 + 标题 + 与板块页同款的表头和行 + 分页条。分页条、模式切换、模式设置全部来自 92-pager.js 的 iwePagerKit。
  // 接口 /forum/threads?page=N&limit=20 里的 count 是全站帖子总数（page=571 只剩 12 条，count=11432），可以算出总页数。
  const PAGE_LIMIT = 20;
  let recent = null; // 当前页面的状态，见 build()
  const rtf = () => new Intl.RelativeTimeFormat(uiLocale(), { numeric: 'auto' });
  function ago(iso) {
    const s = (new Date(iso).getTime() - Date.now()) / 1000;
    const units = [['year', 31536000], ['month', 2592000], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [u, sec] of units) if (Math.abs(s) >= sec) return rtf().format(Math.round(s / sec), u);
    return rtf().format(Math.round(s), 'second');
  }
  const kNum = (n) => { n = +n || 0; return n < 1000 ? String(n) : n < 1e6 ? (n / 1e3).toFixed(1) + 'K' : (n / 1e6).toFixed(1) + 'M'; };
  const threadHref = (th) => `/forum/${th.section}/${th.id}/${th.slug || ''}`;
  const userLink = (u) => (u ? h('a.username.d-inline', { href: '/profile/' + u.username, title: u.name }, h('div.text.text--inline.text--small', u.name || u.username)) : null);

  function row(th) {
    const last = th.lastPost;
    const lastPage = Math.max(1, Math.ceil((th.numPosts || 1) / 20));
    return h('div.row.page-forumSection__thread',
      h('div.col-6.col-sm-5',
        h('div.text.text--bold', th.locked ? h('div.icon.mr-2', icon('lock', 14)) : null, h('a', { href: threadHref(th) }, th.title)),
        h('div.page-forumSection__thread__bottom',
          h('div.text.text--small', h('a', { href: '/forum/' + th.section }, th.section)),
          h('div.text.text--small.ml-2', ago(th.createdAt)),
          lastPage > 1 && h('a.ml-2', { href: threadHref(th) + '?page=' + (lastPage - 1) }, h('div.text.text--small', t('sb_last_page'))))),
      h('div.col-3.col-sm-2', String(th.numPosts ?? 0)),
      h('div.col-3.col-sm-2', kNum(th.numViews)),
      h('div.col-3.d-none.d-sm-block', last ? h('div',
        h('div.text.text--muted.text--small', ago(last.createdAt || th.updatedAt)),
        h('div.text.text--small', t('sb_by') + ' ', userLink(last.user))) : null));
  }

  const fetchPage = (page) => api.call(`/forum/threads?page=${page}&limit=${PAGE_LIMIT}`, { auth: 'auto' });
  // 加载中的骨架：与帖子行同样的版式，两条灰条带高光流动；整块淡入。加载完成后被真实行替换（真实行再依次淡入上移）
  const skeleton = () => h('div.iwe-skel-list', { 'aria-busy': 'true', role: 'status' },
    Array.from({ length: 8 }, (_, i) => h('div.iwe-skel-row', h('div.iwe-skel-line.w1', { style: { maxWidth: (46 + ((i * 17) % 30)) + '%' } }), h('div.iwe-skel-line.w2'))));
  const rowsIn = (list) => list.map((x, i) => { const e = row(x); e.style.setProperty('--i', String(Math.min(i, 12))); return e; });
  const noteRow = (text) => h('div.text.text--muted', { style: { padding: '24px 12px' } }, text);

  // 传统分页：一次只显示一页，翻页走地址栏（浏览器前进 / 后退可用）
  async function loadPage(r, page) {
    r.rows.classList.add('iwe-recent__loading');
    const seq = r.seq;
    try {
      const j = await fetchPage(page);
      if (recent !== r || r.seq !== seq) return;
      const list = j.results || [];
      r.total = Math.max(1, Math.ceil((j.count || 0) / (j.limit || PAGE_LIMIT)));
      r.rows.replaceChildren(...(list.length ? rowsIn(list) : [noteRow(t('sb_recent_empty'))]));
    } catch (e) {
      if (recent !== r || r.seq !== seq) return;
      r.rows.replaceChildren(noteRow(t('sb_recent_failed') + (e && e.text ? sepColon() + e.text : '')));
    } finally {
      if (recent === r && r.seq === seq) {
        r.rows.classList.remove('iwe-recent__loading');
        iwePagerKit.fillBar(r.bar, { cur: page + 1, total: r.total, hasNext: r.total ? page + 1 < r.total : null, go: (n) => go(recentHref(n - 1)), canWaterfall: true });
      }
    }
  }

  // 瀑布流：从地址栏的页码起往后接，滚到底自动再拉
  function paintMore(r) {
    const w = r.wf;
    const text = w.failed ? t('pager_failed') : w.loading ? t('pager_loading') : w.done ? t('pager_noMore')
      : w.total ? t('pager_loadedOf', { cur: w.next, total: w.total }) : t('pager_loaded', { cur: w.next });
    iwePagerKit.fillMore(r.bar, { loading: w.loading, failed: w.failed, text, retry: () => loadMore(r) });
  }
  async function loadMore(r) {
    const w = r.wf;
    if (recent !== r || w.loading || w.done) return;
    w.loading = true; w.failed = false; paintMore(r);
    const seq = r.seq;
    try {
      const j = await fetchPage(w.next);
      if (recent !== r || r.seq !== seq) return;
      const list = j.results || [];
      r.rows.querySelector(':scope > .iwe-skel-list')?.remove();
      r.rows.append(...rowsIn(list));
      w.total = Math.max(1, Math.ceil((j.count || 0) / (j.limit || PAGE_LIMIT)));
      w.next++;
      w.done = !list.length || w.next >= w.total;
      if (!r.rows.children.length) r.rows.append(noteRow(t('sb_recent_empty')));
    } catch (e) {
      if (recent === r && r.seq === seq) { w.failed = true; r.rows.querySelector(':scope > .iwe-skel-list')?.remove(); console.error('[iwe] recent', e); }
    } finally {
      if (recent === r && r.seq === seq) {
        w.loading = false; paintMore(r);
        // 一屏没填满时哨兵还在视口里，观察器不会再触发：主动再拉
        if (!w.done && !w.failed) requestAnimationFrame(() => { if (r.bar.isConnected && r.bar.getBoundingClientRect().top < innerHeight + 600) loadMore(r); });
      }
    }
  }

  function teardown() {
    if (!recent) return;
    if (recent.io) recent.io.disconnect();
    recent.el.remove();
    document.querySelectorAll('.iwe-recent-on').forEach((el) => el.classList.remove('iwe-recent-on'));
    recent = null;
  }

  /** 按当前模式和地址栏页码（重新）加载。模式或页码变了才会走到这里。 */
  function reload(r) {
    r.seq++;
    r.mode = iwePagerKit.mode(); r.page = recentPage();
    r.rows.replaceChildren(skeleton()); // 一开始就显示骨架，不留空白页
    r.wf = { next: r.page, loading: false, done: false, failed: false, total: null };
    if (r.io) { r.io.disconnect(); r.io = null; }
    r.top.replaceChildren();
    if (r.mode === 'waterfall') {
      r.top.append(iwePagerKit.modeSwitch());
      paintMore(r);
      r.io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) loadMore(r); }, { rootMargin: '600px 0px' });
      r.io.observe(r.bar);
      loadMore(r);
    } else {
      loadPage(r, r.page);
    }
  }

  function build(section) {
    const forumLink = menuEl() && menuEl().querySelector('.menu__item > a[href="/forum"] .text');
    const rows = h('div.page-forumSection__threads.iwe-recent__rows');
    const bar = h('nav.iwe-pager', { 'aria-label': t('pager_traditional') }); // 不带 data-iwe-pager-bar：那个标记是 92 里「接管站点分页」的栏，会被它清理
    const top = h('div.iwe-pager-top');
    const el = h('div.iwe-recent.container-fluid',
      h('ul.breadcrumbs', h('li', h('a', { href: '/forum' }, (forumLink && forumLink.textContent.trim()) || 'Forum'))),
      h('div.text.text--h1.text--bold', t('sb_recent_title')),
      top,
      h('div.row.page-forumSection__header',
        h('div.col-6.col-sm-5', h('div.text.text--bold', t('sb_col_thread'))), h('div.col-3.col-sm-2', h('div.text.text--bold', t('sb_col_posts'))),
        h('div.col-3.col-sm-2', h('div.text.text--bold', t('sb_col_views'))), h('div.col-sm-3.d-none.d-sm-block', h('div.text.text--bold', t('sb_col_last')))),
      rows, bar);
    section.classList.add('iwe-recent-on');
    section.append(el);
    recent = { el, rows, bar, top, seq: 0, mode: null, page: -1, total: null, io: null, wf: null };
  }

  // 站内链接交给站点路由，不整页刷新（这些行是我们自己建的，没有站点的点击处理）
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('.iwe-recent .page-forumSection__thread a[href^="/"], .iwe-recent .breadcrumbs a[href^="/"]');
    if (!a) return;
    e.preventDefault();
    go(a.getAttribute('href'));
  }, true);

  // 模式在别处（顶部 / 底部的切换钮）改了：这一页按新模式重来
  if (iwePagerKit) iwePagerKit.onMode(() => { if (recent) { recent.mode = null; site.schedule(); } });

  site.register('forumRecent', {
    match: () => isRecent(),
    css: `
section.content.iwe-recent-on > :not(.iwe-recent){display:none!important}
.iwe-recent{padding-bottom:40px}
/* 板块页的样式随路由按需加载，从论坛首页进来时还没有：这里补上同款（取站点自己的配色变量） */
.iwe-recent .breadcrumbs{list-style:none;padding:0;margin:0 0 15px}
.iwe-recent .breadcrumbs li{display:inline-block}
.iwe-recent .breadcrumbs li::after{display:inline-block;padding:0 8px;content:"»"}
.iwe-recent .breadcrumbs li:last-child::after{content:none}
.iwe-recent .page-forumSection__header{background:var(--body-dark,rgba(128,128,128,.14));padding:8px;margin-top:15px}
.iwe-recent .page-forumSection__thread{display:flex;align-items:center;padding:8px;background:var(--body-alt,transparent)}
.iwe-recent .page-forumSection__thread:nth-child(2n){background:var(--body-dark,rgba(128,128,128,.14))}
.iwe-recent .page-forumSection__thread__bottom{display:flex;align-items:center}
.iwe-recent .iwe-pager-top{margin:12px 0 8px}
.iwe-recent__rows{transition:opacity .15s}
.iwe-recent__loading{pointer-events:none}
/* 加载骨架 + 行进场 */
.iwe-skel-list{animation:iwe-skel-in .22s ease-out}
.iwe-skel-row{display:flex;align-items:center;gap:16px;padding:14px 8px}
.iwe-skel-row:nth-child(2n){background:var(--body-dark,rgba(128,128,128,.14))}
.iwe-skel-line{height:12px;border-radius:6px;background:linear-gradient(90deg,rgba(128,128,128,.16) 25%,rgba(128,128,128,.34) 50%,rgba(128,128,128,.16) 75%);background-size:200% 100%;animation:iwe-skel-shimmer 1.3s ease-in-out infinite}
.iwe-skel-line.w1{flex:1 1 auto}
.iwe-skel-line.w2{flex:0 0 18%}
.iwe-recent__rows > .page-forumSection__thread{animation:iwe-row-in .28s ease-out both;animation-delay:calc(var(--i,0) * 20ms)}
@keyframes iwe-skel-shimmer{to{background-position:-200% 0}}
@keyframes iwe-skel-in{from{opacity:0}}
@keyframes iwe-row-in{from{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.iwe-skel-line{animation:none}.iwe-recent__rows > .page-forumSection__thread{animation:none}}
`,
    scan() {
      const section = document.querySelector('section.content');
      if (!section || !iwePagerKit) return;
      if (!recent || !section.contains(recent.el)) { teardown(); build(section); }
      section.classList.add('iwe-recent-on'); // 侧栏展开 / 收起时站点会重设 section 的 class，把我们的标记冲掉：每次都补上
      if (recent.mode !== iwePagerKit.mode() || recent.page !== recentPage()) reload(recent);
    },
    leave: teardown,
  });
})();

// ── 97-tagfilter.js ─────────────────────────────────────────────
// 视频/图库列表页的增强版标签筛选：搜索标签、显示译名、记住常用标签、改 URL 参数刷新列表。
//
// URL 参数 `?tags=a,b` 是「同时包含」：`/videos?tags=mikumikudance,dance` 返回的 32 条全部同时带这两个标签。
// （和搜索框里的 `{tags:[a,b]}` 不一样，那个是「任一」。）

// 增强版标签筛选给别的页面复用（订阅页筛选，见 99-subfilter.js）；在本文件里赋值
let iweTagFilterKit = null;

(() => { // 作用域隔离，防止变量名冲突

defineStrings({
  tagfilter_search: '搜索标签',
  tagfilter_recent: '最近用过',
  tagfilter_common: '常用标签',
  tagfilter_emptyHint: '搜索并点选标签来筛选。用过的标签会留在这里，常用的可以在「管理标签」里收藏。',
  tagfilter_pinnedMark: '已收藏',
  tagfilter_manageTags: '管理标签',
  tagfilter_display: '标签显示',
  tagfilter_displayTranslated: '译名',
  tagfilter_displayOriginal: '原名',
  tagfilter_backToOriginal: '切回原版筛选',
  tagfilter_useEnhanced: '使用增强筛选',
  tagfilter_noResults: '无结果',
  tagfilter_saved: '已保存标签组合',
  tagfilter_saveCurrent: '保存当前组合',
  tagfilter_saveName: '给这组标签起个名字',
  tagfilter_save: '保存',
  tagfilter_cancel: '取消',
  tagfilter_rename: '重命名',
  tagfilter_delete: '删除',
  tagfilter_pinned: '收藏标签',
  tagfilter_done: '完成',
  tagfilter_clearRecent: '清空最近',
  tagfilter_pin: '收藏',
  tagfilter_unpin: '取消收藏',
  tagfilter_forget: '从最近移除',
  tagfilter_defaultName: '标签组合 {n}',
  tagfilter_reset: '重置',
  tagfilter_close: '关闭',
  tagfilter_manageTitle: '管理标签与筛选',
  tagfilter_manageEmpty: '暂无内容',
  tagfilter_renamePrompt: '新的名字',
  tagfilter_tabTags: '标签',
  tagfilter_tabFilters: '筛选',
}, {
  tagfilter_search: 'Search Tags',
  tagfilter_recent: 'Recently Used',
  tagfilter_common: 'Your Tags',
  tagfilter_emptyHint: 'Search and pick tags to filter. Tags you use stay here; star your favorites in Manage Tags.',
  tagfilter_pinnedMark: 'Favorite',
  tagfilter_manageTags: 'Manage Tags',
  tagfilter_display: 'Show tags as',
  tagfilter_displayTranslated: 'Translated',
  tagfilter_displayOriginal: 'Original',
  tagfilter_backToOriginal: 'Back to Original Filter',
  tagfilter_useEnhanced: 'Use Enhanced Filter',
  tagfilter_noResults: 'No Results',
  tagfilter_saved: 'Saved Tag Sets',
  tagfilter_saveCurrent: 'Save current tags',
  tagfilter_saveName: 'Name this tag set',
  tagfilter_save: 'Save',
  tagfilter_cancel: 'Cancel',
  tagfilter_rename: 'Rename',
  tagfilter_delete: 'Delete',
  tagfilter_pinned: 'Favorite Tags',
  tagfilter_done: 'Done',
  tagfilter_clearRecent: 'Clear Recent',
  tagfilter_pin: 'Favorite',
  tagfilter_unpin: 'Unfavorite',
  tagfilter_forget: 'Remove from recent',
  tagfilter_defaultName: 'Tag set {n}',
  tagfilter_reset: 'Reset',
  tagfilter_close: 'Close',
  tagfilter_manageTitle: 'Manage tags & filters',
  tagfilter_manageEmpty: 'Nothing here yet',
  tagfilter_renamePrompt: 'New name',
  tagfilter_tabTags: 'Tags',
  tagfilter_tabFilters: 'Filters',
}, {
  tagfilter_search: 'タグを検索',
  tagfilter_recent: '最近使用',
  tagfilter_common: 'よく使うタグ',
  tagfilter_emptyHint: 'タグを検索して選ぶと絞り込めます。使ったタグはここに残り、「タグを管理」でお気に入りに登録できます。',
  tagfilter_pinnedMark: 'お気に入り',
  tagfilter_manageTags: 'タグを管理',
  tagfilter_display: 'タグの表示',
  tagfilter_displayTranslated: '翻訳',
  tagfilter_displayOriginal: '原文',
  tagfilter_backToOriginal: '標準の絞り込みに戻す',
  tagfilter_useEnhanced: '拡張絞り込みを使う',
  tagfilter_noResults: '結果なし',
  tagfilter_saved: '保存したタグセット',
  tagfilter_saveCurrent: '現在の組み合わせを保存',
  tagfilter_saveName: 'このタグセットに名前を付ける',
  tagfilter_save: '保存',
  tagfilter_cancel: 'キャンセル',
  tagfilter_rename: '名前を変更',
  tagfilter_delete: '削除',
  tagfilter_pinned: 'お気に入りタグ',
  tagfilter_done: '完了',
  tagfilter_clearRecent: '履歴を消去',
  tagfilter_pin: 'お気に入りに追加',
  tagfilter_unpin: 'お気に入りから外す',
  tagfilter_forget: '最近から削除',
  tagfilter_defaultName: 'タグセット {n}',
  tagfilter_reset: 'リセット',
  tagfilter_close: '閉じる',
  tagfilter_manageTitle: 'タグと絞り込みの管理',
  tagfilter_manageEmpty: 'まだありません',
  tagfilter_renamePrompt: '新しい名前',
  tagfilter_tabTags: 'タグ',
  tagfilter_tabFilters: '絞り込み',
});

// 从 URL 读取当前选中的标签
function getSelectedTagsFromUrl() {
  const params = new URLSearchParams(location.search);
  const tags = params.get('tags');
  if (!tags) return [];
  return tags.split(',').map(id => id.trim()).filter(Boolean);
}

// 应用筛选：改 URL 后发 popstate，站点路由会按新参数重新拉列表（已实测，不用整页刷新）。换了标签就回到第一页
function applyTagFilter(tagIds) {
  const url = new URL(location.href);
  if (tagIds.length) url.searchParams.set('tags', tagIds.join(','));
  else url.searchParams.delete('tags');
  url.searchParams.delete('page');
  listNavigate(url);
}

// 最近用过的标签（记在 store 里）
const recentTags = {
  get() { return store.get('tagfilterRecent', []); },
  add(id) {
    const list = recentTags.get();
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1); // 已有就提到最前
    list.unshift(id);
    store.set('tagfilterRecent', list.slice(0, 20));
  },
  remove(id) { store.set('tagfilterRecent', recentTags.get().filter((x) => x !== id)); },
  clear() { store.set('tagfilterRecent', []); },
};

// 收藏标签：手动固定的常用标签，不会被「最近」挤掉
const pinnedTags = {
  get() { return store.get('tagfilterPinned', []); },
  has(id) { return pinnedTags.get().includes(id); },
  toggle(id) { const l = pinnedTags.get(); store.set('tagfilterPinned', l.includes(id) ? l.filter((x) => x !== id) : [...l, id]); },
};

// 已保存标签组合：只存标签（不含排序、日期、评级），所有列表页共用一份（视频 / 图库 / 订阅都能用同一组）。
// 存储键沿用 'tagfilterSaved'：早期版本存的是整条地址参数（query），读的时候只取其中的 tags，没有标签的旧条目不显示
const tagsOfQuery = (q) => (new URLSearchParams(q || '').get('tags') || '').split(',').map((x) => x.trim()).filter(Boolean);
const tagSetKey = (ids) => [...ids].sort().join(',');
const savedFilters = {
  all() { return store.get('tagfilterSaved', []); },
  /** 可用的标签组合（有标签的条目，同一组标签只留第一条） */
  list() {
    const seen = new Set();
    return savedFilters.all().filter((f) => {
      const k = tagSetKey(tagsOfQuery(f.query));
      if (!k || seen.has(k)) return false;
      seen.add(k); return true;
    });
  },
  add(path, name, query) {
    const f = { id: 'sf' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), path, name, query };
    store.set('tagfilterSaved', [...savedFilters.all(), f]);
    return f;
  },
  rename(id, name) { store.set('tagfilterSaved', savedFilters.all().map((f) => (f.id === id ? { ...f, name } : f))); },
  remove(id) {
    const list = savedFilters.all();
    const index = list.findIndex((f) => f.id === id);
    if (index < 0) return null;
    store.set('tagfilterSaved', list.filter((f) => f.id !== id));
    return { f: list[index], index };
  },
  restore({ f, index }) { const list = savedFilters.all().filter((x) => x.id !== f.id); list.splice(Math.min(index, list.length), 0, f); store.set('tagfilterSaved', list); },
};
/** 套用一组标签：只换 tags，排序、日期、评级保持不动 */
function applySaved(f) { applyTagFilter(tagsOfQuery(f.query)); }
/** 给当前标签组合起个默认名字：标签译名相连；太长截断，没有就用序号 */
function suggestName() {
  const name = getSelectedTagsFromUrl().map((id) => tagDict.name(id)).join(' + ');
  return (name || t('tagfilter_defaultName', { n: savedFilters.list().length + 1 })).slice(0, 30);
}

// 标签显示成译名还是原名（站点 id）：所有标签卡共用一个设置，在「管理标签」里切
const showOrig = () => store.get('tagfilterShowOriginal', false) === true;
const tagLabel = (id) => (showOrig() ? id : tagDict.name(id));
const tagAlt = (id) => (showOrig() ? tagDict.name(id) : id);


// ── 「按标签过滤」「按日期过滤」标题右侧的重置按钮：有筛选时弹出（带动画），点一下清掉这一项 ──
// 图标：Font Awesome Free 6 Solid rotate-left（CC BY 4.0，https://fontawesome.com/license/free），与站点菜单图标同一套
const RESET_SVG = '<svg viewBox="0 0 512 512" width="14" height="14" fill="currentColor" aria-hidden="true" focusable="false"><path d="M48.5 224H40c-13.3 0-24-10.7-24-24V72c0-9.7 5.8-18.5 14.8-22.2s19.3-1.7 26.2 5.2L98.6 96.6c87.6-86.5 228.7-86.2 315.8 1c87.5 87.5 87.5 229.3 0 316.8s-229.3 87.5-316.8 0c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0c62.5 62.5 163.8 62.5 226.3 0s62.5-163.8 0-226.3c-62.2-62.2-162.7-62.5-225.3-1L185 183c6.9 6.9 8.9 17.2 5.2 26.2s-12.5 14.8-22.2 14.8H48.5z"/></svg>';
function clearUrlParam(key) {
  const url = new URL(location.href);
  url.searchParams.delete(key);
  url.searchParams.delete('page');
  listNavigate(url);
}
function syncResets(original) {
  const sp = new URLSearchParams(location.search);
  const date = (original && original.closest('.modal')) ? document.querySelector('.modal .dateFilter') : document.querySelector('.page .dateFilter');
  const defs = [
    { block: original && original.closest('.block'), active: !!sp.get('tags'), clear: () => applyTagFilter([]) },
    { block: date && date.closest('.block'), active: !!sp.get('date'), clear: () => clearUrlParam('date') },
  ];
  for (const d of defs) {
    const header = d.block && d.block.querySelector(':scope > .block__header');
    if (!header) continue;
    let btn = header.querySelector(':scope > .iwe-block-reset');
    if (!btn) {
      btn = h('button.iwe-block-reset', { type: 'button', title: t('tagfilter_reset'), 'aria-label': t('tagfilter_reset') });
      btn.innerHTML = RESET_SVG;
      header.classList.add('iwe-has-reset');
      header.append(btn);
    }
    btn.onclick = d.clear;
    btn.classList.toggle('show', d.active);
    btn.tabIndex = d.active ? 0 : -1;
  }
}

site.register('tagfilter', {
  match: (p) => p === '/videos' || p === '/images',
  css: `
/* 增强版标签筛选：直接放在站点自己的卡片里，不再套一层卡片；颜色、圆角、字号一律用站点自己的变量，深浅色跟着站点走 */
.iwe-tagfilter { margin: 0; padding: 0; color: var(--text); background: none; border: 0; }
/* 搜索框：图标在左；聚焦时主色描边 + 一圈淡光环（与搜索页一致） */
.iwe-tagfilter-search { position: relative; margin-bottom: 16px; }
.iwe-tagfilter-search input { width: 100%; height: 38px; padding: 0 12px 0 34px; border: 1px solid rgba(128,128,128,.35); border-radius: 8px; font: inherit; font-size: .9rem; background: var(--body); color: var(--text); transition: border-color .15s, box-shadow .15s; }
.iwe-tagfilter-search input::placeholder { color: var(--text); opacity: .5; }
.iwe-tagfilter-search input:hover { border-color: rgba(128,128,128,.6); }
.iwe-tagfilter-search input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px var(--primary-faded); }
.iwe-tagfilter-search-icon { position: absolute; left: 11px; top: 19px; display: flex; transform: translateY(-50%); pointer-events: none; opacity: .55; }
/* 搜索结果：在输入框下方展开、把下面的内容往下推（右栏是自己滚动的容器，浮层会被它裁掉）；四周留 6px，行内左右 10px；上下键选、回车点选 */
.iwe-tagfilter-results { margin-top: 6px; max-height: 300px; overflow-y: auto; overscroll-behavior: contain; padding: 6px; border: 1px solid rgba(128,128,128,.2); border-radius: 10px; background: var(--body); animation: iwe-tf-pop .16s ease-out; }
@keyframes iwe-tf-pop { from { opacity: 0; transform: translateY(-4px); } }
.iwe-tagfilter-result { display: flex; align-items: center; gap: 10px; min-height: 36px; padding: 4px 10px; border-radius: 6px; cursor: pointer; }
.iwe-tagfilter-result > .ic { flex: none; opacity: .5; }
.iwe-tagfilter-result.active { background: rgba(128,128,128,.16); }
.iwe-tagfilter-result.on { color: var(--primary); }
.iwe-tagfilter-result.on > .ic { opacity: 1; }
.iwe-tagfilter-result-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: .85rem; }
.iwe-tagfilter-result-id { flex: none; max-width: 45%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: .72rem; opacity: .55; }
.iwe-tagfilter-no-results { padding: 14px; text-align: center; font-size: .85rem; opacity: .6; }
/* 区块：标题行 = 图标 + 名字（淡）+ 右侧操作 */
.iwe-tagfilter-section { margin-bottom: 16px; }
.iwe-tagfilter-label { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 26px; margin-bottom: 6px; font-size: .8rem; font-weight: 700; color: var(--text); }
.iwe-tf-lt { display: inline-flex; align-items: center; gap: 6px; min-width: 0; white-space: nowrap; opacity: .65; }
.iwe-tf-lt > .ic { flex: none; }
.iwe-tagfilter-hint { margin: 0 0 16px; font-size: .8rem; line-height: 1.6; opacity: .6; }
/* 常用标签：已选 / 收藏 / 最近合成一朵云。点选只换颜色（不换字重、不加图标），位置不跳 */
.iwe-tf-cloud { display: flex; flex-wrap: wrap; gap: 6px; }
.iwe-tag-chip { appearance: none; display: inline-flex; align-items: center; gap: 4px; max-width: 100%; height: 28px; padding: 0 10px; border: 0; border-radius: 6px; background: var(--body-darker); color: var(--text); font: inherit; font-size: .85rem; cursor: pointer; transition: background .15s, color .15s; }
.iwe-tag-chip > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.iwe-tag-chip > .ic { flex: none; margin-left: -2px; color: var(--premium-color, #e5a400); }
.iwe-tag-chip:hover { background: var(--body); }
.iwe-tag-chip.selected { background: var(--primary-dark); }
.iwe-tag-chip.selected:hover { background: var(--primary); }
.iwe-tag-chip.selected > .ic { color: inherit; }
.iwe-tag-chip:focus-visible, .iwe-sv-row:focus-visible, .iwe-sv-head:focus-visible, .iwe-tf-btn:focus-visible, .iwe-tf-ghost:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
@keyframes iwe-tf-in { from { opacity: 0; transform: scale(.85); } }
/* 管理面板：电脑居中小窗，手机贴底抽屉；按钮都按手指的尺寸做，不依赖悬停 */
.iwe-tfm-dlg { position: fixed; inset: 0; z-index: 99000; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: rgba(0,0,0,.4); opacity: 0; transition: opacity .18s ease; }
.iwe-tfm-dlg.open { opacity: 1; }
.iwe-tfm-panel { display: flex; flex-direction: column; width: min(520px, 100%); max-height: 100%; border-radius: 12px; background: var(--body-dark, var(--body)); color: var(--text); box-shadow: 0 8px 40px rgba(0,0,0,.3); transform: translateY(8px) scale(.985); transition: transform .28s cubic-bezier(.22,1,.36,1); }
.iwe-tfm-dlg.open .iwe-tfm-panel { transform: none; }
.iwe-tfm-head { flex: none; display: flex; align-items: center; justify-content: space-between; padding: 12px 12px 12px 20px; border-bottom: 1px solid rgba(128,128,128,.25); font-weight: 700; }
.iwe-tfm-x { appearance: none; display: grid; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: inherit; cursor: pointer; }
.iwe-tfm-x:hover { background: rgba(128,128,128,.2); }
.iwe-tfm-tabs { flex: none; display: flex; gap: 4px; padding: 8px 6px 0; border-bottom: 1px solid rgba(128,128,128,.25); }
.iwe-tfm-tab { appearance: none; position: relative; height: 40px; padding: 0 14px; border: 0; background: transparent; color: var(--text); font: inherit; font-size: .9rem; opacity: .6; cursor: pointer; transition: opacity .15s; }
.iwe-tfm-tab:hover { opacity: .9; }
.iwe-tfm-tab.on { opacity: 1; font-weight: 700; }
.iwe-tfm-tab::after { content: ''; position: absolute; left: 10px; right: 10px; bottom: -1px; height: 2px; border-radius: 2px; background: var(--primary); transform: scaleX(0); transition: transform .2s ease; }
.iwe-tfm-tab.on::after { transform: scaleX(1); }
.iwe-tfm-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 8px 20px 20px; }
.iwe-tfm-title { display: flex; align-items: center; justify-content: space-between; margin: 14px 0 6px; font-size: .8rem; font-weight: 700; opacity: .65; }
.iwe-tfm-empty { padding: 10px 0; font-size: .85rem; opacity: .5; }
.iwe-tfm-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; border-bottom: 1px solid rgba(128,128,128,.15); }
.iwe-tfm-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.iwe-tfm-acts { flex: none; display: flex; gap: 6px; }
.iwe-tfm-btn { appearance: none; min-width: 44px; height: 34px; padding: 0 12px; border: 0; border-radius: 6px; background: var(--body-darker); color: var(--text); font: inherit; font-size: .85rem; cursor: pointer; }
.iwe-tfm-btn:hover { background: rgba(128,128,128,.3); }
.iwe-tfm-btn.on { color: var(--premium-color, #e5a400); }
.iwe-tfm-btn.danger { color: #e5484d; }
.iwe-tfm-btn.link { min-width: 0; height: 26px; padding: 0 8px; background: transparent; color: var(--primary); }
.iwe-tfm-seg { display: inline-flex; padding: 3px; border-radius: 8px; background: var(--body-darker); }
.iwe-tfm-seg button { appearance: none; height: 30px; padding: 0 14px; border: 0; border-radius: 6px; background: transparent; color: var(--text); font: inherit; font-size: .85rem; cursor: pointer; transition: background .15s; }
.iwe-tfm-seg button.on { background: var(--body); box-shadow: 0 1px 3px rgba(0,0,0,.15); cursor: default; }
@media (max-width: 600px) {
  .iwe-tfm-dlg { align-items: flex-end; padding: 0; }
  .iwe-tfm-panel { width: 100%; max-height: 86dvh; border-radius: 16px 16px 0 0; transform: translateY(100%); transition: transform .32s cubic-bezier(.22,1,.36,1); }
  .iwe-tfm-body { padding-bottom: calc(20px + env(safe-area-inset-bottom)); }
}
@media (prefers-reduced-motion: reduce) { .iwe-tfm-dlg, .iwe-tfm-panel { transition: none; } }
/* 手机筛选浮窗的关闭钮：sticky 贴在滚动容器右上角，负外边距让它不占高度、浮在内容之上 */
.iwe-modal-x { position: sticky; top: 8px; z-index: 5; display: grid; place-items: center; width: 40px; height: 40px; margin: 8px 8px -48px auto; padding: 0; border: 0; border-radius: 50%; background: var(--body-darker); color: var(--text); box-shadow: 0 1px 6px rgba(0,0,0,.25); cursor: pointer; }
.iwe-modal-x:active { transform: scale(.92); }
/* 底部：「管理标签」按钮 + 右侧淡色的「切回原版筛选」 */
.iwe-tagfilter-footer { display: flex; align-items: center; gap: 8px; padding-top: 12px; border-top: 1px solid rgba(128,128,128,.25); }
.iwe-tf-btn { appearance: none; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 10px; border: 0; border-radius: 6px; background: var(--body-darker); color: var(--text); font: inherit; font-size: .8rem; cursor: pointer; transition: background .15s; }
.iwe-tf-btn:hover { background: var(--body); }
.iwe-tf-ghost { appearance: none; margin-left: auto; padding: 4px 2px; border: 0; background: none; color: var(--text); font: inherit; font-size: .78rem; opacity: .55; cursor: pointer; }
.iwe-tf-ghost:hover { opacity: .9; text-decoration: underline; }
.iwe-tagfilter-link { color: var(--primary); text-decoration: none; cursor: pointer; }
.iwe-tagfilter-link:hover { text-decoration: underline; }
.iwe-original-filter { display: none; }
.iwe-tagfilter[hidden], .iwe-tagfilter-switch[hidden] { display: none; }
.iwe-tagfilter-switch { margin: 0 0 10px; font-size: .8rem; }
/* 已保存标签组合：一行一条（名字 + 名字和标签不同时下面一行小字列出标签）；标题可折叠，列表用 grid 行高过渡展开 / 收起 */
.iwe-sv-head { appearance: none; display: inline-flex; align-items: center; gap: 6px; min-width: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.iwe-sv-head:hover .iwe-tf-lt { opacity: 1; }
.iwe-sv-caret { display: inline-flex; transition: transform .2s ease; }
.iwe-sv-sec:not(.open) .iwe-sv-caret { transform: rotate(-90deg); }
.iwe-sv-count { padding: 0 6px; border-radius: 9px; background: var(--body-darker); font-weight: 400; font-size: .72rem; }
.iwe-sv-newwrap { margin: 0 -8px 2px; animation: iwe-tf-in .2s ease-out; }
.iwe-sv-row.iwe-sv-new { color: var(--primary); font-weight: 700; }
.iwe-sv-row.iwe-sv-new > .ic { opacity: 1; }
.iwe-sv-list { display: grid; grid-template-rows: 0fr; margin: 0 -8px; /* 行的图标与标题行图标对齐，悬停底色向两边多出 8px */ transition: grid-template-rows .24s ease, opacity .18s ease; opacity: 0; }
.iwe-sv-sec.open .iwe-sv-list { grid-template-rows: 1fr; opacity: 1; }
.iwe-sv-list-in { min-height: 0; overflow: hidden; }
.iwe-sv-row { appearance: none; display: flex; align-items: center; gap: 8px; width: 100%; min-height: 34px; margin: 0 0 2px; padding: 5px 8px; border: 0; border-radius: 6px; background: transparent; color: var(--text); font: inherit; font-size: .85rem; text-align: left; cursor: pointer; transition: background .15s; }
.iwe-sv-row:hover { background: rgba(128,128,128,.14); }
.iwe-sv-row > .ic { flex: none; opacity: .55; }
.iwe-sv-row.on { background: var(--primary-faded); }
.iwe-sv-row.on > .ic { opacity: 1; color: var(--primary); }
.iwe-sv-txt { display: flex; flex-direction: column; min-width: 0; }
.iwe-sv-name, .iwe-sv-tags { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.iwe-sv-tags { font-size: .72rem; opacity: .6; }
@media (prefers-reduced-motion: reduce) { .iwe-sv-list, .iwe-sv-caret { transition: none; } .iwe-sv-newwrap, .iwe-tagfilter-results { animation: none; } .iwe-tagfilter-saveRow { transition: opacity .12s linear; } }
/* 起名字的输入行（常驻元素，展开 / 收起带高度过渡） */
.iwe-tagfilter-saveRow { display: flex; gap: 8px; max-height: 0; margin: 0; opacity: 0; overflow: hidden; transition: max-height .24s ease, opacity .18s ease, margin .24s ease; }
.iwe-tagfilter-saveRow.open { max-height: 60px; margin: 0 0 16px; opacity: 1; }
.iwe-tagfilter-saveRow input { flex: 1; min-width: 0; height: 34px; padding: 0 10px; border: 1px solid rgba(128,128,128,.35); border-radius: 8px; font: inherit; font-size: .9rem; background: var(--body); color: var(--text); }
.iwe-tagfilter-saveRow input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px var(--primary-faded); }
.iwe-tagfilter-sbtn { padding: 0 12px; border: 0; border-radius: 6px; background: var(--body-darker); color: var(--text); font: inherit; font-size: .85rem; cursor: pointer; white-space: nowrap; }
.iwe-tagfilter-sbtn.primary { background: var(--primary-dark); }
/* 标题右侧的重置按钮：没有筛选时缩小淡出，有筛选时回弹淡入；图标悬停时逆时针转一下 */
.iwe-has-reset { position: relative; }
.iwe-block-reset { position: absolute; right: 0; top: 50%; display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 5px; background: transparent; color: var(--text); cursor: pointer; opacity: 0; transform: translateY(-50%) scale(.6); pointer-events: none; visibility: hidden; transition: opacity .14s ease-in, transform .18s ease-in, background .15s, visibility 0s linear .18s; }
.iwe-block-reset.show { opacity: .75; transform: translateY(-50%); pointer-events: auto; visibility: visible; transition: opacity .18s ease-out, transform .3s cubic-bezier(.34, 1.56, .64, 1), background .15s, visibility 0s; }
.iwe-block-reset.show:hover { opacity: 1; background: rgba(128, 128, 128, .22); }
.iwe-block-reset svg { transition: transform .25s ease; }
.iwe-block-reset.show:hover svg { transform: rotate(-90deg); }
@media (prefers-reduced-motion: reduce) { .iwe-block-reset, .iwe-block-reset.show { transform: translateY(-50%); transition: opacity .12s linear, visibility 0s linear .12s; } .iwe-block-reset.show { transition: opacity .12s linear, visibility 0s; } .iwe-block-reset svg { transition: none; } }
/* 右侧筛选栏整列钉在顶栏下：比视口高时栏内可滚，滚到头带动页面（88-site.js 的 stickySidebar） */
.iwe-filter-sticky { position: sticky; top: 80px; --iwe-sticky: 1; scrollbar-width: thin; align-content: flex-start; }
.iwe-filter-sticky > .block { box-shadow: none !important; }
/* 右栏卡片之间的间距：站点默认 30px，栏里卡片多，收紧到 16px */
.iwe-filter-sticky > .block.block--margin { margin-bottom: 16px; }
/* 站点在右栏里插了 4 块广告（.contentBlock，每块两个 300×250 iframe），穿插在筛选卡片之间、第一块在最上面。
   原版整页一起滚，看着还行；我们把整列钉住后栏内只有一屏高，这一屏几乎全是广告，筛选被挤到底下。
   用 order 把广告排到所有筛选卡片后面：不挪 DOM（iframe 换父节点会重新加载广告，也会和站点的 Vue 打架） */
.iwe-filter-sticky > .contentBlock { order: 1; }
`,
  scan() {
    // 站点换页 / 换列表时会把原版筛选节点整个重渲染：每个原版节点配一个实例，节点没了就连同我们加的东西一起清掉。
    for (const el of document.querySelectorAll('.iwe-tagfilter, .iwe-tagfilter-switch')) {
      if (el.__iweOwner && !el.__iweOwner.isConnected) el.remove();
    }
    // 桌面是右栏里的筛选；手机上点「过滤器」会在 .page 之外弹出浮窗（.modal），里面是另一份同样的筛选：两处都要增强
    // 手机浮窗：右上角放一个始终可见的关闭钮（粘在滚动容器顶部，内容怎么滚都在）；关闭 = 点站点自己的遮罩，走站点的关闭逻辑
    for (const content of document.querySelectorAll('.modal.page-videoList__mobileFilters > .modal__content, .modal > .modal__content:has(.tagFilter, .tagPicker)')) {
      if (content.querySelector(':scope > .iwe-modal-x')) continue;
      const x = h('button.iwe-modal-x', { type: 'button', 'aria-label': t('tagfilter_close'), title: t('tagfilter_close'),
        onclick: () => { const bg = content.parentElement.querySelector(':scope > .modal__background'); if (bg) bg.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window })); } }, icon('x', 20));
      content.prepend(x);
    }
    // 视频 / 图库页的 .tagPicker 在 .tagFilter 里面：只接管最外层那个，否则会建两份实例（切到原版时出现两条「使用增强筛选」）
    const originals = [...document.querySelectorAll('.page .tagFilter, .page .tagPicker, .modal .tagFilter, .modal .tagPicker')]
      .filter((o) => !o.parentElement.closest('.tagFilter, .tagPicker'));
    if (!originals.length) syncResets(null);
    for (const original of originals) {
      syncResets(original);
      if (!original.__iweTf) original.__iweTf = createInstance(original);
      original.__iweTf.sync();
    }
  },
});

// 「增强 / 原版」的选择记在 store 里，换页、重开都沿用
const getMode = () => (store.get('tagfilterMode', 'enhanced') === 'original' ? 'original' : 'enhanced');

// 给没有原版标签筛选的页面（订阅页）用：在 host 里挂一份增强版标签筛选。没有「原版」可切，也不管右栏固定
// 返回实例，调用方在自己的 scan 里调 inst.sync()
iweTagFilterKit = {
  mount(host) {
    const anchor = h('div', { hidden: true });
    host.append(anchor);
    return createInstance(anchor, { standalone: true });
  },
  /** 卡片标题右侧的重置钮（与「按标签过滤」「按日期过滤」同一个样式）；放进带 .iwe-has-reset 的标题行里，用 show 类控制显隐 */
  resetButton(onclick) {
    const btn = h('button.iwe-block-reset', { type: 'button', title: t('tagfilter_reset'), 'aria-label': t('tagfilter_reset'), onclick });
    btn.innerHTML = RESET_SVG;
    return btn;
  },
};
const instances = new Set();
let outsideBound = false;

function createInstance(original, { standalone = false } = {}) {
  let selectedIds = getSelectedTagsFromUrl();
  let searchQuery = '', searchResults = [], composing = false, active = -1;
  let sig = null, editing = null;
  const wrapper = h('div.iwe-tagfilter');
  const switchBar = h('div.iwe-tagfilter-switch',
    h('a.iwe-tagfilter-link', { onclick: () => { store.set('tagfilterMode', 'enhanced'); inst.sync(); } }, t('tagfilter_useEnhanced')));
  wrapper.__iweOwner = switchBar.__iweOwner = original;
  original.parentNode.insertBefore(switchBar, original);
  original.parentNode.insertBefore(wrapper, original);

  const refresh = () => { sig = null; inst.sync(); };
  const apply = (ids) => { applyTagFilter(ids); refresh(); };
  // remember：从搜索结果里新加的标签记进「最近」（会排到最近的最前面）；在常用标签云里点选不记，免得标签换位置
  const toggleSelect = (id, { remember = true } = {}) => {
    if (selectedIds.includes(id)) selectedIds = selectedIds.filter((x) => x !== id);
    else { selectedIds = [...selectedIds, id]; if (remember) recentTags.add(id); }
    apply(selectedIds);
  };

  // ── 搜索框：节点常驻，重画不碰它 ───────────────────────────────────
  // 输入法组词期间（中文、日文）输入框一旦被换掉，组词就被打断、字根本打不进去。
  // 所以输入框和结果容器只在这里建一次，后面的重画只换它下面的区块；组词没结束不搜，结束再搜。
  const searchInput = h('input', { placeholder: t('tagfilter_search'), autocomplete: 'off', spellcheck: 'false', enterKeyHint: 'search' });
  const resultsBox = h('div');
  const searchSection = h('div.iwe-tagfilter-search', h('span.iwe-tagfilter-search-icon', icon('search', 16)), searchInput, resultsBox);
  function closeResults() { searchInput.value = ''; searchQuery = ''; searchResults = []; active = -1; paintResults(); }
  function pick(id) { closeResults(); toggleSelect(id); searchInput.focus(); }
  function setActive(i) {
    active = i;
    const rows = resultsBox.querySelectorAll('.iwe-tagfilter-result');
    rows.forEach((r, k) => r.classList.toggle('active', k === i));
    if (rows[i]) rows[i].scrollIntoView({ block: 'nearest' });
  }
  function paintResults() {
    if (searchResults.length) {
      resultsBox.replaceChildren(h('div.iwe-tagfilter-results', { role: 'listbox' }, searchResults.map((tag, i) => {
        const on = selectedIds.includes(tag.id);
        return h('div.iwe-tagfilter-result' + (i === active ? '.active' : '') + (on ? '.on' : ''), {
          role: 'option', 'aria-selected': String(on),
          onpointerdown: (e) => e.preventDefault(), // 焦点留在输入框里，点完可以接着输
          onpointermove: () => { if (active !== i) setActive(i); },
          onclick: () => pick(tag.id),
        }, icon(on ? 'check' : 'tag', 15), h('span.iwe-tagfilter-result-name', tagLabel(tag.id)), h('span.iwe-tagfilter-result-id', tagAlt(tag.id)));
      })));
    } else if (searchQuery) resultsBox.replaceChildren(h('div.iwe-tagfilter-results', h('div.iwe-tagfilter-no-results', t('tagfilter_noResults'))));
    else resultsBox.replaceChildren();
  }
  function runSearch() {
    searchQuery = searchInput.value.trim();
    searchResults = searchQuery ? tagDict.search(searchQuery, 20).map((id) => tagDict.tag(id)).filter(Boolean) : [];
    active = searchResults.length ? 0 : -1;
    paintResults();
  }
  searchInput.addEventListener('compositionstart', () => { composing = true; });
  searchInput.addEventListener('compositionend', () => { composing = false; runSearch(); });
  searchInput.addEventListener('input', (e) => { if (!composing && !e.isComposing) runSearch(); });
  searchInput.addEventListener('focus', () => { if (searchInput.value.trim() && !searchResults.length) runSearch(); });
  searchInput.addEventListener('keydown', (e) => {
    if (e.isComposing || composing) return;
    const n = searchResults.length;
    if (e.key === 'ArrowDown' && n) { e.preventDefault(); setActive((active + 1) % n); }
    else if (e.key === 'ArrowUp' && n) { e.preventDefault(); setActive((active - 1 + n) % n); }
    else if (e.key === 'Enter' && n) { e.preventDefault(); pick(searchResults[Math.max(0, active)].id); }
    else if (e.key === 'Escape' && (searchQuery || n)) { e.preventDefault(); e.stopPropagation(); closeResults(); }
  });

  // ── 给已保存筛选起名 / 重命名的输入行（同样常驻）────────────────────
  const nameInput = h('input', { placeholder: t('tagfilter_saveName'), maxlength: '30', autocomplete: 'off', spellcheck: 'false' });
  const saveRow = h('form.iwe-tagfilter-saveRow', { onsubmit: (e) => { e.preventDefault(); commitName(); } },
    nameInput,
    h('button.iwe-tagfilter-sbtn.primary', { type: 'submit' }, t('tagfilter_save')),
    h('button.iwe-tagfilter-sbtn', { type: 'button', onclick: () => closeEditor() }, t('tagfilter_cancel')));
  saveRow.inert = true;
  nameInput.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !e.isComposing) { e.preventDefault(); closeEditor(); } });
  function openEditor(mode, id, value) {
    editing = { mode, id };
    nameInput.value = value;
    saveRow.inert = false; saveRow.classList.add('open');
    nameInput.focus(); nameInput.select();
  }
  function closeEditor() { editing = null; saveRow.classList.remove('open'); saveRow.inert = true; }
  function commitName() {
    const name = nameInput.value.trim();
    if (!name || !editing) return;
    if (editing.mode === 'save') savedFilters.add(location.pathname, name, 'tags=' + getSelectedTagsFromUrl().join(','));
    else savedFilters.rename(editing.id, name);
    closeEditor(); refresh();
  }

  const dyn = h('div');
  wrapper.append(searchSection, saveRow, dyn);

  // ── 管理面板：标签显示方式、最近用过 / 收藏标签 / 已保存组合的移除与改名，统一放在一个弹层里（触屏没有悬停，不靠行内小按钮）──
  let manageDlg = null, manageKey = null, manageTab = 'tags';
  function closeManage() {
    if (!manageDlg) return;
    const d = manageDlg; manageDlg = null;
    removeEventListener('keydown', manageKey, true);
    unlockScroll();
    d.classList.remove('open'); setTimeout(() => d.remove(), 200);
    paintResults(); refresh();
  }
  let tabBtns = null;
  function paintManage(body) {
    const row = (label, ...btns) => h('div.iwe-tfm-row', h('span.iwe-tfm-name', label), h('div.iwe-tfm-acts', ...btns));
    const btn = (txt, fn, cls = '') => h('button.iwe-tfm-btn' + cls, { type: 'button', onclick: fn }, txt);
    const group = (title, rows, extra) => h('div.iwe-tfm-group', h('div.iwe-tfm-title', h('span', title), extra || null), rows.length ? rows : h('div.iwe-tfm-empty', t('tagfilter_manageEmpty')));
    const again = () => { paintManage(body); sig = null; };
    const recent = recentTags.get().filter((id) => tagDict.tag(id));
    const pinned = pinnedTags.get();
    const saved = savedFilters.list();
    const display = row(t('tagfilter_display'), h('div.iwe-tfm-seg', { role: 'radiogroup' }, [false, true].map((v) => h('button' + (showOrig() === v ? '.on' : ''), {
      type: 'button', role: 'radio', 'aria-checked': String(showOrig() === v),
      onclick: () => { store.set('tagfilterShowOriginal', v); again(); },
    }, t(v ? 'tagfilter_displayOriginal' : 'tagfilter_displayTranslated')))));
    const pane = manageTab === 'tags'
      ? [h('div.iwe-tfm-group', display),
        group(t('tagfilter_pinned'), pinned.map((id) => row(tagLabel(id), btn(t('tagfilter_unpin'), () => { pinnedTags.toggle(id); again(); }, '.danger')))),
        group(t('tagfilter_recent'), recent.map((id) => row(tagLabel(id),
          btn(pinnedTags.has(id) ? '★' : '☆', () => { pinnedTags.toggle(id); again(); }, pinnedTags.has(id) ? '.on' : ''),
          btn(t('tagfilter_delete'), () => { recentTags.remove(id); again(); }, '.danger'))),
          recent.length ? btn(t('tagfilter_clearRecent'), () => { recentTags.clear(); again(); }, '.link') : null)]
      : [group(t('tagfilter_saved'), saved.map((f) => row(f.name,
          btn(t('tagfilter_rename'), () => { const v = prompt(t('tagfilter_renamePrompt'), f.name); if (v && v.trim()) { savedFilters.rename(f.id, v.trim()); again(); } }),
          btn(t('tagfilter_delete'), () => { savedFilters.remove(f.id); again(); }, '.danger'))))];
    body.replaceChildren(...pane);
    if (tabBtns) for (const [k, b] of Object.entries(tabBtns)) { b.classList.toggle('on', k === manageTab); b.setAttribute('aria-selected', String(k === manageTab)); }
  }
  function openManage() {
    if (manageDlg) return;
    manageTab = 'tags';
    const body = h('div.iwe-tfm-body');
    const x = h('button.iwe-tfm-x', { type: 'button', 'aria-label': t('tagfilter_done'), onclick: closeManage }, icon('x', 18));
    const mkTab = (key, label) => h('button.iwe-tfm-tab', { type: 'button', role: 'tab', onclick: () => { if (manageTab === key) return; manageTab = key; body.scrollTop = 0; paintManage(body); } }, label);
    tabBtns = { tags: mkTab('tags', t('tagfilter_tabTags')), filters: mkTab('filters', t('tagfilter_tabFilters')) };
    const panel = h('div.iwe-tfm-panel', { role: 'dialog', 'aria-modal': 'true' },
      h('div.iwe-tfm-head', h('span', t('tagfilter_manageTitle')), x),
      h('div.iwe-tfm-tabs', { role: 'tablist' }, tabBtns.tags, tabBtns.filters), body);
    manageDlg = h('div.iwe-tfm-dlg', panel);
    manageDlg.addEventListener('pointerdown', (e) => { if (e.target === manageDlg) closeManage(); });
    manageKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeManage(); } };
    addEventListener('keydown', manageKey, true);
    paintManage(body);
    document.body.append(manageDlg);
    lockScroll();
    requestAnimationFrame(() => manageDlg && manageDlg.classList.add('open'));
  }

  const label = (ic, text, ...extra) => h('span.iwe-tf-lt', icon(ic, 14), h('span', text), ...extra);

  // 已保存标签组合：一行一条。名字和标签译名连起来不一样时（用户改过名），下面一行小字列出标签。
  // 当前正在用的那条高亮（对勾），再点一下取消这组标签。标题可折叠（记在 store），「保存当前」在标题行右侧
  function savedSection(savedList, cur, canSave) {
    const open = savedList.length > 0 && store.get('tagfilterSavedOpen', true) !== false;
    const sec = h('div.iwe-tagfilter-section.iwe-sv-sec' + (open ? '.open' : ''));
    const list = h('div.iwe-sv-list', h('div.iwe-sv-list-in', savedList.map((f) => {
      const ids = tagsOfQuery(f.query);
      const on = tagSetKey(ids) === cur;
      const names = ids.map(tagLabel).join(' + ');
      const plain = ids.map((id) => tagDict.name(id)).join(' + ');
      return h('button.iwe-sv-row' + (on ? '.on' : ''), { type: 'button', 'aria-pressed': String(on), title: names, onclick: () => (on ? apply([]) : applySaved(f)) },
        icon(on ? 'check' : 'bookmark', 15),
        h('span.iwe-sv-txt', h('span.iwe-sv-name', f.name), f.name !== plain && f.name !== names ? h('span.iwe-sv-tags', names) : null));
    })));
    list.inert = !open;
    const toggle = () => { const o = !sec.classList.contains('open'); sec.classList.toggle('open', o); head.setAttribute('aria-expanded', String(o)); list.inert = !o; store.set('tagfilterSavedOpen', o); };
    const head = savedList.length
      ? h('button.iwe-sv-head', { type: 'button', 'aria-expanded': String(open), onclick: toggle },
        label('bookmark', t('tagfilter_saved'), h('span.iwe-sv-count', String(savedList.length)), h('span.iwe-sv-caret', icon('chevronDown', 14))))
      : label('bookmark', t('tagfilter_saved'));
    // 「保存当前组合」放在标题下面、列表上面（不跟着折叠）；标题行很窄，放不下第二个按钮
    add(sec, [h('div.iwe-tagfilter-label', head),
      canSave ? h('div.iwe-sv-newwrap', h('button.iwe-sv-row.iwe-sv-new', { type: 'button', onclick: () => openEditor('save', null, suggestName()) }, icon('plus', 15), h('span.iwe-sv-txt', h('span.iwe-sv-name', t('tagfilter_saveCurrent'))))) : null,
      list]);
    return sec;
  }

  // 常用标签：已选（地址栏里有、但不在收藏 / 最近里的）→ 收藏 → 最近（最多 12 个）。
  // 点选只换颜色，顺序不随选中变化；收藏的前面带星
  function cloudSection() {
    const pinned = pinnedTags.get();
    const recent = recentTags.get().filter((id) => tagDict.tag(id) && !pinned.includes(id)).slice(0, 12);
    const extra = selectedIds.filter((id) => !pinned.includes(id) && !recent.includes(id));
    const ids = [...extra, ...pinned, ...recent];
    if (!ids.length) return h('p.iwe-tagfilter-hint', t('tagfilter_emptyHint'));
    return h('div.iwe-tagfilter-section',
      h('div.iwe-tagfilter-label', label('tag', t('tagfilter_common'))),
      h('div.iwe-tf-cloud', ids.map((id) => {
        const on = selectedIds.includes(id), pin = pinned.includes(id);
        return h('button.iwe-tag-chip' + (on ? '.selected' : ''), {
          type: 'button', 'aria-pressed': String(on), title: tagAlt(id) + (pin ? ' · ' + t('tagfilter_pinnedMark') : ''),
          onclick: () => toggleSelect(id, { remember: false }),
        }, pin ? icon('star', 13) : null, h('span', tagLabel(id)));
      })));
  }

  function render() {
    const cur = tagSetKey(selectedIds);
    const savedList = savedFilters.list();
    const canSave = !!cur && !savedList.some((f) => tagSetKey(tagsOfQuery(f.query)) === cur);
    const footer = h('div.iwe-tagfilter-footer',
      h('button.iwe-tf-btn', { type: 'button', onclick: openManage }, icon('pencil', 14), t('tagfilter_manageTags')),
      standalone ? null : h('button.iwe-tf-ghost', { type: 'button', onclick: () => { store.set('tagfilterMode', 'original'); inst.sync(); } }, t('tagfilter_backToOriginal')));
    // 用 add()：区块可能是 null，原生 replaceChildren 会把它当成文字 "null" 插进去
    add(clear(dyn), [savedList.length || canSave ? savedSection(savedList, cur, canSave) : null, cloudSection(), footer]);
  }

  const inst = {
    wrapper,
    sync() {
      const mode = standalone ? 'enhanced' : getMode();
      original.classList.toggle('iwe-original-filter', mode === 'enhanced');
      wrapper.hidden = mode !== 'enhanced';
      switchBar.hidden = mode !== 'original';
      // 筛选栏整列钉在顶栏下：比视口高时栏内可滚，滚到头带动页面
      const col = !standalone && original.closest('.col-lg-3 > .row');
      if (col) { col.classList.add('iwe-filter-sticky'); stickySidebar(col); }
      if (mode !== 'enhanced') return;
      // 输入框和结果容器是常驻的，重画只换 dyn 里的区块，正在输入也不会被打断
      const next = location.search + '|' + tagDict.size + '|' + showOrig(); // 词库加载完也要重画（译名才出来）；在管理面板里切了译名 / 原名，每张卡都要重画
      if (next === sig) return;
      sig = next;
      selectedIds = getSelectedTagsFromUrl();
      render();
    },
    closeSearch() {
      if (composing || (!searchQuery && !searchResults.length)) return;
      searchInput.value = ''; searchQuery = ''; searchResults = [];
      paintResults();
    },
  };
  instances.add(inst);
  if (!outsideBound) {
    outsideBound = true;
    // 点到筛选栏外面：收起搜索结果（只在确实有结果开着时才动）
    document.addEventListener('click', (e) => { for (const i of instances) { if (i.wrapper.isConnected && !i.wrapper.contains(e.target)) i.closeSearch(); } }, true);
  }
  return inst;
}

})(); // 作用域隔离结束

// ── 98-translate.js ─────────────────────────────────────────────
// 翻译：用谷歌翻译把评论、论坛帖子、动态、视频 / 图片的标题和简介「原地」换成界面语言，再点一次换回原文。
//
// 怎么换（不改站点的节点）：
// - 正文里的 <p>、<li>、标题这些块归站点（React）管，不能改内容、不能挪。做法是给原块打上 data-iwe-tr-src 藏起来，
//   在它前面插一份我们自己的译文块（同标签、同 class、同上下外边距，看起来就是原文换了字）；换回原文 = 删掉译文块、去掉标记。
//   以前的做法是在正文末尾追加一个白底框：站点把长正文折叠在 200px 里（.showMore--closed 的 overflow:hidden），追加在末尾的译文正好被裁掉，看起来就是「点了没反应」。
// - 块里的链接、加粗、表情图、行内代码保留：送去翻译的是带编号占位的 HTML（<a i=3>…</a>、<img i=4>），
//   译文回来后按编号把原来的元素克隆回去。返回内容里的标签和属性一概不采信，只认编号。
// - 每一行（<br> 分开的）单独送一段：整段送的话，谷歌会把没有标点的几行并成一句、把换行吃掉（日文评论实测）。
// - 原文之后变了（站内换了视频、评论被编辑），译文作废、自动换回原文；不会出现「标题是新视频、译文是上一个视频」。
//
// 按钮放在各自的操作区，不往正文里塞：评论在「回复」旁边；论坛帖子在楼层号旁边（一楼连帖子标题一起译）；
// 视频 / 图片详情在「赞 / 分享」那一排（标题和简介一起译）；动态在作者那一行；作者页简介在「简介」标题右侧；
// 首页公告在公告浮窗的标题栏；视频 / 图库卡片的预览弹窗在底部动作行（标题和简介一起译）。
// 别处的 .markdown（评论框预览之类）不加按钮。已经是界面语言、只有表情 / 链接的内容不显示按钮。
// 译文块被站点 / 弹窗重画掉、而原文一个字没变（点个赞整块重画）：照缓存直接再换上，不用再点一次。
// 失败、加载中都直接显示在按钮上（站点页面上不一定有 toast 的容器，以前失败时连提示都没有）。
// 按钮是分段的（和应用里的翻译胶囊一样）：左边翻译 / 显示原文，右边箭头弹出语言菜单，选了就记住、并立刻把这一条译成那种语言；
// 没选过时跟随界面语言。站点页面上没有 ui.layer，菜单是这里自己挂在 body 上的。

(() => {

defineStrings({
  tr_btn: '翻译',
  tr_loading: '翻译中…',
  tr_original: '显示原文',
  tr_retry: '翻译失败，重试',
  tr_same: '已经是{lang}',
  tr_pick: '选择翻译语言',
  tr_from: '由谷歌翻译自{lang}',
  tr_failed: '翻译失败：{reason}',
  tr_err_timeout: '谷歌翻译响应超时',
  tr_err_network: '连不上谷歌翻译',
}, {
  tr_btn: 'Translate',
  tr_loading: 'Translating…',
  tr_original: 'Show original',
  tr_retry: 'Failed, retry',
  tr_same: 'Already in {lang}',
  tr_pick: 'Choose translation language',
  tr_from: 'Translated from {lang} by Google',
  tr_failed: 'Translation failed: {reason}',
  tr_err_timeout: 'Google Translate timed out',
  tr_err_network: 'Could not reach Google Translate',
}, {
  tr_btn: '翻訳',
  tr_loading: '翻訳中…',
  tr_original: '原文を表示',
  tr_retry: '翻訳失敗・再試行',
  tr_same: 'すでに{lang}です',
  tr_pick: '翻訳先の言語を選択',
  tr_from: '{lang}から Google で翻訳',
  tr_failed: '翻訳に失敗しました：{reason}',
  tr_err_timeout: 'Google 翻訳の応答がタイムアウトしました',
  tr_err_network: 'Google 翻訳に接続できません',
});

const OUT = 'data-iwe-tr-out'; // 我们插的译文块
const SRC = 'data-iwe-tr-src'; // 被译文顶替、藏起来的原块
const SLOT = 'data-iwe-tr-slot'; // 我们插的按钮外壳

// ── 目标语言、粗判语言 ─────────────────────────────────────────────

// 可选的目标语言：和应用（CommonConstants.translationSorts）同一份清单、同样用各语言的自称
const LANGS = [
  ['zh-CN', '简体中文'], ['zh-TW', '繁體中文'], ['en', 'English'], ['ja', '日本語'], ['ko', '한국어'], ['vi', 'Tiếng Việt'],
  ['th', 'ภาษาไทย'], ['id', 'Bahasa Indonesia'], ['ms', 'Bahasa Melayu'], ['fr', 'Français'], ['de', 'Deutsch'], ['es', 'Español'],
  ['it', 'Italiano'], ['pt', 'Português'], ['ru', 'Русский'],
];
const TL_KEY = 'translateTo'; // 用户在箭头菜单里选过的语言；没选过跟随界面语言
const selfName = (code) => (LANGS.find((l) => l[0] === code) || [code, code])[1];
/** 谷歌翻译的目标语言：选过的那个，否则界面语言（zh-CN / zh-TW / en / ja） */
function target() {
  const v = store.get(TL_KEY, '');
  return LANGS.some((l) => l[0] === v) ? v : env.lang === 'ja' ? 'ja' : env.lang === 'en' ? 'en' : uiLocale();
}
const base = (l) => String(l || '').toLowerCase().split(/[-_]/)[0];
/** 同一种语言（中文分简繁：zh-TW 和 zh-CN 不算同一种，谷歌能互相转换） */
const sameLang = (a, b) => base(a) === base(b) && (base(a) !== 'zh' || /tw|hk|hant/i.test(a) === /tw|hk|hant/i.test(b));
function langName(code) {
  try { return new Intl.DisplayNames([uiLocale()], { type: 'language' }).of(code) || code; } catch { return code; }
}

// 链接、@用户名不算「要翻译的字」
const NOISE = /\bhttps?:\/\/\S+|\bwww\.\S+|@[\w.-]+/gi;
const hasLetters = (s) => /\p{L}/u.test(String(s || '').replace(NOISE, ' '));
const EN_WORDS = new Set(('the a an and or but is are was were be been am i you he she it we they me my your his her its our their this that these those '
  + 'to of in on for with at by from as not no so if do does did have has had will would can could just very what when where how all more most like '
  + 'love thanks thank thx ty please pls plz great good nice cool wow lol omg cute hot sexy amazing awesome perfect beautiful best yes yeah ok okay god damn haha lmao').split(' '));

/**
 * 粗判：这段文字是不是已经是目标语言（只看文字体系，拿不准就当「不是」，宁可多给一个按钮）。
 * withEnglish：目标是英文时，再按常见英文词判一下是不是英文（只给「要不要显示按钮」用；逐行送译时拉丁字母一律送，谷歌自己会原样返回英文）。
 */
/** 数字：假名、汉字各算一个，拉丁字母按词算 */
function measure(text) {
  const s = String(text || '').replace(NOISE, ' ');
  const n = (re) => (s.match(re) || []).length;
  const kana = n(/[぀-ヿㇰ-ㇿｦ-ﾟ]/g);
  const han = n(/\p{Script=Han}/gu);
  const words = s.toLowerCase().match(/\p{Script=Latin}+/gu) || [];
  const other = n(/\p{L}/gu) - kana - han - words.join('').length;
  return { kana, han, words, units: kana + han + words.length + Math.max(0, other) };
}

function isTarget(text, tl, withEnglish) {
  const { kana, han, words, units } = measure(text);
  if (!units) return true; // 没有可译的字：纯表情、数字、链接
  const b = base(tl);
  if (b === 'zh') return han / units >= 0.5 && kana <= han * 0.1;
  if (b === 'ja') return kana > 0 && (kana + han) / units >= 0.5;
  const script = { ko: /\p{Script=Hangul}/gu, th: /\p{Script=Thai}/gu, ru: /\p{Script=Cyrillic}/gu }[b];
  if (script) return (String(text || '').match(script) || []).length / units >= 0.5;
  if (b === 'en' && withEnglish) {
    if (words.length / units < 0.8) return false;
    const hits = words.filter((w) => EN_WORDS.has(w)).length;
    return words.length <= 2 ? hits > 0 : hits / words.length >= 0.2;
  }
  return false;
}

/**
 * 这一组要不要给翻译按钮：只要有字就给。以前按文字体系粗判「已经是界面语言就不给」，结果中文评论（繁体、粤语、夹着外语的）
 * 都没有按钮；现在一律给，点了由谷歌判断，真的已经是目标语言就提示「已经是 XX」。
 */
function wants(roots) {
  return hasLetters(roots.map((r) => r.textContent).join('\n'));
}

// ── 把块拆成要送去翻译的片段 ───────────────────────────────────────

const BLOCK = 'p,div,li,ul,ol,blockquote,h1,h2,h3,h4,h5,h6,table,thead,tbody,tfoot,tr,td,th,dl,dt,dd,pre,hr,section,details,summary,figure,figcaption';
// 不翻译、原样保留的东西：代码块、分隔线、站点的链接预览卡、我们的引用条、表单控件、标了不翻译的
const SKIP = `pre,hr,script,style,textarea,input,select,button,video,iframe,svg,.markdown__image,.iwe-quote,[${OUT}],[${SLOT}],.notranslate,[translate=no]`;
// 会被翻译里面文字的行内元素；其他行内元素（图片、行内代码…）整个当一个占位原样搬回去
const PAIRED = new Set(['A', 'B', 'STRONG', 'EM', 'I', 'U', 'S', 'DEL', 'INS', 'MARK', 'SMALL', 'SUB', 'SUP', 'SPAN', 'ABBR', 'Q', 'CITE']);
const URLISH = /^\s*(https?:\/\/|www\.|@)\S*\s*$/i;

/** 译文的单位：没有下级块的块（段落、列表项、标题、单元格）。容器往里找；段落 / 标题里嵌了块的，整个当一块、嵌的块原样保留。 */
function blocksOf(root) {
  if (!root.classList.contains('markdown')) return hasLetters(root.textContent) ? [root] : []; // 标题这类：自己就是一块
  const out = [];
  (function walk(el) {
    for (const c of el.children) {
      if (c.matches(SKIP) || !c.matches(BLOCK)) continue;
      if (c.querySelector(BLOCK) && !c.matches('p,h1,h2,h3,h4,h5,h6')) walk(c);
      else if (hasLetters(c.textContent)) out.push(c);
    }
  })(root);
  return out;
}

function isAtom(el) {
  if (!PAIRED.has(el.tagName) || el.matches(SKIP)) return true;
  if (!hasLetters(el.textContent) || URLISH.test(el.textContent)) return true; // 裸链接、@用户名、纯数字
  for (const d of el.querySelectorAll('*')) if (!PAIRED.has(d.tagName) && d.tagName !== 'BR') return true; // 里面有图标、图片
  return false;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * 节点 → 带编号占位的 HTML；map 记下每个编号对应的原元素。
 * 原样保留的元素：有字的（行内代码、裸链接、@用户名）连字一起送、标 notranslate（谷歌认这个标记，不译里面的字，
 * 句子还能读通——实测只送一个空占位时「二つ目は [代码] で作る」会被译成病句）；没字的（表情图）送空的 <img>。
 */
function encode(nodes, map) {
  let s = '';
  for (const n of nodes) {
    if (n.nodeType === 3) s += esc(n.nodeValue);
    else if (n.nodeType !== 1) continue;
    else if (n.tagName === 'BR') s += '<br>';
    else if (isAtom(n)) {
      const i = map.push({ el: n, atom: true }) - 1;
      const text = n.textContent.trim();
      s += text ? `<span class="notranslate" i=${i}>${esc(text)}</span>` : `<img i=${i}>`;
    } else {
      const i = map.push({ el: n }) - 1;
      const tag = n.tagName === 'A' ? 'a' : 'b';
      s += `<${tag} i=${i}>${encode(n.childNodes, map)}</${tag}>`;
    }
  }
  return s;
}

/** 一行太长（单段超过接口上限）时退成纯文本，按句读切开 */
function splitLong(text, max) {
  const out = [];
  let rest = text;
  while (rest.length > max) {
    let cut = -1;
    for (let i = max; i > max / 2; i--) if (/[\s.!?;:。！？；，、]/.test(rest[i - 1])) { cut = i; break; }
    if (cut < 0) cut = max;
    out.push(rest.slice(0, cut));
    rest = rest.slice(cut);
  }
  if (rest) out.push(rest);
  return out;
}

const MAX_Q = 4000;

/** 一个块 → 若干行；要翻译的行带上要送出的片段 qs（已经是目标语言、没有字的行原样保留） */
function prepare(block, tl, force) {
  const map = [], lines = [];
  let cur = [];
  const push = () => {
    const nodes = cur;
    cur = [];
    const start = map.length;
    const text = nodes.map((n) => n.textContent).join('');
    let qs = null, plain = false;
    if (hasLetters(text) && (force || !isTarget(text, tl, false))) {
      const html = encode(nodes, map).trim();
      if (html.length <= MAX_Q) qs = [html];
      else { qs = splitLong(text.trim(), MAX_Q).map(esc); plain = true; }
    }
    lines.push({ nodes, start, end: map.length, qs, plain, qi: -1 });
  };
  // 保留换行的块（预览弹窗的简介是带 \n 的纯文字）：\n 也算换行，不然送出去的一整段会被并成一句
  const keepNl = /^(pre|break-spaces)/.test(getComputedStyle(block).whiteSpace);
  for (const n of block.childNodes) {
    if (n.nodeType === 1 && n.tagName === 'BR') push();
    else if (keepNl && n.nodeType === 3 && n.nodeValue.includes('\n')) n.nodeValue.split('\n').forEach((x, i) => { if (i) push(); if (x) cur.push(document.createTextNode(x)); });
    else cur.push(n);
  }
  push();
  return { block, map, lines, text: block.textContent };
}

// ── 把译文拼回 DOM ────────────────────────────────────────────────

const parser = new DOMParser();
// 译文里克隆出来的链接 → 原来的链接：点击转给原链接，站点自己的站内跳转照常生效
const linkOrig = new WeakMap();

function cloneDeep(orig) {
  const c = orig.cloneNode(true);
  if (orig.nodeType === 1) {
    const a = orig.matches('a') ? [orig, ...orig.querySelectorAll('a')] : [...orig.querySelectorAll('a')];
    const b = c.matches('a') ? [c, ...c.querySelectorAll('a')] : [...c.querySelectorAll('a')];
    a.forEach((x, i) => b[i] && linkOrig.set(b[i], x));
  }
  return c;
}

/** 译文 HTML → 片段。解析结果只拿来读：文字照抄，带编号的换成原元素的克隆，别的标签只取里面的文字 */
function decode(html, map, used) {
  const body = parser.parseFromString('<!doctype html><body>' + html, 'text/html').body;
  const frag = document.createDocumentFragment();
  (function walk(src, dst) {
    for (const n of src.childNodes) {
      if (n.nodeType === 3) { dst.append(n.nodeValue); continue; }
      if (n.nodeType !== 1) continue;
      if (n.tagName === 'BR') { dst.append(document.createElement('br')); continue; }
      const i = n.hasAttribute('i') ? Number(n.getAttribute('i')) : -1;
      const m = map[i];
      if (m && !used.has(i)) {
        used.add(i);
        if (m.atom) { dst.append(cloneDeep(m.el)); continue; }
        const c = m.el.cloneNode(false);
        if (m.el.tagName === 'A') linkOrig.set(c, m.el);
        walk(n, c);
        dst.append(c);
      } else walk(n, dst);
    }
  })(body, frag);
  return frag;
}

/** 一个块的译文块：同标签、同属性（class、style…），加上标记和语言 */
function render(p, res, tl) {
  const { block, map, lines } = p;
  const out = document.createElement(block.tagName);
  for (const a of block.attributes) if (a.name !== 'id' && !a.name.startsWith('data-iwe-')) out.setAttribute(a.name, a.value);
  out.setAttribute(OUT, '');
  out.setAttribute('lang', tl);
  if (block.tagName === 'A') linkOrig.set(out, block); // 整块就是链接（预览弹窗的标题）
  const used = new Set();
  lines.forEach((ln, k) => {
    if (k) out.append(document.createElement('br'));
    if (!ln.qs) { for (const n of ln.nodes) out.append(cloneDeep(n)); return; }
    const html = ln.qs.map((_, j) => res[ln.qi + j].text).join('');
    out.append(decode(html, map, used));
    // 谷歌偶尔会把占位吃掉：表情、链接这些不能丢，补在行尾
    if (!ln.plain) for (let i = ln.start; i < ln.end; i++) if (map[i].atom && !used.has(i)) { used.add(i); out.append(' ', cloneDeep(map[i].el)); }
  });
  // 原块的上下外边距照抄：:first-child / :last-child 这类规则在插了译文块之后会落到别的元素上
  const cs = getComputedStyle(block);
  out.style.marginTop = cs.marginTop;
  out.style.marginBottom = cs.marginBottom;
  return out;
}

// ── 谷歌翻译接口（批量、缓存）─────────────────────────────────────

// format=html：占位标签原样保留；POST + 多个 q：一次请求译多段，返回 [[译文, 检测到的源语言], …]
const API = 'https://translate.googleapis.com/translate_a/t?client=gtx&sl=auto&dt=t&format=html&tl=';
const cache = new Map();
const CACHE_MAX = 3000;

async function request(qs, tl) {
  const body = new URLSearchParams();
  for (const q of qs) body.append('q', q);
  const r = await fetch(API + encodeURIComponent(tl), { method: 'POST', body, credentials: 'omit', signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const data = await r.json();
  let list = Array.isArray(data) ? data : [];
  if (qs.length === 1 && typeof list[0] === 'string') list = [list];
  if (list.length !== qs.length) throw new Error('unexpected response');
  return list.map((x) => (Array.isArray(x) ? { text: String(x[0] ?? ''), lang: String(x[1] ?? '') } : { text: String(x ?? ''), lang: '' }));
}

async function translateAll(qs, tl) {
  const res = new Array(qs.length);
  const todo = [];
  qs.forEach((q, i) => { const hit = cache.get(tl + '\n' + q); if (hit) res[i] = hit; else todo.push(i); });
  // 每次请求不超过约 4000 字、50 段
  const packs = [];
  let cur = [], size = 0;
  for (const i of todo) {
    if (cur.length && (size + qs[i].length > MAX_Q || cur.length >= 50)) { packs.push(cur); cur = []; size = 0; }
    cur.push(i);
    size += qs[i].length;
  }
  if (cur.length) packs.push(cur);
  let next = 0;
  const worker = async () => {
    while (next < packs.length) {
      const pack = packs[next++];
      const send = () => request(pack.map((i) => qs[i]), tl);
      let out;
      try { out = await send(); } catch { await sleep(700); out = await send(); } // 偶发超时 / 429 重试一次
      pack.forEach((i, k) => {
        res[i] = out[k];
        if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value);
        cache.set(tl + '\n' + qs[i], out[k]);
      });
    }
  };
  await Promise.all(Array.from({ length: Math.min(3, packs.length) }, worker));
  return res;
}

const reasonOf = (e) => (e && e.name === 'TimeoutError' ? t('tr_err_timeout') : e && e.name === 'TypeError' ? t('tr_err_network') : String((e && e.message) || e));

// ── 一组内容（一条评论、一个帖子、一个视频的标题 + 简介）的状态与按钮 ─────

const groups = new WeakMap(); // 宿主元素 → 组

// 分段按钮：左段翻译 / 显示原文，右段箭头弹出语言菜单。三种外观：
// solid：站点自己的实心钮（详情页「赞 / 分享」那一排），两段拼成一个分体按钮；
// link：一枚浅底胶囊（评论、论坛、动态、简介、公告这些文字操作区）；
// icon：预览弹窗动作行里的图标钮（文字放进 title / aria-label）。
// 外壳 span.iwe-tr-btn 是「按钮」整体：各处的挂载、显隐、间距都对它。
function makeButton(kind, onClick, onMenu) {
  const ic = h('span.iwe-tr-ic');
  const label = h('span.iwe-tr-label');
  const chev = h('span.iwe-tr-chev', icon('chevronDown', kind === 'icon' ? 14 : 12));
  let main, more;
  if (kind === 'solid') {
    main = h('button.button.button--primary.button--solid.iwe-tr-main', { type: 'button' }, h('div.text.text--small.iwe-tr-inner', ic, label));
    more = h('button.button.button--primary.button--solid.iwe-tr-more', { type: 'button' }, chev);
  } else if (kind === 'icon') {
    main = h('button.iwe-pv-act.iwe-tr-main', { type: 'button' }, ic);
    more = h('button.iwe-pv-act.iwe-tr-more', { type: 'button' }, chev);
  } else {
    main = h('button.iwe-tr-main', { type: 'button' }, ic, label);
    more = h('button.iwe-tr-more', { type: 'button' }, chev);
  }
  more.setAttribute('aria-haspopup', 'menu');
  more.setAttribute('aria-expanded', 'false');
  more.setAttribute('aria-label', t('tr_pick'));
  more.title = t('tr_pick');
  const btn = h('span.iwe-tr-btn.iwe-tr-split', { 'data-kind': kind, role: 'group' }, main, more);
  main.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); onClick(); });
  more.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); onMenu(more); });
  return { btn, main, more, ic, label, iconOnly: kind === 'icon' };
}

function paint(g) {
  const { btn, main, ic, label, iconOnly } = g.ui;
  const s = g.state;
  ic.replaceChildren(s === 'loading' ? h('span.iwe-tr-spin') : icon(s === 'error' ? 'warn' : 'translate', iconOnly ? 18 : 14));
  label.textContent = s === 'same' ? t('tr_same', { lang: selfName(g.tl) }) : t({ loading: 'tr_loading', on: 'tr_original', error: 'tr_retry' }[s] || 'tr_btn');
  btn.dataset.state = s;
  const tip = s === 'on' ? t('tr_from', { lang: langName(g.from) }) : s === 'error' ? t('tr_failed', { reason: g.err }) : '';
  if (iconOnly) main.setAttribute('aria-label', label.textContent);
  main.title = iconOnly ? [label.textContent, tip].filter(Boolean).join('\n') : tip;
  main.setAttribute('aria-busy', String(s === 'loading'));
  main.setAttribute('aria-pressed', String(s === 'on'));
  main.disabled = s === 'same';
}

function setState(g, s) { g.state = s; paint(g); }

function restore(g) {
  if (g.watch) { g.watch.disconnect(); g.watch = null; }
  for (const p of g.pairs) { p.out.remove(); p.src.removeAttribute(SRC); }
  g.pairs = [];
  setState(g, 'idle');
}

/** 换上译文之后原文变了 / 被站点重画掉了：译文作废 */
const stale = (g) => g.pairs.some((p) => !p.src.isConnected || !p.out.isConnected || p.src.textContent !== p.text);

async function toggle(g, quiet) {
  if (g.state === 'loading' || g.state === 'same') return;
  if (g.state === 'on') { restore(g); return; }
  const tl = (g.tl = target());
  const blocks = g.ctx.roots(g.host).flatMap(blocksOf);
  let preps = blocks.map((b) => prepare(b, tl)).filter((p) => p.lines.some((ln) => ln.qs));
  // 粗判认为都已经是目标语言（比如中文评论）：别信它，全部送去让谷歌判断
  if (!preps.length) preps = blocks.map((b) => prepare(b, tl, true)).filter((p) => p.lines.some((ln) => ln.qs));
  const qs = [];
  for (const p of preps) for (const ln of p.lines) if (ln.qs) { ln.qi = qs.length; qs.push(...ln.qs); }
  if (!qs.length) { same(g); return; }
  setState(g, 'loading');
  const run = (g.run = {});
  try {
    const res = await translateAll(qs, tl);
    if (g.run !== run) return;
    if (preps.some((p) => !p.block.isConnected || p.block.textContent !== p.text)) { setState(g, 'idle'); return; } // 等待期间原文变了
    const langs = res.map((r) => r.lang).filter((l) => l && !sameLang(l, tl));
    if (!langs.length && res.every((r) => r.lang)) { same(g); return; } // 谷歌说全都已经是目标语言
    const count = new Map();
    for (const l of langs) count.set(l, (count.get(l) || 0) + 1);
    g.from = [...count].sort((a, b) => b[1] - a[1])[0]?.[0] || '';
    const outs = preps.map((p) => render(p, res, tl));
    g.pairs = preps.map((p, i) => {
      p.block.before(outs[i]);
      p.block.setAttribute(SRC, '');
      return { src: p.block, out: outs[i], text: p.text };
    });
    // 站点只改原文里的字（同一个文字节点换值）时不会触发整站的扫描（那边只听增删节点）：盯住藏起来的原文，一变就去核对
    g.watch = new MutationObserver(() => site.schedule());
    for (const p of g.pairs) g.watch.observe(p.src, { characterData: true, childList: true, subtree: true });
    if (!quiet && !reducedMotion()) for (const o of outs) o.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
    setState(g, 'on');
  } catch (e) {
    if (g.run !== run) return;
    console.error('[iwe translate]', e);
    g.err = reasonOf(e);
    setState(g, 'error');
  }
}

/** 已经是界面语言：按钮上说一声，过一会儿收起来（内容变了再重新判断） */
function same(g) {
  setState(g, 'same');
  setTimeout(() => { if (g.state === 'same') { g.need = false; g.ui.btn.hidden = true; } }, 2400);
}

// ── 语言菜单（分段按钮的右段）────────────────────────────────────

/** 在菜单里选了语言：记住，并把这一条译成它（已经是这种语言的译文就不动） */
function pick(g, code) {
  store.set(TL_KEY, code);
  if (g.state === 'on' && g.tl === code) return;
  if (g.state === 'on') restore(g);
  else if (g.state !== 'idle') { g.run = null; setState(g, 'idle'); } // 翻译中 / 失败 / 已是目标语言：作废，按新语言重来
  toggle(g);
}

let menu = null; // { el, anchor, g, raf }
// 预览弹窗、公告浮窗也在窗口捕获阶段听键盘（Esc 关自己）：菜单开着时它们先让开，见 99-cardpreview.js / 99-homenews.js
function closeMenu(focusBack) {
  const m = menu;
  if (!m) return;
  menu = null;
  removeEventListener('pointerdown', onMenuDown, true);
  removeEventListener('keydown', onMenuKey, true);
  removeEventListener('scroll', onMenuMove, true);
  removeEventListener('resize', onMenuMove);
  cancelAnimationFrame(m.raf);
  m.anchor.setAttribute('aria-expanded', 'false');
  m.el.classList.remove('open');
  if (reducedMotion()) m.el.remove(); else setTimeout(() => m.el.remove(), 160);
  if (focusBack && m.anchor.isConnected) m.anchor.focus({ preventScroll: true });
}
function placeMenu() {
  const m = menu;
  if (!m) return;
  m.raf = 0;
  if (!m.anchor.isConnected || m.anchor.closest('[hidden]')) { closeMenu(false); return; }
  const r = (m.anchor.closest('.iwe-tr-split') || m.anchor).getBoundingClientRect();
  const el = m.el;
  el.style.maxHeight = '';
  const w = el.offsetWidth, natural = el.offsetHeight;
  const below = innerHeight - r.bottom - 12, above = r.top - 12;
  const up = natural > below && above > below;
  const room = Math.max(140, up ? above : below);
  const hh = Math.min(natural, room);
  el.style.maxHeight = room + 'px';
  el.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + 'px';
  el.style.top = (up ? r.top - 6 - hh : r.bottom + 6) + 'px';
  el.classList.toggle('up', up);
}
const onMenuMove = (e) => { if (menu && !(e && e.target instanceof Node && menu.el.contains(e.target)) && !menu.raf) menu.raf = requestAnimationFrame(placeMenu); };
function onMenuDown(e) {
  if (!menu) return;
  const path = e.composedPath();
  if (!path.includes(menu.el) && !path.includes(menu.anchor)) closeMenu(false);
}
function onMenuKey(e) {
  if (!menu) return;
  const opts = [...menu.el.querySelectorAll('.iwe-tr-opt')];
  const i = opts.indexOf(document.activeElement);
  const go = (n) => { e.preventDefault(); opts[(n + opts.length) % opts.length].focus(); };
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); }
  else if (e.key === 'ArrowDown') go(i + 1);
  else if (e.key === 'ArrowUp') go(i < 0 ? opts.length - 1 : i - 1);
  else if (e.key === 'Home') go(0);
  else if (e.key === 'End') go(opts.length - 1);
  else if (e.key === 'Tab') { e.preventDefault(); closeMenu(true); } // 焦点回到箭头，不跑出预览弹窗 / 公告浮窗
}
function openMenu(g, anchor) {
  if (menu && menu.anchor === anchor) { closeMenu(true); return; }
  closeMenu(false);
  const cur = target();
  const opts = LANGS.map(([code, name]) => h('button.iwe-tr-opt', {
    type: 'button', role: 'menuitemradio', 'aria-checked': String(code === cur), lang: code, tabindex: '-1',
    onclick: (e) => { e.stopPropagation(); closeMenu(true); pick(g, code); },
  }, h('span', name), code === cur ? icon('check', 14) : null));
  const el = h('div.iwe-tr-menu', { role: 'menu', 'aria-label': t('tr_pick') }, h('div.iwe-tr-mhead', t('tr_pick')), h('div.iwe-tr-mlist', opts));
  document.body.append(el);
  menu = { el, anchor, g, raf: 0 };
  anchor.setAttribute('aria-expanded', 'true');
  placeMenu();
  el.getBoundingClientRect(); // 先落定初始样式，进场过渡才会播
  el.classList.add('open');
  const sel = opts.find((o) => o.getAttribute('aria-checked') === 'true') || opts[0];
  sel.focus({ preventScroll: true });
  sel.scrollIntoView({ block: 'nearest' });
  addEventListener('pointerdown', onMenuDown, true);
  addEventListener('keydown', onMenuKey, true);
  addEventListener('scroll', onMenuMove, true);
  addEventListener('resize', onMenuMove);
}

// ── 哪些地方有按钮、按钮放哪 ─────────────────────────────────────

const notOut = `:not([${OUT}])`;
const slot = (btn) => h('span', { [SLOT]: '' }, btn);
/** 按钮要搬走时，把它原来的外壳（我们插的那个 span / div）一起拿掉 */
const unslot = (btn) => { const p = btn.parentElement; if (p && p.hasAttribute(SLOT)) { p.after(btn); p.remove(); } };
const NEWS = '.page-home .container-fluid > .row.justify-content-center > .block > .block__content > .markdown'; // 同 99-homenews.js
const CONTEXTS = [
  { // 评论（视频、图片、动态、作者页留言板）：按钮在「回复」左边
    hosts: () => document.querySelectorAll('.comment'),
    style: 'link',
    roots: (c) => [...c.querySelectorAll('.markdown')].filter((m) => m.closest('.comment') === c && !m.closest('.markdownField')).slice(0, 1),
    mount(c, btn) {
      const top = c.querySelector(':scope > .comment__right > .comment__right__top');
      if (!top) return;
      const acts = top.querySelector(':scope > .comment__actions');
      if (acts) acts.prepend(btn);
      else top.append(h('div.comment__actions', { [SLOT]: '' }, btn)); // 没登录时站点不画操作区
    },
  },
  { // 论坛帖子：按钮在楼层号左边；一楼连帖子标题一起译
    hosts: () => document.querySelectorAll('.forumPost'),
    style: 'link',
    roots(post) {
      const floor = post.querySelector(':scope > .forumPost__header > a');
      const title = floor && floor.textContent.trim() === '#0' ? post.closest('section.content')?.querySelector('.text--h1' + notOut) : null;
      return [title, post.querySelector('.forumPost__right .markdown')].filter(Boolean);
    },
    mount(post, btn) {
      const hd = post.querySelector(':scope > .forumPost__header');
      if (!hd) return;
      const floor = hd.querySelector(':scope > a');
      if (floor) floor.before(slot(btn)); else hd.append(slot(btn));
    },
  },
  { // 视频 / 图片详情：按钮在「赞 / 分享」那一排，标题和简介一起译
    hosts: () => document.querySelectorAll('.page-video__details, .page-image__details'),
    style: 'solid',
    roots: (d) => [d.querySelector(':scope > .text--h1' + notOut), d.querySelector(':scope > .showMore .markdown')].filter(Boolean),
    mount(d, btn) {
      const acts = document.querySelector(d.classList.contains('page-video__details') ? '.page-video__actions' : '.page-image__actions');
      if (acts) acts.append(btn);
    },
  },
  { // 动态：按钮在作者那一行（「关注」左边），标题和正文一起译
    hosts: () => document.querySelectorAll('.page-post__body'),
    style: 'link',
    roots: (b) => [b.parentElement.querySelector(':scope > .page-post__title' + notOut), b.classList.contains('markdown') ? b : b.querySelector('.markdown')].filter(Boolean),
    mount(b, btn) {
      const au = b.parentElement.querySelector(':scope > .page-post__author');
      if (!au) return;
      const right = au.querySelector(':scope > .page-post__author__right');
      if (right) right.prepend(btn); else au.append(slot(btn));
    },
  },
  { // 作者页「关于」里的简介：按钮在「简介」标题右侧（作者页增强关掉时没有这个标题，放在简介下面）
    hosts: () => document.querySelectorAll('.page-profile__content > div > .row > .col-12 > .showMore'),
    style: 'link',
    recheck: true,
    roots: (s) => [s.querySelector('.markdown')].filter(Boolean),
    // 那个标题是作者页增强插的，可能比这里晚一拍出现：每轮都核对，标题出来了就把按钮挪进去
    mount(s, btn) {
      const hd = s.parentElement.previousElementSibling;
      if (hd && hd.hasAttribute('data-iwe-pf-h')) {
        if (btn.parentElement && btn.parentElement.parentElement === hd) return;
        const old = btn.parentElement && btn.parentElement.hasAttribute(SLOT) ? btn.parentElement : null;
        hd.append(slot(btn));
        if (old) old.remove();
      } else if (!btn.isConnected) s.after(h('div.iwe-tr-row', { [SLOT]: '' }, btn));
    },
  },
  { // 首页公告：按钮在公告浮窗的标题栏（「Esc」左边）；首页公告收成一行卡片时正文藏着，不出按钮；那个增强关掉时放在公告下面
    hosts: () => document.querySelectorAll(`${NEWS}, .iwe-news-body > .markdown`),
    style: 'link',
    recheck: true,
    roots: (md) => [md],
    mount(md, btn) {
      const bar = md.closest('.iwe-news-panel')?.querySelector('.iwe-news-head .r');
      if (bar) { if (btn.parentElement !== bar) { unslot(btn); bar.prepend(btn); } return; }
      if (md.closest('.iwe-news-on')) { unslot(btn); btn.remove(); return; }
      if (!btn.isConnected) md.after(h('div.iwe-tr-row', { [SLOT]: '' }, btn));
    },
  },
  { // 视频 / 图库卡片的预览弹窗：按钮在底部动作行（点赞、复制链接那一排），标题和简介一起译；简介还在加载时先不出
    hosts: () => [...document.querySelectorAll('.iwe-pv-panel')].filter((p) => !p.querySelector('.iwe-pv-skel')),
    style: 'icon',
    roots: (p) => [p.querySelector('.iwe-pv-title' + notOut), p.querySelector('.iwe-pv-desc' + notOut)].filter(Boolean),
    mount(p, btn) { const acts = p.querySelector('.iwe-pv-acts'); if (acts) acts.append(btn); },
  },
];

function group(ctx, host) {
  let g = groups.get(host);
  if (!g) {
    g = { ctx, host, state: 'idle', pairs: [], key: null, need: false, from: '', err: '', tl: '' };
    g.ui = makeButton(ctx.style, () => toggle(g), (anchor) => openMenu(g, anchor));
    paint(g);
    groups.set(host, g);
  }
  return g;
}

// 译文里克隆的链接：普通左键点击转给藏起来的原链接（站内链接走站点自己的路由；新标签打开这类照常用克隆的 href）
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest(`[${OUT}] a, a[${OUT}]`);
  const orig = a && linkOrig.get(a);
  if (!orig || !orig.isConnected) return;
  e.preventDefault();
  orig.click();
}, true);

site.register('translate', {
  css: `
[${SRC}]{display:none!important}
.iwe-tr-btn[hidden],[${SLOT}]:has(>.iwe-tr-btn[hidden]){display:none!important}
.iwe-tr-split{display:inline-flex;align-items:stretch;vertical-align:middle;white-space:nowrap}
.iwe-tr-split>button{margin:0}
.iwe-tr-inner{display:flex;align-items:center;gap:4px}
.iwe-tr-ic{display:inline-flex;align-items:center;justify-content:center;width:13px;height:13px;flex:none}
.iwe-tr-ic svg{display:block;width:100%;height:100%}
.iwe-tr-inner>.iwe-tr-ic{width:12px;height:12px}
.iwe-tr-chev{display:inline-flex;transition:transform .2s cubic-bezier(.22,1,.36,1)}
.iwe-tr-chev svg{display:block}
.iwe-tr-more[aria-expanded=true] .iwe-tr-chev{transform:rotate(180deg)}
.iwe-tr-spin{display:block;width:11px;height:11px;border-radius:50%;border:1.6px solid currentColor;border-right-color:transparent;animation:iwe-tr-spin .7s linear infinite}
@keyframes iwe-tr-spin{to{transform:rotate(360deg)}}
.iwe-tr-btn[data-state=loading]>.iwe-tr-main{cursor:progress}
.iwe-tr-btn[data-state=same]>.iwe-tr-main{opacity:.55;cursor:default}
/* 实心：站点的实心钮两段拼起来，中间一道浅色分隔 */
.iwe-tr-split[data-kind=solid]>.iwe-tr-main{border-top-right-radius:0;border-bottom-right-radius:0}
.iwe-tr-split[data-kind=solid]>.iwe-tr-more{display:inline-flex;align-items:center;justify-content:center;padding:0 8px;border-top-left-radius:0;border-bottom-left-radius:0;box-shadow:inset 1px 0 0 rgba(255,255,255,.32)}
.iwe-tr-split[data-kind=solid][data-state=error]>button{background-color:var(--danger,#e5484d)}
/* 文字：一枚浅底胶囊，主题色字，右段箭头前一道细分隔 */
.iwe-tr-split[data-kind=link]{height:22px;border-radius:999px;background:rgba(128,128,128,.13);color:var(--primary,#1abc9c);font-size:12.5px;line-height:1}
.iwe-tr-split[data-kind=link]>button{appearance:none;display:inline-flex;align-items:center;border:0;background:none;color:inherit;font:inherit;cursor:pointer;transition:background .15s}
.iwe-tr-split[data-kind=link]>button:hover:not(:disabled){background:rgba(128,128,128,.16)}
.iwe-tr-split[data-kind=link]>button:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:-2px}
.iwe-tr-split[data-kind=link]>.iwe-tr-main{gap:4px;padding:0 7px 0 9px;border-radius:999px 0 0 999px}
.iwe-tr-split[data-kind=link]>.iwe-tr-more{position:relative;justify-content:center;width:22px;padding:0 2px 0 0;border-radius:0 999px 999px 0}
.iwe-tr-split[data-kind=link]>.iwe-tr-more::before{content:'';position:absolute;left:0;top:6px;bottom:6px;width:1px;background:currentColor;opacity:.28}
.iwe-tr-split[data-kind=link][data-state=error]{color:var(--danger,#e5484d)}
/* 图标：预览弹窗动作行，翻译图标 + 窄一点的箭头 */
.iwe-tr-split[data-kind=icon]>.iwe-tr-main{min-width:34px;padding:0 4px 0 9px;border-top-right-radius:0;border-bottom-right-radius:0}
.iwe-tr-split[data-kind=icon]>.iwe-tr-more{min-width:24px;padding:0 7px 0 3px;border-top-left-radius:0;border-bottom-left-radius:0;color:var(--cp-fg2,inherit)}
.iwe-tr-split[data-kind=icon]>.iwe-tr-main>.iwe-tr-ic{width:18px;height:18px}
.iwe-tr-split[data-kind=icon] .iwe-tr-spin{width:15px;height:15px;border-width:2px}
.iwe-tr-split[data-kind=icon][data-state=on]>.iwe-tr-main{color:var(--primary,#1abc9c)}
.iwe-tr-split[data-kind=icon][data-state=error]>.iwe-tr-main{color:var(--danger,#e5484d)}
/* 各处的位置 */
.comment__actions>.iwe-tr-btn{margin-right:12px}
.forumPost__header>[${SLOT}]{display:inline-flex;align-items:center;margin-left:auto;margin-right:12px}
.page-post__author>[${SLOT}],.page-post__author__right>.iwe-tr-btn{margin-right:12px}
[data-iwe-pf-h]:has(>[${SLOT}]){display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
[data-iwe-pf-h]>[${SLOT}]{padding-bottom:6px}
.iwe-tr-row{display:flex;justify-content:flex-end;margin-top:6px}
.iwe-news-head .iwe-tr-btn{margin-right:6px;font-weight:500}
/* 语言菜单 */
.iwe-tr-menu{position:fixed;top:0;left:0;z-index:100050;box-sizing:border-box;display:flex;flex-direction:column;min-width:200px;max-width:calc(100vw - 16px);padding:6px;background:#fff;color:var(--text,#222);border:1px solid rgba(128,128,128,.22);border-radius:12px;box-shadow:0 14px 36px rgba(0,0,0,.14),0 2px 6px rgba(0,0,0,.06);font:13px/1.45 Roboto,Arial,sans-serif;opacity:0;transform:translateY(-4px) scale(.98);transform-origin:top right;transition:opacity .14s ease,transform .2s cubic-bezier(.22,1,.36,1)}
.iwe-tr-menu.up{transform:translateY(4px) scale(.98);transform-origin:bottom right}
.iwe-tr-menu.open{opacity:1;transform:none}
body.dark .iwe-tr-menu{background:var(--body-dark,#24272d);border-color:rgba(255,255,255,.09);box-shadow:0 16px 40px rgba(0,0,0,.55)}
.iwe-tr-mhead{flex:none;padding:6px 10px 6px;color:var(--muted,#888);font-size:12px}
.iwe-tr-mlist{min-height:0;overflow-y:auto;overscroll-behavior:contain}
.iwe-tr-opt{appearance:none;display:flex;align-items:center;justify-content:space-between;gap:12px;box-sizing:border-box;width:100%;min-height:34px;margin:0;padding:4px 10px;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.iwe-tr-opt:hover,.iwe-tr-opt:focus{background:rgba(128,128,128,.13);outline:0}
.iwe-tr-opt[aria-checked=true]{color:var(--primary,#1abc9c);font-weight:600}
.iwe-tr-opt>svg{flex:none}
@media (pointer:coarse){.iwe-tr-opt{min-height:42px}}
@media (prefers-reduced-motion:reduce){.iwe-tr-menu,.iwe-tr-chev{transition:none}}
@media (prefers-reduced-motion:reduce){.iwe-tr-spin{animation-duration:1.6s}}
`,

  scan() {
    const tl = target();
    for (const ctx of CONTEXTS) {
      for (const host of ctx.hosts()) {
        const g = group(ctx, host);
        let again = false;
        if (g.state === 'on' && stale(g)) { restore(g); again = true; }
        if (g.state !== 'on' && g.state !== 'loading') {
          const key = tl + '\u0000' + ctx.roots(host).map((r) => r.textContent).join('\n'); // 换了目标语言也要重新判断
          if (key !== g.key) {
            again = false; // 原文真的变了：译文作废，等用户再点
            g.key = key;
            g.need = wants(ctx.roots(host));
            if (g.state !== 'idle') setState(g, 'idle');
          }
        }
        if (again && g.need) toggle(g, true); // 只是被重画了、字没变：照缓存换回译文
        const show = g.need || g.state === 'on' || g.state === 'loading' || g.state === 'error';
        g.ui.btn.hidden = !show;
        if (show && (ctx.recheck || !g.ui.btn.isConnected)) ctx.mount(host, g.ui.btn);
      }
    }
  },
});

})();

// ── 99-authloading.js ───────────────────────────────────────────
// 提交按钮的加载态：点下去立刻转圈并禁用（防重复提交），请求结束再恢复。
// 站点自己没有这个状态：点了没反应，网慢时用户会再点、或以为没点上。
//
// 管哪些表单：
// - 登录 / 注册页的表单；
// - 发内容的表单：评论、回复、论坛回复 / 发帖、编辑……认法是表单里有 Markdown 输入框（.markdownField）或「同意规则」勾选框
//   （用户 2026-11-24：「提交按钮没有做 loading 效果」。按机制统一做，不逐个页面补）。
// 站内搜索之类只读的表单不转圈（不发写请求，转了也只会闪一下）。
//
// 结束的判断：提交后 2.5 秒内没有写请求（前端校验没过）立刻恢复；第一个写请求（POST / PUT）结束——失败（非 2xx / 网络错误）马上恢复；
// 登录成功会跳走，保持转圈直到换页（最多 8 秒兜底）；其余成功一结束就恢复（评论发完原地清空，发帖成功站点自己跳走）。
// 只在真正提交时开始转：认 submit 事件（浏览器必填校验过了、没被拦下才会派发）；被「同意规则」拦下的点击不转。
// 可在设置里单独关掉（功能名沿用 authLoading，免得已关掉的人设置失效）。

(() => {
  const AUTH = /^\/(login|register)\b/;
  const loading = new Map(); // 按钮 → { timer, offApi }

  function stop(b) {
    const s = loading.get(b);
    if (!s) return;
    loading.delete(b);
    clearTimeout(s.timer);
    if (s.offApi) s.offApi();
    b.classList.remove('iwe-btn-loading'); b.removeAttribute('aria-busy'); b.disabled = false;
  }
  function start(b) {
    if (loading.has(b)) return;
    const s = { timer: 0, offApi: null };
    loading.set(b, s);
    b.classList.add('iwe-btn-loading'); b.setAttribute('aria-busy', 'true');
    // disabled 要晚一拍：同步设会让浏览器放弃本次表单提交
    setTimeout(() => { if (loading.get(b) === s) b.disabled = true; }, 0);
    const isLogin = location.pathname.startsWith('/login');
    let seen = false;
    s.offApi = siteData.onWrite((url, method, statusP) => {
      if (seen || loading.get(b) !== s) return;
      seen = true;
      clearTimeout(s.timer); s.timer = setTimeout(() => stop(b), 30000); // 请求已发出：等它结束，最多 30 秒
      statusP.then((status) => {
        if (loading.get(b) !== s) return;
        if (status >= 200 && status < 300 && isLogin) { clearTimeout(s.timer); s.timer = setTimeout(() => stop(b), 8000); return; } // 成功：等页面跳走
        stop(b);
      });
    });
    s.timer = setTimeout(() => stop(b), 2500); // 2.5 秒内没发出写请求 = 前端校验没过（站点已就地报错），不用转圈等
  }

  /** 这张表单的提交要不要转圈。 */
  function wants(form) {
    if (!(form instanceof HTMLFormElement) || form.closest('#iwe-host')) return false;
    if (AUTH.test(location.pathname)) return !!form.closest('section.content, .page');
    return !!form.querySelector('.markdownField, input[type=checkbox][name=rulesAgreement]');
  }
  const submitBtn = (form, submitter) => (submitter && submitter.matches('button[type=submit], input[type=submit]') ? submitter : form.querySelector('button[type=submit]'));

  let bound = false;
  site.register('authLoading', {
    css: `
.iwe-btn-loading{position:relative;pointer-events:none;opacity:.85;cursor:progress;color:transparent!important}
.iwe-btn-loading *{visibility:hidden}
.iwe-btn-loading::after{content:"";position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:2px solid rgba(255,255,255,.55);border-top-color:#fff;animation:iwe-btn-spin .7s linear infinite}
@keyframes iwe-btn-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.iwe-btn-loading::after{animation-duration:2s}}
`,
    scan() {
      // 提交过程中站点把按钮换掉了（重渲染）：旧按钮的状态不用留
      for (const b of loading.keys()) if (!b.isConnected) stop(b);
      if (bound) return;
      bound = true;
      // 提交按钮可能被站点重绘，监听放在 document 上；capture 保证站点处理前就转起来
      document.addEventListener('submit', (e) => {
        const f = e.target;
        if (!wants(f)) return;
        const b = submitBtn(f, e.submitter);
        if (b) start(b);
      }, true);
      // 有些按钮不走 submit 事件（站点自己的点击处理函数）：兜底再认一次点击。
      // 等一拍再看：被拦下的点击（「同意规则」没勾、浏览器必填校验没过）不转
      document.addEventListener('click', (e) => {
        const b = e.target.closest && e.target.closest('form button[type=submit]');
        if (!b || b.disabled || !wants(b.form)) return;
        const form = b.form;
        let submitted = false;
        const mark = () => { submitted = true; };
        form.addEventListener('submit', mark, { once: true, capture: true });
        setTimeout(() => {
          form.removeEventListener('submit', mark, true);
          if (!submitted && !e.defaultPrevented && form.checkValidity()) start(b);
        }, 0);
      }, true);
    },
    leave() { [...loading.keys()].forEach(stop); },
  });
})();

// ── 99-autorules.js ─────────────────────────────────────────────
// 「规则」确认的重做：发帖、发评论、发主题等表单里的「按下提交按钮…即表示我同意…符合网站规则」勾选框。
//
// 站点原样：一整行「规则 ☐ 按下提交按钮并创建帖子，即表示我同意……」，每次打开表单都是空的、必须勾。
// 旧做法（表单一出现就替用户 click 勾上）有副作用：站点把「勾过」算成表单被改过，
// 之后切页面、关标签都弹「确定离开吗」——光是看了一眼带评论区的页面就被拦（用户 2026-11-24 反馈）。
//
// 现在：
// - 站点那一行藏起来（元素还在，站点照常用），提交按钮那一排左边换成一个小开关「☐ 同意 规则」；
// - 开关只记在本机（store 'rulesAgreed'），记住用户上次的选择；从没勾过就是不勾，不替用户做决定（2026-11-24 用户定）；
// - 拨开关不碰站点的表单，所以光看页面不会让表单变「已修改」；
// - 用户按提交时（点击 / 回车触发的隐式提交都会先派发提交按钮的 click），在浏览器做必填校验之前：
//     开关是勾的 → 这时才替站点勾上它自己的勾选框，提交照常进行；
//     开关没勾   → 拦下这次提交，开关闪一下提示先同意（否则浏览器会因为藏起来的必填框静默失败）。
// - 只认站点自己的 `input[name=rulesAgreement]`，不碰别的勾选框；不代发内容，提交键仍由用户自己按。
// - 关闭方式同其他站点增强（siteOff 里加 'autoRules'），关掉后站点原样。

(() => {
  defineStrings(
    { arAgree: '同意', arRules: '规则', arAfter: '', arTip: '提交即表示内容符合网站规则', arNeed: '请先勾选「同意规则」' },
    { arAgree: 'I agree to the', arRules: 'rules', arAfter: '', arTip: 'Submitting confirms the content follows the site rules', arNeed: 'Please agree to the rules first' },
    { arAgree: '', arRules: 'ルール', arAfter: 'に同意する', arTip: '送信すると、内容がサイトのルールに沿っていることを確認したものとみなされます', arNeed: '先にルールへの同意にチェックを入れてください' },
  );
  const KEY = 'rulesAgreed';
  const agreed = () => !!store.get(KEY, false);
  const boxOf = (form) => form && form.querySelector('input[type=checkbox][name=rulesAgreement]');
  let bound = false;

  // 每张表单一个开关：放在提交按钮那一排的最左边（那一排不是 flex 就放在站点原来那一行的位置）
  function mount(form, box) {
    let ui = form.querySelector(':scope [data-iwe-rules]');
    const siteRow = box.closest('label') || box.parentElement;
    siteRow.classList.add('iwe-rules-hide');
    if (ui && ui.isConnected) { sync(ui); return; }
    const cb = h('input', { type: 'checkbox', onchange: () => { store.set(KEY, cb.checked); for (const u of document.querySelectorAll('[data-iwe-rules] input')) u.checked = cb.checked; ui.classList.remove('need'); } });
    ui = h('label.iwe-rules', { 'data-iwe-rules': '', title: t('arTip') },
      cb, t('arAgree') && h('span', t('arAgree')),
      h('a', { href: '/rules', target: '_blank', rel: 'noopener', onclick: (e) => e.stopPropagation() }, t('arRules')),
      t('arAfter') && h('span', { style: { marginLeft: '-6px' } }, t('arAfter'))); // 日文「ルールに同意する」：链接后紧跟，不留间距
    // 开关不属于站点表单：不带 name，表单提交时也不会带上它；change 冒泡上去也不让站点的表单库看到
    ui.addEventListener('change', (e) => e.stopPropagation());
    ui.addEventListener('input', (e) => e.stopPropagation());
    const submit = form.querySelector('button[type=submit]');
    const row = submit && submit.parentElement;
    // 那一排只有按钮（论坛回复是一个单独的块里只放提交键）：改成 flex 行，开关和提交键并排，与评论框一致
    if (row && row !== form && !getComputedStyle(row).display.includes('flex') && [...row.children].every((c) => c.matches('button, input[type=submit]'))) row.classList.add('iwe-rules-flex');
    if (row && row !== form && getComputedStyle(row).display.includes('flex')) { row.classList.add('iwe-rules-row'); row.prepend(ui); }
    else siteRow.after(ui);
    sync(ui);
  }
  const sync = (ui) => { const cb = ui.querySelector('input'); if (cb.checked !== agreed()) cb.checked = agreed(); };

  // 提交按钮的 click（捕获阶段，早于站点和浏览器的必填校验）
  function onClick(e) {
    if (site.isOff('autoRules')) return;
    const btn = e.target.closest && e.target.closest('button[type=submit], input[type=submit]');
    const form = btn && btn.form;
    const box = boxOf(form);
    const ui = form && form.querySelector('[data-iwe-rules]');
    if (!box || !ui || box.disabled) return;
    if (agreed()) { if (!box.checked) box.click(); return; }
    // 没同意：拦下，提示开关
    e.preventDefault(); e.stopImmediatePropagation();
    ui.classList.remove('need'); void ui.offsetWidth; ui.classList.add('need');
    ui.setAttribute('title', t('arNeed'));
    ui.querySelector('input').focus({ preventScroll: true });
  }

  site.register('autoRules', {
    css: `
.iwe-rules-hide{display:none!important}
.iwe-rules-row{gap:12px}
.iwe-rules-flex{display:flex!important;align-items:center;justify-content:flex-end;margin-top:16px}
.iwe-rules-flex>.mt-4{margin-top:0!important}
.iwe-rules{display:inline-flex;align-items:center;gap:6px;margin:0 auto 0 0;padding:4px 8px 4px 4px;border-radius:6px;color:var(--text-muted,var(--muted,#8f8f8f));font-size:13px;line-height:1.2;cursor:pointer;user-select:none;-webkit-user-select:none;white-space:nowrap;transition:background .15s,color .15s}
.iwe-rules:hover{background:rgba(128,128,128,.12);color:var(--text)}
.iwe-rules input{width:16px;height:16px;margin:0;accent-color:var(--primary,#1abc9c);cursor:pointer}
.iwe-rules a{color:var(--primary,#1abc9c)!important;text-decoration:none!important}
.iwe-rules a:hover{text-decoration:underline!important}
.iwe-rules:has(input:focus-visible){outline:2px solid var(--primary,#1abc9c);outline-offset:1px}
label.iwe-rules:not(.iwe-rules-row *){margin:8px 0 0}
.iwe-rules.need{color:var(--red,#e5484d);background:rgba(229,72,77,.12);animation:iwe-rules-shake .36s ease}
@keyframes iwe-rules-shake{20%,60%{transform:translateX(-4px)}40%,80%{transform:translateX(4px)}}
@media (prefers-reduced-motion:reduce){.iwe-rules.need{animation:none}}
`,
    scan() {
      if (!bound) { bound = true; document.addEventListener('click', onClick, true); }
      for (const box of document.querySelectorAll('input[type=checkbox][name=rulesAgreement]')) {
        if (box.form) mount(box.form, box);
      }
    },
    leave() {
      document.querySelectorAll('[data-iwe-rules]').forEach((e) => e.remove());
      document.querySelectorAll('.iwe-rules-hide').forEach((e) => e.classList.remove('iwe-rules-hide'));
      document.querySelectorAll('.iwe-rules-row, .iwe-rules-flex').forEach((e) => e.classList.remove('iwe-rules-row', 'iwe-rules-flex'));
    },
  });
})();

// ── 99-cardpreview.js ───────────────────────────────────────────
// 视频 / 图库卡片右下角的「⋯」：点开一张预览卡片，不离开列表就能凑近看一眼（照 LoveIwara 应用的卡片预览弹窗）。
//
// 卡片：作者那一行最右边加一枚 ⋯（悬停设备上平时半透明、指到卡片才亮；触屏常亮）。克隆出来的分页卡片同样有。
// 弹窗里有：
//   · 封面：视频是大封面（时长 / R-18 角标），封面上轮播这条视频自己的那组缩略图（large 尺寸、原比例，不拉伸）；图库是翻页器——一张一张横滑（触屏滑动、触控板横扫、悬停箭头、← →），
//     右下角「第几张 / 共几张」，点某一张直接用大图查看器从这张开始看；
//   · 完整标题（点了进详情页）、作者（点了进主页）、统计（R-18 / 私有 / 播放 / 点赞 / 评论 / 时长 / 张数 / 发布时间）、
//     简介（长了折起来，可展开）、标签（点了去对应列表）；
//   · 底部一行动作：点赞（乐观更新，失败回滚，顺手改掉卡片上的点赞数）、复制链接、新标签打开、「打开」。
// 版式：
//   · 宽屏（≥ 860px）：左封面右信息，封面贴满左侧整条，右栏滚动，动作行浮在右栏底部；
//   · 中等宽度：居中卡片，封面在上；
//   · 手机（< 600px）：底部弹层，顶上一条把手，往下拖（或在内容顶端继续下拉）关闭，动作行让出底部安全区。
// 打开时从卡片的位置放大出来，关上缩回卡片（卡片已经不在视野里就原地淡出）；系统要求减少动效时只淡入淡出。
// 数据：先用站点列表请求里旁听到的那一条（标题、封面、作者、统计当场就有），同时拉一次详情补上简介、标签、点赞状态与图库文件。
// 可在设置里单独关掉（功能名 cardPreview）。

(() => {
  defineStrings(
    {
      cpMore: '预览与更多', cpClose: '关闭', cpOpen: '打开', cpNewTab: '新标签打开', cpCopy: '复制链接', cpCopied: '已复制',
      cpLike: '点赞', cpUnlike: '取消点赞', cpLogin: '登录后才能点赞', cpLikeFail: '操作失败，请重试', cpFail: '详情加载失败', cpRetry: '重试',
      cpPrivate: '私有', cpExpand: '展开', cpCollapse: '收起', cpNoTitle: '（无标题）', cpPrev: '上一张', cpNext: '下一张', cpViewImage: '查看大图',
      cpUnknown: '未知用户', cpExternal: '外链视频',
    },
    {
      cpMore: 'Preview & more', cpClose: 'Close', cpOpen: 'Open', cpNewTab: 'Open in new tab', cpCopy: 'Copy link', cpCopied: 'Copied',
      cpLike: 'Like', cpUnlike: 'Unlike', cpLogin: 'Log in to like', cpLikeFail: 'Failed, please retry', cpFail: 'Failed to load details', cpRetry: 'Retry',
      cpPrivate: 'Private', cpExpand: 'Show more', cpCollapse: 'Show less', cpNoTitle: '(Untitled)', cpPrev: 'Previous', cpNext: 'Next', cpViewImage: 'View image',
      cpUnknown: 'Unknown user', cpExternal: 'External',
    },
    {
      cpMore: 'プレビューとその他', cpClose: '閉じる', cpOpen: '開く', cpNewTab: '新しいタブで開く', cpCopy: 'リンクをコピー', cpCopied: 'コピーしました',
      cpLike: 'いいね', cpUnlike: 'いいねを取り消す', cpLogin: 'ログインするといいねできます', cpLikeFail: '失敗しました。もう一度お試しください', cpFail: '詳細を読み込めませんでした', cpRetry: '再試行',
      cpPrivate: '非公開', cpExpand: 'もっと見る', cpCollapse: '折りたたむ', cpNoTitle: '（無題）', cpPrev: '前へ', cpNext: '次へ', cpViewImage: '大きい画像を見る',
      cpUnknown: '不明なユーザー', cpExternal: '外部動画',
    },
  );

  const CARD = '.videoTeaser:not(.videoTeaser--wide), .imageTeaser';
  const IMG = 'https://i.iwara.tv/image';
  const ANIM_MS = 380;

  // ── 旁听：列表里的每一条、详情接口的返回 ───────────────────────────
  const items = new Map(); // `${kind}:${id}` → 列表里的那一条
  const details = new Map(); // `${kind}:${id}` → 详情
  siteData.onApi((url, json) => {
    if (!json || typeof json !== 'object') return;
    const m = /\/(video|image)\/([A-Za-z0-9]+)(?:\?|$)/.exec(url);
    if (m && json.id === m[2]) { details.set(m[1] + ':' + m[2], json); return; }
    if (Array.isArray(json.results)) {
      for (const it of json.results) {
        if (!it || typeof it.id !== 'string') continue;
        const kind = it.file || it.embedUrl !== undefined ? 'video' : 'numImages' in it ? 'image' : null;
        if (kind) items.set(kind + ':' + it.id, it);
      }
    }
  });

  // ── 小工具 ─────────────────────────────────────────────────────────
  const SVG = {
    more: '<circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/>',
    x: '<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
    heartOn: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.5 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    chat: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6l-4.5 3.5V17H6a2 2 0 0 1-2-2V6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    clock: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    cal: '<path d="M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm-1 4h16M8 4v4m8-4v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    pics: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm0 10 4.5-4.5a1.5 1.5 0 0 1 2 0L16 17m-2-3 1.5-1.5a1.5 1.5 0 0 1 2 0L20 15M15 8.5h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    lock: '<path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    ext: '<path d="M14 5h5v5m0-5-8 8M11 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
    right: '<path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    left: '<path d="m15 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    play: '<path d="M8 5.8v12.4a.6.6 0 0 0 .9.5l9.8-6.2a.6.6 0 0 0 0-1L8.9 5.3a.6.6 0 0 0-.9.5Z" fill="currentColor"/>',
  };
  const ico = (name, size = 16) => {
    const tpl = document.createElement('template');
    tpl.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true" focusable="false">${SVG[name]}</svg>`;
    return tpl.content.firstChild;
  };
  // 数字 / 时长 / 相对时间 / 缩略图地址：与分页卡片同一套（92-pager.js 的 iwePagerKit.fmt）
  const F = () => iwePagerKit.fmt;
  const fmtNum = (n) => F().num(n), fmtDur = (x) => F().dur(x), fmtAgo = (x) => F().ago(x);
  const thumbOf = (it, isImg) => F().thumbOf(it, isImg), jpgOf = (k, f) => F().jpgOf(k, f), setText = (el, tx) => F().setText(el, tx);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const abs = (u) => (u && u.startsWith('//') ? 'https:' + u : u || '');
  const fullDate = (iso) => { const d = new Date(iso); return isFinite(d) ? d.toLocaleString(uiLocale(), { dateStyle: 'medium', timeStyle: 'short' }) : ''; };
  // 标签名：走词库（50-tags.js 的 tagDict）译成界面语言，与「按标签过滤」的「显示原名」设置一致；没有译名就用原 id
  const tagName = (id) => {
    if (store.get('tagfilterShowOriginal', false) === true) return id;
    try { return tagDict.name(id) || id; } catch { return id; }
  };

  // ── 简介的 Markdown 渲染（只拼 DOM、不用 innerHTML，原文里的 HTML 一律当普通文字）──
  // 覆盖站点简介常见的写法：标题、粗体 / 斜体 / 删除线、行内代码、链接 / 裸链接、图片、列表、引用、代码块、分隔线；
  // 单个换行照站点显示成换行
  function mdDom(src) {
    const frag = document.createDocumentFragment();
    const lines = String(src).replace(/\r\n?/g, '\n').split('\n');
    const safeHref = (u) => (/^(https?:\/\/|\/(?!\/)|#)/i.test(u) ? u : null);
    const link = (href, kids) => {
      const ok = safeHref(href);
      if (!ok) return document.createTextNode(typeof kids === 'string' ? kids : href);
      const ext = /^https?:/i.test(ok) && !/^https?:\/\/(www\.)?iwara\.(tv|ai)\//i.test(ok);
      return h('a', { href: ok, ...(ext ? { target: '_blank', rel: 'noopener noreferrer nofollow' } : {}) }, kids);
    };
    function inline(text) {
      const out = [];
      const re = /(!\[([^\]]*)\]\(([^)\s]+)\))|(\[([^\]]+)\]\(([^)\s]+)\))|(`([^`]+)`)|(\*\*([^*]+)\*\*|__([^_]+)__)|(~~([^~]+)~~)|(\*([^*\s][^*]*)\*|(?<![\w])_([^_\s][^_]*)_(?![\w]))|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"）。，])/g;
      let last = 0, m;
      while ((m = re.exec(text))) {
        if (m.index > last) out.push(text.slice(last, m.index));
        if (m[1]) { const u = safeHref(m[3]); out.push(u && /^https?:/i.test(u) ? h('img', { src: u, alt: m[2], loading: 'lazy', referrerpolicy: 'no-referrer' }) : m[0]); }
        else if (m[4]) out.push(link(m[6], inline(m[5])));
        else if (m[7]) out.push(h('code', m[8]));
        else if (m[9]) out.push(h('strong', inline(m[10] || m[11])));
        else if (m[12]) out.push(h('del', inline(m[13])));
        else if (m[14]) out.push(h('em', inline(m[15] || m[16])));
        else if (m[17]) out.push(link(m[17], m[17]));
        last = re.lastIndex;
      }
      if (last < text.length) out.push(text.slice(last));
      return out;
    }
    const withBreaks = (ls) => ls.flatMap((l, i) => (i ? [h('br'), ...inline(l)] : inline(l)));
    let i = 0;
    while (i < lines.length) {
      const ln = lines[i];
      if (!ln.trim()) { i++; continue; }
      let m;
      if (/^\s*(```|~~~)/.test(ln)) {
        const fence = ln.trim().slice(0, 3), body = [];
        for (i++; i < lines.length && !lines[i].trim().startsWith(fence); i++) body.push(lines[i]);
        i++;
        frag.append(h('pre', h('code', body.join('\n'))));
      } else if ((m = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/.exec(ln))) {
        frag.append(h('h' + Math.min(6, m[1].length + 2), inline(m[2]))); i++;
      } else if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(ln)) {
        frag.append(h('hr')); i++;
      } else if (/^\s{0,3}>/.test(ln)) {
        const body = [];
        for (; i < lines.length && /^\s{0,3}>/.test(lines[i]); i++) body.push(lines[i].replace(/^\s{0,3}>\s?/, ''));
        frag.append(h('blockquote', mdDom(body.join('\n'))));
      } else if (/^\s{0,3}([-*+]|\d+[.)])\s+/.test(ln)) {
        const ordered = /^\s{0,3}\d/.test(ln), items = [];
        for (; i < lines.length && lines[i].trim(); i++) {
          const im = /^\s{0,3}(?:[-*+]|\d+[.)])\s+(.*)$/.exec(lines[i]);
          if (im) items.push([im[1]]); else if (items.length) items[items.length - 1].push(lines[i].trim());
        }
        frag.append(h(ordered ? 'ol' : 'ul', items.map((it) => h('li', withBreaks(it)))));
      } else {
        const para = [];
        for (; i < lines.length && lines[i].trim() && !/^\s*(```|~~~)|^\s{0,3}(#{1,6}\s|>|([-*_])(\s*\3){2,}\s*$)/.test(lines[i]); i++) para.push(lines[i]);
        if (!para.length) { para.push(lines[i]); i++; }
        frag.append(h('p', withBreaks(para)));
      }
    }
    return frag;
  }

  function refOf(card) {
    const a = card.querySelector('a[href^="/video/"], a[href^="/image/"]');
    const m = a && /^\/(video|image)\/([A-Za-z0-9]+)/.exec(a.getAttribute('href'));
    return m ? { kind: m[1], id: m[2], href: a.getAttribute('href') } : null;
  }
  // 卡片上现成的那一份（列表请求没旁听到时兜底）：标题、封面、作者
  function seedFromCard(card) {
    const T = card.classList.contains('imageTeaser') ? 'imageTeaser' : 'videoTeaser';
    const title = card.querySelector(`.${T}__title`);
    const img = card.querySelector(`.${T}__thumbnail img`);
    const av = card.querySelector('a.avatar img');
    const un = card.querySelector('a.username');
    const num = (sel) => { const e = card.querySelector(sel); return e ? e.textContent.trim() : ''; };
    return {
      title: title ? (title.getAttribute('title') || title.textContent.trim()) : '',
      thumb: img ? abs(img.currentSrc || img.getAttribute('src')) : '',
      avatar: av ? abs(av.getAttribute('src')) : '',
      userName: un ? (un.getAttribute('title') || un.textContent.trim()) : '',
      userHref: un ? un.getAttribute('href') : '',
      views: num('.views .text'), likes: num('.likes .text'), duration: num('.duration .text'),
      r18: !!card.querySelector('.rating'),
    };
  }
  const coverOf = (it, kind) => {
    if (!it) return '';
    const raw = thumbOf(it, kind === 'image');
    return abs(raw);
  };
  const avatarOf = (u) => (u && u.avatar && u.avatar.id ? abs(jpgOf('avatar', u.avatar)) : '/images/default-avatar.jpg');
  const largeOf = (f) => `${IMG}/large/${f.id}/${f.id}.jpg`;

  // ── 卡片上的 ⋯ ────────────────────────────────────────────────────
  function mountButton(card) {
    const bottom = card.querySelector(':scope > .videoTeaser__content > .videoTeaser__bottom, :scope > .imageTeaser__bottom');
    if (!bottom || bottom.querySelector(':scope > .iwe-pv-more')) return;
    bottom.classList.add('iwe-pv-host');
    bottom.append(h('button.iwe-pv-more', {
      type: 'button', title: t('cpMore'), 'aria-label': t('cpMore'), 'aria-haspopup': 'dialog',
      onclick: (e) => { e.preventDefault(); e.stopPropagation(); open(card, e.currentTarget); },
    }, ico('more', 18)));
  }

  // ── 弹窗 ───────────────────────────────────────────────────────────
  let cur = null; // 当前打开的那一只：{ root, panel, close, ... }

  function layoutOf() {
    const w = innerWidth;
    return w < 600 ? 'sheet' : w >= 860 ? 'wide' : 'narrow';
  }

  function open(card, trigger) {
    const ref = refOf(card);
    if (!ref) return;
    if (cur) cur.close(true);
    const key = ref.kind + ':' + ref.id;
    const seed = seedFromCard(card);
    const s = {
      ref, card, trigger, key, seed, layout: layoutOf(),
      item: details.get(key) || items.get(key) || null,
      detail: details.get(key) || null, loading: false, failed: false,
      liked: null, likeCount: null, likeBusy: false, galleryAt: 0, closed: false,
    };
    cur = s;

    s.cover = h('div.iwe-pv-cover');
    s.body = h('div.iwe-pv-body');
    s.bar = h('div.iwe-pv-bar');
    s.scroll = h('div.iwe-pv-scroll', s.layout === 'wide' ? null : s.cover, s.body, s.bar);
    s.panel = h('div.iwe-pv-panel', { role: 'dialog', 'aria-modal': 'true', 'aria-label': seed.title || t('cpMore'), tabindex: '-1', 'data-layout': s.layout, 'data-kind': ref.kind },
      s.layout === 'sheet' ? h('div.iwe-pv-grab', h('span')) : null,
      s.layout === 'wide' ? s.cover : null,
      s.scroll);
    s.closeBtn = h('button.iwe-pv-x', { type: 'button', title: t('cpClose'), 'aria-label': t('cpClose'), onclick: () => close() }, ico('x', 18));
    s.panel.append(s.closeBtn);
    s.root = h('div.iwe-pv', { 'data-layout': s.layout }, h('div.iwe-pv-scrim', { onclick: () => close() }), s.panel);

    const close = s.close = (instant) => {
      if (s.closed) return;
      s.closed = true;
      removeEventListener('keydown', onKey, true);
      removeEventListener('resize', onResize);
      if (s.ro) s.ro.disconnect();
      stopSlides(s);
      unlockScroll();
      if (cur === s) cur = null;
      const done = () => s.root.remove();
      if (instant || reduced()) { s.root.classList.remove('in'); setTimeout(done, instant ? 0 : 200); }
      else animateOut(s).then(done);
      if (!instant && s.trigger && s.trigger.isConnected) s.trigger.focus({ preventScroll: true });
    };
    const onKey = (e) => {
      if (s.closed || (iweImageViewer && iweImageViewer.isOpen && iweImageViewer.isOpen())) return;
      if (document.querySelector('.iwe-tr-menu.open')) return; // 翻译的语言菜单开着：键盘归它（Esc 只关菜单），见 98-translate.js
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
      else if (s.pager && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !isTypingIn(keyTarget(e))) {
        e.preventDefault(); s.pager.go(s.galleryAt + (e.key === 'ArrowLeft' ? -1 : 1));
      } else if (e.key === 'Tab') trapFocus(e, s.panel);
    };
    // 跨过断点就换版式（转屏、拖窗口）：重开一次最省事，状态都在缓存里
    const onResize = debounce(() => { if (!s.closed && layoutOf() !== s.layout) { const c = s.card, tr = s.trigger; close(true); if (c.isConnected) open(c, tr); } }, 150);

    renderCover(s); renderBody(s); renderBar(s);
    document.body.append(s.root);
    lockScroll();
    addEventListener('keydown', onKey, true);
    addEventListener('resize', onResize);
    if (s.layout === 'sheet') bindSheetDrag(s);
    animateIn(s);
    s.panel.focus({ preventScroll: true });
    if (!s.detail) loadDetail(s);
    else { applyDetail(s); }
  }

  function trapFocus(e, panel) {
    const f = [...panel.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  async function loadDetail(s) {
    s.loading = true; s.failed = false; syncProgress(s); renderBody(s); renderBar(s);
    const path = `/${s.ref.kind}/${s.ref.id}`;
    try {
      let d;
      d = await api.call(path, { auth: 'auto' });
      details.set(s.key, d);
      if (s.closed) return;
      s.detail = d;
      applyDetail(s);
    } catch (err) {
      console.error('[iwe] cardPreview', err);
      if (s.closed) return;
      s.loading = false; s.failed = true; syncProgress(s); renderBody(s); renderBar(s);
    }
  }
  function applyDetail(s) {
    s.loading = false; s.failed = false;
    s.item = s.detail;
    if (s.liked === null) { s.liked = !!s.detail.liked; s.likeCount = +s.detail.numLikes || 0; }
    if (s.ref.kind === 'image' && Array.isArray(s.detail.files) && s.detail.files.length && !s.pager) renderCover(s);
    else if (s.ref.kind === 'video' && s.coverKey !== coverKeyOf(s.item)) renderCover(s);
    else { syncProgress(s); ensureAnimated(s); }
    renderBody(s); renderBar(s);
  }

  // ── 视频封面：按视频真实比例的「画框」──
  // 站点的 thumbnail 尺寸（卡片上那张）和动图预览 preview.webp 一律是 220×160——不是裁的，是整帧压扁进去的
  // （1920×1080、竖屏 1080×2340 都一样，2026-11-24 实测），放进封面不是变形就是放大发糊。
  // 所以封面里放一只按视频宽高比算出来的画框（在封面里等比放进去，竖屏两边是模糊的封面），
  // 画框里只放 large（870 宽、保持原比例）；那张压扁的小图只当糊掉的底。
  function frameOf(it) {
    const f = it && it.file, c = it && it.customThumbnail;
    if (f && f.width && f.height) return f.width / f.height;
    if (c && c.width && c.height) return c.width / c.height;
    return 16 / 9;
  }
  function largeCoverOf(it) {
    if (!it) return '';
    const c = it.customThumbnail;
    if (c && c.id) return `${IMG}/large/${c.id}/${String(c.name || c.id).replace(/\.[^.]+$/, '')}.jpg`;
    if (it.file && it.file.id) return `${IMG}/large/${it.file.id}/thumbnail-${String(it.thumbnail || 0).padStart(2, '0')}.jpg`;
    return '';
  }
  // 封面换不换：主图地址 + 画框比例都没变就不重摆（拉到详情后常常完全一样，重摆会闪）
  const coverKeyOf = (it) => (it && it.embedUrl ? abs(coverOf(it, 'video')) : largeCoverOf(it)) + '|' + frameOf(it);
  function fitFrame(s) {
    const fr = s.frame, box = s.cover;
    if (!fr || !box.isConnected) return;
    const W = box.clientWidth, H = box.clientHeight, ar = s.frameAr || 16 / 9;
    if (!W || !H) return;
    const w = W / H > ar ? H * ar : W;
    fr.style.width = w + 'px'; fr.style.height = w / ar + 'px';
  }
  function buildVideoCover(s, a) {
    const it = s.item;
    stopSlides(s);
    s.frameAr = frameOf(it);
    const small = s.seed.thumb || abs(coverOf(it, 'video'));
    const large = largeCoverOf(it);
    const ext = it && it.embedUrl ? abs(coverOf(it, 'video')) : '';
    // 竖屏 / 非 16:9 时两边的底：同一张封面放大糊掉
    a.append(h('img.iwe-pv-backdrop', { src: small || ext, alt: '', draggable: 'false', 'aria-hidden': 'true' }));
    const fr = s.frame = h('div.iwe-pv-frame');
    // 画框里只放保持原比例的 large：卡片上那张 220×160 是压扁的，摆进画框就得拉伸，只拿它当糊掉的底。
    // large 到手前先看见糊底，到手后淡入（缓存里有的一帧就到）
    const main = ext || large;
    if (main) {
      const img = h('img.iwe-pv-img', { alt: '', draggable: 'false', decoding: 'async' });
      img.addEventListener('load', () => { img.classList.add('in'); a.querySelector('.iwe-pv-backdrop').src = main; }, { once: true });
      img.addEventListener('error', () => img.remove(), { once: true });
      img.src = main;
      fr.append(img);
    }
    a.append(fr);
    s.coverKey = coverKeyOf(it);
    if (!s.ro) { s.ro = new ResizeObserver(() => fitFrame(s)); }
    s.ro.disconnect(); s.ro.observe(s.cover);
    fitFrame(s);
    s.animUrl = null;
    ensureAnimated(s);
  }

  // 动态预览：轮播这条视频自己的那组缩略图（站点每条视频生成 numThumbnails 张，large 尺寸 870 宽、保持原比例），
  // 照应用里 AnimatedPreview 的做法。不用站点的 preview.webp——那是压扁进 220×160 的小动图，放大到封面尺寸
  // 怎么摆都是拉伸 + 发糊（用户 2026-11-24：「尽量不要拉伸，不好看」）。
  // （没有动图预览时才用这个：见 ensureAnimated 末尾）帧一张接一张地预载（不一次性打出十几个请求），只轮到已经到手的帧；交叉淡入，1.1 秒一帧。
  // 站外视频、不到 2 张缩略图、系统要求减少动效时不轮播，留静态封面。
  const SLIDE_MS = 1100;
  function stopSlides(s) { clearInterval(s.slideT); clearTimeout(s.slideStart); s.slideT = s.slideStart = null; s.slideGen = (s.slideGen || 0) + 1; }
  function ensureAnimated(s) {
    const it = s.item;
    if (s.ref.kind !== 'video' || !s.frame || !it || it.embedUrl || !it.file || !it.file.id || reduced()) return;
    const n = Math.min(+it.file.numThumbnails || 0, 24);
    if (n < 2) return;
    const key = it.file.id + ':' + n + ':' + (it.thumbnail || 0);
    if (s.animUrl === key) return;
    s.animUrl = key;
    stopSlides(s);
    const gen = s.slideGen, fr = s.frame;
    const runSlides = () => {
    const start = (+it.thumbnail || 0) % n;
    const pad = (i) => String(i).padStart(2, '0');
    // 第 0 帧就是封面本身（设了自定义封面的，封面之后接着放视频自己的缩略图）
    const custom = !!(it.customThumbnail && it.customThumbnail.id);
    const order = [];
    for (let k = custom ? 0 : 1; k < n; k++) order.push((start + k) % n);
    const frames = [fr.querySelector('.iwe-pv-img')].filter(Boolean);
    let cur = 0;
    const loadNext = (k) => {
      if (k >= order.length || s.closed || s.slideGen !== gen) return;
      const img = h('img.iwe-pv-slide', { alt: '', draggable: 'false', decoding: 'async' });
      img.addEventListener('load', () => { if (s.slideGen !== gen) return; frames.push(img); kick(); loadNext(k + 1); }, { once: true });
      img.addEventListener('error', () => { img.remove(); loadNext(k + 1); }, { once: true });
      img.src = `${IMG}/large/${it.file.id}/thumbnail-${pad(order[k])}.jpg`;
      fr.append(img);
    };
    const step = () => {
      if (s.closed || s.slideGen !== gen || frames.length < 2) return;
      const prev = frames[cur];
      cur = (cur + 1) % frames.length;
      const next = frames[cur];
      // 封面那张（.iwe-pv-img）垫在最底下常亮，轮播帧在它上面淡入淡出
      if (next.classList.contains('iwe-pv-slide')) { fr.append(next); requestAnimationFrame(() => next.classList.add('in')); }
      if (prev !== next && prev.classList.contains('iwe-pv-slide')) setTimeout(() => prev.classList.remove('in'), next.classList.contains('iwe-pv-slide') ? 400 : 0);
    };
    // 先让人看清封面，再开始动
    const kick = () => { if (!s.slideT && !s.slideStart) s.slideStart = setTimeout(() => { s.slideStart = null; if (s.slideGen === gen) s.slideT = setInterval(step, SLIDE_MS); }, 700); };
    loadNext(0);
    };
    // 站点给了动图预览（file.animatedPreview）就优先放它：真·连续动画，比缩略图一张张切顺滑得多。
    // 它是 220×160 的小图，按用户要求原样 fit（object-fit:contain）放在封面里，不改比例、不拉伸，周围是糊底；
    // 没有 / 加载失败才退回缩略图轮播。
    if (it.file.animatedPreview) {
      const a = h('img.iwe-pv-anim', { alt: '', draggable: 'false', decoding: 'async' });
      a.addEventListener('load', () => { if (s.slideGen !== gen) return; fr.after(a); fr.style.visibility = 'hidden'; requestAnimationFrame(() => a.classList.add('in')); }, { once: true });
      a.addEventListener('error', () => { if (s.slideGen === gen) runSlides(); }, { once: true });
      a.src = `${IMG}/original/${it.file.id}/preview.webp`;
    } else runSlides();
  }

  // ── 封面 ──
  function renderCover(s) {
    const { ref, seed } = s;
    const it = s.item;
    const files = ref.kind === 'image' && s.detail && Array.isArray(s.detail.files) ? s.detail.files : null;
    clear(s.cover);
    s.pager = null;
    if (files && files.length) {
      s.cover.classList.add('pager');
      buildPager(s, files);
    } else {
      s.cover.classList.remove('pager');
      const a = s.animLink = h('a.iwe-pv-coverlink', { href: ref.href, 'aria-label': t('cpOpen'), onclick: (e) => go(e, s, ref.href) });
      s.frame = null;
      if (ref.kind === 'video') {
        buildVideoCover(s, a);
        a.append(h('span.iwe-pv-play', ico('play', 22)));
      } else {
        // 图库还没拿到文件列表：先摆封面（完整显示，不裁），文件到了换成翻页器
        const src = coverOf(it, ref.kind) || seed.thumb;
        a.append(h('img.iwe-pv-backdrop', { src, alt: '', draggable: 'false', 'aria-hidden': 'true' }), h('img.iwe-pv-img.in.contain', { src, alt: '', draggable: 'false', decoding: 'async' }));
      }
      s.cover.append(a);
    }
    // 角标：时长 / 张数 / R-18
    const dur = ref.kind === 'video' && it && it.file && it.file.duration ? fmtDur(it.file.duration) : seed.duration;
    const r18 = it ? it.rating === 'ecchi' : seed.r18;
    if (r18) s.cover.append(h('span.iwe-pv-tag.r18', 'R-18'));
    if (ref.kind === 'video' && dur) s.cover.append(h('span.iwe-pv-tag.dur', ico('clock', 12), dur));
    if (ref.kind === 'image' && !s.pager && it && it.numImages > 1) s.cover.append(h('span.iwe-pv-tag.dur', ico('pics', 12), String(it.numImages)));
    syncProgress(s);
  }
  // 详情还在路上：封面下沿走一条细进度条
  function syncProgress(s) {
    const want = s.loading || (!s.detail && !s.failed);
    const el = s.cover.querySelector(':scope > .iwe-pv-progress');
    if (want && !el) s.cover.append(h('span.iwe-pv-progress'));
    else if (!want && el) el.remove();
  }

  function buildPager(s, files) {
    const track = h('div.iwe-pv-track', { tabindex: '-1' });
    const count = h('span.iwe-pv-tag.dur.count');
    files.forEach((f, i) => {
      const img = h('img', { src: i < 2 ? largeOf(f) : '', 'data-src': largeOf(f), alt: '', draggable: 'false', decoding: 'async' });
      // 加载态：没到手之前转圈；失败自动重试一次，再失败给个提示，不再一片空白
      const slide = h('button.iwe-pv-page' + (i < 2 ? '.loading' : ''), { type: 'button', 'aria-label': `${t('cpViewImage')} ${i + 1}/${files.length}`,
        onclick: () => { if (iweImageViewer && iweImageViewer.openFiles) iweImageViewer.openFiles(files, i); } }, img);
      img.addEventListener('load', () => slide.classList.remove('loading', 'bad'));
      img.addEventListener('error', () => {
        if (!img.getAttribute('src')) return;
        if (!img._r) { img._r = 1; setTimeout(() => { img.src = largeOf(f) + '?r=1'; }, 1200); return; }
        slide.classList.remove('loading'); slide.classList.add('bad');
      });
      track.append(slide);
    });
    const prev = h('button.iwe-pv-nav.prev', { type: 'button', title: t('cpPrev'), 'aria-label': t('cpPrev'), onclick: () => pager.go(s.galleryAt - 1) }, ico('left', 20));
    const next = h('button.iwe-pv-nav.next', { type: 'button', title: t('cpNext'), 'aria-label': t('cpNext'), onclick: () => pager.go(s.galleryAt + 1) }, ico('right', 20));
    const paint = () => {
      count.replaceChildren(ico('pics', 12), `${s.galleryAt + 1} / ${files.length}`);
      prev.disabled = s.galleryAt <= 0; next.disabled = s.galleryAt >= files.length - 1;
      // 当前张前后各一张提前加载
      for (let j = s.galleryAt - 1; j <= s.galleryAt + 2; j++) { const im = track.children[j] && track.children[j].firstChild; if (im && !im.getAttribute('src')) { track.children[j].classList.add('loading'); im.src = im.dataset.src; } }
    };
    const pager = s.pager = {
      go(i) { i = Math.max(0, Math.min(files.length - 1, i)); track.scrollTo({ left: i * track.clientWidth, behavior: reduced() ? 'auto' : 'smooth' }); },
    };
    track.addEventListener('scroll', () => {
      const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      if (i !== s.galleryAt) { s.galleryAt = i; paint(); }
    }, { passive: true });
    add(s.cover, [track, files.length > 1 && prev, files.length > 1 && next, count]);
    paint();
  }

  // ── 详情 ──
  function chip(iconName, text, cls = '', title = '') {
    return h('span.iwe-pv-chip' + (cls ? '.' + cls : ''), title ? { title } : null, iconName ? ico(iconName, 14) : null, h('span', text));
  }
  function renderBody(s) {
    const { ref, seed } = s;
    const it = s.item;
    const u = (it && it.user) || null;
    clear(s.body);

    const title = (it && it.title) || seed.title || t('cpNoTitle');
    s.body.append(h('a.iwe-pv-title', { href: ref.href, onclick: (e) => go(e, s, ref.href) }, title));

    const prof = u ? `/profile/${u.username}` : seed.userHref;
    const name = u ? u.name : seed.userName;
    const authorKids = [
      h('img.iwe-pv-av', { src: u ? avatarOf(u) : seed.avatar || '/images/default-avatar.jpg', alt: '' }),
      h('span.iwe-pv-who', h('b', name || t('cpUnknown')), u && u.username ? h('small', '@' + u.username) : null),
      ico('right', 18),
    ];
    s.body.append(prof ? h('a.iwe-pv-author', { href: prof, onclick: (e) => go(e, s, prof) }, ...authorKids) : h('div.iwe-pv-author', ...authorKids));

    // 统计：状态在前（「这条是什么」），数字在后
    const stats = h('div.iwe-pv-stats');
    if (it) {
      if (it.rating === 'ecchi') stats.append(chip(null, 'R-18', 'r18'));
      if (it.private) stats.append(chip('lock', t('cpPrivate')));
      if (ref.kind === 'video' && it.embedUrl) stats.append(chip('link', t('cpExternal')));
      stats.append(chip('eye', fmtNum(it.numViews)));
      const lc = s.likeCount !== null ? s.likeCount : it.numLikes;
      stats.append(chip(s.liked ? 'heartOn' : 'heart', fmtNum(lc), s.liked ? 'liked' : ''));
      stats.append(chip('chat', fmtNum(it.numComments)));
      if (ref.kind === 'video' && it.file && it.file.duration) stats.append(chip('clock', fmtDur(it.file.duration)));
      if (ref.kind === 'image' && it.numImages) stats.append(chip('pics', String(it.numImages)));
      if (it.createdAt) stats.append(chip('cal', fmtAgo(it.createdAt), '', fullDate(it.createdAt)));
    } else {
      if (seed.r18) stats.append(chip(null, 'R-18', 'r18'));
      if (seed.views) stats.append(chip('eye', seed.views));
      if (seed.likes) stats.append(chip('heart', seed.likes));
      if (seed.duration) stats.append(chip('clock', seed.duration));
    }
    s.body.append(stats);

    if (s.failed) {
      s.body.append(h('div.iwe-pv-err', h('span', t('cpFail')), h('button', { type: 'button', onclick: () => loadDetail(s) }, t('cpRetry'))));
    } else if (!s.detail) {
      // 骨架：简介两行 + 一排标签
      s.body.append(h('div.iwe-pv-skel', h('i', { style: { width: '92%' } }), h('i', { style: { width: '64%' } }),
        h('div', h('i'), h('i'), h('i'))));
    } else {
      const text = String(s.detail.body || '').trim();
      if (text) {
        const desc = h('div.iwe-pv-desc', mdDom(text));
        const box = h('div.iwe-pv-descbox', desc);
        s.body.append(box);
        requestAnimationFrame(() => {
          if (desc.scrollHeight > desc.clientHeight + 2) {
            // 展开 / 收起：整行都是按钮，文字和箭头居中；折叠时简介末尾渐隐，看得出下面还有
            box.classList.add('clamped');
            const label = h('span', t('cpExpand'));
            const chev = h('span.iwe-pv-chev', { 'aria-hidden': 'true' });
            chev.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9.5l6 6 6-6"/></svg>';
            const more = h('button.iwe-pv-expand', { type: 'button', 'aria-expanded': 'false', onclick: () => {
              const on = box.classList.toggle('open');
              label.textContent = on ? t('cpCollapse') : t('cpExpand');
              more.setAttribute('aria-expanded', String(on));
            } }, label, chev);
            box.append(more);
          }
        });
      }
      const tags = Array.isArray(s.detail.tags) ? s.detail.tags : [];
      if (tags.length) {
        s.body.append(h('div.iwe-pv-tags', ...tags.map((tg) => {
          const href = `/${ref.kind}s?tags=${encodeURIComponent(tg.id)}`;
          const label = tagName(tg.id);
          return h('a.iwe-pv-tagchip', { href, title: label !== tg.id ? tg.id : null, 'data-tag': tg.id, onclick: (e) => go(e, s, href) }, label);
        })));
      }
    }
  }

  // ── 动作行 ──
  function renderBar(s) {
    const { ref } = s;
    clear(s.bar);
    const liked = !!s.liked;
    const likeBtn = h('button.iwe-pv-act' + (liked ? '.on' : ''), {
      type: 'button', title: liked ? t('cpUnlike') : t('cpLike'), 'aria-label': liked ? t('cpUnlike') : t('cpLike'), 'aria-pressed': String(liked),
      disabled: !s.detail || s.likeBusy, onclick: () => toggleLike(s, likeBtn),
    }, ico(liked ? 'heartOn' : 'heart', 18), s.likeCount !== null ? h('span', fmtNum(s.likeCount)) : null);
    const url = location.origin + ref.href;
    const copyBtn = h('button.iwe-pv-act', { type: 'button', title: t('cpCopy'), 'aria-label': t('cpCopy'), onclick: async () => {
      try { await navigator.clipboard.writeText(url); } catch { /* 忽略 */ }
      copyBtn.replaceChildren(ico('check', 18)); copyBtn.classList.add('ok'); copyBtn.title = t('cpCopied');
      setTimeout(() => { if (copyBtn.isConnected) { copyBtn.replaceChildren(ico('link', 18)); copyBtn.classList.remove('ok'); copyBtn.title = t('cpCopy'); } }, 1400);
    } }, ico('link', 18));
    const tabBtn = h('a.iwe-pv-act', { href: ref.href, target: '_blank', rel: 'noopener', title: t('cpNewTab'), 'aria-label': t('cpNewTab') }, ico('ext', 18));
    const openBtn = h('a.iwe-pv-open', { href: ref.href, onclick: (e) => go(e, s, ref.href) }, t('cpOpen'));
    s.bar.append(h('div.iwe-pv-acts', likeBtn, copyBtn, tabBtn), openBtn);
    s.likeBtn = likeBtn;
  }

  async function toggleLike(s, btn) {
    if (s.likeBusy || !s.detail) return;
    if (!api.signedIn()) { flashTip(btn, t('cpLogin')); return; }
    const want = !s.liked;
    s.likeBusy = true;
    const before = [s.liked, s.likeCount];
    s.liked = want; s.likeCount = Math.max(0, (s.likeCount || 0) + (want ? 1 : -1));
    renderBar(s); renderBody(s);
    try {
      await api.call(`/${s.ref.kind}/${s.ref.id}/like`, { method: want ? 'POST' : 'DELETE' });
      s.detail.liked = want; s.detail.numLikes = s.likeCount;
      const li = items.get(s.key); if (li) { li.liked = want; li.numLikes = s.likeCount; }
      // 卡片封面上的点赞数跟着改
      if (s.card.isConnected) setText(s.card.querySelector('.likes .text'), fmtNum(s.likeCount));
    } catch (err) {
      console.error('[iwe] cardPreview like', err);
      [s.liked, s.likeCount] = before;
      if (!s.closed) { renderBar(s); renderBody(s); flashTip(s.likeBtn, t('cpLikeFail')); }
    } finally {
      s.likeBusy = false;
      if (!s.closed) renderBar(s);
    }
  }
  function flashTip(anchor, text) {
    if (!anchor || !anchor.isConnected) return;
    const tip = h('span.iwe-pv-flash', text);
    anchor.closest('.iwe-pv-bar').append(tip);
    const a = anchor.getBoundingClientRect(), b = anchor.closest('.iwe-pv-bar').getBoundingClientRect();
    tip.style.left = Math.max(8, a.left - b.left) + 'px';
    setTimeout(() => tip.classList.add('out'), 1600);
    setTimeout(() => tip.remove(), 1900);
  }

  // 去别的页面：先收起弹窗（不飞回卡片），站内地址交给站点路由，带修饰键的照浏览器默认（新标签等）
  function go(e, s, href) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    s.trigger = null;
    s.close(true);
    listNavigate(href);
    scrollTo(0, 0);
  }

  // ── 出入场 ──
  // 宽 / 中：从卡片的位置放大出来（等比缩放 + 位移，不拉伸文字）；手机底部弹层：从底下滑上来
  function cardRect(s) {
    const r = s.card.isConnected ? s.card.getBoundingClientRect() : null;
    return r && r.width && r.bottom > 0 && r.top < innerHeight ? r : null;
  }
  function flyFrom(s) {
    const c = cardRect(s);
    const p = s.panel.getBoundingClientRect();
    if (!c || !p.width) return null;
    const k = Math.max(0.2, Math.min(1, c.width / p.width));
    const dx = c.left + c.width / 2 - (p.left + p.width / 2);
    const dy = c.top + c.height / 2 - (p.top + p.height / 2);
    return `translate(${dx}px, ${dy}px) scale(${k})`;
  }
  function animateIn(s) {
    const { root, panel } = s;
    requestAnimationFrame(() => root.classList.add('in'));
    if (reduced()) return;
    if (s.layout === 'sheet') {
      panel.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
      return;
    }
    const from = flyFrom(s) || 'translateY(16px) scale(.96)';
    panel.animate([{ transform: from, opacity: 0, borderRadius: '10px' }, { opacity: 1, offset: 0.35 }, { transform: 'none', opacity: 1 }],
      { duration: ANIM_MS + 40, easing: 'cubic-bezier(.2,.9,.25,1)' });
  }
  function animateOut(s) {
    const { root, panel } = s;
    root.classList.remove('in');
    let a;
    if (s.layout === 'sheet') {
      const cur0 = getComputedStyle(panel).transform;
      a = panel.animate([{ transform: cur0 === 'none' ? 'none' : cur0 }, { transform: 'translateY(100%)' }], { duration: 260, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' });
    } else {
      const to = flyFrom(s);
      a = to
        ? panel.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.6 }, { transform: to, opacity: 0 }], { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' })
        : panel.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.96)', opacity: 0 }], { duration: 180, easing: 'ease', fill: 'forwards' });
    }
    return a.finished.catch(() => {});
  }

  // 手机：把手 / 封面上往下拖，或内容滚到顶以后继续下拉 → 跟手下移，过门槛（或甩得快）就关
  function bindSheetDrag(s) {
    const { panel, scroll } = s;
    let y0 = 0, x0 = 0, t0 = 0, dy = 0, mode = 0; // mode：0 未定 1 拖弹层 -1 交给内容（滚动 / 横滑）
    panel.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) { mode = -1; return; }
      y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; t0 = performance.now(); dy = 0;
      mode = scroll.scrollTop > 0 && !e.target.closest('.iwe-pv-grab') ? -1 : 0;
    }, { passive: true });
    panel.addEventListener('touchmove', (e) => {
      if (mode === -1 || s.closed) return;
      const ny = e.touches[0].clientY - y0, nx = e.touches[0].clientX - x0;
      if (mode === 0) {
        if (Math.abs(ny) < 6 && Math.abs(nx) < 6) return;
        mode = ny > 0 && Math.abs(ny) > Math.abs(nx) ? 1 : -1;
        if (mode === -1) return;
        panel.classList.add('drag');
      }
      dy = Math.max(0, ny);
      e.preventDefault();
      panel.style.transform = `translateY(${dy}px)`;
      s.root.style.setProperty('--cp-dim', String(Math.max(0, 1 - dy / (panel.offsetHeight || 1))));
    }, { passive: false });
    const end = () => {
      if (mode !== 1) { mode = 0; return; }
      mode = 0;
      panel.classList.remove('drag');
      const v = dy / Math.max(1, performance.now() - t0);
      if (dy > 120 || (v > 0.6 && dy > 30)) { s.close(); return; }
      panel.style.transform = '';
      s.root.style.removeProperty('--cp-dim');
    };
    panel.addEventListener('touchend', end);
    panel.addEventListener('touchcancel', end);
  }

  site.register('cardPreview', {
    css: `
.iwe-pv-host{position:relative}
.iwe-pv-host>.byline{min-width:0;flex:1 1 auto}
.iwe-pv-more{flex:none;display:grid;place-items:center;width:30px;height:30px;margin:0 -6px 0 auto;padding:0;border:0;border-radius:50%;background:transparent;color:var(--muted,#848484);cursor:pointer;transition:background .15s,color .15s,opacity .15s,transform .2s cubic-bezier(.22,1,.36,1)}
.iwe-pv-more:hover{background:rgba(128,128,128,.16);color:var(--text,#444)}
.iwe-pv-more:active{transform:scale(.88)}
.iwe-pv-more:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:1px;opacity:1}
@media (hover:hover) and (pointer:fine){.iwe-pv-more{opacity:.5}.videoTeaser:hover .iwe-pv-more,.imageTeaser:hover .iwe-pv-more{opacity:1}}
@media (hover:none),(pointer:coarse){.iwe-pv-more{width:36px;height:36px;margin-right:-9px}}

.iwe-pv{--cp-bg:#fff;--cp-fg:var(--text,#444);--cp-fg2:var(--muted,#848484);--cp-sunk:rgba(0,0,0,.045);--cp-line:rgba(0,0,0,.08);--cp-dim:1;
  position:fixed;inset:0;z-index:99990;display:grid;place-items:center;padding:24px;font-size:14px;line-height:1.5;color:var(--cp-fg)}
body.dark .iwe-pv{--cp-bg:#2c313a;--cp-sunk:rgba(255,255,255,.06);--cp-line:rgba(255,255,255,.09)}
.iwe-pv-scrim{position:absolute;inset:0;background:rgba(0,0,0,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .28s ease}
.iwe-pv.in .iwe-pv-scrim{opacity:var(--cp-dim)}
.iwe-pv-panel{--pw:min(560px,calc(100vw - 48px));--cover-h:calc(var(--pw) * 9 / 16);position:relative;display:flex;flex-direction:column;width:var(--pw);height:min(calc(var(--cover-h) + 380px),86vh);background:var(--cp-bg);border-radius:18px;overflow:hidden;outline:0;
  box-shadow:0 2px 6px rgba(0,0,0,.08),0 24px 64px rgba(0,0,0,.28);transform-origin:50% 50%;will-change:transform}
.iwe-pv-scroll{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}

/* 宽屏：左封面贴满整条，右栏滚动 */
/* 高度开局就定死：内容（简介、标签）加载出来只在里面滚，卡片不会被撑高 */
.iwe-pv[data-layout=wide] .iwe-pv-panel{--pw:min(980px,calc(100vw - 48px));height:min(calc(var(--pw) * .55 * 9 / 16),86vh);flex-direction:row}
.iwe-pv[data-layout=wide] .iwe-pv-cover{flex:0 0 55%;aspect-ratio:auto;align-self:stretch}
.iwe-pv[data-layout=wide] .iwe-pv-body{flex:1 0 auto;padding:22px 24px 8px}
/* 手机：底部弹层 */
.iwe-pv[data-layout=sheet]{place-items:end stretch;padding:0}
.iwe-pv[data-layout=sheet] .iwe-pv-panel{--pw:100vw;width:100%;height:min(calc(var(--cover-h) + 330px),92vh);height:min(calc(var(--cover-h) + 330px),92dvh);border-radius:20px 20px 0 0}
.iwe-pv-panel.drag{transition:none!important}
.iwe-pv[data-layout=sheet] .iwe-pv-panel:not(.drag){transition:transform .25s cubic-bezier(.22,1,.36,1)}
.iwe-pv-grab{position:absolute;top:0;left:0;right:0;z-index:3;height:22px;display:flex;justify-content:center;padding-top:8px;touch-action:none}
.iwe-pv-grab span{width:38px;height:5px;border-radius:3px;background:rgba(255,255,255,.85);box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 4px rgba(0,0,0,.25)}

/* 封面 */
.iwe-pv-cover{position:relative;flex:none;aspect-ratio:16/9;background:#111;overflow:hidden}
/* 图库在窄版式里封面是 4:3（翻页器要摆竖图），开局就按 4:3 占位，文件到了换翻页器也不跳 */
.iwe-pv-panel[data-kind=image]:not([data-layout=wide]){--cover-h:min(calc(var(--pw) * 3 / 4),56vh)}
.iwe-pv-panel[data-kind=image]:not([data-layout=wide]) .iwe-pv-cover{aspect-ratio:auto;height:var(--cover-h);width:100%}
.iwe-pv-coverlink{position:absolute;inset:0;display:block}
.iwe-pv-backdrop{position:absolute;inset:-24px;width:calc(100% + 48px);height:calc(100% + 48px);object-fit:cover;filter:blur(22px) brightness(.6) saturate(1.2);-webkit-user-drag:none}
.iwe-pv-frame{position:absolute;left:50%;top:50%;width:100%;height:100%;transform:translate(-50%,-50%);overflow:hidden}
/* 画框里只放保持原比例的 large 图；cover 只裁掉自定义封面与视频比例不一致的那一点，不拉伸 */
.iwe-pv-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .25s ease;-webkit-user-drag:none}
.iwe-pv-img.in{opacity:1}.iwe-pv-img.contain{object-fit:contain}
.iwe-pv-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .45s ease;-webkit-user-drag:none}
.iwe-pv-slide.in{opacity:1}
.iwe-pv-anim{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .3s ease;-webkit-user-drag:none}
.iwe-pv-anim.in{opacity:1}
.iwe-pv-play{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;color:#fff;background:rgba(0,0,0,.42);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
  opacity:0;transform:scale(.85);transition:opacity .2s,transform .3s cubic-bezier(.22,1,.36,1);pointer-events:none}
.iwe-pv-coverlink:hover .iwe-pv-play,.iwe-pv-coverlink:focus-visible .iwe-pv-play{opacity:1;transform:none}
@media (hover:none){.iwe-pv-play{opacity:.9;transform:none;width:48px;height:48px;margin:-24px 0 0 -24px}}
.iwe-pv-tag{position:absolute;z-index:2;display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;font-size:12px;font-weight:600;color:#fff;background:rgba(0,0,0,.6);pointer-events:none}
.iwe-pv-tag.r18{left:0;bottom:0;background:#e5484d;border-radius:0 8px 0 0}
.iwe-pv-tag.dur{right:0;bottom:0;border-radius:8px 0 0 0;font-variant-numeric:tabular-nums}
.iwe-pv-progress{position:absolute;left:0;right:0;bottom:0;z-index:3;height:3px;overflow:hidden;background:rgba(255,255,255,.15)}
.iwe-pv-progress::after{content:"";position:absolute;inset:0;width:40%;background:var(--primary,#1abc9c);animation:iwe-pv-bar 1.1s ease-in-out infinite}
@keyframes iwe-pv-bar{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
.iwe-pv-x{position:absolute;top:10px;right:10px;z-index:4;display:grid;place-items:center;width:34px;height:34px;padding:0;border:0;border-radius:50%;color:#fff;background:rgba(0,0,0,.42);
  -webkit-backdrop-filter:blur(10px) saturate(1.4);backdrop-filter:blur(10px) saturate(1.4);cursor:pointer;transition:background .15s,transform .2s cubic-bezier(.22,1,.36,1)}
.iwe-pv-x:hover{background:rgba(0,0,0,.6)}.iwe-pv-x:active{transform:scale(.9)}
.iwe-pv-x:focus-visible{outline:2px solid #fff;outline-offset:1px}
.iwe-pv[data-layout=sheet] .iwe-pv-x{top:14px}
.iwe-pv[data-layout=wide] .iwe-pv-x{right:auto;left:calc(55% - 44px)}
/* 图库翻页器 */
.iwe-pv-track{position:absolute;inset:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;outline:0}
.iwe-pv-track::-webkit-scrollbar{display:none}
/* 图库翻页器的一格。⛔ 别叫 iwe-pv-slide：那是视频封面轮播帧的类名（opacity:0 等 .in），撞名会让整个翻页器隐形 */
.iwe-pv-page{flex:0 0 100%;height:100%;padding:0;border:0;background:none;scroll-snap-align:center;scroll-snap-stop:always;cursor:zoom-in}
.iwe-pv-page img{width:100%;height:100%;object-fit:contain;display:block;-webkit-user-drag:none}
.iwe-pv-page{position:relative}
.iwe-pv-page.loading::after{content:'';position:absolute;left:50%;top:50%;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;border:3px solid rgba(255,255,255,.25);border-top-color:#fff;animation:iwe-pv-spin .8s linear infinite;pointer-events:none}
.iwe-pv-page.bad::after{content:'!';position:absolute;left:50%;top:50%;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:rgba(229,72,77,.8);color:#fff;font:700 16px/28px sans-serif;text-align:center;pointer-events:none}
@keyframes iwe-pv-spin{to{transform:rotate(360deg)}}
.iwe-pv-nav{position:absolute;top:50%;z-index:3;display:grid;place-items:center;width:38px;height:38px;margin-top:-19px;padding:0;border:0;border-radius:50%;color:#fff;background:rgba(0,0,0,.42);
  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);cursor:pointer;opacity:0;transition:opacity .2s,background .15s}
.iwe-pv-nav.prev{left:10px}.iwe-pv-nav.next{right:10px}
.iwe-pv-cover:hover .iwe-pv-nav:not(:disabled),.iwe-pv-nav:focus-visible{opacity:1}
.iwe-pv-nav:hover{background:rgba(0,0,0,.62)}
.iwe-pv-nav:disabled{opacity:0!important;pointer-events:none}
@media (hover:none){.iwe-pv-nav{display:none}}

/* 详情 */
.iwe-pv-body{flex:1 0 auto;padding:16px 20px 6px;display:flex;flex-direction:column;gap:12px}
.iwe-pv-title{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;margin:0 -6px;padding:2px 6px;border-radius:8px;font-size:18px;line-height:1.35;font-weight:700;color:var(--cp-fg)!important;text-decoration:none!important;word-break:break-word;transition:background .15s}
.iwe-pv-title:hover{background:var(--cp-sunk)}
.iwe-pv-author{display:flex;align-items:center;gap:10px;margin:0 -8px;padding:6px 8px;border-radius:10px;color:var(--cp-fg)!important;text-decoration:none!important;transition:background .15s}
a.iwe-pv-author:hover{background:var(--cp-sunk)}
.iwe-pv-author>svg{flex:none;color:var(--cp-fg2)}
.iwe-pv-av{flex:none;width:36px;height:36px;border-radius:50%;object-fit:cover;background:var(--cp-sunk)}
.iwe-pv-who{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.iwe-pv-who b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iwe-pv-who small{font-size:12px;color:var(--cp-fg2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iwe-pv-stats{display:flex;flex-wrap:wrap;gap:6px}
.iwe-pv-chip{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 9px;border-radius:7px;background:var(--cp-sunk);color:var(--cp-fg2);font-size:12.5px;font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap}
.iwe-pv-chip.r18{background:rgba(229,72,77,.14);color:#e5484d;font-weight:700}
.iwe-pv-chip.liked{color:#ec4899;background:rgba(236,72,153,.12)}
.iwe-pv-descbox{position:relative}
.iwe-pv-desc{max-height:6.4em;overflow:hidden;overflow-wrap:anywhere;font-size:13.5px;line-height:1.6;color:var(--cp-fg2)}
.iwe-pv-descbox.open .iwe-pv-desc{max-height:none}
.iwe-pv-desc>:first-child{margin-top:0}.iwe-pv-desc>:last-child{margin-bottom:0}
.iwe-pv-desc p,.iwe-pv-desc ul,.iwe-pv-desc ol,.iwe-pv-desc blockquote,.iwe-pv-desc pre{margin:0 0 .6em}
.iwe-pv-desc h3,.iwe-pv-desc h4,.iwe-pv-desc h5,.iwe-pv-desc h6{margin:.2em 0 .4em;font-size:14.5px;line-height:1.4;font-weight:700;color:var(--cp-fg)}
.iwe-pv-desc h3{font-size:15.5px}
.iwe-pv-desc ul,.iwe-pv-desc ol{padding-left:1.3em}
.iwe-pv-desc blockquote{padding-left:10px;border-left:3px solid var(--cp-line)}
.iwe-pv-desc code{padding:.05em .35em;border-radius:4px;background:var(--cp-sunk);font:.9em ui-monospace,Menlo,monospace}
.iwe-pv-desc pre{padding:8px 10px;border-radius:8px;background:var(--cp-sunk);overflow:auto}
.iwe-pv-desc pre code{padding:0;background:none}
.iwe-pv-desc hr{margin:.8em 0;border:0;border-top:1px solid var(--cp-line)}
.iwe-pv-desc a{color:var(--primary,#1abc9c);text-decoration:none;word-break:break-all}
.iwe-pv-desc a:hover{text-decoration:underline}
.iwe-pv-desc img{display:block;max-width:100%;max-height:220px;margin:.3em 0;border-radius:8px}
.iwe-pv-desc strong{color:var(--cp-fg)}
.iwe-pv-descbox.clamped:not(.open) .iwe-pv-desc{-webkit-mask-image:linear-gradient(#000 calc(100% - 1.6em),transparent);mask-image:linear-gradient(#000 calc(100% - 1.6em),transparent)}
.iwe-pv-expand{display:flex;align-items:center;justify-content:center;gap:4px;width:100%;height:32px;margin-top:4px;padding:0;border:0;border-radius:8px;background:none;color:var(--primary,#1abc9c);font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:background .15s}
.iwe-pv-expand:hover{background:var(--cp-sunk)}
.iwe-pv-expand:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:-2px}
.iwe-pv-chev{display:flex;transition:transform .2s ease}
.iwe-pv-descbox.open .iwe-pv-chev{transform:rotate(180deg)}
.iwe-pv-tags{display:flex;flex-wrap:wrap;gap:6px}
.iwe-pv-tagchip{display:inline-flex;align-items:center;height:28px;padding:0 11px;border-radius:999px;border:1px solid var(--cp-line);color:var(--cp-fg)!important;font-size:12.5px;text-decoration:none!important;transition:background .15s,border-color .15s,color .15s}
.iwe-pv-tagchip:hover{border-color:var(--primary,#1abc9c);color:var(--primary,#1abc9c)!important}
.iwe-pv-err{display:flex;align-items:center;gap:10px;font-size:13px;color:#e5484d}
.iwe-pv-err button{height:28px;padding:0 12px;border:1px solid var(--cp-line);border-radius:7px;background:none;color:var(--cp-fg);cursor:pointer}
.iwe-pv-skel{display:flex;flex-direction:column;gap:8px}
.iwe-pv-skel i,.iwe-pv-skel div i{display:block;height:12px;border-radius:6px;background:linear-gradient(100deg,var(--cp-sunk) 40%,var(--cp-line) 50%,var(--cp-sunk) 60%) 0/300% 100%;animation:iwe-pv-sh 1.4s linear infinite}
.iwe-pv-skel div{display:flex;gap:6px;margin-top:6px}.iwe-pv-skel div i{width:64px;height:28px;border-radius:999px}
@keyframes iwe-pv-sh{to{background-position:-150% 0}}

/* 动作行：浮在内容底部，下面的内容滚到它身后自然淡掉 */
.iwe-pv-bar{position:sticky;bottom:0;z-index:2;display:flex;align-items:center;gap:10px;margin-top:auto;padding:22px 20px 16px;
  background:linear-gradient(to bottom,transparent,var(--cp-bg) 20px)}
.iwe-pv[data-layout=wide] .iwe-pv-bar{padding:22px 24px 18px}
.iwe-pv[data-layout=sheet] .iwe-pv-bar{padding-bottom:max(14px,env(safe-area-inset-bottom))}
.iwe-pv-acts{display:flex;align-items:center;gap:2px;padding:3px;border-radius:12px;background:var(--cp-sunk)}
.iwe-pv-act{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:38px;height:38px;padding:0 9px;border:0;border-radius:9px;background:none;color:var(--cp-fg);font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;cursor:pointer;text-decoration:none!important;transition:background .15s,color .15s,transform .2s cubic-bezier(.22,1,.36,1)}
.iwe-pv-act:hover{background:var(--cp-bg);color:var(--cp-fg)}
.iwe-pv-act:active{transform:scale(.9)}
.iwe-pv-act:disabled{opacity:.45;cursor:default;transform:none}
.iwe-pv-act.on{color:#ec4899}
.iwe-pv-act.on svg{animation:iwe-pv-pop .35s cubic-bezier(.3,1.6,.5,1)}
.iwe-pv-act.ok{color:var(--primary,#1abc9c)}
@keyframes iwe-pv-pop{from{transform:scale(.5)}}
.iwe-pv-act:focus-visible,.iwe-pv-open:focus-visible,.iwe-pv-tagchip:focus-visible,.iwe-pv-author:focus-visible,.iwe-pv-title:focus-visible,.iwe-pv-slide:focus-visible,.iwe-pv-page:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:1px}
.iwe-pv-open{flex:1;display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 22px;border-radius:12px;background:var(--primary,#1abc9c);color:var(--primary-text,#fff)!important;font-size:14.5px;font-weight:700;text-decoration:none!important;transition:filter .15s,transform .2s cubic-bezier(.22,1,.36,1)}
.iwe-pv-open:hover{filter:brightness(1.07)}.iwe-pv-open:active{transform:scale(.97)}
@media (min-width:600px){.iwe-pv-open{flex:0 0 auto;margin-left:auto;min-width:120px}}
.iwe-pv-flash{position:absolute;bottom:calc(100% - 14px);padding:5px 9px;border-radius:7px;background:#222;color:#fff;font-size:12px;font-weight:500;white-space:nowrap;pointer-events:none;animation:iwe-pv-fl .2s ease;transition:opacity .25s}
.iwe-pv-flash.out{opacity:0}
@keyframes iwe-pv-fl{from{opacity:0;transform:translateY(4px)}}
@media (prefers-reduced-motion:reduce){.iwe-pv *{animation:none!important}}
`,
    scan() {
      for (const card of document.querySelectorAll(CARD)) mountButton(card);
    },
    leave() {
      if (cur) cur.close(true);
      document.querySelectorAll('.iwe-pv-more').forEach((e) => e.remove());
      document.querySelectorAll('.iwe-pv-host').forEach((e) => e.classList.remove('iwe-pv-host'));
    },
  });
})();

// ── 99-cards.js ─────────────────────────────────────────────────
// 视频 / 图库卡片：同一行里卡片等高，作者那一行（头像 + 昵称 + 时间）固定贴在卡片底部。
//
// 站点的卡片是「缩略图 → 标题（最多两行）→ 作者行」顺着往下排，标题只有一行时作者行就跟着上移，
// 同一行里的头像高低不齐。做法：放列表卡片的那一列（.col-*）改成弹性容器，卡片撑满整列、改成纵向弹性布局，
// 作者行 margin-top:auto 贴底。整行里没有两行标题的话，各卡片本来就一样高，看不出变化。
// 只管列表里的卡片（排除侧栏用的 --wide 横排小卡）。

site.register('cardAlign', {
  css: `
[class*="col-"]:has(> .videoTeaser:not(.videoTeaser--wide)),
[class*="col-"]:has(> .imageTeaser) { display: flex; }
.videoTeaser:not(.videoTeaser--wide), .imageTeaser { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; }
/* 视频卡片的标题和作者行包在 .videoTeaser__content 里，图库卡片没有这层 */
.videoTeaser:not(.videoTeaser--wide) > .videoTeaser__content { flex: 1 1 auto; display: flex; flex-direction: column; }
.videoTeaser:not(.videoTeaser--wide) .videoTeaser__bottom, .imageTeaser > .imageTeaser__bottom { margin-top: auto !important; }
`,
  scan() {},
});

// 卡片间距收紧：站点列表每列左右各 15px 内边距（卡片横向隔 30px）、列下边距 15px 再加卡片下边距 15px（纵向隔 30px），
// 标题上方 7.5px、作者行上方 7.5px。收成横向 16px、纵向 16px、标题上方 6px，只作用于列表里的卡片（不动侧栏的 --wide 小卡）。
site.register('cardSpacing', {
  css: `
.row:has(> [class*="col-"] > .videoTeaser:not(.videoTeaser--wide)),
.row:has(> [class*="col-"] > .imageTeaser) { margin-left: -8px; margin-right: -8px; }
[class*="col-"]:has(> .videoTeaser:not(.videoTeaser--wide)),
[class*="col-"]:has(> .imageTeaser) { padding-left: 8px; padding-right: 8px; margin-bottom: 4px; }
.videoTeaser:not(.videoTeaser--wide), .imageTeaser { margin-bottom: 12px; }
.videoTeaser:not(.videoTeaser--wide) .videoTeaser__title, .imageTeaser > .imageTeaser__title { margin-top: 6px; margin-bottom: 0; }
.videoTeaser:not(.videoTeaser--wide) .videoTeaser__bottom, .imageTeaser > .imageTeaser__bottom { padding-top: 6px; }
`,
  scan() {},
});

// 缩略图加大圆角（站点原来只有 2px），封面上的标签照 LoveIwara 的摆法：
// 全部贴着封面边缘（偏移 0、不悬空），被封面圆角一起裁切，只有朝内的那个角带小圆角。
// 左上播放量、右上点赞、左下分级、右下时长 / 图集数。
site.register('cardRadius', {
  css: `
.videoTeaser__thumbnail, .imageTeaser__thumbnail { border-radius: 10px !important; overflow: hidden; }
.videoTeaser__thumbnail .views, .imageTeaser__thumbnail .views { top: 0 !important; left: 0 !important; margin: 0 !important; border-radius: 0 0 6px 0 !important; }
.videoTeaser__thumbnail .likes, .imageTeaser__thumbnail .likes { top: 0 !important; right: 0 !important; margin: 0 !important; border-radius: 0 0 0 6px !important; }
.videoTeaser__thumbnail .duration, .imageTeaser__thumbnail .gallery { bottom: 0 !important; right: 0 !important; margin: 0 !important; border-radius: 6px 0 0 0 !important; }
.videoTeaser__thumbnail .rating, .imageTeaser__thumbnail .rating { bottom: 0 !important; left: 0 !important; margin: 0 !important; border-radius: 0 6px 0 0 !important; }
`,
  scan() {},
});

// 视频 / 图库详情页右栏「更多来自用户」「更像这样」：站点在这条约 240px 宽的栏里也排两列竖卡，
// 卡宽只有 117px，标题却是 16px 粗体，一行只放得下五六个字，作者行（头像 + 昵称 + 时间）挤成一团。
// 栏窄时改成单列横排：左缩略图（16:9，只留播放量 / 时长 / 图集数三个角标），右边两行标题，下面昵称、时间各一行，不显示头像。
// 用容器查询按这一栏的实际宽度判断：手机上这两块排在正文下面、栏够宽时，保持站点原来的两列竖卡。
site.register('sideList', {
  css: `
.moreFromUser__items, .moreLikeThis__items { container-type: inline-size; }
@container (max-width: 440px) {
  :is(.moreFromUser__item, .moreLikeThis__item) { width: 100% !important; margin: 0 0 12px !important; }
  :is(.moreFromUser__item, .moreLikeThis__item):last-child { margin-bottom: 0 !important; }
  :is(.moreFromUser__item, .moreLikeThis__item) > :is(.videoTeaser, .imageTeaser) {
    display: grid !important; grid-template-columns: 112px minmax(0, 1fr); grid-template-rows: auto 1fr;
    column-gap: 10px; align-items: start; margin: 0 !important; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.videoTeaser__thumbnail, .imageTeaser__thumbnail) {
    grid-row: 1 / 3; display: block; aspect-ratio: 16 / 9; border-radius: 8px !important; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.videoTeaser__thumbnail, .imageTeaser__thumbnail) > img {
    width: 100% !important; height: 100% !important; object-fit: cover; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.likes, .rating) { display: none !important; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.views, .duration, .gallery) { padding: 1px 5px !important; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.views, .duration, .gallery) .text { font-size: 10px !important; line-height: 14px !important; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.views, .duration, .gallery) .icon { width: 9px; height: 9px; }
  /* 视频卡片：标题和作者行包在 __content 里，占右边一整格；图库卡片没有这层，标题、作者行分占右边上下两格 */
  :is(.moreFromUser__item, .moreLikeThis__item) .videoTeaser__content { grid-row: 1 / 3; display: flex; flex-direction: column; min-width: 0; align-self: stretch; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.videoTeaser__title, .imageTeaser__title) { display: block; margin: 0 !important; min-width: 0; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.videoTeaser__title, .imageTeaser__title) > .text {
    font-size: 13px !important; line-height: 1.4 !important; font-weight: 600 !important;
    display: -webkit-box !important; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; white-space: normal !important; word-break: break-word; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.videoTeaser__bottom, .imageTeaser__bottom) {
    display: flex !important; align-items: center; min-width: 0; margin-top: auto !important; padding-top: 2px !important; }
  :is(.moreFromUser__item, .moreLikeThis__item) :is(.videoTeaser__bottom, .imageTeaser__bottom) > .avatar { display: none !important; }
  :is(.moreFromUser__item, .moreLikeThis__item) .byline { display: flex !important; flex-direction: column; min-width: 0; flex: 1 1 auto; }
  :is(.moreFromUser__item, .moreLikeThis__item) .byline .text { font-size: 12px !important; line-height: 1.35 !important; }
  :is(.moreFromUser__item, .moreLikeThis__item) .byline > .text { color: var(--muted, #848484); }
  :is(.moreFromUser__item, .moreLikeThis__item) .iwe-pv-more { width: 26px; height: 26px; margin-right: -4px; }
}
`,
  scan() {},
});

// 页面底部页脚（链接 / 公告 / 最近的论坛帖子那一排）：浅色主题下背景换成 #f2f2f2（站点原本是 var(--body-dark)，比页面深一档）。
// 深色主题不动。
site.register('footerBg', {
  css: `body:not(.dark) .footer { background: #f2f2f2 !important; }`,
  scan() {},
});

// ── 99-comments.js ──────────────────────────────────────────────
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

// ── 99-composer.js ──────────────────────────────────────────────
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

// ── 99-defaultblacklist.js ──────────────────────────────────────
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

// ── 99-followmark.js ────────────────────────────────────────────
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

// ── 99-footer.js ────────────────────────────────────────────────
// 页脚重做：站点页脚是三大列（链接 / 公告 / 最近的论坛帖子），每个页面底部占大半屏，而且内容区还没长出来时它们会先顶到最上面闪一下。
// 这里改成两张并排的小卡 + 一条底栏：
//   · 左卡「链接」：每个链接是一枚小胶囊（高级会员 / Wura 保留站点自己的颜色），自动换行；
//   · 右卡「最近的论坛帖子」：只列最新 4 条，标题单行省略、时间靠右，整行可点；
//   · 底栏：版权 / 版本号靠左，「公告」靠右——点开在弹层里看完整公告（原来占整列的那块内容，打开时搬进去，关闭时搬回，站点自己的链接 / 翻译钮照常可用）。
// 手机上两张卡上下排。
// 内容区还没长出来（高度不足）时页脚先隐藏，长出来再淡入；页面本来就很短的（登录页等）1.5 秒后兜底显示。
// 可在设置里单独关掉（功能名 footerCompact）。

(() => {
  defineStrings(
    { ftNews: '公告', ftClose: '关闭' },
    { ftNews: 'News', ftClose: 'Close' },
    { ftNews: 'お知らせ', ftClose: '閉じる' },
  );

  const horn = () => { const tpl = document.createElement('template'); tpl.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1ZM15.500 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg>'; return tpl.content.firstChild; };
  const READY_H = 260;
  let lastPath = '', fallback = 0, dlg = null, home = null, onKey = null;
  const setReady = (on) => document.documentElement.classList.toggle('iwe-ft-ready', on);

  function closeNews() {
    if (!dlg) return;
    const d = dlg; dlg = null;
    removeEventListener('keydown', onKey, true);
    unlockScroll();
    if (home && home.parent.isConnected) home.parent.append(home.el); // 页脚被站点重绘掉了就不搬了
    home = null;
    d.classList.remove('open');
    setTimeout(() => d.remove(), 200);
  }
  function openNews(md) {
    if (dlg || !md) return;
    home = { el: md, parent: md.parentElement };
    const x = h('button.iwe-ftd-x', { type: 'button', 'aria-label': t('ftClose'), title: t('ftClose'), onclick: closeNews }, icon('x', 18));
    const panel = h('div.iwe-ftd-panel', { role: 'dialog', 'aria-modal': 'true', 'aria-label': t('ftNews') },
      h('div.iwe-ftd-head', h('span', t('ftNews')), x), h('div.iwe-ftd-body', md));
    dlg = h('div.iwe-ftd', panel);
    dlg.addEventListener('pointerdown', (e) => { if (e.target === dlg) closeNews(); });
    onKey = (e) => { if (e.key === 'Escape' && !document.querySelector('.iwe-mdi')) { e.preventDefault(); e.stopPropagation(); closeNews(); } };
    addEventListener('keydown', onKey, true);
    document.body.append(dlg);
    lockScroll();
    requestAnimationFrame(() => dlg && dlg.classList.add('open'));
  }

  function apply() {
    const ft = document.querySelector('footer.footer');
    if (!ft) return;
    const row = ft.querySelector('.container-fluid > .row');
    const line = row && row.querySelector(':scope > .col-12.mt-4');
    if (line && !line.querySelector('.iwe-ft-news')) {
      line.append(h('button.iwe-ft-news', { type: 'button', onclick: () => openNews(ft.querySelector('.container-fluid > .row > .col-lg-6 .markdown')) }, horn(), h('span', t('ftNews'))));
    }
    // 内容长出来之前不显示页脚
    const content = document.querySelector('section.content');
    const tall = content && content.getBoundingClientRect().height >= READY_H;
    if (location.pathname !== lastPath) { lastPath = location.pathname; setReady(false); clearTimeout(fallback); fallback = 0; }
    if (tall) { clearTimeout(fallback); fallback = 0; setReady(true); }
    else if (!document.documentElement.classList.contains('iwe-ft-ready') && !fallback) fallback = setTimeout(() => { fallback = 0; setReady(true); }, 1500);
  }

  site.register('footerCompact', {
    css: `
html:not(.iwe-ft-ready) footer.footer{opacity:0;pointer-events:none}
footer.footer{transition:opacity .25s ease;padding-top:24px!important;padding-bottom:20px!important}
/* 网格：两张卡并排，底栏通栏；站点原来的三列（含整列公告）改由我们排版 */
footer.footer .container-fluid>.row{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:16px;margin:0}
footer.footer .container-fluid>.row>div{width:auto;max-width:none;flex:none;padding:0;margin:0}
footer.footer .container-fluid>.row>.col-lg-6{display:none}
footer.footer .container-fluid>.row>.col-12.mt-4{grid-column:1/-1;margin:0!important}
footer.footer .container-fluid>.row>div>.block{height:100%;margin:0;padding:16px 18px;box-sizing:border-box}
/* 卡片标题：图标 + 粗体小标题，同一行、同一基线 */
footer.footer .block__content{display:block}
footer.footer .block__content>.icon{display:inline-flex;vertical-align:middle;margin-right:8px!important;color:var(--primary,#1abc9c)}
footer.footer .block__content>.text--bold{display:inline-block;vertical-align:middle;margin:0!important;font-size:15px;font-weight:700;line-height:20px}
footer.footer .block__content>ul{margin:12px 0 0;padding:0;list-style:none}
/* 链接：小胶囊 */
footer.footer .container-fluid>.row>div:first-child .block__content>ul{display:flex;flex-wrap:wrap;gap:8px}
footer.footer .container-fluid>.row>div:first-child .block__content>ul>li{margin:0;padding:0}
footer.footer .container-fluid>.row>div:first-child .block__content>ul a{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;background:rgba(128,128,128,.12);font-size:13px;line-height:1;text-decoration:none;transition:background .15s}
footer.footer .container-fluid>.row>div:first-child .block__content>ul a:hover{background:rgba(128,128,128,.24)}
footer.footer .container-fluid>.row>div:first-child .block__content>ul a .icon{display:inline-flex;align-items:center;margin:0}
footer.footer .container-fluid>.row>div:first-child .block__content>ul a .icon svg{height:13px;width:auto}
footer.footer .container-fluid>.row>div:first-child .block__content>ul a .text{margin:0;font-size:13px}
/* 论坛帖子：最新 4 条，一行一个 */
footer.footer .footer__threads li:nth-child(n+5){display:none}
footer.footer .footer__threads{margin-top:8px!important}
footer.footer .footer__threads li{margin:0;padding:0}
footer.footer .footer__threads a{display:flex;align-items:center;justify-content:space-between;gap:12px;height:34px;margin:0 -8px;padding:0 8px;border-radius:6px;text-decoration:none;transition:background .15s}
footer.footer .footer__threads a:hover{background:rgba(128,128,128,.14)}
footer.footer .footer__threads a>.text{margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}
footer.footer .footer__threads a>.text--muted{flex:none;font-size:12px}
/* 底栏 */
footer.footer .container-fluid>.row>.col-12.mt-4{display:flex;align-items:center;gap:8px;min-height:32px}
footer.footer .container-fluid>.row>.col-12.mt-4>a{margin-right:auto;display:flex;align-items:center} /* 链接本身是 16px 字号的块，里面 11px 的「ver.」会沉到基线：改成 flex 让它和「© Iwara」同高居中 */
/* 暗色主题的页脚底色（用户 2026-11-24 指定） */
body.dark footer.footer{background-color:#282c34!important}
.iwe-ft-news{appearance:none;display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:0;border-radius:999px;background:rgba(128,128,128,.12);color:var(--primary,#1abc9c);font:inherit;font-size:13px;cursor:pointer;transition:background .15s}
.iwe-ft-news:hover{background:rgba(128,128,128,.24)}
@media (max-width:991px){
  /* 页脚外层 16px + container-fluid 自带内边距叠在一起，卡片比上面的内容卡片多缩进一截：手机上只留一层 12px，与内容卡片左右对齐 */
  footer.footer{padding-left:12px!important;padding-right:12px!important}
  footer.footer .container-fluid{padding-left:0!important;padding-right:0!important}
  footer.footer .container-fluid>.row{grid-template-columns:minmax(0,1fr)}
}
/* 公告弹层：电脑居中小窗，手机贴底抽屉 */
.iwe-ftd{position:fixed;inset:0;z-index:99000;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:rgba(0,0,0,.4);opacity:0;transition:opacity .18s ease}
.iwe-ftd.open{opacity:1}
.iwe-ftd-panel{display:flex;flex-direction:column;width:min(720px,100%);max-height:100%;border-radius:12px;background:var(--body-dark,var(--body));color:var(--text);box-shadow:0 8px 40px rgba(0,0,0,.3);transform:translateY(8px) scale(.985);transition:transform .28s cubic-bezier(.22,1,.36,1)}
.iwe-ftd.open .iwe-ftd-panel{transform:none}
.iwe-ftd-head{flex:none;display:flex;align-items:center;justify-content:space-between;padding:12px 12px 12px 20px;border-bottom:1px solid rgba(128,128,128,.25);font-weight:700}
.iwe-ftd-x{appearance:none;display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;border-radius:8px;background:transparent;color:inherit;cursor:pointer}
.iwe-ftd-x:hover{background:rgba(128,128,128,.2)}
.iwe-ftd-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:20px}
.iwe-ftd-body .markdown img{max-width:100%;height:auto;border-radius:8px}
@media (max-width:600px){
  .iwe-ftd{align-items:flex-end;padding:0}
  .iwe-ftd-panel{width:100%;max-height:86dvh;border-radius:16px 16px 0 0;transform:translateY(100%);transition:transform .32s cubic-bezier(.22,1,.36,1)}
  .iwe-ftd-body{padding-bottom:calc(20px + env(safe-area-inset-bottom))}
}
@media (prefers-reduced-motion:reduce){footer.footer,.iwe-ftd,.iwe-ftd-panel{transition:none}}
`,
    scan: apply,
    leave() { setReady(true); clearTimeout(fallback); fallback = 0; closeNews(); },
  });
})();

// ── 99-homenews.js ──────────────────────────────────────────────
// 首页顶部的站点公告：原版是一个整页高的大块（大图 + 多段文字），把首页内容整个挤到屏幕外。
// 这里收成一行卡片：左边缩略图，中间标题 + 一行摘要，右边「查看全部」；点卡片在浮窗里看完整内容。
// 原来的 .markdown 节点不复制：打开浮窗时把它搬进去，关闭时搬回原处（站点自己的链接、看图都照常可用；翻译钮在浮窗标题栏，见 98-translate.js）。

(() => {
  defineStrings(
    { newsMore: '查看全部', newsClose: '关闭', newsLabel: '公告' },
    { newsMore: 'View all', newsClose: 'Close', newsLabel: 'Site news' },
    { newsMore: 'すべて見る', newsClose: '閉じる', newsLabel: 'お知らせ' },
  );

  const SEL = '.page-home .container-fluid > .row.justify-content-center > .block > .block__content > .markdown';
  let dlg = null, home = null, onKey = null;

  function close() {
    if (!dlg) return;
    const d = dlg; dlg = null;
    removeEventListener('keydown', onKey, true);
    unlockScroll();
    // 把内容搬回原处（站点页面已被重新渲染时 home 已脱离文档，就不搬了）
    if (home && home.parent.isConnected) home.parent.append(home.el);
    home = null;
    d.classList.remove('open');
    setTimeout(() => d.remove(), 200);
  }

  function open(md) {
    if (dlg) return;
    home = { el: md, parent: md.parentElement };
    const body = h('div.iwe-news-body', md);
    const closeBtn = h('button.iwe-news-x', { type: 'button', title: t('newsClose'), 'aria-label': t('newsClose'), onclick: close }, icon('x', 18));
    const panel = h('div.iwe-news-panel', { role: 'dialog', 'aria-modal': 'true', 'aria-label': t('newsLabel') },
      h('div.iwe-news-head', h('span', t('newsLabel')), h('div.r', h('kbd.iwe-news-kbd', 'Esc'), closeBtn)), body);
    dlg = h('div.iwe-news-dlg', panel);
    // 手机底部抽屉：在标题条上往下拖超过 90px 关闭，否则弹回
    const head = panel.querySelector('.iwe-news-head');
    let y0 = null, dy = 0;
    head.addEventListener('touchstart', (e) => { if (matchMedia('(max-width:600px)').matches) { y0 = e.touches[0].clientY; dy = 0; panel.style.transition = 'none'; } }, { passive: true });
    head.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); panel.style.transform = `translateY(${dy}px)`; }, { passive: true });
    head.addEventListener('touchend', () => {
      if (y0 == null) return;
      y0 = null; panel.style.transition = '';
      if (dy > 90) close(); else panel.style.transform = '';
    });
    dlg.addEventListener('pointerdown', (e) => { if (e.target === dlg) close(); });
    onKey = (e) => {
      if (e.key !== 'Escape' || document.querySelector('.iwe-mdi, .iwe-tr-menu.open')) return; // 看大图 / 开着翻译的语言菜单时 Esc 只关那一层
      e.preventDefault(); e.stopPropagation(); close();
    };
    addEventListener('keydown', onKey, true);
    document.body.append(dlg);
    lockScroll();
    requestAnimationFrame(() => dlg && dlg.classList.add('open'));
  }

  const clean = (s) => s.replace(/\s+/g, ' ').trim();
  function build(block, md) {
    const img = md.querySelector('img');
    // 翻译开着时原文块还在（藏着、带 data-iwe-tr-src），只取看得见的那一份：卡片上的摘要跟着译文走
    const shown = (sel) => [...md.querySelectorAll(sel)].filter((e) => !e.closest('[data-iwe-tr-src]'));
    const titles = shown('.text--h1,.text--h2,.text--h3,h1,h2,h3').map((e) => clean(e.textContent)).filter(Boolean);
    const paras = shown('p').map((p) => clean(p.textContent)).filter(Boolean);
    const title = titles.join(' · ') || paras[0] || t('newsLabel');
    const summary = (titles.length ? paras : paras.slice(1)).join('  ');
    const thumb = h('div.iwe-news-thumb', img ? h('img', { src: img.currentSrc || img.src, alt: '', loading: 'lazy', draggable: false }) : icon('file', 22));
    const card = h('div.iwe-news-card', { role: 'button', tabindex: 0, 'aria-label': t('newsMore') },
      thumb,
      h('div.iwe-news-text', h('div.iwe-news-title', h('span', title)), summary && h('div.iwe-news-sum', summary)));
    card.addEventListener('click', () => open(md));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(md); } });
    return card;
  }

  site.register('homeNews', {
    match: (path) => path === '/',
    css: `
/* 外层沿用站点容器卡片的底色 / 圆角 / 阴影，宽度撑满（站点把这一行居中收窄了，和下面的分区对不齐）；内部按钮用站点按钮色 var(--primary,#1abc9c) */
.iwe-news-on{margin-bottom:16px!important;padding:0!important;overflow:hidden;flex:0 0 100%;width:100%;max-width:100%}
.row:has(>.iwe-news-on){margin-left:0;margin-right:0}
.iwe-news-on>.block__content>.markdown{display:none}
.iwe-news-card{display:flex;align-items:center;gap:16px;padding:12px 16px 12px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent;font-family:Inter,"Geist",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}
.iwe-news-card:hover{background:rgba(128,128,128,.08)}
.iwe-news-card:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:-2px}
.iwe-news-thumb{flex:none;display:grid;place-items:center;width:112px;height:63px;border-radius:8px;overflow:hidden;background:var(--sunk);border:1px solid var(--line);color:var(--fg3)}
.iwe-news-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.iwe-news-text{flex:1;min-width:0}
.iwe-news-title{display:flex;align-items:center;gap:8px;min-width:0;font-size:14px;font-weight:600;line-height:20px;letter-spacing:-.01em;color:inherit}
.iwe-news-title>span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iwe-news-sum{margin-top:4px;font-size:13px;line-height:20px;color:inherit;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.iwe-news-more{flex:none;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:5px;border:1px solid var(--primary,#1abc9c);background:transparent;color:var(--primary,#1abc9c);font-size:13px;font-weight:500;transition:background .15s,color .15s}
.iwe-news-card:hover .iwe-news-more{background:var(--primary,#1abc9c);color:#fff}
.iwe-news-more svg{transition:transform .15s}
.iwe-news-card:hover .iwe-news-more svg{transform:translateX(2px)}
@media (max-width:600px){
  .iwe-news-card{gap:12px;padding:10px 12px 10px 10px;min-height:64px}
  .iwe-news-thumb{width:80px;height:46px;border-radius:6px}
    .iwe-news-more{width:32px;padding:0;justify-content:center;border-radius:50%}
  .iwe-news-more .t{display:none}
}

.iwe-news-dlg{position:fixed;inset:0;z-index:99000;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:rgba(0,0,0,.4);opacity:0;transition:opacity .18s ease;font-family:Inter,"Geist",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}
.iwe-news-dlg.open{opacity:1}
.iwe-news-panel{display:flex;flex-direction:column;width:min(720px,100%);max-height:100%;border-radius:12px;background:var(--card);color:var(--fg);border:1px solid var(--line);box-shadow:0 0 0 1px rgba(0,0,0,.02),0 8px 40px rgba(0,0,0,.18);transform:translateY(8px) scale(.985);transition:transform .28s cubic-bezier(.22,1,.36,1)}
.iwe-news-dlg.open .iwe-news-panel{transform:none}
.iwe-news-head{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 12px 12px 20px;border-bottom:1px solid var(--line);font-size:14px;font-weight:600;letter-spacing:-.01em}
.iwe-news-head .r{display:flex;align-items:center;gap:8px}
.iwe-news-kbd{display:inline-flex;align-items:center;height:20px;padding:0 6px;border-radius:5px;border:1px solid var(--line2);background:var(--sunk);color:var(--fg2);font:500 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace}
@media (hover:none){.iwe-news-kbd{display:none}}
.iwe-news-x{appearance:none;display:grid;place-items:center;width:28px;height:28px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--fg2);cursor:pointer;transition:background .15s,color .15s}
.iwe-news-x:hover{background:var(--sunk);color:var(--fg)}
.iwe-news-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:20px;font-size:14px;line-height:1.65}
.iwe-news-body .markdown{display:block!important;color:var(--fg)}
.iwe-news-body .markdown img{display:block;max-width:100%;height:auto;border-radius:8px;border:1px solid var(--line)}
.iwe-news-body .markdown .text--h3,.iwe-news-body .markdown .text--h2{margin:20px 0 6px;font-size:16px;font-weight:600;letter-spacing:-.01em;color:var(--fg)}
.iwe-news-body .markdown>p:first-child+.text{margin-top:16px}
.iwe-news-body .markdown a{color:var(--blue)}
/* 手机：底部抽屉，贴底全宽、顶部圆角、顶上有拖动条，可下滑关闭；按钮放大到好点的尺寸 */
@media (max-width:600px){
  .iwe-news-dlg{align-items:flex-end;padding:0}
  .iwe-news-panel{width:100%;max-height:88dvh;border-radius:16px 16px 0 0;border-bottom:0;transform:translateY(100%);transition:transform .32s cubic-bezier(.22,1,.36,1)}
  .iwe-news-dlg.open .iwe-news-panel{transform:none}
  .iwe-news-head{position:relative;padding:18px max(8px,env(safe-area-inset-right)) 10px max(16px,env(safe-area-inset-left));touch-action:none}
  .iwe-news-head::before{content:"";position:absolute;top:7px;left:50%;width:36px;height:4px;margin-left:-18px;border-radius:2px;background:var(--line2)}
  .iwe-news-x{width:40px;height:40px}
  .iwe-news-body{padding:16px max(16px,env(safe-area-inset-right)) calc(20px + env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}
}
@media (prefers-reduced-motion:reduce){.iwe-news-dlg,.iwe-news-panel{transition:none}}
`,
    scan() {
      if (dlg) return; // 浮窗开着时，内容已搬走，别重建
      const md = document.querySelector(SEL);
      if (!md) return;
      const block = md.closest('.block');
      if (!block) return;
      // 大标题：用站点自己的标题样式（和「Trending videos / 订阅」同一套 class），插在公告行的上方
      // 只有一个：没登录 / 非会员时站点会在标题和公告行之间再插一行广告，这时把已有的标题挪回公告行正上方，不能再插一个（否则出现两个「公告」，上面那个顶着广告）
      const row = block.closest('.row');
      if (row) {
        const hd = document.querySelector('[data-iwe-news-h]') || h('div.text.mt-2.mb-2.text--h2.text--bold', { 'data-iwe-news-h': '' }, t('newsLabel'));
        if (row.previousElementSibling !== hd) row.parentElement.insertBefore(hd, row);
      }
      const sig = md.textContent.length + ':' + (md.querySelector('img') || {}).src;
      if (block.__iweNews === sig) return;
      block.__iweNews = sig;
      block.querySelectorAll(':scope > .iwe-news-card').forEach((e) => e.remove());
      block.classList.add('iwe-news-on');
      block.insertBefore(build(block, md), block.firstChild);
    },
    leave() { close(); document.querySelectorAll('[data-iwe-news-h]').forEach((e) => e.remove()); },
  });
})();

// ── 99-homesections.js ──────────────────────────────────────────
// 首页各分区（订阅 / 热门视频 / 热门图片 …）的整理：
// 1. 去掉每个分区外面那层灰色大容器卡片，让视频 / 图片卡片直接排在页面上；
// 2. 分区大标题变成超链接，点标题直接进对应列表（订阅 → /subscriptions，热门视频 → 热门排序……），悬停显示箭头；
// 3. 容器底部的「查看更多订阅」「最新视频 / 热门视频 / 人气视频」按钮收成简短的图标按钮（订阅 / 最新 / 热门 / 人气），
//    放在两处：标题行右侧、分区最后一行的右侧（看完卡片不用滚回去）；手机上标题行的按钮只留图标；
// 4. 公告标题（99-homenews.js 加的）也是超链接，进全部公告页，不再放按钮。
// 原来的按钮不删，只隐藏；新按钮 / 标题链接点击时转给原按钮点一下，保留站点自己的无刷新跳转（按住 ⌘ / Ctrl / Shift 点则照常新开页签）。
//
// 标题链接、图标按钮这两样给作者页复用（99-profile.js 的「最新视频 / 最新图片」），样式类名（iwe-home-h / -hl / -btns / -btn / -slot）也是共用的。

// 在本文件里赋值：{ buttons(items), linkHeading(heading, it), sectionPager(o) }，items / it = { label, href, orig? }；sectionPager 见下方说明
let iweHomeKit = null;

(() => {
  defineStrings(
    { homeNew: '最新', homeHot: '热门', homePop: '人气', homeSub: '订阅', homePager: '翻页' },
    { homeNew: 'New', homeHot: 'Hot', homePop: 'Top', homeSub: 'Feed', homePager: 'Pages' },
    { homeNew: '新着', homeHot: 'トレンド', homePop: '人気', homeSub: '購読', homePager: 'ページ送り' },
  );
  // 图标：Font Awesome Free 6 Solid（CC BY 4.0，https://fontawesome.com/license/free），与站点按钮 / 菜单里的实心图标同一套
  const FA = {
    clock: [512, 512, 'M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z'],
    flame: [448, 512, 'M159.3 5.4c7.8-7.3 19.9-7.2 27.7 .1c27.6 25.9 53.5 53.8 77.7 84c11-14.4 23.5-30.1 37-42.9c7.9-7.4 20.1-7.4 28 .1c34.6 33 63.9 76.6 84.5 118c20.3 40.8 33.8 82.5 33.8 111.9C448 404.2 348.2 512 224 512C98.4 512 0 404.1 0 276.5c0-38.4 17.8-85.3 45.4-131.7C73.3 97.7 112.7 48.6 159.3 5.4zM225.7 416c25.3 0 47.7-7 68.8-21c42.1-29.4 53.4-88.2 28.1-134.4c-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5c-16.5-21-46-58.5-62.8-79.8c-6.3-8-18.3-8.1-24.7-.1c-33.8 42.5-50.8 69.3-50.8 99.4C112 375.4 162.6 416 225.7 416z'],
    heart: [512, 512, 'M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z'],
    bookmark: [384, 512, 'M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z'],
  };

  const ROOT = '.page-home section.content > .container-fluid';
  const svgEl = (name, n) => {
    const [w, hh, d] = FA[name];
    const tpl = document.createElement('template');
    tpl.innerHTML = `<svg viewBox="0 0 ${w} ${hh}" width="${n}" height="${n}" fill="currentColor" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
    return tpl.content.firstChild;
  };

  /** 站点按钮 → 简短文案 + 图标（按地址认：排序参数 trending / popularity / date，订阅，不带参数的列表当「最新」；认不出的用站点原文 + 箭头）。 */
  function describe(it) {
    const q = it.href.split('?')[1] || '';
    if (/sort=trending/.test(q)) return { label: t('homeHot'), icon: svgEl('flame', 14) };
    if (/sort=popularity/.test(q)) return { label: t('homePop'), icon: svgEl('heart', 14) };
    if (/sort=date/.test(q)) return { label: t('homeNew'), icon: svgEl('clock', 14) };
    if (/^\/subscriptions/.test(it.href)) return { label: t('homeSub'), icon: svgEl('bookmark', 12) };
    if (/^\/(videos|images)$/.test(it.href.split('?')[0]) && !q) return { label: t('homeNew'), icon: svgEl('clock', 14) };
    return { label: it.label, icon: icon('arrowRight', 13) };
  }

  // ── 跳转：转点站点原按钮；没有原按钮就改地址 + popstate（站点路由无刷新切过去）；带修饰键时交给浏览器（新开页签）──
  function go(e, it) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (it.orig && it.orig.isConnected) it.orig.click(); else { listNavigate(it.href); site.schedule(); }
  }

  /** 一组图标按钮（每个去处一个）。 */
  function buttons(items) {
    return h('div.iwe-home-btns', items.map((it) => {
      const d = describe(it);
      const a = h('a.iwe-home-btn', { href: it.href, title: d.label, 'aria-label': d.label }, d.icon, h('span.t', d.label));
      a.addEventListener('click', (e) => go(e, it));
      return a;
    }));
  }

  /** 标题变超链接：文字包进 <a>，点击转点 it.orig；悬停时尾部箭头滑出。 */
  function linkHeading(heading, it) {
    if (heading.querySelector(':scope > .iwe-home-hl')) return;
    const a = h('a.iwe-home-hl', { href: it.href });
    while (heading.firstChild && heading.firstChild.nodeType === 3) a.append(heading.firstChild);
    if (!a.textContent.trim()) return;
    a.append(icon('arrowRight', 18));
    a.addEventListener('click', (e) => go(e, it));
    heading.insertBefore(a, heading.firstChild);
  }

  iweHomeKit = { buttons, linkHeading, sectionPager };

  function setHeadAction(heading, el, sig) {
    heading.querySelectorAll(':scope > .iwe-home-slot').forEach((e) => e.remove());
    heading.__iweHome = sig;
    if (el) heading.append(h('div.iwe-home-slot', el));
  }
  /** 分区最后一行（卡片下面，靠右）。 */
  function setFoot(block, el) {
    let foot = block.nextElementSibling;
    if (!foot || !foot.hasAttribute('data-iwe-foot')) {
      foot = h('div.iwe-home-foot', { 'data-iwe-foot': '' });
      block.parentElement.insertBefore(foot, block.nextSibling);
    }
    foot.replaceChildren(...(el ? [el] : []));
    foot.classList.toggle('empty', !el);
  }

  // ── 分区分页：每个分区下面一条传统分页条（首页的热门视频 / 热门图片 / 订阅，作者页「关于」的最新视频 / 最新图片共用这一份）──
  // 第 1 页就是站点自己渲染的那批卡片；翻到别的页时，把它们藏起来，换成按接口结果克隆的卡片（克隆件来自 92-pager.js）。
  // 总页数不可信（带 user= 时 count 是「已加载 + 1」的哨兵），所以只按「这页取满了没有」判断有没有下一页。
  /**
   * o = { block: 分区容器（翻页时整块变淡）, listOf(): 卡片所在的那一行, mount(bar): 把分页条放到位,
   *       request(): 第一页的接口地址（URL；沿用站点自己那次请求的参数，翻页只改 page）}
   * 返回 { bar, reset() }：reset 把克隆件撤掉、原卡片还原、回到第 1 页（站点换了内容时用）。
   */
  function sectionPager(o) {
    const st = { page: 1, hasNext: true, busy: false };
    st.bar = h('nav.iwe-pager', { 'aria-label': t('homePager') });
    const clear = (list, n) => {
      list.querySelectorAll(':scope > [data-iwe-pager-card]').forEach((e) => e.remove());
      [...list.children].forEach((c) => (n > 1 ? c.setAttribute('data-iwe-home-orig', '') : c.removeAttribute('data-iwe-home-orig')));
    };
    async function go(n) {
      if (st.busy) return;
      const list = o.listOf();
      if (!list) return;
      st.busy = true; o.block.classList.add('iwe-home-busy');
      try {
        let rows = null, hasNext = null;
        if (n > 1) {
          const u = o.request();
          const limit = parseInt(u.searchParams.get('limit') || '12', 10) || 12;
          u.searchParams.set('page', String(n - 1));
          const json = await api.call(u.pathname + u.search, { auth: 'auto' });
          rows = iwePagerKit.items(json) || [];
          hasNext = rows.length >= limit;
        }
        clear(list, n);
        if (n > 1) for (const it of rows) { const c = iwePagerKit.buildCard(list, it); if (c) list.append(c); }
        st.page = n; st.hasNext = n > 1 ? hasNext : null;
        draw();
        if (o.onPage) o.onPage(n);
      } catch (e) {
        console.error('[iwe] section pager', e);
      } finally { st.busy = false; o.block.classList.remove('iwe-home-busy'); }
    }
    function draw() {
      iwePagerKit.fillBar(st.bar, { cur: st.page, total: null, hasNext: st.page === 1 ? true : st.hasNext, go, canWaterfall: false });
    }
    o.mount(st.bar);
    draw();
    return {
      bar: st.bar,
      reset() { const list = o.listOf(); if (list) clear(list, 1); st.page = 1; st.hasNext = true; draw(); },
    };
  }

  const seen = {}; // 首页：站点自己发过的请求，按种类记下来，翻页沿用它的筛选参数（rating 等）
  siteData.onApi((url) => {
    if (location.pathname !== '/') return;
    let u; try { u = new URL(url, location.href); } catch { return; }
    if (u.pathname !== '/videos' && u.pathname !== '/images') return;
    const kind = u.pathname.slice(1);
    if (u.searchParams.get('subscribed') === 'true') seen[kind + ':sub'] = u;
    else if (u.searchParams.get('sort') === 'trending') seen[kind + ':trending'] = u;
  });
  const listOfBlock = (block) => { const t0 = block.querySelector('.videoTeaser,.imageTeaser'); return t0 && t0.parentElement && t0.parentElement.parentElement; };

  function ensurePager(block, isSub) {
    if (typeof iwePagerKit === 'undefined' || !iwePagerKit) return;
    const list = listOfBlock(block);
    if (!list) return;
    const kind = list.querySelector('.imageTeaser') ? 'images' : 'videos';
    let foot = block.nextElementSibling;
    if (!foot || !foot.hasAttribute('data-iwe-foot')) { foot = h('div.iwe-home-foot', { 'data-iwe-foot': '' }); block.parentElement.insertBefore(foot, block.nextSibling); }
    if (foot.querySelector(':scope > .iwe-pager')) return;
    const key = kind + (isSub ? ':sub' : ':trending');
    sectionPager({
      block,
      listOf: () => listOfBlock(block),
      mount: (bar) => { foot.classList.remove('empty'); foot.classList.add('pg'); foot.replaceChildren(bar); },
      request: () => {
        const u = new URL('/' + kind, location.origin);
        const base = seen[key];
        if (base) for (const [k, v] of base.searchParams) u.searchParams.set(k, v);
        else { u.searchParams.set('rating', 'general'); u.searchParams.set('limit', '12'); if (isSub) u.searchParams.set('subscribed', 'true'); else u.searchParams.set('sort', 'trending'); }
        return u;
      },
    });
  }

  site.register('homeSections', {
    match: (path) => path === '/',
    css: `
/* 标题行：标题在左，按钮在右（窄屏也保持同一行，按钮不换行） */
.iwe-home-h{display:flex!important;align-items:center;justify-content:space-between;gap:12px;margin-top:20px!important;margin-bottom:12px!important}
.iwe-home-slot{flex:none;display:flex;align-items:center}
/* 标题超链接：用站点链接色 var(--primary)（浅色青绿、深色蓝，跟站点自己的链接一致），悬停下划线并滑出箭头 */
.iwe-home-h a.iwe-home-hl{display:inline-flex;align-items:center;gap:8px;color:var(--primary,#1abc9c)!important;text-decoration:none!important;min-width:0}
.iwe-home-h a.iwe-home-hl svg{flex:none;opacity:0;transform:translateX(-6px);transition:opacity .15s,transform .2s}
.iwe-home-h a.iwe-home-hl:hover{text-decoration:underline!important;text-underline-offset:4px;text-decoration-thickness:2px}
.iwe-home-h a.iwe-home-hl:hover svg,.iwe-home-h a.iwe-home-hl:focus-visible svg{opacity:1;transform:none}
.iwe-home-h a.iwe-home-hl:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:3px;border-radius:4px}
@media (hover:none){.iwe-home-h a.iwe-home-hl svg{display:none}}
/* 图标按钮：站点 ghost 按钮样式（1px 主色边框 + 主色字，悬停实心 + 白字）；主色用站点变量 var(--primary)，浅色青绿、深色蓝（用户 2026-11-24 要求跟暗色） */
.iwe-home-btns{display:flex;align-items:center;gap:8px}
.iwe-home-btns .iwe-home-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:32px;padding:0 12px;border:1px solid var(--primary,#1abc9c);border-radius:5px;background:transparent;color:var(--primary,#1abc9c)!important;font-size:13px;font-weight:500;line-height:1;font-family:inherit;text-decoration:none!important;white-space:nowrap;cursor:pointer;transition:none!important;-webkit-tap-highlight-color:transparent}
.iwe-home-btns .iwe-home-btn:hover{background:var(--primary,#1abc9c);color:#fff!important}
.iwe-home-btns .iwe-home-btn:not(:hover),.iwe-home-btns .iwe-home-btn:not(:hover) *{transition:none!important;animation:none!important}
.iwe-home-btns .iwe-home-btn:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:2px}
.iwe-home-btn svg{flex:none}
/* 分区最后一行：按钮靠右，往上贴近卡片（卡片行自带 24px 下边距） */
.iwe-home-foot{display:flex;justify-content:flex-end;margin:-8px 0 12px}
.iwe-home-foot.empty{display:none}
.iwe-home-foot.pg{display:block;margin:4px 0 12px}
.iwe-home-foot.pg .iwe-pager{margin:8px 0}
[data-iwe-home-orig]{display:none!important}
.iwe-home-busy{opacity:.55;transition:opacity .15s;pointer-events:none}
/* 去掉分区外层的灰色大容器：透明、无内边距、无阴影，卡片直接落在页面上 */
.iwe-home-flat{background:transparent!important;box-shadow:none!important;border:0!important;border-radius:0!important;padding:0!important;margin-bottom:0!important}
.iwe-home-flat>.block__content{padding:0}
.iwe-home-hide{display:none!important}
@media (pointer:coarse){.iwe-home-btns .iwe-home-btn{height:36px}}
/* 手机：标题行里的按钮只留图标（方形，好点），文字靠 aria-label / title；分区底部那一行仍带文字 */
@media (max-width:600px){
  .page-home .container-fluid>.iwe-home-h{font-size:22px;margin-top:16px!important;margin-bottom:10px!important}
  .iwe-home-slot .iwe-home-btn{width:36px;padding:0}
  .iwe-home-slot .iwe-home-btn .t{display:none}
}
@media (prefers-reduced-motion:reduce){.iwe-home-btn,.iwe-home-h a.iwe-home-hl svg{transition:none!important}}
`,
    scan() {
      const root = document.querySelector(ROOT);
      if (!root) return;

      // 站点自己的分区（订阅 / 热门视频 / 热门图片 …）：大标题后面紧跟一个 .block。
      // 标题不一定是根容器的直接子节点（订阅是单独的组件，外面多包了一层），所以在整个根容器里找；容器卡片里的标题不算
      root.querySelectorAll('.text--h2').forEach((heading) => {
        if (heading.closest('.block') || heading.hasAttribute('data-iwe-news-h')) return;
        const sib = heading.nextElementSibling;
        const block = sib && (sib.classList.contains('block') ? sib : sib.querySelector(':scope > .block'));
        if (!block) return;
        heading.classList.add('iwe-home-h');
        block.classList.add('iwe-home-flat');

        // 容器里的「更多」按钮：不属于视频 / 图片卡片的 a.button / button.button（有的是 <button>，没有 href）
        const btns = [...block.querySelectorAll('a.button,button.button')].filter((a) => !a.closest('.videoTeaser,.imageTeaser') && (a.tagName === 'BUTTON' || a.getAttribute('href')));
        ensurePager(block, !!(btns[0] && /^\/subscriptions/.test(btns[0].getAttribute('href') || '')) );
        const sig = btns.map((a) => (a.getAttribute('href') || '#') + '|' + a.textContent.trim()).join('\n');
        const foot = block.nextElementSibling;
        const footOk = foot && foot.hasAttribute('data-iwe-foot');
        if (heading.__iweHome === sig) return;
        btns.forEach((a) => {
          const row = a.closest('.row');
          // 整行只有按钮（没有卡片）就藏整行，否则只藏按钮所在的列
          (row && !row.querySelector('.videoTeaser,.imageTeaser') ? row : a.closest('[class*="col"]') || a).classList.add('iwe-home-hide');
        });
        const items = btns.map((a) => ({ label: a.textContent.trim(), href: a.getAttribute('href') || '#', orig: a }));
        // 标题指向「热门」那个去处（热门视频 / 热门图片）；只有一个去处（订阅）就指向它
        const main = items.find((it) => /sort=trending/.test(it.href)) || items[0];
        if (main) linkHeading(heading, main);
        setHeadAction(heading, items.length ? buttons(items) : null, sig);
      });

      // 公告标题（99-homenews.js 插的）：整个标题是「全部公告」的超链接，转点页脚里站点自己的公告链接；不放按钮
      const nh = root.querySelector('[data-iwe-news-h]');
      if (nh && nh.__iweHome !== 'news') {
        nh.classList.add('iwe-home-h');
        nh.__iweHome = 'news';
        linkHeading(nh, { label: nh.textContent.trim(), href: '/forum/announcements', orig: document.querySelector('a[href="/forum/announcements"]') });
      }
    },
  });
})();

// ── 99-hovermenu.js ─────────────────────────────────────────────
// 悬停即开：头像菜单不用点，鼠标移上去就展开；菜单里的「创造」再悬停，侧边弹出创造页里的那组选项。
//
// 「创造」的选项不写死：悬停时在页面里用一个看不见的同源 iframe 打开 /create，等站点自己把选项渲染出来，
// 再把每一项的链接、图标、文字读出来。官方以后增删选项（或按角色不同）都会自动跟上；读到的结果缓存起来，
// 下次悬停立刻出现，并在后台悄悄刷新。读不到（没登录、超时、站点改版）就退回下面内置的一份。
//
// 站点结构（来自站点前端源码）：
// - 头像：.dropdown > .dropdown__toggle > .header__avatar；内容 .dropdown__content，只有 .dropdown--open 才显示，
//   打开靠 React 状态（点击切换），所以这里不去碰状态，只用样式在悬停时把内容显示出来。
// - 「创造」：.dropdown__content 里 a[href="/create"]；创造页的选项由角色决定：
//   user：video image post thread poll；officer 多 page rule；admin 再多 product；每项指向 /create/<type>。
// 触屏没有悬停：整段样式只在 (hover:hover) 下生效，点击打开的老办法照旧。

(() => {
  defineStrings(
    { hmLoading: '加载中…', hmVideo: '视频', hmImage: '图片', hmPost: '帖子', hmThread: '主题', hmPoll: '投票', hmPage: '页面', hmRule: '规则', hmProduct: '商品' },
    { hmLoading: 'Loading…', hmVideo: 'Video', hmImage: 'Image', hmPost: 'Post', hmThread: 'Thread', hmPoll: 'Poll', hmPage: 'Page', hmRule: 'Rule', hmProduct: 'Product' },
    { hmLoading: '読み込み中…', hmVideo: '動画', hmImage: '画像', hmPost: '投稿', hmThread: 'スレッド', hmPoll: '投票', hmPage: 'ページ', hmRule: 'ルール', hmProduct: '商品' },
  );
  // 图标：Font Awesome Free 6 Solid（CC BY 4.0，https://fontawesome.com/license/free），与站点菜单里的实心图标同一套
  const FA = {
    video: [576, 512, 'M0 128C0 92.7 28.7 64 64 64H320c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128zM559.1 99.8c10.4 5.6 16.9 16.4 16.9 28.2V384c0 11.8-6.5 22.6-16.9 28.2s-23 5-32.9-1.6l-96-64L416 337.1V320 192 174.9l14.2-9.5 96-64c9.8-6.5 22.4-7.2 32.9-1.6z'],
    image: [576, 512, 'M160 32c-35.3 0-64 28.7-64 64V320c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H160zM396 138.7l96 144c4.9 7.4 5.4 16.8 1.2 24.6S480.9 320 472 320H328 280 200c-9.2 0-17.6-5.3-21.6-13.6s-2.9-18.2 2.9-25.4l64-80c4.6-5.7 11.4-9 18.7-9s14.2 3.3 18.7 9l17.3 21.6 56-84C360.5 132 368 128 376 128s15.5 4 20 10.7zM192 128a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zM48 120c0-13.3-10.7-24-24-24S0 106.7 0 120V344c0 75.1 60.9 136 136 136H456c13.3 0 24-10.7 24-24s-10.7-24-24-24H136c-48.6 0-88-39.4-88-88V120z'],
    post: [512, 512, 'M96 96c0-35.3 28.7-64 64-64H448c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H80c-44.2 0-80-35.8-80-80V128c0-17.7 14.3-32 32-32s32 14.3 32 32V400c0 8.8 7.2 16 16 16s16-7.2 16-16V96zm64 24v80c0 13.3 10.7 24 24 24H296c13.3 0 24-10.7 24-24V120c0-13.3-10.7-24-24-24H184c-13.3 0-24 10.7-24 24zm208-8c0 8.8 7.2 16 16 16h48c8.8 0 16-7.2 16-16s-7.2-16-16-16H384c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16h48c8.8 0 16-7.2 16-16s-7.2-16-16-16H384c-8.8 0-16 7.2-16 16zM160 304c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16s-7.2-16-16-16H176c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16s-7.2-16-16-16H176c-8.8 0-16 7.2-16 16z'],
    thread: [640, 512, 'M208 352c114.9 0 208-78.8 208-176S322.9 0 208 0S0 78.8 0 176c0 38.6 14.7 74.3 39.6 103.4c-3.5 9.4-8.7 17.7-14.2 24.7c-4.8 6.2-9.7 11-13.3 14.3c-1.8 1.6-3.3 2.9-4.3 3.7c-.5 .4-.9 .7-1.1 .8l-.2 .2 0 0 0 0C1 327.2-1.4 334.4 .8 340.9S9.1 352 16 352c21.8 0 43.8-5.6 62.1-12.5c9.2-3.5 17.8-7.4 25.3-11.4C134.1 343.3 169.8 352 208 352zM448 176c0 112.3-99.1 196.9-216.5 207C255.8 457.4 336.4 512 432 512c38.2 0 73.9-8.7 104.7-23.9c7.5 4 16 7.9 25.2 11.4c18.3 6.9 40.3 12.5 62.1 12.5c6.9 0 13.1-4.5 15.2-11.1c2.1-6.6-.2-13.8-5.8-17.9l0 0 0 0-.2-.2c-.2-.2-.6-.4-1.1-.8c-1-.8-2.5-2-4.3-3.7c-3.6-3.3-8.5-8.1-13.3-14.3c-5.5-7-10.7-15.4-14.2-24.7c24.9-29 39.6-64.7 39.6-103.4c0-92.8-84.9-168.9-192.6-175.5c.4 5.1 .6 10.3 .6 15.5z'],
    poll: [448, 512, 'M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zm64 192c17.7 0 32 14.3 32 32v96c0 17.7-14.3 32-32 32s-32-14.3-32-32V256c0-17.7 14.3-32 32-32zm64-64c0-17.7 14.3-32 32-32s32 14.3 32 32V352c0 17.7-14.3 32-32 32s-32-14.3-32-32V160zM320 288c17.7 0 32 14.3 32 32v32c0 17.7-14.3 32-32 32s-32-14.3-32-32V320c0-17.7 14.3-32 32-32z'],
    page: [384, 512, 'M0 64C0 28.7 28.7 0 64 0H224V128c0 17.7 14.3 32 32 32H384V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V64zm384 64H256V0L384 128z'],
    rule: [512, 512, 'M318.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-120 120c-12.5 12.5-12.5 32.8 0 45.3l16 16c12.5 12.5 32.8 12.5 45.3 0l4-4L325.4 293.4l-4 4c-12.5 12.5-12.5 32.8 0 45.3l16 16c12.5 12.5 32.8 12.5 45.3 0l120-120c12.5-12.5 12.5-32.8 0-45.3l-16-16c-12.5-12.5-32.8-12.5-45.3 0l-4 4L330.6 74.6l4-4c12.5-12.5 12.5-32.8 0-45.3l-16-16zm-152 288c-12.5-12.5-32.8-12.5-45.3 0l-112 112c-12.5 12.5-12.5 32.8 0 45.3l48 48c12.5 12.5 32.8 12.5 45.3 0l112-112c12.5-12.5 12.5-32.8 0-45.3l-1.4-1.4L272 285.3 226.7 240 168 298.7l-1.4-1.4z'],
    product: [448, 512, 'M160 112c0-35.3 28.7-64 64-64s64 28.7 64 64v48H160V112zm-48 48H48c-26.5 0-48 21.5-48 48V416c0 53 43 96 96 96H352c53 0 96-43 96-96V208c0-26.5-21.5-48-48-48H336V112C336 50.1 285.9 0 224 0S112 50.1 112 112v48zm24 48a24 24 0 1 1 0 48 24 24 0 1 1 0-48zm152 24a24 24 0 1 1 48 0 24 24 0 1 1 -48 0z'],
  };
  // 内置兜底：与创造页按角色给出的选项一致（user / officer / admin 逐级增加）
  const FALLBACK = {
    user: ['video', 'image', 'post', 'thread', 'poll'],
    officer: ['video', 'image', 'post', 'thread', 'poll', 'page', 'rule'],
    admin: ['video', 'image', 'post', 'thread', 'poll', 'page', 'rule', 'product'],
  };
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const svgOf = (name) => {
    const [w, hh, d] = FA[name];
    return `<svg viewBox="0 0 ${w} ${hh}" fill="currentColor" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  };
  function fallbackItems() {
    const role = (env.user && env.user.role) || 'user';
    return (FALLBACK[role] || FALLBACK.user).map((type) => ({ href: '/create/' + type, label: t('hm' + cap(type)), icon: svgOf(type) }));
  }

  // ── 读取站点自己的创造页 ─────────────────────────────────────────
  const TTL = 6 * 3600 * 1000; // 缓存超过 6 小时才在后台重读
  const cacheKey = () => 'hmCreate:' + (localStorage.getItem('locale') || '');
  const FETCH_TIMEOUT = 20000;
  /** 在看不见的 iframe 里打开 /create，读出 [{href,label,icon}]；读不到就 reject。 */
  function readLive() {
    return new Promise((resolve, reject) => {
      const f = h('iframe', { src: '/create', tabindex: '-1', 'aria-hidden': 'true', title: '' });
      f.style.cssText = 'position:fixed;left:-9999px;top:0;width:1280px;height:800px;border:0;opacity:0;pointer-events:none';
      let done = false, timer = 0, poll = 0;
      const finish = (err, val) => {
        if (done) return; done = true; clearTimeout(timer); clearInterval(poll); f.remove();
        err ? reject(err) : resolve(val);
      };
      const read = () => {
        let doc; try { doc = f.contentDocument; } catch { return; }
        if (!doc) return;
        const links = [...doc.querySelectorAll('.page-create__selectType a[href^="/create/"]')];
        if (!links.length) return;
        const items = links.map((a) => {
          const svg = a.querySelector('svg');
          return { href: a.getAttribute('href'), label: (a.textContent || '').trim(), icon: svg ? svg.outerHTML : '' };
        }).filter((x) => x.href && x.label);
        if (items.length) finish(null, items);
      };
      timer = setTimeout(() => finish(new Error('timeout')), FETCH_TIMEOUT);
      poll = setInterval(read, 250);
      // 被拦下的 iframe 也会触发 load，但里面是浏览器的错误页（跨源，读不到 contentDocument）：立刻退回内置选项，
      // 不干等 20 秒。iwara.ai 的响应头是 frame-ancestors https://*.iwara.tv，连自己嵌自己都被拦。
      f.addEventListener('load', () => {
        let doc = null; try { doc = f.contentDocument; } catch { /* 跨源 */ }
        if (!doc || !String(doc.URL || '').startsWith(location.origin)) finish(new Error('blocked'));
      });
      document.body.append(f);
    });
  }

  // ── 状态：所有已建出的弹层共用一份 ────────────────────────────────
  let status = 'idle', items = null, inflight = null;
  const flies = new Set();
  function renderFly(fly) {
    if (status === 'loading' || !items) {
      fly.replaceChildren(h('li.iwe-fly-loading', h('span.iwe-spin'), h('span', t('hmLoading'))));
      return;
    }
    fly.replaceChildren(...items.map((it) => {
      const icon = h('span.icon.ml-3');
      icon.innerHTML = it.icon || '';
      const a = h('a.userDropdownContent__link', { href: it.href }, icon, h('span.text.iwe-fly-label', it.label)) /* 站点菜单项是「图标在前、文字在后」，行内反向排列后图标在右 */;
      a.addEventListener('click', (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault(); // 站点是单页应用：走它自己的路由，不整页刷新
        history.pushState({}, '', it.href);
        dispatchEvent(new PopStateEvent('popstate'));
        scrollTo(0, 0);
      });
      return h('li', a);
    }));
  }
  const renderAll = () => { for (const f of flies) { if (f.isConnected) renderFly(f); else flies.delete(f); } placeHovered(); }; // 选项数量变了，高度也变，在场的弹层重新定位

  /** 悬停时调用：有缓存立刻用，过期则后台刷新；没有缓存就显示「加载中」并去读。 */
  function ensureLoaded() {
    if (inflight || status === 'ready') return;
    const cached = store.get(cacheKey(), null);
    if (cached && Array.isArray(cached.items) && cached.items.length) {
      items = cached.items; status = 'ready'; renderAll();
      if (Date.now() - (cached.at || 0) > TTL) refresh();
      return;
    }
    status = 'loading'; renderAll();
    refresh();
  }
  function refresh() {
    if (inflight) return inflight;
    inflight = readLive().then((list) => {
      items = list; status = 'ready';
      store.set(cacheKey(), { at: Date.now(), items: list });
    }, () => {
      // 读不到：有旧数据就继续用旧的，没有就用内置的（不写缓存，下次悬停再试）
      if (!items) items = fallbackItems();
      status = 'ready';
    }).finally(() => { inflight = null; renderAll(); });
    return inflight;
  }

  /** 弹层用 fixed 定位（不被菜单的滚动容器裁掉）：贴在「创造」行的左边，顶端对齐该行，窗口矮时上移，保证整个都在可视区内 */
  function place(li) {
    const fly = li.querySelector(':scope > .iwe-create-fly');
    if (!fly) return;
    const r = li.getBoundingClientRect();
    const vh = innerHeight;
    fly.style.display = 'block'; fly.style.visibility = 'hidden';
    const ph = Math.min(fly.offsetHeight, vh - 16);
    fly.style.display = ''; fly.style.visibility = '';
    fly.style.top = Math.max(8, Math.min(r.top, vh - 8 - ph)) + 'px';
    fly.style.right = (document.documentElement.clientWidth - r.left) + 'px';
  }
  const placeHovered = () => { for (const li of document.querySelectorAll('li.iwe-has-fly:hover')) place(li); };
  addEventListener('resize', placeHovered);

  function buildFly() {
    const fly = h('ul.iwe-create-fly');
    flies.add(fly);
    renderFly(fly);
    return fly;
  }

  // ── 顶栏「创造」按钮：悬停弹出同一组选项，点击仍是进入创造页 ───────────────────
  // 弹层是 body 下的固定定位元素（不动站点的节点）；按钮和弹层之间用一个短延迟衔接，鼠标从按钮移进弹层不会断。
  function bindHeaderCreate(a) {
    // 外壳直接用站点头像菜单同一个 class（dropdown__content）：背景、圆角、行内边距、悬停底色、字号都由站点样式给，和头像菜单一致
    const list = h('ul');
    const pop = h('div.dropdown__content.iwe-create-pop', list);
    pop.__a = a; pop.__list = list;
    flies.add(list); renderFly(list);
    document.body.append(pop);
    let timer = 0;
    const fine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
    const show = () => {
      if (!fine()) return;
      clearTimeout(timer);
      ensureLoaded();
      const r = a.getBoundingClientRect();
      const w = Math.max(168, pop.offsetWidth || 168);
      pop.style.top = Math.round(r.bottom) + 'px';
      pop.style.left = Math.round(Math.min(Math.max(8, r.left + r.width / 2 - w / 2), document.documentElement.clientWidth - w - 8)) + 'px';
      pop.style.maxHeight = (innerHeight - r.bottom - 12) + 'px';
      pop.classList.add('show');
    };
    const hide = () => { clearTimeout(timer); timer = setTimeout(() => pop.classList.remove('show'), 160); };
    a.addEventListener('mouseenter', show);
    a.addEventListener('mouseleave', hide);
    pop.addEventListener('mouseenter', () => clearTimeout(timer));
    pop.addEventListener('mouseleave', hide);
    pop.addEventListener('click', () => { clearTimeout(timer); pop.classList.remove('show'); }); // 选了一项：立刻收起
    a.addEventListener('click', () => { clearTimeout(timer); pop.classList.remove('show'); }); // 点按钮本身进创造页：同样收起
    addEventListener('scroll', () => pop.classList.remove('show'), { passive: true });
  }

  site.register('hoverMenus', {
    css: `
/* 「创造」的选项列表（所有设备共用的外观）：文字靠左、图标靠右，与上一级菜单的行一致 */
.iwe-create-fly{margin:0;padding:0;list-style:none}
/* 菜单图标槽定宽居中：站点图标 div 固定 16px，但 svg 宽度各异（14~20px）会溢出，右对齐后各图标中心线参差；统一成 24px 槽 + 居中 */
.dropdown__content .userDropdownContent__link .icon{box-sizing:border-box;flex:none;width:24px;min-width:24px;margin-left:12px;display:inline-flex;align-items:center;justify-content:center}
.dropdown__content .userDropdownContent__link .icon svg{width:auto;height:1em;max-width:100%;overflow:visible}
/* 行的版式（图标在右、文字撑开）、内边距、悬停底色都沿用站点头像菜单的 .dropdown__content ul li a / .userDropdownContent__link；这里只管图标大小和加载行 */
.iwe-create-fly .icon,.iwe-create-pop .icon{display:inline-flex;align-items:center}
.iwe-create-fly .icon svg,.iwe-create-pop .icon svg{height:1em;width:auto}
.iwe-fly-loading{display:flex;align-items:center;gap:10px;padding:12px 16px;color:var(--text);opacity:.75;white-space:nowrap}
.iwe-spin{flex:none;width:16px;height:16px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:iwe-spin .7s linear infinite}
/* 顶栏「创造」按钮悬停时的下拉：出现（淡入 + 下移回位）和消失（淡出 + 上移）都带动画；退出完成后才 visibility:hidden。
   外观（背景 / 圆角 / 最小宽度）来自站点的 .dropdown__content，这里只改定位、显隐和滚动 */
.dropdown__content.iwe-create-pop{display:block;position:fixed;z-index:10000;top:64px;left:0;overscroll-behavior:contain;overflow-y:auto;scrollbar-width:thin;opacity:0;transform:translateY(-6px);visibility:hidden;pointer-events:none;transition:opacity .14s ease-in,transform .16s ease-in,visibility 0s linear .16s}
.dropdown__content.iwe-create-pop.show{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .16s ease-out,transform .24s cubic-bezier(.2,.9,.3,1.15),visibility 0s}
/* 手机 / 触屏 / 没有悬停的设备：点「创造」就在原地展开选项（带高度过渡），再点收起，不跳页面 */
.header .dropdown__content li.iwe-has-fly > .iwe-create-fly{display:block;position:static;overflow:hidden;max-height:0;opacity:0;background:rgba(128,128,128,.12);transition:max-height .22s ease,opacity .18s ease}
.header .dropdown__content li.iwe-has-fly.iwe-fly-open > .iwe-create-fly{max-height:min(60vh,480px);opacity:1;overflow-y:auto}
@media (hover:hover) and (pointer:fine){
  /* 头像菜单：悬停显示，位置与站点点击打开时一致（top:130%）。头像与菜单之间的空隙用 ::after 垫起来，鼠标穿过不会断；
     窗口矮时菜单自己可以上下滑（高度不超过窗口）；侧边弹层用 fixed 定位，不会被这个滚动容器裁掉 */
  .header .dropdown:has(.header__avatar):hover > .dropdown__content{display:block;top:130%;right:0;max-height:calc(100vh - 100px);max-height:calc(100dvh - 100px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
  .header .dropdown:has(.header__avatar):hover::after{content:'';position:absolute;top:100%;right:0;width:220px;height:calc(30% + 6px)}
  .header .dropdown:has(.header__avatar) > .dropdown__content ul{border-radius:5px}
  .header .dropdown:has(.header__avatar) > .dropdown__content ul li:first-child a{border-radius:5px 5px 0 0}
  .header .dropdown:has(.header__avatar) > .dropdown__content ul li:last-child a{border-radius:0 0 5px 5px}
  /* 电脑：「创造」悬停（或点击）时，选项向左侧弹出，顶端对齐这一行，和菜单之间不留缝 */
  .header .dropdown__content li.iwe-has-fly{position:relative}
  .header .dropdown__content li.iwe-has-fly > .iwe-create-fly{display:none;position:fixed;top:8px;right:0;max-height:calc(100vh - 16px);opacity:1;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;min-width:200px;background:var(--body-darker);border-radius:5px;z-index:10000;transition:none}
  .header .dropdown__content li.iwe-has-fly:hover > .iwe-create-fly{display:block;animation:iwe-fly-in .14s ease-out}
  .iwe-create-fly li:first-child a{border-radius:5px 5px 0 0}
  .iwe-create-fly li:last-child a{border-radius:0 0 5px 5px}
}
/* 触屏：头像菜单点开后是贴底的圆角面板（与侧栏的底部面板同款），不再挂在头像下面的小下拉；
   背后的压暗用超大 box-shadow 画，不是真元素——点暗处仍算「菜单之外」，站点自己的点外面关闭照常生效 */
@media not all and (hover:hover) and (pointer:fine){
  .header .dropdown:has(.header__avatar) > .dropdown__content{position:fixed;left:8px;right:8px;top:auto;bottom:calc(8px + env(safe-area-inset-bottom));width:auto;min-width:0;max-height:78dvh;overflow-y:auto;overscroll-behavior:contain;border-radius:14px;z-index:10040;box-shadow:0 0 0 100vmax rgba(0,0,0,.35),0 8px 40px rgba(0,0,0,.25)}
  .header .dropdown--open:has(.header__avatar) > .dropdown__content{animation:iwe-sheet-up .28s cubic-bezier(.22,1,.36,1)}
  .header .dropdown:has(.header__avatar) > .dropdown__content .userDropdownContent__link{min-height:44px}
  .header .dropdown:has(.header__avatar) > .dropdown__content ul{border-radius:0}
}
@keyframes iwe-sheet-up{from{opacity:0;transform:translateY(24px)}}
@keyframes iwe-spin{to{transform:rotate(360deg)}}
@keyframes iwe-fly-in{from{opacity:0;transform:translateX(6px)}}
@media (prefers-reduced-motion:reduce){.iwe-spin{animation-duration:2s}.iwe-create-fly{animation:none!important;transition:none!important}.iwe-create-pop,.iwe-create-pop.show{transform:none!important;transition:opacity .12s linear,visibility 0s linear .12s}.iwe-create-pop.show{transition:opacity .12s linear,visibility 0s}}
`,
    scan() {
      for (const pop of document.querySelectorAll('.iwe-create-pop')) if (!pop.__a.isConnected) { flies.delete(pop.__list); pop.remove(); } // 站点把按钮重渲染成新节点：旧的弹层清掉
      for (const a of document.querySelectorAll('.header a.header__link[href="/create"]')) {
        if (a.dataset.iweCreatePop) continue;
        a.dataset.iweCreatePop = '1';
        bindHeaderCreate(a);
      }
      for (const dd of document.querySelectorAll('.header .dropdown')) {
        if (dd.dataset.iweHover || !dd.querySelector('.header__avatar')) continue;
        dd.dataset.iweHover = '1';
        dd.addEventListener('mouseenter', ensureLoaded); // 鼠标一到头像就开始读，走到「创造」时多半已经好了
      }
      for (const a of document.querySelectorAll('.header .dropdown__content a[href="/create"]')) {
        const li = a.closest('li');
        if (!li || li.dataset.iweFly) continue;
        li.dataset.iweFly = '1';
        li.classList.add('iwe-has-fly');
        li.append(buildFly());
        li.addEventListener('mouseenter', () => { ensureLoaded(); place(li); });
        // 点「创造」不再跳转：电脑上选项已随悬停弹出（点击只是确保读取），手机 / 触屏上点一下展开、再点收起
        a.addEventListener('click', (e) => {
          if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return; // 中键 / 修饰键仍按老办法在新标签打开
          e.preventDefault(); e.stopPropagation(); // 站点的 Link 在冒泡到根节点后才处理，这里先拦下
          ensureLoaded();
          if (matchMedia('(hover:hover) and (pointer:fine)').matches) place(li);
          else li.classList.toggle('iwe-fly-open');
        }, true);
        const content = li.closest('.dropdown__content');
        if (content && !content.dataset.iweScroll) { content.dataset.iweScroll = '1'; content.addEventListener('scroll', placeHovered, { passive: true }); }
      }
    },
  });
})();

// ── 99-imageviewer.js ───────────────────────────────────────────
// 图片详情页（/image/xxx）的大图浏览：照 LoveIwara 应用的图库查看器做。
// 点站点轮播里的图（或右上角「展开」）→ 黑底全屏查看器：
//   · 翻页：左右边缘点击（宽 >600 取 20%，否则 25%；首张 / 末张不循环）、左右滑动、← → PageUp PageDown Home End、滚轮；
//   · 缩放：Ctrl+滚轮 / 触控板捏合（含 Safari 的 gesture 事件）/ 双指 / 双击 / ↑ ↓ 0 键；放大后拖动或触控板双指滑动平移，缩放牌（右下）点一下复位；
//   · 下拉 / 上滑关闭（没放大时）：位移 >160px 或速度 >900px/s 关闭，否则 180ms 弹回；背景随位移淡出、画面缩到 0.88；
//   · 点中部切换界面显隐，4 秒后自动收起；底部缩略图条（当前图居中，点哪张跳哪张）；
//   · 加载中显示进度（图片：已下 / 总大小；视频：已缓冲百分比），垫一张模糊小图，25 秒没数据报失败；
//   · 前后各 3 张预加载（当前这张出图后再发）；标清（large）/ 原画（original）可切；加载失败有重试 / 新标签打开 / 复制链接。
// 画质：顶栏「标清 | 原画」两段开关（或按 Q），选择记在本机，下次打开沿用。
// 视频（webm / mp4）：带控制条自动播放、循环，音量与静音记住；Space 播放/暂停，J/L 快退/快进 10 秒，M 静音；动图 webp / gif 浏览器自己会动。
// 鼠标：单击图片放大 / 还原，单击图外的黑边关闭；触屏照应用（边缘点击翻页、中部切换界面、双击缩放）。
// 图片列表来自站点自己请求的 /image/{id} 响应（旁听），没听到就调接口。可在设置里单独关掉（功能名 imageViewer）。

// 给别的功能复用（作者页的横幅 / 头像）：iweImageViewer.openUrls([{ url, thumb? }], 起始下标)，直接按地址看图（没有标清 / 原画之分）
let iweImageViewer = null;

(() => {
  defineStrings(
    { ivClose: '关闭', ivStd: '标清', ivOrig: '原画', ivQuality: '切换画质', ivOpen: '新标签打开原图', ivRetry: '重试', ivCopy: '复制链接', ivFail: '图片加载失败', ivReset: '还原缩放' },
    { ivClose: 'Close', ivStd: 'Std', ivOrig: 'Orig', ivQuality: 'Switch quality', ivOpen: 'Open original', ivRetry: 'Retry', ivCopy: 'Copy link', ivFail: 'Failed to load image', ivReset: 'Reset zoom' },
    { ivClose: '閉じる', ivStd: '標準', ivOrig: '原画', ivQuality: '画質を切り替え', ivOpen: '元の画像を開く', ivRetry: '再試行', ivCopy: 'リンクをコピー', ivFail: '画像を読み込めませんでした', ivReset: '拡大率をリセット' },
  );

  const IMG = 'https://i.iwara.tv/image';
  const MAX = 6, MIN = 0.5, PRELOAD = 3, HIDE_MS = 4000, STALL_MS = 25000; // STALL_MS：这么久一个字节都没来就当失败，给重试
  const cache = new Map(); // imageId → files[]
  siteData.onApi((url, json) => {
    const m = /\/image\/([A-Za-z0-9]+)(?:\?|$)/.exec(url);
    if (m && json && Array.isArray(json.files)) cache.set(m[1], json.files);
  });

  const pageId = () => { const m = /^\/image\/([A-Za-z0-9]+)/.exec(location.pathname); return m && m[1]; };
  const svg = (d, s = 22) => { const tpl = document.createElement('template'); tpl.innerHTML = `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`; return tpl.content.firstChild; };
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 文件 → 地址。gif 没有 large，回落原图；large 的扩展名站点统一是 .jpg
  // 视频（webm / mp4）：i.iwara.tv 对「路径以视频后缀结尾」的请求回 Cloudflare 挑战页，要走 files.iwara.tv；
  // image/large 对视频回的是静态封面 JPEG（不是片源），所以视频只有原文件可播，封面用 large + .jpg。
  // gif 没有 large；webp 可能是动图，large 可能被转成静图——一律取原文件，保证会动。
  const FILES = 'https://files.iwara.tv/image';
  const isVideo = (f) => /^video\//.test(f.mime || '') || f.type === 'video';
  // f.direct：直接给的地址（作者页横幅 / 头像等，不是图库文件），原样显示
  const hasLarge = (f) => !f.direct && !isVideo(f) && f.mime !== 'image/gif' && f.mime !== 'image/webp';
  const posterOf = (f) => f.thumb || f.direct || `${IMG}/large/${f.id}/${f.id}.jpg`;
  const urlOf = (f, q) => {
    if (f.direct) return f.direct;
    if (isVideo(f)) return `${FILES}/original/${f.id}/${f.name}`;
    return q === 'original' || !hasLarge(f) ? `${IMG}/original/${f.id}/${f.name}` : posterOf(f);
  };
  const store_v = () => store.get('ivVideo', { volume: 1, muted: false });

  let st = null; // 打开时的全部状态，关闭即丢

  async function filesFor(id) {
    if (cache.has(id)) return cache.get(id);
    const r = await api.call(`/image/${id}`, { auth: 'auto' });
    const files = (r && r.files) || [];
    cache.set(id, files);
    return files;
  }

  // ── 界面显隐（4 秒自动收起）──
  function showChrome() { if (!st) return; st.box.classList.remove('hide'); clearTimeout(st.hideT); st.hideT = setTimeout(() => st && st.box.classList.add('hide'), HIDE_MS); }
  function toggleChrome() { if (!st) return; if (st.box.classList.contains('hide')) showChrome(); else { clearTimeout(st.hideT); st.box.classList.add('hide'); } }
  const postponeHide = () => { if (st && !st.box.classList.contains('hide')) showChrome(); };

  // ── 缩放 / 位移 ──
  // 画面实际占的大小（图片是 object-fit:contain，元素框比画面大）：按原始尺寸算，拿不到再退回元素框
  function contentSize() {
    const s = st, vw = s.stage.clientWidth, vh = s.stage.clientHeight;
    const nw = s.isVid ? s.vid.videoWidth : s.img.naturalWidth, nh = s.isVid ? s.vid.videoHeight : s.img.naturalHeight;
    if (!nw || !nh) return [s.img.offsetWidth || vw, s.img.offsetHeight || vh];
    const fit = Math.min(vw / nw, vh / nh);
    return [nw * fit, nh * fit];
  }
  function clamp() {
    const s = st, vw = s.stage.clientWidth, vh = s.stage.clientHeight;
    const [cw, ch] = contentSize();
    const w = cw * s.scale, h2 = ch * s.scale;
    const mx = Math.max(0, (w - vw) / 2), my = Math.max(0, (h2 - vh) / 2);
    s.tx = Math.min(mx, Math.max(-mx, s.tx)); s.ty = Math.min(my, Math.max(-my, s.ty));
  }
  function apply(animate) {
    const s = st; if (!s) return;
    clamp();
    s.zoom.style.transition = animate && !reduced() ? 'transform .22s cubic-bezier(.22,1,.36,1)' : 'none';
    s.zoom.style.transform = `translate(${s.tx}px,${s.ty + s.pullY}px) scale(${s.scale * s.pullS})`;
    s.stage.classList.toggle('zoomed', s.scale > 1.01);
    const show = Math.abs(s.scale - 1) > 0.02;
    s.chip.hidden = !show;
    if (show) s.chipTxt.textContent = s.scale.toFixed(1) + '×';
  }
  const rel = (e) => { const r = st.stage.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };
  function zoomAt(ns, cx, cy, animate) {
    const s = st;
    ns = Math.min(MAX, Math.max(MIN, ns));
    const k = ns / s.scale;
    s.tx = cx - (cx - s.tx) * k; s.ty = cy - (cy - s.ty) * k; s.scale = ns;
    if (Math.abs(s.scale - 1) < 0.001) { s.scale = 1; s.tx = s.ty = 0; }
    apply(animate);
  }
  function resetZoom(animate) { if (!st) return; st.scale = 1; st.tx = st.ty = 0; apply(animate); }

  // ── 翻页 ──
  function go(i, anim = true) {
    const s = st; if (!s) return;
    if (i < 0 || i >= s.files.length || i === s.idx) return;
    s.idx = i;
    paint(anim);
  }
  function paint(anim = false) {
    const s = st, f = s.files[s.idx];
    s.scale = 1; s.tx = s.ty = 0; s.pullY = 0; s.pullS = 1;
    apply(false);
    s.err.hidden = true; s.spin.hidden = false; s.pct.textContent = ''; s.ph.hidden = true;
    if (s.abort) { s.abort.abort(); s.abort = null; }
    s.img.classList.remove('in');
    const url = urlOf(f, s.q) + (s.retry ? (urlOf(f, s.q).includes('?') ? '&' : '?') + 'r=' + s.retry : '');
    s.cur = url;
    const fail = () => { if (st && st.cur === url) { s.spin.hidden = true; s.pct.textContent = ''; s.err.hidden = false; s.errUrl.textContent = urlOf(f, s.q); } };
    // 视频页：用 <video>（带原生控制条、自动播放、循环）；其余用 <img>（动图 webp / gif 浏览器自己会动）
    s.vid.pause(); s.vid.removeAttribute('src'); s.vid.load();
    s.isVid = isVideo(f);
    s.img.hidden = s.isVid; s.vid.hidden = !s.isVid;
    s.stage.classList.toggle('video', s.isVid);
    if (s.isVid) {
      const v = store_v();
      s.vid.volume = Math.min(1, Math.max(0, v.volume)); s.vid.muted = !!v.muted; // 音量 / 静音记住，下次接着用
      s.vid.poster = posterOf(f);
      s.vid.onloadeddata = () => { if (st && st.cur === url) { s.spin.hidden = true; s.pct.textContent = ''; schedulePreload(); } };
      // 视频（webm / mp4）首帧前显示已缓冲多少；拿不到时长就只转圈
      s.vid.onprogress = () => {
        if (!st || st.cur !== url || s.spin.hidden) return;
        const v = s.vid, b = v.buffered, d = v.duration;
        if (b.length && d && isFinite(d)) s.pct.textContent = `${Math.min(100, Math.floor(b.end(b.length - 1) * 100 / d))}%`;
      };
      s.vid.onerror = fail;
      s.vid.src = url;
      const pr = s.vid.play(); if (pr && pr.catch) pr.catch(() => { /* 被自动播放策略拦了：控制条上手动点播放 */ });
    } else {
      s.img.onload = () => { if (st && st.cur === url) { s.spin.hidden = true; s.pct.textContent = ''; s.ph.hidden = true; s.img.classList.add('in'); schedulePreload(); } };
      s.img.onerror = fail;
      // 等待期间：先摆一张已经有的小图当底（站点页上那张 large），再用流式下载显示进度；
      // 下载本身失败（跨域 / 被拦）就退回直接给 <img> 地址
      const poster = f.direct ? '' : posterOf(f);
      s.ph.hidden = !poster || poster === urlOf(f, s.q);
      if (!s.ph.hidden) s.ph.src = poster;
      streamImage(s, url, fail);
    }
    s.count.textContent = `${s.idx + 1}/${s.files.length}`;
    s.prev.hidden = s.idx === 0; s.next.hidden = s.idx === s.files.length - 1;
    s.strip.querySelectorAll('.iwe-iv-th').forEach((el, i) => el.classList.toggle('on', i === s.idx));
    centerThumb(anim);
    postponeHide();
    // 预加载等当前这张出图后再发：手机慢网下前后 6 张同时下，正在看的这张反而最慢
    clearTimeout(s.preT);
  }
  // 流式下载：显示 已下载 / 总大小，卡住 STALL_MS 就报失败；拿到整张再交给 <img>
  function streamImage(s, url, fail) {
    const ctl = new AbortController(); s.abort = ctl;
    let stalled = false, stall;
    const bump = () => { clearTimeout(stall); stall = setTimeout(() => { stalled = true; ctl.abort(); }, STALL_MS); };
    const mb = (n) => (n / 1048576).toFixed(1);
    bump();
    fetch(url, { signal: ctl.signal }).then(async (r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const total = +r.headers.get('content-length') || 0;
      const rd = r.body.getReader();
      let got = 0;
      for (;;) {
        const { done, value } = await rd.read();
        if (done) break;
        got += value.length; bump();
        if (st === s && s.cur === url) s.pct.textContent = total ? `${Math.floor(got * 100 / total)}%  ${mb(got)} / ${mb(total)} MB` : `${mb(got)} MB`;
      }
      clearTimeout(stall);
      if (st !== s || s.cur !== url) return;
      // ⛔ 不能用 blob: 地址：站点 CSP 是 default-src 'self' https://*.iwara.tv * data:，`*` 不含 blob:，
      // <img> 会被拦成「加载失败」（2026-11-24 踩过）。下完的字节已进 HTTP 缓存（max-age=28800），
      // 直接给原地址，实测零传输、几十毫秒出图。
      s.img.src = url;
    }).catch(() => {
      clearTimeout(stall);
      if (st !== s || s.cur !== url) return;
      if (stalled) fail(); else s.img.src = url;
    });
  }
  function schedulePreload() { const s = st; if (!s) return; clearTimeout(s.preT); s.preT = setTimeout(preload, 250); }
  function preload() {
    const s = st; if (!s) return;
    for (let d = -PRELOAD; d <= PRELOAD; d++) {
      const f = s.files[s.idx + d];
      if (!f || d === 0 || isVideo(f)) continue;
      const u = urlOf(f, s.q);
      if (s.pre.has(u)) continue;
      s.pre.add(u);
      const im = new Image(); im.onerror = () => s.pre.delete(u); im.src = u;
    }
  }
  function centerThumb(anim) {
    const s = st, el = s.strip.children[s.idx]; if (!el) return;
    const x = el.offsetLeft + el.offsetWidth / 2 - s.strip.clientWidth / 2;
    s.strip.scrollTo({ left: x, behavior: anim && !reduced() ? 'smooth' : 'auto' });
  }
  function setQuality(q) {
    const s = st; if (!s || s.q === q) return;
    s.q = q; store.set('ivQuality', q); s.pre.clear(); s.retry = 0;
    s.qBtn.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.q === q));
    s.openA.href = urlOf(s.files[s.idx], 'original');
    paint(false);
  }

  // ── 关闭（同步站点轮播的位置）──
  function close() {
    const s = st; if (!s) return;
    st = null;
    if (s.abort) s.abort.abort();
    removeEventListener('keydown', s.onKey, true);
    clearTimeout(s.hideT); clearTimeout(s.preT);
    try { s.vid.pause(); s.vid.removeAttribute('src'); s.vid.load(); } catch { /* 忽略 */ }
    unlockScroll();
    // 站点轮播停在哪张，就让它也翻到哪张：点它的上一张 / 下一张按钮补差
    const diff = s.idx - s.startIdx;
    const btn = document.querySelector(diff > 0 ? '.slideshow__next' : '.slideshow__prev');
    if (btn) for (let i = 0; i < Math.abs(diff); i++) btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
    s.box.classList.remove('open');
    setTimeout(() => s.box.remove(), reduced() ? 0 : 200);
  }

  // ── 手势 ──
  const ptrs = new Map();
  let g = null, lastTap = { t: 0, x: 0, y: 0 }, tapT = 0;
  function onDown(e) {
    if (e.button > 0 || e.target.closest('.iwe-iv-ui') || e.target === st.vid) return; // 视频本体交给原生控制条
    st.stage.setPointerCapture(e.pointerId);
    e.preventDefault();
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: Date.now() });
    const s = st;
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      const [cx, cy] = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      g = { type: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: s.scale, cx, cy, tx: s.tx, ty: s.ty };
    } else if (ptrs.size === 1) g = { type: 'pan', tx: s.tx, ty: s.ty, sx: e.clientX, sy: e.clientY, moved: false, axis: null, last: [e.clientY, Date.now()], vy: 0 };
  }
  function onMove(e) {
    const p = ptrs.get(e.pointerId), s = st;
    if (!p || !g || !s) return;
    p.x = e.clientX; p.y = e.clientY;
    if (g.type === 'pinch' && ptrs.size >= 2) {
      const [a, b] = [...ptrs.values()];
      const ns = Math.min(MAX, Math.max(MIN, g.s * (Math.hypot(a.x - b.x, a.y - b.y) / g.d)));
      const k = ns / g.s;
      const [mx, my] = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      s.scale = ns; s.tx = g.cx - (g.cx - g.tx) * k + (mx - g.cx); s.ty = g.cy - (g.cy - g.ty) * k + (my - g.cy);
      apply(false); postponeHide();
      return;
    }
    if (g.type !== 'pan') return;
    const dx = e.clientX - g.sx, dy = e.clientY - g.sy;
    if (!g.moved && Math.hypot(dx, dy) > 6) { g.moved = true; g.axis = Math.abs(dy) > Math.abs(dx) ? 'v' : 'h'; }
    if (!g.moved) return;
    if (s.scale > 1.01) { s.tx = g.tx + dx; s.ty = g.ty + dy; apply(false); return; }
    if (g.axis === 'v') { // 没放大：竖向拖 = 下拉 / 上滑关闭，只有画面和背景动，界面不动
      const now = Date.now(); g.vy = (e.clientY - g.last[0]) / Math.max(1, now - g.last[1]) * 1000; g.last = [e.clientY, now];
      const prog = Math.min(1, Math.abs(dy) / 200), ease = 1 - Math.pow(1 - prog, 3);
      s.pullY = dy; s.pullS = 1 - prog * 0.12;
      s.box.style.setProperty('--iv-bg', String(1 - ease * 0.92));
      s.box.classList.add('pulling'); clearTimeout(s.hideT); s.box.classList.add('hide');
      apply(false);
    }
  }
  function onUp(e) {
    const p = ptrs.get(e.pointerId), s = st;
    ptrs.delete(e.pointerId);
    if (!p || !g || !s) return;
    if (g.type === 'pinch') {
      if (ptrs.size === 1) { const r = [...ptrs.values()][0]; g = { type: 'pan', tx: s.tx, ty: s.ty, sx: r.x, sy: r.y, moved: true, axis: null, last: [r.y, Date.now()], vy: 0 }; } else if (!ptrs.size) g = null;
      return;
    }
    const dx = e.clientX - p.sx, dy = e.clientY - p.sy, moved = g.moved, axis = g.axis, vy = g.vy;
    g = null;
    if (s.pullY) { // 下拉关闭：位移 >160 或速度 >900px/s；否则弹回
      if (Math.abs(s.pullY) > 160 || Math.abs(vy) > 900) { s.box.style.setProperty('--iv-bg', '0.08'); close(); return; }
      s.pullY = 0; s.pullS = 1; s.box.style.setProperty('--iv-bg', '1'); s.box.classList.remove('pulling');
      apply(true); showChrome(); return;
    }
    if (!moved && Date.now() - p.t < 350) return tap(e);
    if (moved && s.scale <= 1.01 && axis === 'h' && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(s.idx + (dx < 0 ? 1 : -1));
  }
  // 点按：双击缩放；单击（等 250ms 确认不是双击）：边缘翻页 / 中部切换界面
  // 点击是否落在图片本体上（图按 contain 铺在舞台里，四周的黑边 / 阴影不算）
  function onMedia(e) {
    const s = st, el = s.isVid ? s.vid : s.img;
    const nw = s.isVid ? s.vid.videoWidth : s.img.naturalWidth, nh = s.isVid ? s.vid.videoHeight : s.img.naturalHeight;
    if (!nw || !nh) return true;
    const r = s.stage.getBoundingClientRect(), fit = Math.min(r.width / nw, r.height / nh) * s.scale;
    const cx = r.left + r.width / 2 + s.tx, cy = r.top + r.height / 2 + s.ty;
    return Math.abs(e.clientX - cx) <= nw * fit / 2 && Math.abs(e.clientY - cy) <= nh * fit / 2 && !!el;
  }
  function tap(e) {
    const s = st, now = Date.now();
    if (e.pointerType === 'mouse') { // 鼠标：点图 = 放大 / 还原（光标是放大镜）；点图外的黑边 / 阴影 = 关闭
      if (!onMedia(e)) { close(); return; }
      if (s.scale > 1.01) resetZoom(true); else { const [cx, cy] = rel(e); zoomAt(2.5, cx, cy, true); }
      return;
    }
    if (now - lastTap.t < 280 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
      lastTap = { t: 0, x: 0, y: 0 }; clearTimeout(tapT);
      if (s.scale > 1.01) resetZoom(true); else { const [cx, cy] = rel(e); zoomAt(2.5, cx, cy, true); }
      return;
    }
    lastTap = { t: now, x: e.clientX, y: e.clientY };
    clearTimeout(tapT);
    tapT = setTimeout(() => {
      if (!st) return;
      const w = innerWidth, edge = w * (w > 600 ? 0.2 : 0.25);
      if (e.clientX <= edge && st.idx > 0) go(st.idx - 1);
      else if (e.clientX >= w - edge && st.idx < st.files.length - 1) go(st.idx + 1);
      else toggleChrome();
    }, 250);
  }
  // 滚轮 / 触控板：
  //   · 捏合（Chrome / Edge / Firefox 里是带 ctrlKey 的 wheel）→ 以指尖为中心缩放；
  //   · 放大时双指滑动 → 平移画面（跟手，1:1）；
  //   · 没放大时双指滑动 / 鼠标滚轮 → 翻页，一次手势只翻一页（触控板的惯性会连发几十个事件）。
  // 一次手势 = 事件之间间隔不超过 200ms 的一串；手势里缩放 / 平移过，就不再拿它翻页（捏回 1× 时手指还在滑，不能顺手翻走）。
  const GESTURE_GAP = 200, FLIP_AT = 40;
  let gest = { last: 0, acc: 0, used: false };
  const px = (e, v) => v * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? st.stage.clientHeight : 1);
  function onWheel(e) {
    if (!st || e.target.closest('.iwe-iv-ui')) return;
    e.preventDefault();
    const now = Date.now();
    if (now - gest.last > GESTURE_GAP) gest = { last: now, acc: 0, used: false };
    gest.last = now;
    if (e.ctrlKey) {
      const [cx, cy] = rel(e);
      zoomAt(st.scale * Math.exp(-px(e, e.deltaY) * 0.012), cx, cy, false);
      gest.used = true; postponeHide(); return;
    }
    if (st.scale > 1.01 && !st.isVid) {
      st.tx -= px(e, e.deltaX); st.ty -= px(e, e.deltaY);
      apply(false);
      gest.used = true; postponeHide(); return;
    }
    if (gest.used) return;
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    gest.acc += px(e, d);
    if (Math.abs(gest.acc) < FLIP_AT) return;
    gest.used = true;
    go(st.idx + (gest.acc > 0 ? 1 : -1));
  }
  // Safari（macOS）的触控板捏合不发 ctrl+wheel，发 gesturestart / gesturechange（e.scale 是相对手势开始时的倍数）
  let gestBase = 1;
  function onGesture(e) {
    if (!st) return;
    e.preventDefault();
    if (e.type === 'gesturestart') { gestBase = st.scale; return; }
    const [cx, cy] = rel(e);
    zoomAt(gestBase * e.scale, cx, cy, false);
    gest = { last: Date.now(), acc: 0, used: true };
    postponeHide();
  }
  function onKey(e) {
    const s = st; if (!s) return;
    const k = e.key;
    if (k === 'Escape') close();
    else if (k === 'ArrowRight' || k === 'PageDown') go(s.idx + 1);
    else if (k === 'ArrowLeft' || k === 'PageUp') go(s.idx - 1);
    else if (k === 'Home') go(0);
    else if (k === 'End') go(s.files.length - 1);
    else if (k === 'ArrowUp' || k === '=' || k === '+') zoomAt(s.scale + 0.2, 0, 0, true);
    else if (k === 'ArrowDown' || k === '-' || k === '_') zoomAt(s.scale - 0.2, 0, 0, true);
    else if (k === '0') resetZoom(true);
    else if (k === ' ' && s.isVid) { s.vid.paused ? s.vid.play() : s.vid.pause(); }
    else if ((k === 'j' || k === 'J') && s.isVid) s.vid.currentTime = Math.max(0, s.vid.currentTime - 10);
    else if ((k === 'l' || k === 'L') && s.isVid) s.vid.currentTime = s.vid.currentTime + 10;
    else if ((k === 'm' || k === 'M') && s.isVid) s.vid.muted = !s.vid.muted;
    else if ((k === 'q' || k === 'Q') && s.qBtn) setQuality(s.q === 'original' ? 'large' : 'original');
    else return;
    e.preventDefault(); e.stopPropagation(); postponeHide();
  }

  // ── 构建 ──
  function thumbs(files) {
    return files.map((f, i) => {
      const ar = f.width && f.height ? f.width / f.height : 3 / 4;
      const w = Math.round(Math.min(104, Math.max(30, 58 * ar)));
      const im = h('img', { src: posterOf(f), loading: 'lazy', alt: '', draggable: 'false' });
      return h('button.iwe-iv-th', { type: 'button', style: `width:${isVideo(f) ? 103 : w}px`, onclick: () => go(i, false) }, im, isVideo(f) ? h('span.iwe-iv-play', svg('M8 5v14l11-7z', 14)) : null);
    });
  }
  function open(files, at) {
    if (st) close();
    const q = store.get('ivQuality', 'large') === 'original' ? 'original' : 'large';
    const s = st = { files, idx: -1, startIdx: at, q, scale: 1, tx: 0, ty: 0, pullY: 0, pullS: 1, retry: 0, pre: new Set(), cur: '' };
    s.img = h('img.iwe-iv-img', { draggable: 'false', alt: '' });
    s.vid = h('video.iwe-iv-vid', { controls: true, loop: true, playsinline: true, preload: 'auto', hidden: true });
    s.vid.addEventListener('volumechange', () => { if (st) store.set('ivVideo', { volume: s.vid.volume, muted: s.vid.muted }); });
    s.ph = h('img.iwe-iv-ph', { draggable: 'false', alt: '', hidden: true });
    s.zoom = h('div.iwe-iv-zoom', s.ph, s.img, s.vid);
    s.spin = h('div.iwe-iv-spin');
    s.pct = h('div.iwe-iv-pct');
    s.errUrl = h('div.iwe-iv-errurl');
    s.err = h('div.iwe-iv-err.iwe-iv-ui', { hidden: true },
      h('div.iwe-iv-errt', t('ivFail')), s.errUrl,
      h('div.iwe-iv-erra',
        h('button', { type: 'button', onclick: () => { s.retry++; paint(false); } }, t('ivRetry')),
        h('button', { type: 'button', onclick: () => { try { navigator.clipboard.writeText(urlOf(s.files[s.idx], s.q)); } catch { /* 忽略 */ } } }, t('ivCopy'))));
    s.stage = h('div.iwe-iv-stage', s.zoom, s.spin, s.pct, s.err);
    const closeBtn = h('button.iwe-iv-btn', { type: 'button', title: t('ivClose'), 'aria-label': t('ivClose'), onclick: close }, svg('M18 6L6 18M6 6l12 12'));
    s.count = h('span.iwe-iv-count');
    const anyLarge = files.some(hasLarge);
    // 画质：标清 / 原画两段开关（选择记在本机，下次打开沿用）；整本都是 gif 时两档相同，不显示
    s.qBtn = anyLarge ? h('div.iwe-iv-seg', { role: 'group', title: t('ivQuality'), 'aria-label': t('ivQuality') },
      h('button' + (q === 'large' ? '.on' : ''), { type: 'button', 'data-q': 'large', onclick: () => setQuality('large') }, t('ivStd')),
      h('button' + (q === 'original' ? '.on' : ''), { type: 'button', 'data-q': 'original', onclick: () => setQuality('original') }, t('ivOrig'))) : null;
    s.openA = h('a.iwe-iv-btn', { href: urlOf(files[Math.max(0, at)], 'original'), target: '_blank', rel: 'noopener', title: t('ivOpen'), 'aria-label': t('ivOpen') }, svg('M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5', 20));
    const top = h('div.iwe-iv-top.iwe-iv-ui', closeBtn, h('div.iwe-iv-pill', s.qBtn, s.openA, s.count));
    s.prev = h('button.iwe-iv-nav.prev.iwe-iv-ui', { type: 'button', onclick: () => go(s.idx - 1) }, svg('M15 18l-6-6 6-6', 26));
    s.next = h('button.iwe-iv-nav.next.iwe-iv-ui', { type: 'button', onclick: () => go(s.idx + 1) }, svg('M9 18l6-6-6-6', 26));
    s.chipTxt = h('span');
    s.chip = h('button.iwe-iv-chip.iwe-iv-ui', { type: 'button', hidden: true, title: t('ivReset'), 'aria-label': t('ivReset'), onclick: () => resetZoom(true) }, svg('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', 16), s.chipTxt);
    s.strip = h('div.iwe-iv-strip', thumbs(files));
    const bottom = files.length > 1 ? h('div.iwe-iv-bottom.iwe-iv-ui', s.strip) : null;
    s.box = h('div.iwe-iv', { role: 'dialog', 'aria-modal': 'true' }, s.stage, top, s.prev, s.next, s.chip, bottom);
    if (files.length < 2) { s.prev.hidden = true; s.next.hidden = true; }
    s.stage.addEventListener('dragstart', (e) => e.preventDefault());
    s.stage.addEventListener('pointerdown', onDown);
    s.stage.addEventListener('pointermove', onMove);
    s.stage.addEventListener('pointerup', onUp);
    s.stage.addEventListener('pointercancel', onUp);
    s.box.addEventListener('wheel', onWheel, { passive: false });
    for (const ev of ['gesturestart', 'gesturechange']) s.box.addEventListener(ev, onGesture, { passive: false });
    s.box.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !g) showChrome(); });
    s.onKey = onKey;
    addEventListener('keydown', onKey, true);
    document.body.append(s.box);
    lockScroll();
    s.idx = Math.min(files.length - 1, Math.max(0, at));
    paint(false);
    showChrome();
    requestAnimationFrame(() => st && st.box.classList.add('open'));
  }

  // 站点轮播当前第几张：从「1/6」进度文字读
  const startIndex = () => {
    const el = document.querySelector('.slideshow__progress');
    const m = el && /(\d+)\s*\/\s*(\d+)/.exec(el.textContent);
    return m ? Math.max(0, +m[1] - 1) : 0;
  };
  async function onClick(e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || st) return;
    const t0 = e.target.closest && e.target.closest('.slideshow__current, .slideshow__expand');
    if (!t0 || !pageId()) return;
    e.preventDefault(); e.stopPropagation();
    try {
      const all = await filesFor(pageId());
      const files = all.filter((f) => f && f.id && f.name);
      if (!files.length) return;
      // 站点进度的下标是按完整清单数的：把它映射到只含图片的列表里
      let at = startIndex();
      const cur = all[at];
      if (cur) at = Math.max(0, files.findIndex((f) => f.id === cur.id));
      open(files, at);
    } catch (err) { console.error('[iwe] imageViewer', err); }
  }

  iweImageViewer = {
    openUrls(items, at = 0) {
      const files = items.filter((it) => it && it.url).map((it, i) => ({ id: 'u' + i, direct: it.url, thumb: it.thumb, width: it.width, height: it.height }));
      if (files.length) open(files, Math.min(files.length - 1, Math.max(0, at)));
    },
    // 图库文件（接口给的 files[]）：标清 / 原画、视频文件都照图片详情页的规矩来（卡片预览弹窗在用）
    openFiles(files, at = 0) {
      if (files && files.length) open(files, Math.min(files.length - 1, Math.max(0, at)));
    },
    isOpen: () => !!st,
  };

  let bound = false;
  site.register('imageViewer', {
    match: (path) => /^\/image\//.test(path),
    css: `
.slideshow__current img,.slideshow__expand{cursor:zoom-in}
.iwe-iv{--iv-bg:1;position:fixed;inset:0;z-index:100000;color:#fff;font:500 13px/1.4 system-ui,-apple-system,sans-serif;opacity:0;transition:opacity .3s ease;user-select:none;-webkit-user-select:none}
.iwe-iv::before{content:"";position:absolute;inset:0;background:#000;opacity:var(--iv-bg);transition:opacity .18s ease}
.iwe-iv.pulling::before{transition:none}
.iwe-iv.open{opacity:1}
.iwe-iv-stage{position:absolute;inset:0;overflow:hidden;touch-action:none;display:flex;align-items:center;justify-content:center;cursor:zoom-in}
.iwe-iv-stage.zoomed{cursor:grab}.iwe-iv-stage.zoomed:active{cursor:grabbing}
.iwe-iv-zoom{display:flex;align-items:center;justify-content:center;width:100%;height:100%;will-change:transform}
.iwe-iv-img{width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .2s ease;-webkit-user-drag:none}
.iwe-iv-img.in{opacity:1}
.iwe-iv-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:blur(2px);opacity:.7;pointer-events:none}
.iwe-iv-ph[hidden]{display:none}
.iwe-iv-pct{position:absolute;left:50%;top:50%;margin-top:44px;transform:translateX(-50%);padding:3px 10px;border-radius:12px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;white-space:nowrap;pointer-events:none}
.iwe-iv-pct:empty{display:none}
.iwe-iv-vid{width:100%;height:100%;object-fit:contain;background:#000}
.iwe-iv-img[hidden],.iwe-iv-vid[hidden]{display:none}
.iwe-iv-stage.video{cursor:default}
.iwe-iv-play{position:absolute;right:4px;bottom:4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,.6);color:#fff}
.iwe-iv-spin{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:3px solid rgba(255,255,255,.25);border-top-color:#fff;animation:iwe-iv-spin .8s linear infinite;pointer-events:none}
.iwe-iv-spin[hidden],.iwe-iv-err[hidden],.iwe-iv-chip[hidden],.iwe-iv-nav[hidden]{display:none}
@keyframes iwe-iv-spin{to{transform:rotate(360deg)}}
.iwe-iv-err{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,calc(100% - 32px));padding:16px;border-radius:12px;background:rgba(229,72,77,.12);border:1px solid rgba(229,72,77,.35);text-align:center}
.iwe-iv-errt{font-weight:700;font-size:15px;margin-bottom:6px}
.iwe-iv-errurl{opacity:.6;font-size:12px;word-break:break-all;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.iwe-iv-erra{display:flex;gap:8px;justify-content:center;margin-top:12px}
.iwe-iv-erra button{height:34px;padding:0 14px;border:0;border-radius:8px;background:rgba(255,255,255,.16);color:#fff;font:inherit;cursor:pointer}
.iwe-iv-erra button:hover{background:rgba(255,255,255,.28)}
/* 界面（顶栏 / 缩略图条 / 翻页钮 / 缩放牌）：深色玻璃，4 秒无操作收起 */
.iwe-iv-ui{transition:opacity .25s ease,transform .3s cubic-bezier(.22,1,.36,1)}
.iwe-iv-top{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;padding:12px 12px 0;pointer-events:none}
.iwe-iv-top>*{pointer-events:auto}
.iwe-iv-btn,.iwe-iv-pill,.iwe-iv-nav,.iwe-iv-chip{background:rgba(24,24,24,.62);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14)}
.iwe-iv-btn{display:grid;place-items:center;width:40px;height:40px;padding:0;border-radius:50%;color:#fff;cursor:pointer;text-decoration:none}
.iwe-iv-btn:hover,.iwe-iv-nav:hover,.iwe-iv-chip:hover{background:rgba(70,70,70,.8)}
.iwe-iv-pill{display:flex;align-items:center;gap:6px;height:40px;padding:0 6px 0 6px;border-radius:999px}
.iwe-iv-pill .iwe-iv-btn{width:32px;height:32px;border:0;background:transparent}
.iwe-iv-seg{display:inline-flex;padding:2px;border-radius:999px;background:rgba(255,255,255,.14)}
.iwe-iv-seg button{height:28px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:rgba(255,255,255,.8);font:700 12.5px/1 system-ui;cursor:pointer;transition:background .2s,color .2s}
.iwe-iv-seg button.on{background:#fff;color:#000}
.iwe-iv-count{padding:0 8px;font:700 14px/1 system-ui;font-variant-numeric:tabular-nums}
.iwe-iv-nav{position:absolute;top:50%;margin-top:-24px;display:grid;place-items:center;width:48px;height:48px;padding:0;border-radius:50%;color:#fff;cursor:pointer}
.iwe-iv-nav.prev{left:16px}.iwe-iv-nav.next{right:16px}
.iwe-iv-chip{position:absolute;right:20px;bottom:98px;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 11px;border-radius:999px;color:#fff;font:700 13px/1 system-ui;cursor:pointer}
.iwe-iv-bottom{position:absolute;left:0;right:0;bottom:0;height:74px;padding:8px 0 calc(8px + env(safe-area-inset-bottom));background:linear-gradient(transparent,rgba(0,0,0,.55))}
.iwe-iv-strip{display:flex;align-items:center;gap:6px;height:100%;overflow-x:auto;scrollbar-width:none;padding:0 50%}
.iwe-iv-strip::-webkit-scrollbar{display:none}
.iwe-iv-th{flex:none;position:relative;height:58px;padding:0;border:0;border-radius:6px;background:#2a2a2a;overflow:hidden;cursor:pointer;transform:scale(.84);outline:2px solid transparent;outline-offset:-2px;transition:transform .25s cubic-bezier(.22,1,.36,1),outline-color .25s}
.iwe-iv-th.on{transform:none;outline-color:rgba(255,255,255,.95)}
.iwe-iv-th img{width:100%;height:100%;object-fit:cover;display:block}
.iwe-iv.hide .iwe-iv-top{opacity:0;transform:translateY(-16px);pointer-events:none}
.iwe-iv.hide .iwe-iv-top>*{pointer-events:none}
.iwe-iv.hide .iwe-iv-bottom{opacity:0;transform:translateY(102%);pointer-events:none}
.iwe-iv.hide .iwe-iv-nav{opacity:0;pointer-events:none}
.iwe-iv.hide .iwe-iv-chip{transform:translateY(80px)}
@media (hover:none){.iwe-iv-nav{display:none}}
@media (max-width:600px){.iwe-iv-chip{right:12px}}
@media (prefers-reduced-motion:reduce){.iwe-iv,.iwe-iv-img,.iwe-iv-ui,.iwe-iv-th{transition:none}.iwe-iv-spin{animation-duration:2s}}
`,
    scan() {
      if (!bound) { bound = true; document.addEventListener('click', onClick, true); }
    },
    leave() { if (st) close(); },
  });
})();

// ── 99-mdfield.js ───────────────────────────────────────────────
// 全站的 Markdown 输入框换成发布页那套编辑器（mdEditor，40-markdown.js）。
//
// 站点上评论、回复、发帖、编辑帖子……所有写 Markdown 的地方用的都是同一个组件 `.markdownField`：
// 一个 textarea.textField，下面一排「0/100000 字 · 预览 · 格式」。所以只接管这一个组件，全站就都换掉了。
//
// 做法：
// - 站点的 textarea 只藏不删，它仍是表单里的那个字段；编辑器改动后用原生 setter 写回去并派发 input，
//   站点（React 受控）的表单状态跟着变，提交走站点自己的逻辑，我们不代发。
// - 站点那排「字数 / 预览 / 格式」藏掉：编辑器自己显示字数，所见即所得不需要预览，「格式」换成编辑器左下角的格式说明。
// - 反过来，站点自己改 textarea（提交后清空、论坛「引用」往里塞内容、打开编辑时填原文）：轮询发现值变了就整篇换进编辑器。
// - 点提交按钮时（pointerdown / click 捕获阶段）先把编辑器防抖里的修改立刻写回，站点拿到的一定是最新内容。
// - 编辑器在影子 DOM 里，样式与工作台共用 STYLE（构造样式表，所有输入框共用一份）；@ 联想等浮层挂在页面级的浮层宿主里。
// - 键盘事件不往外冒：站点（视频页播放器等）的全局快捷键看不出焦点在我们的影子 DOM 里，会把打字当成快捷键。
// - 填空（`{名字}`）不启用：评论里的花括号就是普通文字。
// - 关掉（siteOff 里加 'mdField'）后站点原样。

(() => {
  const FEATURE = 'mdField';
  const fields = new Set(); // { box, ta, host, ed, last, timer }
  let sheet = null, layerHost = null, layerApp = null, bound = false;

  // 影子 DOM 里的样式：工作台的整套 STYLE + 这里的小改动（不铺满整页、背景透明、编辑区矮一点）
  const LITE_CSS = `
:host{display:block!important}
.app.lite{min-height:0;background:none}
.app.lite .md-doc .ProseMirror{min-height:120px;font-size:14px;padding:12px 14px 14px}
.app.lite .md-foot{margin-top:-6px}
/* 评论区的「添加评论」（99-composer.js 给 .app 加 cmp / closed）：平时收成一行，展开后底行右侧让给站点的「同意规则 + 发送」
   （那一行叠在卡片底部，宽度由 --cmp-act 传进来）；字数快到上限才显示 */
.app.lite.cmp .md-doc .ProseMirror{min-height:72px;padding:10px 14px 6px;transition:min-height .22s cubic-bezier(.23,1,.32,1)}
.app.lite.cmp .md-foot{min-height:44px;margin-top:0;padding:0 var(--cmp-act,200px) 0 12px;transition:opacity .18s ease}
.app.lite.cmp .md-foot .count:not(.near){display:none}
.app.lite.cmp.closed .md{border-radius:20px}
.app.lite.cmp.closed .md-doc .ProseMirror{min-height:0;max-height:38px;overflow:hidden;padding:8px 16px}
.app.lite.cmp.closed .md-foot{min-height:0;height:0;opacity:0;overflow:hidden;pointer-events:none}
.app.lite.cmp.cmp-sheet .md{border:0;box-shadow:none;background:none}
.app.lite.cmp.cmp-sheet .md-doc .ProseMirror{min-height:120px;max-height:40vh;overflow:auto;padding:4px 2px}
.app.lite.cmp.cmp-sheet .md-foot{padding-left:0}
@media (prefers-reduced-motion:reduce){.app.lite.cmp .md-doc .ProseMirror,.app.lite.cmp .md-foot{transition:none}}
`;
  function styleSheet() {
    if (!sheet) { sheet = new CSSStyleSheet(); sheet.replaceSync(STYLE.join('\n') + LITE_CSS); }
    return sheet;
  }
  const dark = () => document.body.classList.contains('dark');
  const shadowApp = (host) => {
    const root = host.attachShadow({ mode: 'open' });
    root.adoptedStyleSheets = [styleSheet()];
    const app = h('div.app.lite', { data: { theme: dark() ? 'dark' : 'light' } });
    root.append(app);
    return { root, app };
  };

  /** 浮层（@ 联想、格式说明、撤销提示）挂的地方。工作台开着时它自己有一层，就用它的。 */
  function ensureLayer() {
    if (ui.layer && ui.layer.isConnected) return;
    if (!layerHost || !layerHost.isConnected) {
      layerHost = h('div.iwe-mdf-layer');
      const { root, app } = shadowApp(layerHost);
      layerApp = app;
      ui.layer = h('div.layer');
      app.append(ui.layer);
      ui.root = root;
      document.body.append(layerHost);
    } else {
      ui.layer = layerApp.querySelector('.layer');
      ui.root = layerHost.shadowRoot;
    }
  }

  const setNative = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
  function writeBack(f, text) {
    if (f.ta.value === text) { f.last = text; return; }
    setNative.call(f.ta, text);
    f.last = text;
    f.ta.dispatchEvent(new Event('input', { bubbles: true }));
  }

  /** 站点给这个输入框显示的上限（「0/100000 字」那一格，或 textarea 的 maxlength）；没有返回 null，编辑器就只显示字数。 */
  function maxLenOf(box, ta) {
    if (ta.maxLength > 0) return ta.maxLength;
    const m = (box.querySelector('.markdownField__actions__length') || {}).textContent?.match(/\/\s*([\d,.\s]+)/);
    const n = m ? Number(m[1].replace(/\D/g, '')) : 0;
    return n > 0 ? n : null;
  }

  function mount(box, ta) {
    ensureLayer();
    const host = h('div.iwe-mdf');
    const { app } = shadowApp(host);
    const f = { box, ta, host, app, last: ta.value, ed: null, timer: 0 };
    f.ed = mdEditor({
      value: ta.value,
      placeholder: ta.placeholder || '',
      maxLength: maxLenOf(box, ta) || 100000,
      limit: !!maxLenOf(box, ta),
      help: true,
      slots: false,
      scrollMargin: { top: 84, bottom: 24 },
      onChange: (text) => writeBack(f, text),
    });
    app.append(f.ed.el);
    // 站点的全局快捷键（播放器的空格 / 方向键等）在 document 上听：别让打字冒出去
    for (const type of ['keydown', 'keypress', 'keyup']) host.addEventListener(type, (e) => e.stopPropagation());
    host.addEventListener('focusin', ensureLayer);
    ta.before(host);
    // 不用 class：站点（React）每次重渲染都会整串改写 className（空 / 非空切换 markdownField--empty），我们加的会被冲掉
    box.setAttribute('data-iwe-mdf', '');
    // 站点自己改了 textarea（提交后清空、引用、填原文）：整篇换进编辑器
    f.timer = setInterval(() => {
      if (!ta.isConnected || !host.isConnected) { unmount(f); return; }
      if (ta.value !== f.last) { f.last = ta.value; f.ed.set(ta.value); }
    }, 300);
    fields.add(f);
    // 站点把焦点给了这个输入框（点「回复」后自动聚焦）：交给编辑器
    if (document.activeElement === ta || ta.autofocus) f.ed.focus();
    return f;
  }
  function unmount(f) {
    clearInterval(f.timer);
    fields.delete(f);
    try { f.ed.destroy(); } catch { /* 忽略 */ }
    f.host.remove();
    if (f.box.isConnected) f.box.removeAttribute('data-iwe-mdf');
  }

  // 提交前把防抖里的修改交出去：按下提交键那一刻（早于站点的 click / submit 处理）
  function flush(e) {
    const form = e.target.closest && e.target.closest('form');
    if (!form) return;
    for (const f of fields) if (form.contains(f.box)) f.ed.commit();
  }
  function onSubmitPress(e) {
    const btn = e.target.closest && e.target.closest('button[type=submit], input[type=submit]');
    if (btn) flush(e);
  }

  site.register(FEATURE, {
    css: `
[data-iwe-mdf]>textarea.textField,[data-iwe-mdf]>.markdownField__actions{display:none!important}
.iwe-mdf{display:block;width:100%}
.iwe-mdf-layer{position:fixed;inset:0;width:0;height:0;z-index:2147483000}
`,
    scan(ctx) {
      if (!bound) {
        bound = true;
        document.addEventListener('pointerdown', onSubmitPress, true);
        document.addEventListener('click', onSubmitPress, true);
        document.addEventListener('submit', flush, true);
      }
      for (const box of document.querySelectorAll('.markdownField')) {
        if (box.closest('#iwe-host')) continue;
        const ta = box.querySelector(':scope > textarea');
        if (!ta) continue;
        const cur = [...fields].find((f) => f.box === box);
        if (cur && cur.ta === ta && cur.host.isConnected) continue;
        if (cur) unmount(cur); // 站点换了一个新的 textarea：重新接
        mount(box, ta);
      }
      for (const f of fields) {
        if (!f.ta.isConnected) { unmount(f); continue; }
        const th = ctx.dark ? 'dark' : 'light';
        if (f.app.dataset.theme !== th) f.app.dataset.theme = th;
      }
      if (layerApp) layerApp.dataset.theme = ctx.dark ? 'dark' : 'light';
    },
    leave() { [...fields].forEach(unmount); },
  });
})();

// ── 99-mdimages.js ──────────────────────────────────────────────
// Markdown 里的图片（帖子、简介、评论、站点页面如 /page/premium）：
// 1. 站点默认把图片折成「URL 文字 + Click to display」按钮，这里自动替你点开；
// 2. 展开后的图加圆角；
// 3. 点图弹出大图查看器：同一块 Markdown 里的图可以左右切换（按钮 / ← → / 左右滑动）；
//    可缩放：滚轮 / 触控板捏合 / 双指捏合 / 鼠标单击 / 触屏双击/ +-0 键 / 左上角按钮，放大后拖动平移；Esc 或点空白处关闭。
// 链接里的图（<a><img></a>）不接管，保持点击跳转。可在设置里单独关掉（功能名 mdImages）。

(() => {
  defineStrings(
    { mdiClose: '关闭', mdiPrev: '上一张', mdiNext: '下一张', mdiZoomIn: '放大', mdiZoomOut: '缩小', mdiReset: '还原' },
    { mdiClose: 'Close', mdiPrev: 'Previous', mdiNext: 'Next', mdiZoomIn: 'Zoom in', mdiZoomOut: 'Zoom out', mdiReset: 'Reset' },
    { mdiClose: '閉じる', mdiPrev: '前へ', mdiNext: '次へ', mdiZoomIn: '拡大', mdiZoomOut: '縮小', mdiReset: 'リセット' },
  );

  let box = null, stage = null, zoomEl = null, imgEl = null, countEl = null, prevBtn = null, nextBtn = null, pctEl = null;
  let group = [], idx = 0;
  let scale = 1, tx = 0, ty = 0;
  const MAX = 8;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const svg = (d) => { const tpl = document.createElement('template'); tpl.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`; return tpl.content.firstChild; };
  const ptrs = new Map(); // 按着的手指 / 鼠标：id → {x, y}
  let g = null; // 当前手势：{ type:'pan'|'pinch', ... }
  let lastTap = { t: 0, x: 0, y: 0 };

  // 位移的边界：放大后的图比舞台小的那一边居中，比舞台大的那一边不许拖出空白
  function clamp() {
    const vw = stage.clientWidth, vh = stage.clientHeight;
    const w = imgEl.offsetWidth * scale, h2 = imgEl.offsetHeight * scale;
    const mx = Math.max(0, (w - vw) / 2), my = Math.max(0, (h2 - vh) / 2);
    tx = Math.min(mx, Math.max(-mx, tx)); ty = Math.min(my, Math.max(-my, ty));
  }
  function apply(animate) {
    clamp();
    zoomEl.style.transition = animate && !reduced() ? 'transform .22s var(--ease)' : 'none';
    zoomEl.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`;
    stage.classList.toggle('zoomed', scale > 1.001);
    pctEl.textContent = Math.round(scale * 100) + '%';
  }
  // 以舞台坐标 (cx, cy)（相对舞台中心）为不动点缩放到 ns
  function zoomAt(ns, cx, cy, animate) {
    ns = Math.min(MAX, Math.max(1, ns));
    const k = ns / scale;
    tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k;
    scale = ns;
    if (scale <= 1.001) { scale = 1; tx = ty = 0; }
    apply(animate);
  }
  const rel = (e) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };
  function resetZoom(animate) { scale = 1; tx = ty = 0; if (zoomEl) apply(animate); }
  function zoomBy(f) { zoomAt(scale * f, 0, 0, true); }

  function show(i) {
    idx = (i + group.length) % group.length;
    const src = group[idx].currentSrc || group[idx].src;
    imgEl.classList.remove('in');
    resetZoom(false);
    imgEl.src = src;
    imgEl.alt = group[idx].alt || '';
    countEl.textContent = group.length > 1 ? `${idx + 1} / ${group.length}` : '';
    const multi = group.length > 1;
    prevBtn.style.display = nextBtn.style.display = multi ? '' : 'none';
    requestAnimationFrame(() => imgEl.classList.add('in'));
  }
  function close() {
    if (!box) return;
    const b = box; box = null;
    removeEventListener('keydown', onKey, true);
    unlockScroll();
    ptrs.clear(); g = null;
    b.classList.remove('open');
    setTimeout(() => b.remove(), reduced() ? 0 : 180);
  }
  function onKey(e) {
    const k = e.key;
    if (k === 'Escape') close();
    else if (k === 'ArrowLeft') show(idx - 1);
    else if (k === 'ArrowRight') show(idx + 1);
    else if (k === '+' || k === '=') zoomBy(1.4);
    else if (k === '-' || k === '_') zoomBy(1 / 1.4);
    else if (k === '0') resetZoom(true);
    else return;
    e.preventDefault(); e.stopPropagation();
  }

  // ── 手势（鼠标 / 触摸 / 触控笔统一走 pointer 事件）──
  function onDown(e) {
    if (e.button > 0) return;
    e.preventDefault(); // 否则浏览器会把图当成原生拖拽（发 pointercancel），放大后拖不动
    stage.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: Date.now(), onImg: e.target === imgEl });
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      const [cx, cy] = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      g = { type: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: scale, cx, cy, tx, ty, moved: true };
    } else if (ptrs.size === 1) {
      g = { type: 'pan', tx, ty, sx: e.clientX, sy: e.clientY, moved: false };
    }
  }
  function onMove(e) {
    const p = ptrs.get(e.pointerId);
    if (!p || !g) return;
    p.x = e.clientX; p.y = e.clientY;
    if (g.type === 'pinch' && ptrs.size >= 2) {
      const [a, b] = [...ptrs.values()];
      const ns = Math.min(MAX, Math.max(1, g.s * (Math.hypot(a.x - b.x, a.y - b.y) / g.d)));
      const k = ns / g.s;
      // 以起始两指中点为不动点缩放，再跟着两指中点平移
      const [mx, my] = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      scale = ns; tx = g.cx - (g.cx - g.tx) * k + (mx - g.cx); ty = g.cy - (g.cy - g.ty) * k + (my - g.cy);
      apply(false);
    } else if (g.type === 'pan') {
      const dx = e.clientX - g.sx, dy = e.clientY - g.sy;
      if (!g.moved && Math.hypot(dx, dy) > 6) g.moved = true;
      if (scale > 1.001 && g.moved) { tx = g.tx + dx; ty = g.ty + dy; apply(false); }
    }
  }
  function onUp(e) {
    const p = ptrs.get(e.pointerId);
    ptrs.delete(e.pointerId);
    if (!p || !g) return;
    if (g.type === 'pinch') {
      if (scale < 1.05) resetZoom(true);
      // 剩一根手指继续拖：重新起一个拖动手势，避免跳变
      if (ptrs.size === 1) { const r = [...ptrs.values()][0]; g = { type: 'pan', tx, ty, sx: r.x, sy: r.y, moved: true }; } else if (!ptrs.size) g = null;
      return;
    }
    const wasTap = !g.moved && Date.now() - p.t < 350;
    const dx = e.clientX - p.sx;
    g = null;
    if (wasTap && e.pointerType === 'mouse') {
      // 鼠标：单击图片直接放大 / 还原（光标是放大镜，点了就该有反应）；点图外空白关闭
      if (!p.onImg) close();
      else if (scale > 1.001) resetZoom(true);
      else zoomAt(2.5, ...rel(e), true);
    } else if (wasTap) {
      const now = Date.now();
      if (now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
        lastTap = { t: 0, x: 0, y: 0 };
        const [cx, cy] = rel(e);
        if (scale > 1.001) resetZoom(true); else zoomAt(2.5, cx, cy, true);
      } else {
        lastTap = { t: now, x: e.clientX, y: e.clientY };
        // 点在图外的空白处：关闭（延迟一拍，给双击留出判断时间——空白处不参与双击，直接关）
        if (!p.onImg) close();
      }
    } else if (e.pointerType !== 'mouse' && scale <= 1.001 && Math.abs(dx) > 50 && group.length > 1 && Math.abs(dx) > Math.abs(e.clientY - p.sy)) {
      show(idx + (dx < 0 ? 1 : -1)); // 触摸：没放大时左右滑动换图
    }
  }
  function onWheel(e) {
    e.preventDefault();
    // 触控板双指捏合会带 ctrlKey，deltaY 很小；普通滚轮每格约 100
    const f = Math.exp((-e.deltaY * (e.ctrlKey ? 0.012 : 0.0015)));
    const [cx, cy] = rel(e);
    zoomAt(scale * f, cx, cy, false);
  }

  function open(list, at) {
    if (box) close();
    group = list; scale = 1; tx = ty = 0;
    imgEl = h('img.iwe-mdi-img', { draggable: 'false' });
    zoomEl = h('div.iwe-mdi-zoom', imgEl);
    stage = h('div.iwe-mdi-stage', zoomEl);
    countEl = h('div.iwe-mdi-count');
    pctEl = h('span.iwe-mdi-pct');
    prevBtn = h('button.iwe-mdi-nav.prev', { type: 'button', title: t('mdiPrev'), 'aria-label': t('mdiPrev'), onclick: (e) => { e.stopPropagation(); show(idx - 1); } }, svg('M15 18l-6-6 6-6'));
    nextBtn = h('button.iwe-mdi-nav.next', { type: 'button', title: t('mdiNext'), 'aria-label': t('mdiNext'), onclick: (e) => { e.stopPropagation(); show(idx + 1); } }, svg('M9 18l6-6-6-6'));
    const closeBtn = h('button.iwe-mdi-close', { type: 'button', title: t('mdiClose'), 'aria-label': t('mdiClose'), onclick: close }, svg('M18 6L6 18M6 6l12 12'));
    const bar = h('div.iwe-mdi-bar',
      h('button', { type: 'button', title: t('mdiZoomOut'), 'aria-label': t('mdiZoomOut'), onclick: () => zoomBy(1 / 1.4) }, svg('M5 12h14')),
      h('button.pct', { type: 'button', title: t('mdiReset'), 'aria-label': t('mdiReset'), onclick: () => resetZoom(true) }, pctEl),
      h('button', { type: 'button', title: t('mdiZoomIn'), 'aria-label': t('mdiZoomIn'), onclick: () => zoomBy(1.4) }, svg('M12 5v14M5 12h14')));
    box = h('div.iwe-mdi', { role: 'dialog', 'aria-modal': 'true' }, stage, prevBtn, nextBtn, closeBtn, bar, countEl);
    stage.addEventListener('dragstart', (e) => e.preventDefault());
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    stage.addEventListener('wheel', onWheel, { passive: false });
    document.body.append(box);
    lockScroll();
    addEventListener('keydown', onKey, true);
    show(at);
    requestAnimationFrame(() => box && box.classList.add('open'));
  }

  // 同一块 Markdown 里的图，按文档顺序；已展开且加载出来的才算
  function collect(img) {
    const root = img.closest('.markdown') || img.parentElement;
    return [...root.querySelectorAll('img')].filter((x) => !x.closest('a') && x.naturalWidth > 0);
  }
  function onClick(e) {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.closest('.markdown') || img.closest('a') || img.closest('.iwe-mdi')) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const list = collect(img);
    const at = list.indexOf(img);
    if (at < 0) return;
    e.preventDefault(); e.stopPropagation();
    open(list, at);
  }

  let bound = false;
  site.register('mdImages', {
    css: `
.markdown img:not(.iwe-mdi-img){border-radius:10px;max-width:100%;height:auto;cursor:zoom-in;transition:filter .15s}
.markdown a img:not(.iwe-mdi-img){cursor:pointer}
.markdown img:not(.iwe-mdi-img):hover{filter:brightness(1.04)}
.iwe-mdi{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.82);backdrop-filter:blur(6px);opacity:0;transition:opacity .18s ease}
.iwe-mdi.open{opacity:1}
.iwe-mdi-stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:56px 72px;overflow:hidden;touch-action:none;cursor:zoom-in}
.iwe-mdi-stage.zoomed{cursor:grab}.iwe-mdi-stage.zoomed:active{cursor:grabbing}
.iwe-mdi-zoom{display:flex;align-items:center;justify-content:center;max-width:100%;max-height:100%;will-change:transform}
.iwe-mdi-img{-webkit-user-drag:none;user-select:none;max-width:100%;max-height:calc(100vh - 112px);object-fit:contain;border-radius:12px;box-shadow:0 12px 48px rgba(0,0,0,.5);user-select:none;opacity:0;transform:scale(.97);transition:opacity .2s ease,transform .25s var(--ease)}
.iwe-mdi-img.in{opacity:1;transform:none}
.iwe-mdi button{position:absolute;display:grid;place-items:center;width:40px;height:40px;padding:0;border:1px solid rgba(255,255,255,.18);border-radius:50%;background:rgba(20,20,20,.7);color:#fff;cursor:pointer;transition:background .15s,transform .15s}
.iwe-mdi button:hover{background:rgba(60,60,60,.9)}
.iwe-mdi button:active{transform:scale(.92)}
.iwe-mdi-close{top:16px;right:16px}
.iwe-mdi-nav{top:50%;margin-top:-20px}
.iwe-mdi-nav.prev{left:16px}.iwe-mdi-nav.next{right:16px}
.iwe-mdi-bar{position:absolute;top:16px;left:16px;display:flex;gap:6px}
.iwe-mdi-bar button{position:static!important;width:40px;height:40px}
.iwe-mdi-bar .pct{width:auto;min-width:56px;padding:0 10px;border-radius:999px;font:500 13px/1 system-ui,sans-serif}
.iwe-mdi-count{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);padding:4px 12px;border-radius:999px;background:rgba(20,20,20,.7);color:#fff;font:500 13px/1.4 system-ui,sans-serif;pointer-events:none}
.iwe-mdi-count:empty{display:none}
@media (max-width:640px){.iwe-mdi-stage{padding:56px 8px}.iwe-mdi-bar{top:auto;bottom:12px;left:50%;transform:translateX(-50%)}.iwe-mdi-count{bottom:64px}.iwe-mdi-nav{top:auto;bottom:12px;margin:0}.iwe-mdi-nav.prev{left:16px}.iwe-mdi-nav.next{right:16px}}
@media (prefers-reduced-motion:reduce){.iwe-mdi,.iwe-mdi-img{transition:none}}
`,
    scan() {
      if (!bound) { bound = true; document.addEventListener('click', onClick, true); }
      // 自动展开：站点的 Vue 处理器要真实的 click 事件；点开后该节点被换成 <img>，不会重复点
      document.querySelectorAll('.markdown__image button:not([data-iwe-mdimg])').forEach((b) => {
        b.setAttribute('data-iwe-mdimg', '1');
        b.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
      });
    },
  });
})();

// ── 99-postcards.js ─────────────────────────────────────────────
// 作者页「发布」列表（/profile/xxx/posts）：站点把每条帖子渲染成一段裸文字（标题 + 日期 + 全文），长帖一条就占好几屏，条与条之间没有分隔。
// 这里把每条做成一张卡片：卡片底色沿用站点容器卡片，标题可点、日期当副标题。站点自己把正文截在 200px 高并渐隐（没有任何办法展开，只能点进帖子），
// 这里在被截掉内容的卡片上加「展开全文」，点开去掉截断；没被截的短帖不受影响。

(() => {
  defineStrings(
    { pcMore: '展开全文', pcLess: '收起' },
    { pcMore: 'Show more', pcLess: 'Show less' },
    { pcMore: '全文を表示', pcLess: '折りたたむ' },
  );

  site.register('postCards', {
    match: (path) => /^\/profile\/[^/]+\/posts\/?$/.test(path),
    css: `
.page-profile__content .postTeaser{position:relative;margin:0 0 14px;padding:16px 18px 14px;border-radius:8px;background:var(--body-alt,#ededed);box-shadow:0 1px 3px rgba(0,0,0,.1);transition:box-shadow .18s}
.page-profile__content .postTeaser:hover{box-shadow:0 3px 12px rgba(0,0,0,.14)}
.page-profile__content .postTeaser>a{display:block;text-decoration:none}
.page-profile__content .postTeaser>a .text--h3{font-size:18px;line-height:1.35;letter-spacing:-.01em}
.page-profile__content .postTeaser>a:hover .text--h3{text-decoration:underline;text-underline-offset:3px}
.page-profile__content .postTeaser>.text--muted{margin:6px 0 12px;font-size:12px;opacity:.8}
.page-profile__content .postTeaser__body{position:relative;line-height:1.65}
.page-profile__content .postTeaser__body .markdown{overflow-wrap:anywhere}
.page-profile__content .postTeaser__body img{max-width:100%;height:auto}
/* 站点对每条正文都套了渐隐遮罩，哪怕没被截断，最后几行也会发虚：只在真被截断（有「展开全文」）时才保留遮罩 */
.page-profile__content .postTeaser__body{-webkit-mask:none;mask:none}
.iwe-pc-clamp:not(.iwe-pc-open) .postTeaser__body{mask:url("#gradient-mask")}
/* 展开：去掉站点的 200px 截断和渐隐遮罩 */
.iwe-pc-open .postTeaser__body{max-height:none!important;-webkit-mask:none!important;mask:none!important}
.iwe-pc-toggle{appearance:none;display:inline-flex;align-items:center;gap:6px;margin-top:10px;height:30px;padding:0 12px;border:1px solid var(--primary,#1abc9c);border-radius:5px;background:transparent;color:var(--primary,#1abc9c);font:500 13px/1 inherit;font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.iwe-pc-toggle:hover{background:var(--primary,#1abc9c);color:#fff}
.iwe-pc-toggle svg{transition:transform .18s}
.iwe-pc-open .iwe-pc-toggle svg{transform:rotate(180deg)}
@media (max-width:600px){.page-profile__content .postTeaser{padding:14px 14px 12px;border-radius:10px}.page-profile__content .postTeaser>a .text--h3{font-size:17px}.iwe-pc-toggle{height:36px}}
`,
    scan() {
      for (const card of document.querySelectorAll('.page-profile__content .postTeaser')) {
        const body = card.querySelector('.postTeaser__body');
        if (!body) continue;
        const open = card.classList.contains('iwe-pc-open');
        const need = open || body.scrollHeight > body.clientHeight + 4; // 被站点截掉了内容
        let btn = card.querySelector(':scope > .iwe-pc-toggle');
        if (!need) { card.classList.remove('iwe-pc-clamp'); if (btn) btn.remove(); continue; }
        card.classList.add('iwe-pc-clamp');
        if (!btn) {
          const label = h('span');
          btn = h('button.iwe-pc-toggle', { type: 'button' }, label, icon('chevronDown', 14));
          const sync = () => { label.textContent = card.classList.contains('iwe-pc-open') ? t('pcLess') : t('pcMore'); };
          btn.addEventListener('click', () => { card.classList.toggle('iwe-pc-open'); sync(); });
          sync();
          body.after(btn);
        }
      }
    },
    leave() {
      document.querySelectorAll('.iwe-pc-toggle').forEach((e) => e.remove());
      document.querySelectorAll('.iwe-pc-clamp,.iwe-pc-open').forEach((e) => e.classList.remove('iwe-pc-clamp', 'iwe-pc-open'));
    },
  });
})();

// ── 99-profile.js ───────────────────────────────────────────────
// 作者页（/profile/<人> 及其各标签页）的整理，沿用首页、订阅页已经定下的做法：
//
// 1. 头部：@用户名那一行后面加「粉丝 / 关注」人数（点了进对应标签页；手机上站点把这两张卡藏了，这里是唯一能看到人数的地方）。
//    站点中文文案有几处词不达意，按原文逐字匹配后改掉（其他语言不动）：
//    好友按钮「好友」（其实是「加好友」这个动作）→「加好友」、「待办」（已发出申请、等对方通过）→「已申请」；横幅上「在线的」→「在线」。
//    手机上头像 250px → 112px。
// 2. 「关于」页：简介收进一张卡片、加「简介」标题；「最新视频 / 最新图片」标题变超链接，标题行右侧放 最新 / 热门 / 人气 三个按钮
//    （直接进视频 / 图片页的对应排序），底部居中的「观看更多视频」按钮藏掉——和首页分区同一套（iweHomeKit）。
//    英文漏翻的「Comments」→「评论」，后面跟条数。
// 3. 右栏：宽屏整列钉在顶栏下，比视口高时栏内可滚、滚到头带动页面（stickySidebar）；卡片间距 30px → 16px；
//    「关注中 / 粉丝」卡的标题变超链接，卡底的「查看全部」去掉（与首页去掉底部按钮一致）。
// 4. 视频 / 图片页：右栏导航下面加「筛选」卡（排序 + 发布时间）和「标签」卡，与订阅页同一套（iweSubFilterKit、iweTagFilterKit）；
//    站点列表上方那排只有图标、没有文字的排序钮与筛选卡重复，藏掉。
//    接口实测（2026-11-24）：带 user= 时 sort / date / tags 都生效、rating 被忽略（所以不放评级）；
//    站点会把地址栏里的任意参数原样带进列表请求，但删掉的参数会沿用旧值——交给 listSync 按地址栏改写，地址栏是唯一事实源。
// 5. 关注中 / 粉丝页：英文漏翻的「Following / Followers」标题 → 中文 + 人数；用户卡片加底色、悬停加深。
// 6. 空结果（播放列表等）：一行斜体小字 → 上方加图标的空状态（文案仍用站点原文）。
// 7. 手机：右栏的入口（两列网格，占四行）→ 一行可横向滑动的胶囊标签，当前项自动滑进视野。
//
// 改站点 React 节点里的文字时只改文本节点的值（站点文案不变时 React 不会去碰它），不替换节点。

(() => {
  defineStrings({
    pf_about: '简介',
    pf_comments: '评论',
    pf_followers: '粉丝',
    pf_following: '关注',
    pf_followingTitle: '关注中',
    pf_friendAdd: '加好友',
    pf_friendPending: '已申请',
    pf_friendPendingTip: '已发出好友申请，等待对方通过',
    pf_online: '在线',
  }, {
    pf_about: 'About',
    pf_comments: 'Comments',
    pf_followers: 'Followers',
    pf_following: 'Following',
    pf_followingTitle: 'Following',
    pf_friendAdd: 'Add friend',
    pf_friendPending: 'Requested',
    pf_friendPendingTip: 'Friend request sent, waiting for them to accept',
    pf_online: 'Online',
  }, {
    pf_about: '紹介',
    pf_comments: 'コメント',
    pf_followers: 'フォロワー',
    pf_following: 'フォロー中',
    pf_followingTitle: 'フォロー中',
    pf_friendAdd: 'フレンド追加',
    pf_friendPending: '申請済み',
    pf_friendPendingTip: 'フレンド申請を送信済みです。相手の承認待ちです',
    pf_online: 'オンライン',
  });

  const ROUTE = /^\/profile\/([^/]+)(?:\/([^/]+))?\/?$/;
  const LIST_TAB = /^\/profile\/[^/]+\/(videos|images)$/;
  const SORTS = ['date', 'trending', 'popularity', 'likes', 'views'];
  const route = () => { const m = location.pathname.match(ROUTE); return m ? { username: decodeURIComponent(m[1]), tab: m[2] || '' } : null; };
  const base = (username) => '/profile/' + encodeURIComponent(username);
  const plain = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
  // 人数写法跟站点一致（右栏里是 13.2K 这种）
  const compact = (n) => { try { return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n); } catch { return String(n); } };

  // ── 人数：旁听站点自己的请求（右栏的关注中 / 粉丝、评论列表都会带 count），没听到再自己补一次 ──
  const counts = new Map(); // userId 或 username → { followers, following, comments }
  const setCount = (key, kind, n) => {
    const c = counts.get(key) || {};
    if (c[kind] === n) return;
    c[kind] = n; counts.set(key, c);
    site.schedule();
  };
  siteData.onApi((url, json) => {
    if (!json || typeof json.count !== 'number') return;
    let u; try { u = new URL(url); } catch { return; }
    let m = u.pathname.match(/^\/user\/([^/]+)\/(followers|following)$/);
    if (m) { setCount(m[1], m[2], json.count); return; }
    m = u.pathname.match(/^\/(?:user|profile)\/([^/]+)\/comments$/);
    if (m && !u.searchParams.get('parent')) setCount(m[1], 'comments', json.count);
  });
  const userOf = (username) => siteData.user(username);
  function countOf(username, kind) {
    const u = userOf(username);
    const c = (u && counts.get(u.id)) || counts.get(username) || {};
    return typeof c[kind] === 'number' ? c[kind] : null;
  }
  const asked = new Set();
  /** 页面加载早于脚本、或站点没发这两个请求时（手机上右栏卡片也照发，一般用不上）：自己各要一条，只要 count */
  function backfill(username) {
    const u = userOf(username);
    // 作者资料（含 id）也没听到：要一次 /profile/<人>，回来的数据经 siteData 旁听记下，下一轮 scan 再补人数
    if (!u) { if (!asked.has('p:' + username)) { asked.add('p:' + username); api.call('/profile/' + encodeURIComponent(username), { auth: false }).then(site.schedule, () => {}); } return; }
    if (asked.has(u.id)) return;
    asked.add(u.id);
    setTimeout(() => {
      for (const kind of ['followers', 'following']) {
        if (countOf(username, kind) == null) api.call(`/user/${u.id}/${kind}?limit=1`, { auth: false }).catch(() => {});
      }
    }, 2000);
  }

  // ── 站点文案修正（逐字匹配，命中才改；改的是文本节点的值）──
  function retext(el, map, title) {
    if (!el) return;
    const tn = [...el.childNodes].find((n) => n.nodeType === 3 && n.nodeValue.trim());
    if (!tn) return;
    const want = map[tn.nodeValue.trim()];
    if (want && tn.nodeValue !== want) tn.nodeValue = want;
    if (title) { const tip = title[tn.nodeValue.trim()]; if (tip) el.closest('button,a')?.setAttribute('title', tip); else el.closest('button,a')?.removeAttribute('title'); }
  }
  function fixTexts() {
    // 只修中文界面里那几处（其他语言原文是对的）
    if (env.lang === 'zh') {
      retext(document.querySelector('.page-profile__header .friendButton .text'),
        { 好友: t('pf_friendAdd'), 待办: t('pf_friendPending') }, { [t('pf_friendPending')]: t('pf_friendPendingTip') });
      retext(document.querySelector('.page-profile__header__right .online'), { 在线的: t('pf_online') });
    }
  }

  // ── 头部：@用户名后面的「粉丝 · 关注」──
  function headerStats(r) {
    const mid = document.querySelector('.page-profile__header__middle');
    if (!mid) return;
    let box = mid.querySelector(':scope > .iwe-pf-stats');
    const fol = countOf(r.username, 'followers'), fing = countOf(r.username, 'following');
    if (fol == null && fing == null) { if (box) box.remove(); return; }
    const sig = [r.username, fol, fing, env.lang].join('|');
    if (!box) box = h('div.iwe-pf-stats');
    if (box.__sig !== sig) {
      box.__sig = sig;
      const link = (kind, n, label) => {
        const a = h('a.iwe-pf-stat', { href: base(r.username) + '/' + kind }, h('b', n == null ? '–' : compact(n)), ' ', label);
        a.addEventListener('click', (e) => { if (plain(e)) { e.preventDefault(); listNavigate(a.getAttribute('href')); } });
        return a;
      };
      box.replaceChildren(link('followers', fol, t('pf_followers')), h('span.iwe-pf-dot', '·'), link('following', fing, t('pf_following')));
    }
    // 放在最后：93-user.js 会把身份徽章追加到这里，统计行始终在徽章之后单独一行
    if (mid.lastElementChild !== box) mid.append(box);
  }

  // ── 「关于」页：简介卡片、分区标题、评论标题 ──
  function overview(r) {
    const content = document.querySelector('.page-profile__content');
    if (!content) return;
    // 简介（站点的 .showMore 包着 markdown）：.showMore 本身做成卡片，所在那一列前面插一个大标题
    const about = content.querySelector(':scope > div > .row > .col-12 > .showMore');
    if (about) {
      about.classList.add('iwe-pf-about');
      const col = about.parentElement;
      if (!col.previousElementSibling || !col.previousElementSibling.hasAttribute('data-iwe-pf-h')) {
        col.before(h('div.col-12', { 'data-iwe-pf-h': '' }, h('div.text.text--h2.text--bold.iwe-home-h', t('pf_about'))));
      }
    }
    // 换了作者、新作者没有简介时，站点可能复用那一行只拿掉简介：插的标题跟着拿掉
    for (const hd of content.querySelectorAll('[data-iwe-pf-h]')) {
      if (!(hd.nextElementSibling && hd.nextElementSibling.querySelector(':scope > .showMore'))) hd.remove();
    }
    // 最新视频 / 最新图片：标题行 = 超链接标题 + 最新 / 热门 / 人气；藏掉底部的「观看更多」
    if (iweHomeKit) {
      for (const more of content.querySelectorAll('.page-profile__viewMore')) {
        const a = more.querySelector('a[href]');
        const m = a && a.getAttribute('href').match(/\/(videos|images)$/);
        const heading = more.parentElement && more.parentElement.querySelector(':scope > .col-12 > .text--h2');
        if (!m || !heading) continue;
        more.classList.add('iwe-pf-hide');
        heading.parentElement.classList.add('iwe-pf-sec');
        sectionPagerFor(more, m[1], r);
        // 站点重写标题文字时会把我们包的链接和按钮一起冲掉：标记对得上、按钮也还在才跳过
        const key = a.getAttribute('href') + '|' + env.lang;
        if (heading.__iwePf === key && heading.querySelector(':scope > .iwe-home-slot')) continue;
        heading.__iwePf = key;
        heading.classList.add('iwe-home-h');
        const href = base(r.username) + '/' + m[1];
        iweHomeKit.linkHeading(heading, { label: heading.textContent.trim(), href, orig: a });
        heading.querySelectorAll(':scope > .iwe-home-slot').forEach((e) => e.remove());
        heading.append(h('div.iwe-home-slot', iweHomeKit.buttons(['date', 'trending', 'popularity'].map((s) => ({ label: s, href: `${href}?sort=${s}` })))));
      }
    }
  }

  // ── 头部的横幅和头像：点击用看图器放大（99-imageviewer.js）──
  // 页面上显示的是裁过的缩略图（横幅 1500×430），放大时看原图：文件名来自站点自己请求的 /profile/<名> 响应（旁听），
  // 没听到就退回页面上那张。横幅和头像放在同一组里，可以左右切换。
  const headerFiles = new Map(); // username（小写）→ { header, avatar }
  siteData.onApi((url, json) => {
    let u; try { u = new URL(url, location.href); } catch { return; }
    const m = u.pathname.match(/^\/profile\/([^/]+)$/);
    if (m && json && json.user) headerFiles.set(decodeURIComponent(m[1]).toLowerCase(), { header: json.header || null, avatar: json.user.avatar || null });
  });
  const origUrl = (f) => (f && f.id && f.name ? `https://i.iwara.tv/image/original/${f.id}/${f.name}` : null);
  const abs = (src) => { try { return new URL(src, location.href).href; } catch { return null; } };
  document.addEventListener('click', (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || site.isOff('profilePage') || !iweImageViewer) return;
    const hd = e.target.closest && e.target.closest('.page-profile__header');
    if (!hd) return;
    const bgImg = hd.querySelector('.page-profile__header__background img');
    const avImg = hd.querySelector('.avatar img');
    const onBg = e.target.closest('.page-profile__header__background');
    const onAv = avImg && e.target.closest('.avatar');
    if (!onBg && !onAv) return;
    const m = location.pathname.match(/^\/profile\/([^/]+)/);
    const files = (m && headerFiles.get(decodeURIComponent(m[1]).toLowerCase())) || {};
    const items = [];
    if (bgImg) items.push({ url: origUrl(files.header) || abs(bgImg.getAttribute('src')), thumb: abs(bgImg.getAttribute('src')) });
    if (avImg) items.push({ url: origUrl(files.avatar) || abs(avImg.getAttribute('src')), thumb: abs(avImg.getAttribute('src')) });
    e.preventDefault(); e.stopPropagation();
    iweImageViewer.openUrls(items, onAv && bgImg ? 1 : 0);
  }, true);

  // ── 「关于」页的最新视频 / 最新图片：分区底下一条分页条，原地翻页，不用点进列表页（同首页，共用 iweHomeKit.sectionPager）──
  // 站点那次请求是 /videos|/images?user=<id>&limit=8（不带 sort = 按最新）：记下来，翻页沿用它的参数只改 page
  const overviewReq = {};
  siteData.onApi((url) => {
    if (!/^\/profile\/[^/]+\/?$/.test(location.pathname)) return;
    let u; try { u = new URL(url, location.href); } catch { return; }
    if ((u.pathname === '/videos' || u.pathname === '/images') && u.searchParams.get('user') && !u.searchParams.get('page')) overviewReq[u.pathname.slice(1) + ':' + u.searchParams.get('user')] = u;
  });
  function sectionPagerFor(more, kind, r) {
    if (!iweHomeKit.sectionPager || typeof iwePagerKit === 'undefined' || !iwePagerKit) return;
    const sec = more.parentElement;
    const who = siteData.user(r.username);
    if (!sec || !who) return;
    const key = kind + ':' + who.id;
    const cur = sec.__iwePfPager;
    if (cur && cur.key === key && cur.foot.isConnected) return;
    if (cur) { cur.pager.reset(); cur.foot.remove(); } // 换了作者：站点复用这一块，克隆件和翻页状态都作废
    const listOf = () => { const t0 = sec.querySelector('.videoTeaser,.imageTeaser'); return t0 && t0.parentElement && t0.parentElement.parentElement; };
    if (!listOf()) return; // 这位作者没有这类作品：不放分页条
    const foot = h('div.iwe-pf-pg');
    more.before(foot);
    const pager = iweHomeKit.sectionPager({
      block: sec,
      listOf,
      mount: (bar) => foot.replaceChildren(bar),
      request: () => {
        const base = overviewReq[key];
        const u = new URL('/' + kind, location.origin);
        if (base) for (const [k, v] of base.searchParams) u.searchParams.set(k, v);
        else { u.searchParams.set('user', who.id); u.searchParams.set('limit', '8'); }
        return u;
      },
      // 翻页后分区标题若已滚出视野，滚回标题（避免最后一页卡片变少时停在空白里）
      onPage: () => { const hd = sec.querySelector('.text--h2'); const y = hd && hd.getBoundingClientRect().top; if (hd && y < 64) scrollTo({ top: y + scrollY - 80, behavior: reducedMotion() ? 'auto' : 'smooth' }); }, // 64 = 固定顶栏高
    });
    sec.__iwePfPager = { key, foot, pager };
  }

  // 评论区标题（站点中文界面里也是英文「Comments」）：改成「评论」，后面跟条数
  function commentsHeading(r) {
    const hd = document.querySelector('.page-profile__content .comments > .text--h2');
    if (!hd) return;
    retext(hd, { Comments: t('pf_comments') });
    setCountBadge(hd, countOf(r.username, 'comments'));
  }
  function setCountBadge(el, n) {
    let b = el.querySelector(':scope > .iwe-pf-count');
    if (n == null) { if (b) b.remove(); return; }
    if (!b) { b = h('span.iwe-pf-count'); el.append(b); }
    const txt = compact(n);
    if (b.textContent !== txt) b.textContent = txt;
  }

  // ── 关注中 / 粉丝页：标题汉化 + 人数 ──
  function peopleHeading(r) {
    if (r.tab !== 'followers' && r.tab !== 'following') return;
    const hd = document.querySelector('.page-profile__content > div > .text--h2');
    if (!hd) return;
    retext(hd, { Followers: t('pf_followers'), Following: t('pf_followingTitle') });
    setCountBadge(hd, countOf(r.username, r.tab));
  }

  // ── 右栏：钉住、卡片标题变链接 ──
  function sidebar(r) {
    const side = document.querySelector('.page-profile__sidebar');
    if (!side) return null;
    side.classList.add('iwe-pf-side');
    stickySidebar(side);
    for (const kind of ['following', 'followers']) {
      const block = side.querySelector(`.sidebar__${kind}`);
      // 两张卡的标题行站点都用 .sidebar__following__header（粉丝卡也是），按「卡片内容的第一行」找
      const head = block && block.querySelector(':scope > .block__content > [class*="__header"]');
      const title = head && head.querySelector(':scope > .text--bold');
      if (!title) continue;
      const all = [...block.querySelectorAll('.block__content > a[href]')].find((a) => !a.classList.contains('avatar'));
      if (all) all.classList.add('iwe-pf-hide');
      if (title.querySelector(':scope > .iwe-pf-blockhl')) continue;
      const a = h('a.iwe-pf-blockhl', { href: base(r.username) + '/' + kind });
      while (title.firstChild) a.append(title.firstChild);
      a.append(icon('arrowRight', 14));
      a.addEventListener('click', (e) => {
        if (!plain(e)) return;
        e.preventDefault();
        if (all && all.isConnected) all.click(); else listNavigate(a.getAttribute('href'));
      });
      title.append(a);
    }
    return side;
  }

  // ── 视频 / 图片页的筛选卡 + 标签卡 ──
  listSync.register({
    feature: 'profilePage',
    api: (path) => { const m = path.match(LIST_TAB); return m ? '/' + m[1] : null; },
    accept: (u) => u.searchParams.has('user'),
    rewrite(u, sp) {
      for (const k of ['sort', 'date', 'tags']) u.searchParams.delete(k);
      const sort = sp.get('sort'), date = sp.get('date'), tags = sp.get('tags');
      u.searchParams.set('sort', SORTS.includes(sort) ? sort : 'date');
      if (date && /^\d{4}(-\d{2})?$/.test(date)) u.searchParams.set('date', date);
      if (tags) u.searchParams.set('tags', tags);
    },
  });
  let fc = null, tc = null, tagInst = null, fsig = null;
  function dropFilters() {
    if (fc) { fc.card.remove(); tc.card.remove(); }
    fc = tc = tagInst = null; fsig = null;
  }
  function paintFilters() {
    const kit = iweSubFilterKit;
    const sp = new URLSearchParams(location.search);
    const sort = SORTS.includes(sp.get('sort')) ? sp.get('sort') : 'date';
    const n = (sort !== 'date' ? 1 : 0) + (sp.get('date') ? 1 : 0);
    const tagN = (sp.get('tags') || '').split(',').filter(Boolean).length;
    for (const [card, k] of [[fc, n], [tc, tagN]]) {
      card.badge.textContent = k ? t('subfilter_active', { n: k }) : '';
      card.badge.hidden = !k;
      card.reset.classList.toggle('show', k > 0);
      card.reset.tabIndex = k ? 0 : -1;
    }
    add(clear(fc.body), [
      kit.section(t('subfilter_sort'), kit.seg(SORTS, sort, (v) => t('subfilter.sort.' + v), kit.SORT_ICONS, (v) => kit.setParam('sort', v))),
      kit.section(t('subfilter_date'), kit.dateRow()),
    ]);
  }
  function filters(side) {
    const kit = iweSubFilterKit;
    const links = side && side.querySelector(':scope > .sidebar__links');
    if (!LIST_TAB.test(location.pathname) || !links || !kit || !iweTagFilterKit) { dropFilters(); return; }
    if (!fc || !fc.card.isConnected || fc.card.parentElement !== side) {
      dropFilters();
      fc = kit.makeCard('filter', t('subfilter_title'), () => {
        const url = new URL(location.href);
        for (const k of ['sort', 'date', 'page']) url.searchParams.delete(k);
        listNavigate(url);
      });
      tc = kit.makeCard('tags', t('subfilter_tags'), () => {
        const url = new URL(location.href);
        url.searchParams.delete('tags'); url.searchParams.delete('page');
        listNavigate(url);
      });
      links.after(fc.card, tc.card);
      tagInst = iweTagFilterKit.mount(tc.body);
    }
    // 「筛选」与「标签」之间允许夹一张「翻页方式」卡（92-pager.js 放的）
    let mid = fc.card.nextElementSibling;
    if (mid && mid.hasAttribute('data-iwe-pager-side')) mid = mid.nextElementSibling;
    if (links.nextElementSibling !== fc.card || mid !== tc.card) {
      side.querySelectorAll(':scope > [data-iwe-pager-side]').forEach((e) => e.remove()); // 顺序乱了就整理，翻页卡交给分页模块重放
      links.after(fc.card, tc.card);
    }
    // 站点在列表上方自带一排只有图标的排序钮（sortFilter--compact），与筛选卡里的排序重复：筛选卡在就藏掉它
    for (const s of document.querySelectorAll('.page-profile__content .sortFilter')) s.classList.add('iwe-pf-hide');
    listSync.watch(); // 站点自己的路由跳转（右栏链接）不发 popstate，靠 scan 补看一眼
    const next = [location.pathname, location.search, env.lang].join('|');
    if (next !== fsig) { fsig = next; paintFilters(); }
    if (tagInst) tagInst.sync();
  }

  // ── 手机：横排胶囊标签里，当前项滑进视野 ──
  let lastActive = null;
  function revealActiveTab() {
    scrollFade(document.querySelector('.page-profile .sidebar__links ul')); // 横滑胶囊两端渐隐（宽屏不溢出就不淡）
    const a = document.querySelector('.page-profile .sidebar__links a.active');
    if (!a || a === lastActive || innerWidth >= 768) return;
    lastActive = a;
    const ul = a.closest('ul');
    if (ul && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: Math.max(0, a.parentElement.offsetLeft - 16), behavior: reducedMotion() ? 'auto' : 'smooth' });
  }

  site.register('profilePage', {
    match: (path) => ROUTE.test(path),
    css: `
/* 头部：@用户名下一行的「粉丝 · 关注」 */
.iwe-pf-stats{display:flex;align-items:center;gap:8px;margin-top:4px;font-size:13px;line-height:20px}
.iwe-pf-stats .iwe-pf-stat{color:inherit!important;opacity:.75;text-decoration:none!important;white-space:nowrap}
.iwe-pf-stats .iwe-pf-stat b{font-weight:700;opacity:1}
.iwe-pf-stats .iwe-pf-stat:hover{opacity:1;color:var(--primary,#1abc9c)!important}
.iwe-pf-stats .iwe-pf-stat:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:2px;border-radius:3px}
.iwe-pf-dot{opacity:.4}
/* 区块标题后面的条数（评论、粉丝页等） */
.iwe-pf-count{margin-left:10px;font-size:.6em;font-weight:600;opacity:.5;vertical-align:middle}
/* 「关于」页：简介卡片（底色沿用站点容器卡片） */
.page-profile__content .iwe-pf-about{background:var(--body-alt,#ededed);border-radius:8px;padding:16px 18px 12px;box-shadow:0 1px 3px rgba(0,0,0,.1);margin-bottom:0}
/* 站点的「展示更多」是绝对定位、压在块的下边沿上；放回卡片里，排在正文下面 */
.page-profile__content .iwe-pf-about>.showMore__button{position:static!important;transform:none!important;display:flex;justify-content:center;margin-top:8px}
.page-profile__content [data-iwe-pf-h] .iwe-home-h{margin-top:24px!important}
/* 分区：第一个标题紧贴头部下面；标题与卡片之间只留标题自己的下边距 */
.page-profile__content .iwe-pf-sec>.iwe-home-h{margin-top:4px!important}
.page-profile__content .iwe-pf-sec>.row.mt-4{margin-top:0!important}
.iwe-pf-hide{display:none!important}
/* 横幅、头像可点击放大 */
.page-profile__header__background,.page-profile__header .avatar{cursor:zoom-in}
/* 「关于」页分区底下的分页条（卡片行自带 24px 下边距，往上收一点） */
.iwe-pf-pg{width:100%;margin:-12px 0 8px;padding:0 15px}
.iwe-pf-pg .iwe-pager{margin:8px 0}
/* 右栏：卡片间距 30px → 16px；宽屏整列钉在顶栏下，比视口高时栏内可滚、滚到头带动页面（88-site.js 的 stickySidebar） */
.page-profile .iwe-pf-side>.block.block--margin{margin-bottom:16px}
@media (min-width:768px){
  .page-profile .iwe-pf-side{position:sticky;top:80px;--iwe-sticky:1;scrollbar-width:thin;margin:0 -6px;padding:0 6px 4px}
}
/* 「关注中 / 粉丝」卡标题：超链接（站点链接色 var(--primary)，深浅色跟站点走）+ 悬停滑出箭头 */
.iwe-pf-blockhl{display:inline-flex;align-items:center;gap:6px;color:var(--primary,#1abc9c)!important;text-decoration:none!important}
.iwe-pf-blockhl svg{flex:none;opacity:0;transform:translateX(-4px);transition:opacity .15s,transform .2s}
.iwe-pf-blockhl:hover{text-decoration:underline!important;text-underline-offset:3px}
.iwe-pf-blockhl:hover svg,.iwe-pf-blockhl:focus-visible svg{opacity:1;transform:none}
.iwe-pf-blockhl:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:2px;border-radius:3px}
/* 关注中 / 粉丝页：用户卡片 */
.page-profile__content .userTeaser{display:flex;align-items:center;margin-bottom:12px;padding:10px 12px;border-radius:10px;background:var(--body-alt,#ededed);text-decoration:none!important;transition:background .15s}
.page-profile__content .userTeaser:hover{background:var(--body-darker,#dedede)}
.page-profile__content .userTeaser:focus-visible{outline:2px solid var(--primary,#1abc9c);outline-offset:2px}
.page-profile__content .userTeaser__right{min-width:0}
/* 空结果：图标 + 站点原文（筛到没结果时原文「没有结果」比「还没有内容」准确，文案不换） */
.page-profile__noResults{display:flex;flex-direction:column;align-items:center;gap:12px;padding:56px 16px;font-style:normal!important;font-size:14px}
.page-profile__noResults::before{content:"";width:44px;height:44px;opacity:.35;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 13.5 6.2 5.8A2.5 2.5 0 0 1 8.6 4h6.8a2.5 2.5 0 0 1 2.4 1.8L20 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5Z'/%3E%3Cpath d='M4 13.5h4.5l1.5 2.5h4l1.5-2.5H20'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 13.5 6.2 5.8A2.5 2.5 0 0 1 8.6 4h6.8a2.5 2.5 0 0 1 2.4 1.8L20 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5Z'/%3E%3Cpath d='M4 13.5h4.5l1.5 2.5h4l1.5-2.5H20'/%3E%3C/svg%3E") center/contain no-repeat}
/* 手机 */
@media (max-width:767.98px){
  /* 横幅：站点在 ≤575px 的屏上把它设成 1.2:1（390 宽给 322px 高），横幅原图是 1500×430，被裁成近似正方形；
     改成 2.4:1 的宽条，能看到更多原图。头像 250px → 112px，压住横幅一半 */
  .page-profile .page-profile__header__background{aspect-ratio:2.4/1!important;height:auto!important}
  .page-profile .page-profile__header__background img{height:100%!important;object-fit:cover}
  .page-profile__header__avatar{height:auto!important;margin-top:-56px!important}
  .page-profile__header__avatar .avatar{width:112px!important;height:112px!important;margin:0 auto}
  .iwe-pf-stats{justify-content:center}
  /* 右栏入口：两列网格 → 一行横向滑动的胶囊 */
  .page-profile .sidebar__links{margin:16px 0 8px!important;background:transparent!important;box-shadow:none!important;border-radius:0!important}
  .page-profile .sidebar__links>.block__content{padding:0!important}
  .page-profile .sidebar__links ul{display:flex;gap:8px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;padding:2px 0 6px;margin:0}
  .page-profile .sidebar__links ul::-webkit-scrollbar{display:none}
  .page-profile .sidebar__links li{display:block!important;flex:none;width:auto!important}
  .page-profile .sidebar__links li a{height:36px!important;padding:0 14px 0 12px!important;border-radius:18px!important;background:var(--body-alt,#ededed);white-space:nowrap;-webkit-tap-highlight-color:transparent}
  .page-profile .sidebar__links li a.active{background:var(--primary,#1abc9c)}
  .page-profile .sidebar__links li a .icon{margin-right:6px}
  .page-profile__content .iwe-pf-about{margin:0 15px;padding:14px 14px 10px}
}
@media (prefers-reduced-motion:reduce){.iwe-pf-blockhl svg,.page-profile__content .userTeaser{transition:none}}
`,
    scan() {
      const r = route();
      if (!r) return;
      fixTexts();
      headerStats(r);
      backfill(r.username);
      const side = sidebar(r);
      if (r.tab === '') { overview(r); commentsHeading(r); }
      peopleHeading(r);
      filters(side);
      revealActiveTab();
    },
    leave() {
      dropFilters();
      lastActive = null;
    },
  });
})();

// ── 99-profilescroll.js ─────────────────────────────────────────
// 作者页内切换（视频 / 图片 / 发布 / 播放列表 / 关注中 / 粉丝 …）时的滚动位置：
// 站点的路由每次切换都会把页面滚回顶端；这里改成回到「列表顶部」——头部（横幅 + 头像栏）下面（见 88-site.js 的 scrollListTop）。
// 还看得到头部时就停在原处；用户自己滚动 / 点击 / 按键就立刻放手（不和用户抢）。

(() => {
  const who = (path) => { const m = path.match(/^\/profile\/([^/?#]+)/); return m && m[1]; };

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href^="/profile/"]');
    if (!a || a.target === '_blank') return;
    const to = new URL(a.href, location.origin);
    if (!who(location.pathname) || who(location.pathname) !== who(to.pathname)) return;
    if (to.pathname === location.pathname) return;
    if (a.closest('[data-iwe-pager-card]')) return; // 卡片里的作者链接是「去看这个作者」，不是切标签
    scrollListTop();
  }, true);
})();

// ── 99-sidenav.js ───────────────────────────────────────────────
// 侧栏导航增强（登录后）：
// 1. 加一个「订阅」项（放在「主页」下面），进 /subscriptions；
// 2. 「订阅 / 视频 / 图片 / 论坛」的子菜单改成悬停弹出：鼠标移到那一行，右边弹出一个和头像菜单、「创造」悬停菜单同款的小菜单
//    （直接用站点的 .dropdown__content 外观），替代原来点箭头在侧栏里原地展开的写法；
//      订阅 → 视频 / 图像 / 帖子；视频、图片 → 站点的分类（AI生成、Blender、HMV……）；论坛 → 最近、公告。
// 触屏 / 没有悬停的设备：保持站点原来的点箭头展开，不弹菜单。侧栏收起（只剩图标）时同样可以悬停弹出。
//
// 站点侧栏：.page > .menu > ul > li > div.menu__item > a（> .icon + .text）；有子菜单的项后面多一个按钮，点开出现 ul.menu__children。

(() => {
  defineStrings(
    { snSubs: '订阅', snVideos: '视频', snImages: '图像', snPosts: '帖子', snRecent: '最近', snAnnounce: '公告', snForum: '论坛', snSort: '排列方式', snTags: '标签', snNew: '最新', snHot: '流行', snPop: '人气', snViews: '最多人观看', snLikes: '最多赞',
      sn_cat_ai_generated: 'AI生成', sn_cat_blender: 'Blender', sn_cat_hmv: 'HMV', sn_cat_honey_select: '甜心选择', sn_cat_koikatsu: '恋活', sn_cat_mikumikudance: 'MikuMikuDance', sn_cat_sfm: 'SFM', sn_cat_uncategorized: '未分类', sn_cat_virt_a_mate: 'Virt-A-Mate' },
    { snSubs: 'Subscriptions', snVideos: 'Videos', snImages: 'Images', snPosts: 'Posts', snRecent: 'Recent', snAnnounce: 'Announcements', snForum: 'Forum', snSort: 'Sort by', snTags: 'Tags', snNew: 'Latest', snHot: 'Trending', snPop: 'Popular', snViews: 'Most viewed', snLikes: 'Most liked',
      sn_cat_ai_generated: 'AI Generated', sn_cat_blender: 'Blender', sn_cat_hmv: 'HMV', sn_cat_honey_select: 'Honey Select', sn_cat_koikatsu: 'Koikatsu', sn_cat_mikumikudance: 'MikuMikuDance', sn_cat_sfm: 'SFM', sn_cat_uncategorized: 'Uncategorized', sn_cat_virt_a_mate: 'Virt-A-Mate' },
    { snSubs: '購読', snVideos: '動画', snImages: '画像', snPosts: '投稿', snRecent: '最近', snAnnounce: 'お知らせ', snForum: 'フォーラム', snSort: '並び順', snTags: 'タグ', snNew: '最新', snHot: 'トレンド', snPop: '人気', snViews: '閲覧数順', snLikes: 'いいね順',
      sn_cat_ai_generated: 'AI生成', sn_cat_blender: 'Blender', sn_cat_hmv: 'HMV', sn_cat_honey_select: 'ハニーセレクト', sn_cat_koikatsu: 'コイカツ', sn_cat_mikumikudance: 'MikuMikuDance', sn_cat_sfm: 'SFM', sn_cat_uncategorized: '未分類', sn_cat_virt_a_mate: 'Virt-A-Mate' },
  );
  // 图标：Font Awesome Free 6 Solid（CC BY 4.0，https://fontawesome.com/license/free），与站点菜单里的实心图标同一套
  const FA = {
    video: [576, 512, 'M0 128C0 92.7 28.7 64 64 64H320c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128zM559.1 99.8c10.4 5.6 16.9 16.4 16.9 28.2V384c0 11.8-6.5 22.6-16.9 28.2s-23 5-32.9-1.6l-96-64L416 337.1V320 192 174.9l14.2-9.5 96-64c9.8-6.5 22.4-7.2 32.9-1.6z'],
    image: [576, 512, 'M160 32c-35.3 0-64 28.7-64 64V320c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H160zM396 138.7l96 144c4.9 7.4 5.4 16.8 1.2 24.6S480.9 320 472 320H328 280 200c-9.2 0-17.6-5.3-21.6-13.6s-2.9-18.2 2.9-25.4l64-80c4.6-5.7 11.4-9 18.7-9s14.2 3.3 18.7 9l17.3 21.6 56-84C360.5 132 368 128 376 128s15.5 4 20 10.7zM192 128a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zM48 120c0-13.3-10.7-24-24-24S0 106.7 0 120V344c0 75.1 60.9 136 136 136H456c13.3 0 24-10.7 24-24s-10.7-24-24-24H136c-48.6 0-88-39.4-88-88V120z'],
    post: [512, 512, 'M96 96c0-35.3 28.7-64 64-64H448c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H80c-44.2 0-80-35.8-80-80V128c0-17.7 14.3-32 32-32s32 14.3 32 32V400c0 8.8 7.2 16 16 16s16-7.2 16-16V96zm64 24v80c0 13.3 10.7 24 24 24H296c13.3 0 24-10.7 24-24V120c0-13.3-10.7-24-24-24H184c-13.3 0-24 10.7-24 24zm208-8c0 8.8 7.2 16 16 16h48c8.8 0 16-7.2 16-16s-7.2-16-16-16H384c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16h48c8.8 0 16-7.2 16-16s-7.2-16-16-16H384c-8.8 0-16 7.2-16 16zM160 304c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16s-7.2-16-16-16H176c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16s-7.2-16-16-16H176c-8.8 0-16 7.2-16 16z'],
    comments: [640, 512, 'M208 352c114.9 0 208-78.8 208-176S322.9 0 208 0S0 78.8 0 176c0 38.6 14.7 74.3 39.6 103.4c-3.5 9.4-8.7 17.7-14.2 24.7c-4.8 6.2-9.7 11-13.3 14.3c-1.8 1.6-3.3 2.9-4.3 3.7c-.5 .4-.9 .7-1.1 .8l-.2 .2 0 0 0 0C1 327.2-1.4 334.4 .8 340.9S9.1 352 16 352c21.8 0 43.8-5.6 62.1-12.5c9.2-3.5 17.8-7.4 25.3-11.4C134.1 343.3 169.8 352 208 352zM448 176c0 112.3-99.1 196.9-216.5 207C255.8 457.4 336.4 512 432 512c38.2 0 73.9-8.7 104.7-23.9c7.5 4 16 7.9 25.2 11.4c18.3 6.9 40.3 12.5 62.1 12.5c6.9 0 13.1-4.5 15.2-11.1c2.1-6.6-.2-13.8-5.8-17.9l0 0 0 0-.2-.2c-.2-.2-.6-.4-1.1-.8c-1-.8-2.5-2-4.3-3.7c-3.6-3.3-8.5-8.1-13.3-14.3c-5.5-7-10.7-15.4-14.2-24.7c24.9-29 39.6-64.7 39.6-103.4c0-92.8-84.9-168.9-192.6-175.5c.4 5.1 .6 10.3 .6 15.5z'],
    clock: [512, 512, 'M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z'],
    tag: [448, 512, 'M0 80V229.5c0 17 6.7 33.3 18.7 45.3l176 176c25 25 65.5 25 90.5 0L418.7 317.3c25-25 25-65.5 0-90.5l-176-176c-12-12-28.3-18.7-45.3-18.7H48C21.5 32 0 53.5 0 80zm112 32a32 32 0 1 1 0 64 32 32 0 1 1 0-64z'],
    bullhorn: [576, 512, 'M480 32c0-12.9-7.8-24.6-19.8-29.6s-25.7-2.2-34.9 6.9L381.7 53c-48 48-113.1 75-181 75H192 160 64c-35.3 0-64 28.7-64 64v96c0 35.3 28.7 64 64 64l0 128c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32V352l8 0c67.9 0 133 27 181 75l43.6 43.6c9.2 9.2 22.9 11.9 34.9 6.9s19.8-16.6 19.8-29.6V300.4c18.6-8.8 32-32.5 32-60.4s-13.4-51.6-32-60.4V32zm-64 76.7V240 371.3C357.2 317.8 280.5 288 200.7 288H192V192h8.7c79.8 0 156.5-29.8 215.3-83.3z'],
    flame: [448, 512, 'M159.3 5.4c7.8-7.3 19.9-7.2 27.7 .1c27.6 25.9 53.5 53.8 77.7 84c11-14.4 23.5-30.1 37-42.9c7.9-7.4 20.1-7.4 28 .1c34.6 33 63.9 76.6 84.5 118c20.3 40.8 33.8 82.5 33.8 111.9C448 404.2 348.2 512 224 512C98.4 512 0 404.1 0 276.5c0-38.4 17.8-85.3 45.4-131.7C73.3 97.7 112.7 48.6 159.3 5.4zM225.7 416c25.3 0 47.7-7 68.8-21c42.1-29.4 53.4-88.2 28.1-134.4c-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5c-16.5-21-46-58.5-62.8-79.8c-6.3-8-18.3-8.1-24.7-.1c-33.8 42.5-50.8 69.3-50.8 99.4C112 375.4 162.6 416 225.7 416z'],
    crown: [576, 512, 'M309 106c11.4-7 19-19.7 19-34c0-22.1-17.9-40-40-40s-40 17.9-40 40c0 14.4 7.6 27 19 34L209.7 220.6c-9.1 18.2-32.7 23.4-48.6 10.7L72 160c5-6.7 8-15 8-24c0-22.1-17.9-40-40-40S0 113.9 0 136s17.9 40 40 40c.2 0 .5 0 .7 0L86.4 427.4c5.5 30.4 32 52.6 63 52.6H426.6c30.9 0 57.4-22.1 63-52.6L535.3 176c.2 0 .5 0 .7 0c22.1 0 40-17.9 40-40s-17.9-40-40-40s-40 17.9-40 40c0 9 3 17.3 8 24l-89.1 71.3c-15.9 12.7-39.5 7.5-48.6-10.7L309 106z'],
    eye: [576, 512, 'M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z'],
    heart: [512, 512, 'M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z'],
    bookmark: [384, 512, 'M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z'],
  };

  const svgStr = (name) => { const [w, hh, d] = FA[name]; return `<svg viewBox="0 0 ${w} ${hh}" fill="currentColor" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`; };

  // 站点的视频 / 图片分类（侧栏展开子菜单里那几项，按分类标签筛选）
  const CATS = ['ai_generated', 'blender', 'hmv', 'honey_select', 'koikatsu', 'mikumikudance', 'sfm', 'uncategorized', 'virt_a_mate'];
  const cats = (kind) => CATS.map((id) => ({ href: `/${kind}?tags=${id}&page=0`, label: t('sn_cat_' + id), icon: 'tag' }));
  // 视频 / 图片：先给五种排列方式，底部一个「标签」，悬停再弹出第三级（分类标签）
  const sorts = (kind) => [
    { head: t('snSort') },
    { href: `/${kind}?sort=date`, label: t('snNew'), icon: 'clock' },
    { href: `/${kind}?sort=trending`, label: t('snHot'), icon: 'flame', anchor: true },
    { href: `/${kind}?sort=popularity`, label: t('snPop'), icon: 'crown' },
    { href: `/${kind}?sort=views`, label: t('snViews'), icon: 'eye' },
    { href: `/${kind}?sort=likes`, label: t('snLikes'), icon: 'heart' },
    { sep: true },
    { label: t('snTags'), icon: 'tag', sub: cats(kind) },
  ];
  const MODEL = {
    '/subscriptions': () => [
      { href: '/subscriptions/videos', label: t('snVideos'), icon: 'video' },
      { href: '/subscriptions/images', label: t('snImages'), icon: 'image' },
      { href: '/subscriptions/posts', label: t('snPosts'), icon: 'post' },
    ],
    '/videos': () => sorts('videos'),
    '/images': () => sorts('images'),
    iwara: () => iwaraItems(),
    '/forum': () => [
      { href: '/forum', label: t('snForum'), icon: 'comments' },
      { href: '/forum?iwe=recent', label: t('snRecent'), icon: 'clock' },
      { href: '/forum/announcements', label: t('snAnnounce'), icon: 'bullhorn' },
    ],
  };

  // 「Iwara」分组：把「查找 / 链接 / 高级会员 / Wura / 常问问题」这几个站点项收进一个分组（放在论坛下面）。
  // 站点那几行只是藏起来（不搬 React 的节点），分组菜单里的项按它们现成的链接 / 文字 / 图标 / 颜色重新生成。
  const GROUPED = ['/page/links', '/account/premium', '/dashboard', '/page/faq'];
  function iwaraItems() {
    const menu = document.querySelector('.page > .menu');
    const out = [];
    const base = menu && menu.querySelector('.menu__item > a[href="/videos"] .text');
    const baseColor = base ? getComputedStyle(base).color : '';
    for (const href of GROUPED) {
      const a = menu && menu.querySelector(`.menu__item > a[href="${href}"]`);
      if (!a) continue;
      const svg = a.querySelector('.icon svg');
      const label = (a.querySelector('.text') || a).textContent.trim();
      out.push({ href, label, svgHtml: svg ? svg.outerHTML : '', color: (() => { const c = getComputedStyle(a.querySelector('.text') || a).color; return c === baseColor ? '' : c; })() });
    }
    return out;
  }

  const fine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
  // 点击跳转后站点会重绘侧栏，鼠标原地不动也会在新行上触发 pointerenter，子菜单便跟着「刷新」弹出来：跳转后 0.9 秒内不因悬停开菜单
  let quietUntil = 0;
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.page > .menu, .iwe-nav-pop')) { quietUntil = Date.now() + 900; } }, true);
  function go(href) {
    quietUntil = Date.now() + 900;
    history.pushState({}, '', href);
    dispatchEvent(new PopStateEvent('popstate'));
    scrollTo(0, 0);
    site.schedule();
  }
  const plain = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

  // ── 子菜单：有鼠标时悬停弹出（挂在 body 上用固定定位，不被侧栏的滚动容器裁掉）；触屏时点箭头 / 行右侧按钮弹出底部面板（可上下滑动）──
  let cur = null, curSub = null, timer = 0, back = null;
  const pops = new Set();
  function hideSub() { if (curSub) { curSub.classList.remove('show'); curSub = null; } }
  function hideNow() {
    clearTimeout(timer); hideSub();
    if (cur) { cur.classList.remove('show'); cur = null; }
    if (back) back.classList.remove('show');
  }
  // 延时关闭：到点时若鼠标仍在「侧栏行 / 一级 / 二级」任何一个上就不关（子菜单挂在 body 上，进入下一级时上一级会先触发 leave）
  let curRow = null;
  const hovering = () => [curRow, cur, curSub].some((e) => e && e.isConnected && e.matches(':hover'));
  const hideSoon = () => { clearTimeout(timer); timer = setTimeout(() => { if (hovering()) return; hideNow(); }, 200); };
  const keep = () => clearTimeout(timer);

  function row1(it, onNav) {
    const ico = h('span.icon.ml-3'); ico.innerHTML = it.svgHtml || svgStr(it.icon);
    const a = h('a.userDropdownContent__link', { href: it.href || '#', role: 'menuitem' }, ico, h('span.text.iwe-fly-label', it.label));
    if (it.color) for (const e of [a, ...a.children]) e.style.setProperty('color', it.color, 'important'); // 站点的菜单文字 / 图标各自有颜色，要逐个盖；默认灰就不动（深色模式跟站点）
    if (!it.sub) a.addEventListener('click', (e) => { if (!plain(e)) return; e.preventDefault(); hideNow(); go(it.href); });
    return a;
  }

  /** 一列菜单项。inline=true（触屏面板）时，带下一级的项在原地展开；否则（鼠标）悬停弹出第三级。 */
  function fillList(list, items, inline, parentPop) {
    for (const it of items) {
      if (it.head) { list.append(h('li.iwe-nav-head', it.head)); continue; }
      if (it.sep) { list.append(h('li.iwe-nav-sep')); continue; }
      const a = row1(it);
      const li = h('li', a);
      if (it.anchor) li.dataset.anchor = '1';
      if (it.sub) {
        li.classList.add('iwe-nav-hassub');
        a.append(h('span.iwe-nav-caret2', icon('chevronDown', 14)));
        if (inline) {
          const inner = h('ul.iwe-nav-inline');
          fillList(inner, it.sub, true);
          li.append(inner);
          a.addEventListener('click', (e) => { e.preventDefault(); li.classList.toggle('open'); });
        } else {
          a.addEventListener('click', (e) => e.preventDefault());
          const sp = h('div.dropdown__content.iwe-nav-pop.iwe-nav-subpop', { role: 'menu' });
          const sl = h('ul'); sp.append(sl);
          fillList(sl, it.sub, false);
          sp.addEventListener('pointerenter', keep);
          sp.addEventListener('pointerleave', hideSoon);
          document.body.append(sp); pops.add(sp);
          li.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'mouse') return;
            keep();
            if (curSub && curSub !== sp) curSub.classList.remove('show');
            const pr = parentPop.getBoundingClientRect(), r = li.getBoundingClientRect();
            sp.style.display = 'block'; sp.style.visibility = 'hidden';
            const ph = Math.min(sp.offsetHeight, innerHeight - 16);
            sp.style.display = ''; sp.style.visibility = '';
            sp.style.left = Math.round(pr.right) + 'px';
            sp.style.top = Math.round(Math.max(8, Math.min(r.top - 8, innerHeight - 8 - ph))) + 'px';
            sp.style.maxHeight = (innerHeight - 16) + 'px';
            sp.classList.add('show');
            curSub = sp;
          });
        }
      } else if (!inline && parentPop) { // 只有一级菜单的普通项才收起已展开的下一级；下一级自己的项不能把自己收了
        li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hideSub(); });
      }
      list.append(li);
    }
  }

  function buildPop(href, inline) {
    const list = h('ul');
    const pop = h('div.dropdown__content.iwe-nav-pop', { role: 'menu' }, list);
    fillList(list, MODEL[href](), inline, pop);
    pop.addEventListener('pointerenter', keep);
    pop.addEventListener('pointerleave', hideSoon);
    pop.__href = href;
    document.body.append(pop); pops.add(pop);
    return pop;
  }

  function ensureBack() {
    if (back && back.isConnected) return back;
    back = h('div.iwe-nav-back');
    back.addEventListener('pointerdown', (e) => { e.preventDefault(); hideNow(); });
    document.body.append(back);
    return back;
  }

  function bindRow(li, href) {
    const row = li.querySelector(':scope > .menu__item');
    if (!row) return;
    li.dataset.iweNav = href;
    row.append(h('span.iwe-nav-caret', icon('chevronDown', 14)));
    // 点「视频 / 图片」本身 → 直接进「流行」排序（而不是站点默认的最新）；Ctrl / 中键等仍走链接本身
    if (href === '/videos' || href === '/images') {
      const link = row.querySelector(':scope > a');
      if (link) link.addEventListener('click', (e) => {
        if (!plain(e)) return;
        e.preventDefault(); e.stopPropagation();
        hideNow(); go(`${href}?sort=trending`);
      }, true);
    }
    let pop = null, sheet = null;
    row.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !fine() || Date.now() < quietUntil) return;
      keep(); curRow = row;
      if (!pop || !pop.isConnected) pop = buildPop(href, false);
      if (cur && cur !== pop) { hideSub(); cur.classList.remove('show'); }
      const menu = row.closest('.menu'), mr = menu.getBoundingClientRect(), r = row.getBoundingClientRect();
      pop.style.display = 'block'; pop.style.visibility = 'hidden';
      const ph = Math.min(pop.offsetHeight, innerHeight - 16);
      // 有「锚点项」（视频 / 图片的「流行」）时，让它和被悬停的侧栏行在同一水平线上；没有就顶端对齐
      const anc = pop.querySelector('[data-anchor]');
      let off = 0;
      if (anc) { const ar = anc.getBoundingClientRect(), pr = pop.getBoundingClientRect(); off = ar.top + ar.height / 2 - pr.top - r.height / 2; }
      pop.style.display = ''; pop.style.visibility = '';
      pop.style.left = Math.round(mr.right) + 'px';
      pop.style.top = Math.round(Math.max(8, Math.min(r.top - off, innerHeight - 8 - ph))) + 'px';
      pop.style.maxHeight = (innerHeight - 16) + 'px';
      pop.classList.add('show');
      cur = pop;
    });
    row.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hideSoon(); });
    // 触屏：站点那个展开按钮（箭头）改为弹出底部面板；点文字仍是进该栏目首页
    row.addEventListener('click', (e) => {
      if (fine()) return;
      const btn = e.target.closest && e.target.closest('button');
      if (href !== 'iwara' && (!btn || !row.contains(btn))) return;
      e.preventDefault(); e.stopPropagation();
      hideNow();
      if (!sheet || !sheet.isConnected) { sheet = buildPop(href, true); sheet.classList.add('iwe-nav-sheet'); }
      ensureBack().classList.add('show');
      sheet.classList.add('show');
      cur = sheet;
    }, true);
  }

  // ── 「订阅」项：照「主页」项的结构造一个，插在它后面 ──
  function ensureSubsItem(menu) {
    const homeA = menu.querySelector('.menu__item > a[href="/"]');
    // 顺序：主页、查找、订阅——「订阅」插在站点的「查找」后面（没有查找就跟在主页后面）
    const searchA = menu.querySelector('.menu__item > a[href="/search"]');
    const homeLi = (searchA || homeA) && (searchA || homeA).closest('li');
    if (!homeLi) return null;
    let li = menu.querySelector('li[data-iwe-nav-subs]');
    if (li && li.isConnected && li.previousElementSibling === homeLi) return li;
    if (li) li.remove();
    const proto = homeA.querySelector('.icon svg');
    const svg = proto ? proto.cloneNode(false) : document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 384 512');
    svg.setAttribute('data-icon', 'bookmark');
    svg.innerHTML = `<path fill="currentColor" d="${FA.bookmark[2]}"/>`;
    const a = h('a', { href: '/subscriptions' }, h('div.icon', svg), h('div.text.text--inline', t('snSubs')));
    a.addEventListener('click', (e) => { if (!plain(e)) return; e.preventDefault(); e.stopPropagation(); go('/subscriptions'); });
    li = h('li', { 'data-iwe-nav-subs': '' }, h('div.menu__item', a));
    homeLi.after(li);
    return li;
  }

  function ensureIwaraItem(menu) {
    const forumA = menu.querySelector('.menu__item > a[href="/forum"]');
    const forumLi = forumA && forumA.closest('li');
    if (!forumLi) return null;
    // 藏起被收进分组的站点项
    for (const href of GROUPED) {
      const li = menu.querySelector(`.menu__item > a[href="${href}"]`);
      const l = li && li.closest('li');
      if (l && !l.hasAttribute('data-iwe-grouped')) l.setAttribute('data-iwe-grouped', '');
    }
    let li = menu.querySelector('li[data-iwe-nav-iwara]');
    if (li && li.isConnected && li.previousElementSibling === forumLi) return li;
    if (li) li.remove();
    const logo = document.querySelector('.header__logo svg');
    const svg = logo ? logo.cloneNode(true) : document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.removeAttribute('class');
    const a = h('a', { href: '/' }, h('div.icon', svg), h('div.text.text--inline', 'Iwara'));
    a.addEventListener('click', (e) => e.preventDefault());
    li = h('li', { 'data-iwe-nav-iwara': '' }, h('div.menu__item', a));
    forumLi.after(li);
    return li;
  }

  site.register('sideNav', {
    css: `
/* 悬停子菜单：外观由站点的 .dropdown__content 给（和头像菜单、「创造」悬停菜单同款），这里只管定位、显隐与图标大小 */
.dropdown__content.iwe-nav-pop{display:block;position:fixed;z-index:10030;top:0;left:0;margin:0;overscroll-behavior:contain;overflow-y:auto;scrollbar-width:thin;opacity:0;transform:translateX(-6px);visibility:hidden;pointer-events:none;transition:opacity .14s ease-in,transform .16s ease-in,visibility 0s linear .16s}
.dropdown__content.iwe-nav-pop.show{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .16s ease-out,transform .24s cubic-bezier(.2,.9,.3,1.15),visibility 0s}
.iwe-nav-pop ul{margin:0;padding:0;list-style:none;border-radius:5px}
.iwe-nav-pop li:first-child a{border-radius:5px 5px 0 0}
.iwe-nav-pop li:last-child a{border-radius:0 0 5px 5px}
.iwe-nav-pop .userDropdownContent__link{flex-direction:row!important;justify-content:flex-start!important;gap:12px}
.iwe-nav-pop .icon{display:inline-flex;align-items:center}
.iwe-nav-pop .icon svg{height:1em;width:auto}
.iwe-nav-caret{display:none}
.page > .menu li[data-iwe-grouped]{display:none!important}
/* 上半组只剩 主页 / 查找 / 订阅 后，和下面「视频」之间不再留那条空隙 */
.page > .menu > ul:has(li[data-iwe-nav-subs]){margin-bottom:0!important}
.page > .menu > ul:has(li[data-iwe-nav-subs]) + ul{margin-top:-8px}  /* 每组第一项站点自带 8px 上边距，一并抵掉 */
.page > .menu li[data-iwe-nav-iwara] .icon svg{height:1em;width:auto}
.iwe-nav-pop .iwe-nav-head{padding:12px 16px 6px;font-size:14px;font-weight:600;letter-spacing:-.01em;opacity:.85;pointer-events:none}
.iwe-nav-pop .iwe-nav-sep{height:1px;margin:4px 0;background:rgba(128,128,128,.25)}
.iwe-nav-pop .iwe-nav-hassub>a{padding-right:12px}
.iwe-nav-pop .iwe-nav-caret2{margin-left:auto;display:inline-flex;opacity:.55;transform:rotate(-90deg)}
.iwe-nav-pop .iwe-nav-inline{display:none;margin:0;padding:0 0 0 12px;list-style:none}
.iwe-nav-pop .iwe-nav-hassub.open>.iwe-nav-inline{display:block}
.iwe-nav-pop .iwe-nav-hassub.open>a .iwe-nav-caret2{transform:none}
.iwe-nav-pop{-webkit-overflow-scrolling:touch;touch-action:pan-y}
/* 触屏：底部面板（贴底、左右留边、可上下滑动）+ 半透明遮罩，点遮罩关闭 */
.iwe-nav-back{position:fixed;inset:0;z-index:10029;background:rgba(0,0,0,.35);opacity:0;visibility:hidden;transition:opacity .18s,visibility 0s linear .18s}
.iwe-nav-back.show{opacity:1;visibility:visible;transition:opacity .18s}
.dropdown__content.iwe-nav-pop.iwe-nav-sheet{left:8px!important;right:8px;top:auto!important;bottom:calc(8px + env(safe-area-inset-bottom));width:auto;max-height:72dvh!important;border-radius:14px;transform:translateY(16px)}
.dropdown__content.iwe-nav-pop.iwe-nav-sheet.show{transform:none}
.iwe-nav-sheet .userDropdownContent__link{min-height:44px}
@media (hover:hover) and (pointer:fine){
  /* 有鼠标：原地展开的写法让位给悬停菜单——藏起站点的展开箭头 / 子列表，换一个朝右的小箭头提示「这里有下一级」 */
  .page > .menu li[data-iwe-nav] > .menu__item > button,.page > .menu li[data-iwe-nav] > ul.menu__children,.page > .menu li[data-iwe-nav] .iwe-forum-toggle{display:none!important}
  .page > .menu.menu--open li[data-iwe-nav] > .menu__item{display:flex;align-items:center}
  .page > .menu li[data-iwe-nav] > .menu__item{position:relative}
  .page > .menu.menu--open .iwe-nav-caret{display:inline-flex;align-items:center;justify-content:center;position:absolute;right:14px;top:50%;width:16px;height:16px;margin:-8px 0 0;padding:0;opacity:.55;transform:rotate(-90deg);transition:opacity .15s}
  .page > .menu li[data-iwe-nav] > .menu__item:hover .iwe-nav-caret{opacity:1}
}
@media not all and (hover:hover) and (pointer:fine){
  /* 触屏：论坛和视频 / 图片一样，箭头点开底部面板——不再原地展开「最近」，箭头也不翻转 */
  .page > .menu li[data-iwe-nav] > ul.iwe-forum-children{display:none!important}
  .page > .menu li[data-iwe-nav] .iwe-forum-toggle{transform:none!important}
}
/* 侧栏图标列定宽：站点按各图标自己的宽度排，文字起点参差不齐（主页 63、订阅 55、高级会员 63…）；统一成同宽图标槽，文字对齐 */
.page > .menu .menu__item > a > .icon{box-sizing:content-box;flex:none;width:26px;display:flex;align-items:center;justify-content:center}
.page > .menu .menu__item > a > .icon svg{max-width:100%}
/* 展开 / 收缩：行高两态一致（原来收缩 36px、展开 40px，图标上下间距会跳），宽度走缓动，文字淡入 */
.page > .menu .menu__item > a{box-sizing:border-box;min-height:40px;align-items:center}
.page > .menu{overflow-x:hidden;transition:width .28s cubic-bezier(.22,1,.36,1),box-shadow .28s ease!important}
.page > .menu.iwe-nav-opening .menu__item > a > .text{animation:iwe-nav-fade .3s ease .06s both}
.page > .menu .menu__item > a{white-space:nowrap}
@keyframes iwe-nav-fade{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.page > .menu,.page > .menu .text{transition:none!important;animation:none!important}}
@media (prefers-reduced-motion:reduce){.dropdown__content.iwe-nav-pop{transition:none!important}}
`,
    scan() {
      const menu = document.querySelector('.page > .menu');
      if (!menu) { hideNow(); return; }
      // 文字淡入只在「收缩→展开」那一刻播（换页时站点会重绘菜单项，不该跟着闪）
      if (!menu.__iweOpenWatch) {
        menu.__iweOpenWatch = true;
        let was = menu.classList.contains('menu--open');
        new MutationObserver(() => {
          const on = menu.classList.contains('menu--open');
          if (on && !was) { menu.classList.add('iwe-nav-opening'); setTimeout(() => menu.classList.remove('iwe-nav-opening'), 450); }
          was = on;
        }).observe(menu, { attributes: true, attributeFilter: ['class'] });
      }
      if (api.signedIn()) ensureSubsItem(menu); else menu.querySelectorAll('li[data-iwe-nav-subs]').forEach((li) => li.remove()); // 令牌失效（站点换令牌被拒）后撤掉
      const iw = ensureIwaraItem(menu);
      if (iw && !iw.dataset.iweNav) bindRow(iw, 'iwara');
      for (const [href] of Object.entries(MODEL)) {
        const a = menu.querySelector(`.menu__item > a[href="${href}"]`);
        const li = a && a.closest('li');
        if (!li || li.dataset.iweNav) continue;
        bindRow(li, href);
      }
      // 当前就在订阅页：「订阅」项高亮（站点自己的项靠 a.active 和 aria-current）
      const sub = menu.querySelector('li[data-iwe-nav-subs] > .menu__item > a');
      if (sub) {
        const on = location.pathname.startsWith('/subscriptions');
        sub.classList.toggle('active', on);
        if (on) sub.setAttribute('aria-current', 'page'); else sub.removeAttribute('aria-current');
      }
      for (const p of pops) if (!p.isConnected) pops.delete(p);
    },
    leave: hideNow,
  });
  // 手机 / 窄屏：侧栏是点开的抽屉，点「主页 / 查找 / 订阅」跳转后顺手收起（站点自己只在点别的项时才收）。
  // 延后一拍，等站点自己的点击处理（跳转、重绘）跑完；收起走站点汉堡钮，保持它内部状态一致
  addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('.page > .menu .menu__item > a');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    const path = a.getAttribute('href');
    if (path !== '/' && path !== '/search' && path !== '/subscriptions') return;
    if (matchMedia('(min-width:992px)').matches) return;
    setTimeout(() => {
      const menu = document.querySelector('.page > .menu');
      const tgl = document.querySelector('.header__menu');
      if (menu && menu.classList.contains('menu--open') && tgl) tgl.click();
    }, 60);
  }, true); // 捕获阶段：「订阅」项自己的点击处理会 stopPropagation
  addEventListener('scroll', hideNow, { passive: true });
  addEventListener('resize', hideNow);
})();

// ── 99-subfilter.js ─────────────────────────────────────────────
// 订阅页（/subscriptions/videos、/subscriptions/images）右栏的「筛选」卡：排序 / 评级 / 年月 / 标签 + 已保存筛选。
// 原版订阅页只有一份按发布时间倒序的列表，没有任何筛选入口。
//
// 接口实测（api.iwara.tv /videos、/images，subscribed=true）：
// - sort / date / tags / rating 都生效，并且叠加在关注集合上（筛完仍只有关注的作者）；不带 sort 时等同 sort=date。
// - tags 是「同时包含」；不存在的标签、非法日期（2024-13）、空的 tags= 都是 500，所以取值只能来自选项和词库。
// - 站点自己按地址拼参数、决定重不重拉都靠不住，所以列表请求发出前按「当前地址栏」重写筛选参数，
//   站点不重拉时推它一把——都在 88-site.js 的 listSync 里。改筛选只需改地址 + popstate，不刷新页面。
// - 视频 / 图像两个 tab 共用一套筛选：菜单里互切时带上当前筛选。
// - 评级默认「全部」（用户要求，2026-11-24）：地址栏没写 rating 就按 all 发，不跟站点侧栏的评级开关。
//
// 排序项顺序：「最新」排第一，因为它就是默认项；其余跟热门列表一致。
// 帖子（/subscriptions/posts）的接口不吃这些参数，不出现。
//
// 文件末尾另有视频 / 图库列表页（/videos、/images）的「评级」卡：原版那里只有侧栏的全站评级开关，
// 地址里的 rating 只在整页打开时生效、之后改了站点不重拉（同样交给 listSync）。
// 那里的默认评级跟站点侧栏开关（localStorage 'rating'），与原版列表一致。
//
// 卡片外壳、分段按钮、年月下拉给作者页的视频 / 图片标签页复用（99-profile.js），样式类名（iwe-sf-*）也是共用的。

// 在本文件里赋值：{ makeCard, seg, dateRow, section, setParam, SORTS, SORT_ICONS }
let iweSubFilterKit = null;

(() => {

defineStrings({
  subfilter_title: '筛选',
  subfilter_sort: '排序',
  subfilter_rating: '评级',
  subfilter_date: '发布时间',
  subfilter_tags: '标签',
  subfilter_anyYear: '不限年份',
  subfilter_anyMonth: '全年',
  subfilter_month: '{n} 月',
  subfilter_active: '{n} 项生效',
  'subfilter.sort.date': '最新',
  'subfilter.sort.trending': '趋势',
  'subfilter.sort.popularity': '人气',
  'subfilter.sort.likes': '点赞',
  'subfilter.sort.views': '观看',
  'subfilter.rating.all': '全部',
  'subfilter.rating.general': '全年龄',
  'subfilter.rating.ecchi': '成人',
}, {
  subfilter_title: 'Filters',
  subfilter_sort: 'Sort',
  subfilter_rating: 'Rating',
  subfilter_date: 'Published',
  subfilter_tags: 'Tags',
  subfilter_anyYear: 'Any year',
  subfilter_anyMonth: 'Whole year',
  subfilter_month: 'Month {n}',
  subfilter_active: '{n} active',
  'subfilter.sort.date': 'Latest',
  'subfilter.sort.trending': 'Trending',
  'subfilter.sort.popularity': 'Popular',
  'subfilter.sort.likes': 'Likes',
  'subfilter.sort.views': 'Views',
  'subfilter.rating.all': 'All',
  'subfilter.rating.general': 'General',
  'subfilter.rating.ecchi': 'Ecchi',
}, {
  subfilter_title: '絞り込み',
  subfilter_sort: '並び替え',
  subfilter_rating: '評価',
  subfilter_date: '投稿日',
  subfilter_tags: 'タグ',
  subfilter_anyYear: '年を指定しない',
  subfilter_anyMonth: '通年',
  subfilter_month: '{n} 月',
  subfilter_active: '{n} 件適用中',
  'subfilter.sort.date': '新着',
  'subfilter.sort.trending': 'トレンド',
  'subfilter.sort.popularity': '人気',
  'subfilter.sort.likes': 'いいね',
  'subfilter.sort.views': '再生数',
  'subfilter.rating.all': 'すべて',
  'subfilter.rating.general': '一般',
  'subfilter.rating.ecchi': 'エッチ',
});

const ROUTE = /^\/subscriptions\/(videos|images)$/;
const SORTS = ['date', 'trending', 'popularity', 'likes', 'views'];
const RATINGS = ['all', 'general', 'ecchi'];
const FIRST_YEAR = 2010;

const params = () => new URLSearchParams(location.search);
const DEFAULT_RATING = 'all';
const FILTER_KEYS = ['sort', 'date', 'tags', 'rating'];

// 订阅列表请求发出前：筛选参数一律按当前地址栏重写（站点带的旧值、空值全部丢掉）。帖子 tab 的接口不吃这些参数，统统去掉。
// 改写与「站点不重拉时推一把」都在 88-site.js 的 listSync 里
listSync.register({
  feature: 'subFilter',
  api: (path) => { const m = path.match(/^\/subscriptions\/(videos|images|posts)$/); return m ? '/' + m[1] : null; },
  accept: (u) => u.searchParams.get('subscribed') === 'true',
  rewrite(u, sp) {
    for (const k of FILTER_KEYS) u.searchParams.delete(k);
    if (u.pathname === '/posts') return;
    const sort = sp.get('sort'), date = sp.get('date'), tags = sp.get('tags'), rating = sp.get('rating');
    u.searchParams.set('rating', RATINGS.includes(rating) ? rating : DEFAULT_RATING);
    if (SORTS.includes(sort)) u.searchParams.set('sort', sort);
    if (date && /^\d{4}(-\d{2})?$/.test(date)) u.searchParams.set('date', date);
    if (tags) u.searchParams.set('tags', tags);
  },
});
const curSort = () => (SORTS.includes(params().get('sort')) ? params().get('sort') : 'date');
const curRating = () => { const r = params().get('rating'); return RATINGS.includes(r) ? r : DEFAULT_RATING; };

/** 改一个参数并回到第一页。排序、评级换回默认项也显式写值，地址里看得出当前选的是什么。 */
function setParam(key, value) {
  const url = new URL(location.href);
  if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
  url.searchParams.delete('page');
  listNavigate(url);
}

/** 筛选卡里生效的项数（排序不是「最新」、评级不是「全部」、选了日期各算一项；标签在自己的卡里） */
function activeCount() {
  return (curSort() !== 'date' ? 1 : 0) + (curRating() !== DEFAULT_RATING ? 1 : 0) + (params().get('date') ? 1 : 0);
}

/** 筛选卡的重置：排序、评级、日期回默认，标签不动 */
function resetFilters() {
  const url = new URL(location.href);
  for (const k of ['sort', 'rating', 'date', 'page']) url.searchParams.delete(k);
  listNavigate(url);
}

const SORT_ICONS = { date: 'clock', trending: 'trendUp', popularity: 'star', likes: 'heart', views: 'eye' };
const RATING_ICONS = { all: 'layers', general: 'shield', ecchi: 'flame' };

function seg(options, value, labelOf, iconOf, onPick) {
  return h('div.iwe-sf-seg', { role: 'radiogroup' }, options.map((v) => h('button' + (v === value ? '.on' : ''), {
    type: 'button', role: 'radio', 'aria-checked': String(v === value),
    onclick: () => { if (v !== value) onPick(v); },
  }, icon(iconOf[v], 15), h('span', labelOf(v)))));
}

function dateRow() {
  const [y = '', m = ''] = (params().get('date') || '').split('-');
  const now = new Date().getFullYear();
  const yearSel = h('select.iwe-sf-select', { 'aria-label': t('subfilter_date'), onchange: () => setParam('date', yearSel.value) },
    h('option', { value: '' }, t('subfilter_anyYear')),
    Array.from({ length: now - FIRST_YEAR + 1 }, (_, i) => String(now - i)).map((v) => h('option', { value: v, selected: v === y }, v)));
  const monthSel = h('select.iwe-sf-select', { 'aria-label': t('subfilter_date'), disabled: !y, onchange: () => setParam('date', monthSel.value ? `${y}-${monthSel.value}` : y) },
    h('option', { value: '' }, t('subfilter_anyMonth')),
    Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')).map((v) => h('option', { value: v, selected: v === m }, t('subfilter_month', { n: +v }))));
  return h('div.iwe-sf-date', yearSel, monthSel);
}

const filterQuery = () => { const sp = params(); sp.delete('page'); return sp.toString(); };

// 菜单链接：视频 / 图像带上当前筛选，帖子不带。站点的路由链接只认它自己的路径、不带参数，
// 所以当前地址有筛选时拦下点击，自己改地址（新标签页打开等修饰键点击不管，走改过的 href）
function menuTarget(a) {
  const m = (a.getAttribute('href') || '').match(/^\/subscriptions\/(videos|images|posts)/);
  if (!m) return null;
  const q = m[1] === 'posts' ? '' : filterQuery();
  return '/subscriptions/' + m[1] + (q ? '?' + q : '');
}
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest('.page-subscriptions__menu a[href]');
  if (!a || !ROUTE.test(location.pathname) || site.isOff('subFilter') || !filterQuery()) return;
  const to = menuTarget(a);
  if (!to) return;
  e.preventDefault(); e.stopPropagation();
  listNavigate(to);
  scrollTo({ top: 0 });
}, true);

const section = (label, ...kids) => h('div.iwe-sf-sec', h('div.iwe-sf-label', label), ...kids);

/**
 * 一张右栏卡片：标题行与站点「按标签过滤」「按日期过滤」同一套结构（.block--header / .block__header），右上角是重置钮。
 * 窄屏上卡片默认收起，点标题行展开（宽屏标题行不可点）。
 */
function makeCard(kind, title, onReset) {
  const badge = h('span.iwe-sf-badge', { hidden: true });
  const reset = iweTagFilterKit.resetButton((e) => { e.stopPropagation(); onReset(); });
  const header = h('div.block__header.iwe-has-reset.iwe-sf-hd', {
    onclick: () => { const open = card.classList.toggle('open'); header.setAttribute('aria-expanded', String(open)); },
    'aria-expanded': 'false',
  }, h('div.text.text--h3.text--bold', title), badge, h('span.iwe-sf-chev', icon('chevronDown', 16)), reset);
  const body = h('div.block__content.iwe-sf-body');
  const card = h('div.block.block--padding.block--margin.block--header.iwe-sf', { 'data-iwe-subfilter': kind }, header, body);
  return { card, body, badge, reset };
}

iweSubFilterKit = { makeCard, seg, dateRow, section, setParam, SORTS, SORT_ICONS };

// 两张卡常驻：筛选卡只在参数变化时重画内容；标签卡里是增强版标签筛选的实例（有输入框，绝不能跟着重画）
let filterCard = null, tagCard = null, tagInst = null, sig = null;

function build(col) {
  filterCard = makeCard('filter', t('subfilter_title'), resetFilters);
  tagCard = makeCard('tags', t('subfilter_tags'), () => {
    const url = new URL(location.href);
    url.searchParams.delete('tags'); url.searchParams.delete('page');
    listNavigate(url);
  });
  col.append(filterCard.card, tagCard.card);
  tagInst = iweTagFilterKit.mount(tagCard.body);
  sig = null;
}

function paint() {
  const n = activeCount();
  filterCard.badge.textContent = n ? t('subfilter_active', { n }) : '';
  filterCard.badge.hidden = !n;
  filterCard.reset.classList.toggle('show', n > 0);
  filterCard.reset.tabIndex = n ? 0 : -1;
  const tagCount = (params().get('tags') || '').split(',').filter(Boolean).length;
  tagCard.badge.textContent = tagCount ? t('subfilter_active', { n: tagCount }) : '';
  tagCard.badge.hidden = !tagCount;
  tagCard.reset.classList.toggle('show', tagCount > 0);
  tagCard.reset.tabIndex = tagCount ? 0 : -1;
  // replaceChildren 会把 null 当成文字 "null" 插进去：用 add()，它会跳过空项
  add(clear(filterCard.body), [
    section(t('subfilter_sort'), seg(SORTS, curSort(), (v) => t('subfilter.sort.' + v), SORT_ICONS, (v) => setParam('sort', v))),
    section(t('subfilter_rating'), seg(RATINGS, curRating(), (v) => t('subfilter.rating.' + v), RATING_ICONS, (v) => setParam('rating', v))),
    section(t('subfilter_date'), dateRow()),
  ]);
}

site.register('subFilter', {
  match: (path) => ROUTE.test(path),
  css: `
/* 站点的 .block__header 是居中的竖排；我们的标题行要横排：标题 + 角标靠左，重置钮在右上角 */
.iwe-sf .iwe-sf-hd{display:flex;flex-direction:row;justify-content:flex-start;align-items:center;gap:8px;padding-right:34px}
.iwe-sf-badge{padding:2px 8px;border-radius:10px;background:var(--primary-dark);color:var(--text);font-size:.75rem;white-space:nowrap}
.iwe-sf-badge[hidden]{display:none}
.iwe-sf-chev{display:none;margin-left:auto;transition:transform .2s var(--ease)}
.iwe-sf.open .iwe-sf-chev{transform:rotate(180deg)}
.iwe-sf-sec{margin-bottom:14px}
.iwe-sf-sec:last-child{margin-bottom:0}
.iwe-sf-label{margin-bottom:8px;font-size:.8rem;font-weight:700;color:var(--text);opacity:.65}
.iwe-sf-seg{display:flex;flex-wrap:wrap;gap:6px}
.iwe-sf-seg button{appearance:none;display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 11px 0 9px;border:0;border-radius:5px;background:var(--body-darker);color:var(--text);font:inherit;font-size:.85rem;cursor:pointer;transition:background .15s}
.iwe-sf-seg button:hover:not(.on){background:var(--body)}
.iwe-sf-seg button.on{background:var(--primary-dark);font-weight:600;cursor:default}
.iwe-sf-seg .ic{flex:none;opacity:.7}
.iwe-sf-seg button.on .ic{opacity:1}
.iwe-sf-seg button:focus-visible,.iwe-sf-select:focus-visible{outline:2px solid var(--primary);outline-offset:2px}
.iwe-sf-date{display:flex;gap:8px}
.iwe-sf-select{appearance:none;-webkit-appearance:none;flex:1;min-width:0;height:34px;padding:0 30px 0 10px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%23888' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center;background-size:12px;border:1px solid rgba(128,128,128,.4);border-radius:5px;background-color:var(--body);color:var(--text);font:inherit;font-size:.85rem;cursor:pointer}
.iwe-sf-select:disabled{opacity:.45;cursor:default}
/* 栏里卡片之间的间距：站点默认 30px，收紧到 16px（与视频 / 图库页右栏一致） */
.iwe-sf-col>.block.block--margin{margin-bottom:16px}
/* 宽屏：整列钉在顶栏下，比视口高时栏内可滚、滚到头带动页面（88-site.js 的 stickySidebar）；栏里原来各自钉住的卡片改回普通排布 */
@media (min-width:992px){
  .iwe-sf-col{position:sticky;top:80px;--iwe-sticky:1;align-self:flex-start;scrollbar-width:thin}
  .iwe-sf-col>.block{position:static!important}
}
/* 窄屏：右栏在列表上方，两张卡默认收起，点标题行展开 */
@media (max-width:991.98px){
  .iwe-sf-hd{cursor:pointer}
  .iwe-sf:not(.open) .iwe-sf-hd{margin-bottom:0}
  .iwe-sf-chev{display:inline-flex}
  .iwe-sf:not(.open) .iwe-sf-body{display:none}
}
@media (prefers-reduced-motion:reduce){.iwe-sf-chev{transition:none}}
`,
  scan() {
    const menu = document.querySelector('.page-subscriptions__menu');
    const menuBlock = menu && menu.closest('.block');
    if (!menuBlock || !menuBlock.parentElement || !iweTagFilterKit) return;
    const col = menuBlock.parentElement;
    if (!filterCard || !filterCard.card.isConnected || filterCard.card.parentElement !== col || !tagCard.card.isConnected) {
      if (filterCard) { filterCard.card.remove(); tagCard.card.remove(); }
      build(col);
    }
    col.classList.add('iwe-sf-col');
    stickySidebar(col); // 钉在顶栏下；比视口高时栏内可滚，滚到头带动页面
    // 翻页方式那张卡会插在菜单卡后面；筛选卡、标签卡（最长）始终放最后
    if (col.lastElementChild !== tagCard.card || tagCard.card.previousElementSibling !== filterCard.card) col.append(filterCard.card, tagCard.card);
    listSync.watch(); // 站点自己的路由跳转（菜单链接）不发 popstate，靠 scan 补看一眼
    const next = [location.search, env.lang].join('|');
    if (next !== sig) { sig = next; paint(); }
    if (tagInst) tagInst.sync();
    // 悬停 / 中键打开时看到的地址与点击后去的一致
    for (const a of menu.querySelectorAll('a[href]')) {
      const to = menuTarget(a);
      if (to && a.getAttribute('href') !== to) a.setAttribute('href', to);
    }
  },
  leave() {
    if (filterCard) { filterCard.card.remove(); tagCard.card.remove(); }
    filterCard = tagCard = tagInst = null; sig = null;
    document.querySelectorAll('.iwe-sf-col').forEach((e) => e.classList.remove('iwe-sf-col'));
  },
});

// ── 视频 / 图库列表页的「评级」卡 ────────────────────────────────────

const LIST_ROUTE = /^\/(videos|images)$/;
/** 站点自己的评级设置（侧栏开关写在 localStorage 'rating'） */
const siteRating = () => { try { const r = localStorage.getItem('rating'); return RATINGS.includes(r) ? r : 'all'; } catch { return 'all'; } };
const listRating = (sp = params()) => (RATINGS.includes(sp.get('rating')) ? sp.get('rating') : siteRating());

// 列表请求的 rating 按地址栏写（没写就用站点设置）；其他参数站点自己处理得对，不碰。
// 只改主列表：带 user= 的是作者作品、带 subscribed 的是订阅，都不是这一页的列表
listSync.register({
  feature: 'ratingFilter',
  api: (path) => (LIST_ROUTE.test(path) ? path : null),
  accept: (u) => !u.searchParams.has('user') && !u.searchParams.has('subscribed') && !u.searchParams.has('exclude'),
  rewrite(u, sp) { u.searchParams.set('rating', listRating(sp)); },
});

function ratingCard(inModal) {
  const reset = iweTagFilterKit.resetButton(() => setParam('rating', ''));
  const body = h('div.block__content');
  // 手机「过滤器」浮窗：不带卡片，跟「翻页方式」「按标签过滤」一样直接铺在浮窗内边距里
  const card = inModal
    ? h('div.mt-4.iwe-rf', { 'data-iwe-ratingfilter': '' },
      h('div.iwe-has-reset', h('div.text.mb-2.text--bold', t('subfilter_rating'))), body)
    : h('div.block.col-12.block--padding.block--margin.block--header.iwe-rf', { 'data-iwe-ratingfilter': '' },
      h('div.block__header.iwe-has-reset', h('div.text.text--h3.text--bold', t('subfilter_rating'))), body);
  card.firstElementChild.append(reset);
  let sig = null;
  card.__paint = () => {
    const next = [location.search, siteRating(), env.lang].join('|');
    if (next === sig) return;
    sig = next;
    add(clear(body), seg(RATINGS, listRating(), (v) => t('subfilter.rating.' + v), RATING_ICONS, (v) => setParam('rating', v)));
    const show = listRating() !== siteRating();
    reset.classList.toggle('show', show);
    reset.tabIndex = show ? 0 : -1;
  };
  return card;
}

site.register('ratingFilter', {
  match: (path) => LIST_ROUTE.test(path),
  scan() {
    if (!iweTagFilterKit) return;
    listSync.watch();
    // 桌面右栏和手机「过滤器」浮窗里各有一份「排列方式」：评级卡紧跟在它后面
    for (const sort of document.querySelectorAll('.page .sortFilter, .modal .sortFilter')) {
      const anchor = sort.closest('.block') || sort;
      let card = anchor.nextElementSibling;
      if (!(card && card.hasAttribute('data-iwe-ratingfilter'))) {
        card = anchor.parentElement.querySelector(':scope > [data-iwe-ratingfilter]') || ratingCard(!!sort.closest('.modal'));
        anchor.after(card);
      }
      card.__paint();
    }
  },
  leave() { document.querySelectorAll('[data-iwe-ratingfilter]').forEach((e) => e.remove()); },
});

})();

// ── 99-substicky.js ─────────────────────────────────────────────
// 订阅页（/subscriptions/*）右侧的「视频 / 图像 / 帖子」菜单：列表很长时随滚动钉在顶栏下面（宽屏左右分栏时才生效；窄屏它在列表上方，不钉）。
// 包住它的列（col-lg-3）是 position:relative、和左边列表等高，所以 sticky 能一直跟到列表末尾。

site.register('subSticky', {
  match: (path) => /^\/subscriptions(\/|$)/.test(path),
  css: `
@media (min-width:992px){
  .page-subscriptions__menu{position:relative}
  .col-lg-3:has(>.block .page-subscriptions__menu)>.block:not(.iwe-pager-after){position:sticky;top:80px;z-index:2}
}
`,
});

// ── 99-totop.js ─────────────────────────────────────────────────
// 「回到顶部」按钮（几乎所有页面）：滚过一屏后从右下角弹出，点一下平滑回到顶部；回到顶部附近时淡出收起。
// 页面不够长、滚不到阈值的页面（登录、注册等）自然不会出现，所以不需要按路径筛。
// 出现与消失都带动画（淡入 + 上移 + 轻微回弹放大 / 淡出 + 下沉缩小），按下有按压反馈；系统设置了「减少动态效果」时只做淡入淡出、回顶也不滑动。

(() => {
  defineStrings({ totopLabel: '回到顶部' }, { totopLabel: 'Back to top' }, { totopLabel: 'ページ上部へ' });
  // 图标：Font Awesome Free 6 Solid arrow-up（CC BY 4.0，https://fontawesome.com/license/free），与站点菜单图标同一套
  const ARROW = [384, 512, 'M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z'];

  let btn = null, shown = false, ticking = false, bound = false;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const threshold = () => Math.max(480, innerHeight * 0.8);

  function build() {
    const tpl = document.createElement('template');
    tpl.innerHTML = `<svg viewBox="0 0 ${ARROW[0]} ${ARROW[1]}" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false"><path d="${ARROW[2]}"/></svg>`;
    const b = h('button.iwe-totop', { type: 'button', title: t('totopLabel'), 'aria-label': t('totopLabel'), tabindex: '-1', onclick: () => scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }) }, tpl.content.firstChild);
    document.body.append(b);
    return b;
  }
  function set(on) {
    if (!btn) btn = build();
    if (on === shown) return;
    shown = on;
    btn.classList.toggle('show', on);
    btn.tabIndex = on ? 0 : -1; // 收起后不能再被 Tab 聚焦到
  }
  function update() {
    ticking = false;
    set(scrollY > threshold());
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }

  site.register('backToTop', {
    css: `
.iwe-totop{position:fixed;right:20px;bottom:24px;z-index:150;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:var(--primary,#1ab394);color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.28);cursor:pointer;-webkit-tap-highlight-color:transparent;
  /* 收起：淡出 + 下沉 + 缩小（不回弹），动画结束后才 visibility:hidden，所以收起过程看得见 */
  opacity:0;transform:translateY(14px) scale(.8);visibility:hidden;pointer-events:none;
  transition:opacity .18s ease-in,transform .22s ease-in,visibility 0s linear .22s,background-color .15s}
/* 弹出：淡入 + 上移 + 轻微回弹放大 */
.iwe-totop.show{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .2s ease-out,transform .38s cubic-bezier(.34,1.56,.64,1),visibility 0s,background-color .15s}
.iwe-totop.show:hover{background:var(--primary-dark,#16967d);transform:translateY(-3px)}
.iwe-totop.show:active{transform:scale(.9);transition-duration:.08s}
.iwe-totop svg{transition:transform .25s ease}
.iwe-totop.show:hover svg{transform:translateY(-2px)}
.iwe-totop:focus-visible{outline:3px solid #fff;outline-offset:-5px;box-shadow:0 0 0 2px var(--primary,#1ab394),0 4px 14px rgba(0,0,0,.28)}
/* 窄屏：站点列表页底部有居中的「显示筛选」悬浮按钮，往上让开一段 */
@media (max-width:991px){.iwe-totop{right:14px;bottom:80px}}
@media (prefers-reduced-motion:reduce){.iwe-totop,.iwe-totop.show{transform:none!important;transition:opacity .15s linear,visibility 0s linear .15s}.iwe-totop.show{transition:opacity .15s linear,visibility 0s}.iwe-totop svg{transition:none!important}}
`,
    scan() {
      if (!bound) { bound = true; addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); }
      if (!btn) btn = build();
      update();
    },
  });
})();

// ── 99-videoplayer.js ───────────────────────────────────────────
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
    vp_loop: '循环播放', vp_theater: '剧院模式', vp_wide: '宽屏模式 (T)', vp_pip: '画中画', vp_aspect: '画面比例', vp_back: '返回', vp_aFit: '适应', vp_aFill: '填充', vp_aStretch: '拉伸', vp_aFitTip: '完整显示，留黑边', vp_aFillTip: '铺满画面，裁掉多余部分', vp_aStretchTip: '铺满画面，拉伸变形',
    vp_timeToggle: '点击切换剩余时间', vp_volume: '音量 {n}%', vp_muted: '已静音',
    vp_toggled: '{name}：{state}', vp_on: '开', vp_off: '关', vp_volumeTip: '音量', vp_muteLabel: '静音',
  }, {
    vp_play: 'Play (K)', vp_pause: 'Pause (K)', vp_mute: 'Mute (M)', vp_unmute: 'Unmute (M)',
    vp_fs: 'Full screen (F)', vp_fsExit: 'Exit full screen (F)', vp_more: 'More settings', vp_seek: 'Seek',
    vp_speed: 'Playback speed', vp_quality: 'Quality', vp_original: 'Original', vp_normal: 'Normal',
    vp_loop: 'Loop', vp_theater: 'Theater mode', vp_wide: 'Wide mode (T)', vp_pip: 'Picture in picture', vp_aspect: 'Aspect ratio', vp_back: 'Back', vp_aFit: 'Fit', vp_aFill: 'Fill', vp_aStretch: 'Stretch', vp_aFitTip: 'Show the whole picture', vp_aFillTip: 'Fill and crop the edges', vp_aStretchTip: 'Fill and distort',
    vp_timeToggle: 'Click to show remaining time', vp_volume: 'Volume {n}%', vp_muted: 'Muted',
    vp_toggled: '{name}: {state}', vp_on: 'on', vp_off: 'off', vp_volumeTip: 'Volume', vp_muteLabel: 'Mute',
  }, {
    vp_play: '再生 (K)', vp_pause: '一時停止 (K)', vp_mute: 'ミュート (M)', vp_unmute: 'ミュート解除 (M)',
    vp_fs: '全画面 (F)', vp_fsExit: '全画面を終了 (F)', vp_more: 'その他の設定', vp_seek: '再生位置',
    vp_speed: '再生速度', vp_quality: '画質', vp_original: 'オリジナル', vp_normal: '標準',
    vp_loop: 'ループ再生', vp_theater: 'シアターモード', vp_wide: 'ワイド表示 (T)', vp_pip: 'ピクチャー・イン・ピクチャー', vp_aspect: '画面比率', vp_back: '戻る', vp_aFit: '全体表示', vp_aFill: 'ズーム', vp_aStretch: '引き伸ばし', vp_aFitTip: '映像全体を表示', vp_aFillTip: '画面いっぱいに表示（端を切り取り）', vp_aStretchTip: '画面いっぱいに引き伸ばし',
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
    !!el.closest('.vjs-volume-bar, .vjs-menu, .vjs-menu-button, .iwe-vp-menu, [role=menu], [role=listbox], [role=dialog]'));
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
})();
