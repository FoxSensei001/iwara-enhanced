// 托管目录首页（index.html）：由 latest.json 生成的下载页，Vercel / Geist 风格。
// - 字体（Geist，SIL OFL）、截图、图标都和页面放在同一目录（extension/page/），没有统计、没有 Cookie
// - 唯一的对外请求：打开页面时向 addons.mozilla.org 的公开接口查 Firefox 版是否上架、商店里是哪个版本（不带 Cookie 和来源页）
// - 中文 / English / 日本語写在同一页，用 data-l 切换；语言默认按浏览器的语言偏好列表匹配，手动选过才记住
// - 推荐装法：油猴脚本（各浏览器、手机）和 Firefox 版（上架后），两者都会自动更新；Chrome 手动加载只作备选
// - 安装引导每步一句话，上面配一张「别的软件」的示意图（照真实界面画、固定浅色、标「示意图」、不可点，要点的地方用橙红圈 + 鼠标指针标注），
//   真按钮只在卡片底部；按访客的浏览器 / 系统显示对应的步骤
// - 不开脚本时显示中文和桌面 Chrome 的步骤，所有链接照常可用
// - hero 下面是按版本排的更新日志（tool/release-changelog.mjs）：只列重要的更新和优化，配静态截图和 HTML 示意图；shot-studio.jpg 只用作分享预览图
import { changelogSection, latestId, CHANGELOG_CSS } from './release-changelog.mjs';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// 一段文字的三种语言（参数是已经安全的 HTML 片段）
const L = (zh, en, ja) => `<span data-l="zh">${zh}</span><span data-l="en">${en}</span><span data-l="ja">${ja}</span>`;

const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/>',
  auto: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
  script: '<path d="M8 3H6a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2M16 3h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2"/>',
  firefox: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0-6.4 15.4M15.5 6.5C13 6 10 8 10.5 11s4 3.5 5.5 1.5"/>',
  chrome: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5h8.2M9 13.8 4.9 6.6M15 13.8l-4 7.1"/>',
  spark: '<path d="m12 3 1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8Z"/><path d="m19 15 .7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  filter: '<path d="M3 5h18l-7 8.5V19l-4 2v-7.5Z"/>',
  pages: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 15h2M11 15h2M15 15h2M7 9h10"/>',
  lang: '<path d="M4 5h8M8 3v2M11 5c-1 4-3.6 7-7 8M6 9c1.4 2 3.4 3.4 6 4M13 21l4-9 4 9M14.5 18h5"/>',
  tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  side: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M5.5 8h1M5.5 11h1"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/>',
  reload: '<path d="M20 12a8 8 0 1 1-2.3-5.7L20 8.6M20 4v4.6h-4.6"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
};
const ico = (name, size = 16, sw = 1.6, cls = '') => `<svg class="i${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</svg>`;

const MORE = [
  ['pages', L('经典翻页 / 无限滚动', 'Pager or infinite scroll', 'ページ送り / 無限スクロール'), L('跳到任意页，或改成无限滚动，选择会被记住。', 'Jump to any page, or switch to infinite scroll; it’s remembered.', '任意のページへ、または無限スクロールに。選択は記憶されます。')],
  ['tag', L('标签翻译与过滤', 'Tag translation & filters', 'タグ翻訳とフィルター'), L('标签显示成你的语言，列表能按多个标签过滤。', 'Tags in your language; filter lists by several tags.', 'タグを母国語で表示し、複数タグで絞り込み。')],
  ['lang', L('原地翻译', 'In-place translation', 'その場で翻訳'), L('评论、帖子、标题一键翻译，再点换回原文。', 'Translate comments, posts and titles in place; click again for the original.', 'コメントや投稿、タイトルをその場で翻訳。もう一度で原文に。')],
  ['pen', L('所见即所得编辑器', 'Live editor everywhere', 'どこでもライブエディター'), L('站内所有 Markdown 输入框换成同一个编辑器。', 'Every Markdown box on the site gets the same live editor.', 'サイト内の Markdown 入力欄をすべて同じエディターに。')],
  ['user', L('更好的作者页', 'Better creator pages', '見やすいクリエイターページ'), L('简介进卡片，作品可排序翻页，侧栏跟随。', 'Bio in a card, sortable uploads with paging, a sidebar that follows.', '自己紹介はカードに、作品は並べ替え・ページ送り、サイドバーは追従。')],
  ['side', L('侧栏快捷开关', 'Sidebar switches', 'サイドバーのスイッチ'), L('语言、分级、主题变成侧栏底部的图标开关。', 'Language, rating and theme become icon switches.', '言語・レーティング・テーマをアイコンで切り替え。')],
];

// 「还有更多」每一格顶上的小示意：静态 HTML，颜色用页面变量，跟随深浅色。
// 写样式时注意 L() 会生成三个内层 span，容器里只能用子选择器 `>`。
const bfSeg = (...xs) => `<span class="bf-seg">${xs.map((x, i) => `<b${i === 0 ? ' class="on"' : ''}>${x}</b>`).join('')}</span>`;
const BF = {
  pages: `<div class="bf bf-pg">
    ${bfSeg(L('翻页', 'Pages', 'ページ送り'), L('无限滚动', 'Infinite', '無限スクロール'))}
    <div class="bf-pgr"><i>${ico('chev', 12, 2, 'l')}</i><i>1</i><i>2</i><i class="on">3</i><i>4</i><i class="gap">…</i><i>42</i><i>${ico('chev', 12, 2, 'r')}</i><span class="bf-jump">${L('跳到', 'Go to', '移動')}<em>17</em></span></div>
  </div>`,
  tag: `<div class="bf bf-tg">
    <div><code>genshin_impact</code>${ico('arrow', 12, 2)}<b class="on">${L('原神', 'Genshin Impact', '原神')}</b></div>
    <div><code>blue_archive</code>${ico('arrow', 12, 2)}<b class="on">${L('碧蓝档案', 'Blue Archive', 'ブルーアーカイブ')}</b></div>
    <div><code>dance</code>${ico('arrow', 12, 2)}<b>${L('舞蹈', 'Dance', 'ダンス')}</b></div>
  </div>`,
  lang: `<div class="bf bf-tl">
    <i class="bf-av" style="--a:210"></i>
    <div><p class="o">${L('カメラワークが最高です！', 'カメラワークが最高です！', 'The camera work is superb!')}</p>
    <p>${L('镜头运动太棒了！', 'The camera work is superb!', 'カメラワークが最高です！')}</p>
    <span class="bf-pill">${ico('lang', 12, 1.8)}${L('已翻译 · 看原文', 'Translated · Original', '翻訳済み・原文')}</span></div>
  </div>`,
  pen: `<div class="bf bf-ed">
    <div class="bf-tb"><b>B</b><i>I</i><s>S</s><u></u><span>H</span><span>${ico('ext', 12, 2)}</span><span>${ico('eye', 12, 2)}</span></div>
    <div class="bf-doc"><b>${L('第 12 期更新', 'Episode 12 is out', '第12話を公開')}</b><p>${L('这次重做了<strong>镜头</strong>和灯光', 'New <strong>camera work</strong> and lighting', '<strong>カメラ</strong>と照明を作り直しました')}<i class="bf-caret"></i></p></div>
  </div>`,
  user: `<div class="bf bf-pf">
    <div class="bf-ph"><i class="bf-av" style="--a:330"></i><b>Amber Arc</b>${bfSeg(L('最新', 'Newest', '新しい順'), L('最热', 'Popular', '人気'), L('最多赞', 'Most liked', 'いいね順'))}</div>
    <div class="bf-th"><i style="--a:330;--b:280"></i><i style="--a:200;--b:240"></i><i style="--a:120;--b:160"></i><i style="--a:30;--b:350"></i></div>
  </div>`,
  side: `<div class="bf bf-sd">
    <div class="bf-nav"><i></i><i></i><i></i></div>
    <div class="bf-sw"><span>${ico('globe', 14)}<em>${L('中文', 'EN', '日本語')}</em></span><span class="on">${ico('eye', 14)}<em>R18</em></span><span>${ico('moon', 14)}</span></div>
  </div>`,
};

const FAQ = [
  [L('会自动更新吗？', 'Does it update itself?', '自動で更新されますか？'),
    L('油猴脚本由脚本管理器定期检查更新，Firefox 版由 Firefox 自动更新，都不用管。只有 Chrome 手动加载的扩展需要你自己覆盖新版（有新版时它会提示）。',
      'Yes. The userscript is updated by your script manager, and the Firefox add-on by Firefox. Only the manually loaded Chrome extension needs you to unzip new versions over it (it tells you when one is out).',
      'はい。ユーザースクリプトはスクリプト管理が、Firefox 版は Firefox が自動で更新します。手動で読み込んだ Chrome 拡張機能だけは、新しい版を上書きする必要があります（出たときにお知らせします）。')],
  [L('为什么 Chrome 应用商店里没有？', 'Why isn’t it on the Chrome Web Store?', 'なぜ Chrome ウェブストアにないのですか？'),
    L('Chrome 应用商店不收录面向这类网站的扩展。在 Chrome 上推荐用油猴脚本，功能一样，还能自动更新。',
      'The Chrome Web Store doesn’t accept extensions for sites like this. On Chrome, use the userscript: same features, and it updates itself.',
      'Chrome ウェブストアはこの種のサイト向けの拡張機能を受け付けません。Chrome ではユーザースクリプトがおすすめです。機能は同じで、自動更新されます。')],
  [L('会收集我的数据吗？', 'Does it collect my data?', 'データを収集しますか？'),
    L('不会，也不上报任何东西。对外请求只有：从 jsDelivr 下载标签词库；你点「翻译」时把那段文字发给谷歌翻译。其余都只发往 Iwara 自己的服务器。',
      'No, and nothing is sent to the developer. The only outside requests: the tag dictionary from jsDelivr, and the text you choose to translate, sent to Google Translate. Everything else goes to Iwara’s own servers.',
      'いいえ。開発者には何も送りません。外部へのリクエストは jsDelivr からのタグ辞書の取得と、「翻訳」を押した文章の Google 翻訳への送信だけです。それ以外は Iwara のサーバーにだけ送られます。')],
  [L('脚本和扩展能一起用吗？', 'Can I use the script and an extension together?', 'スクリプトと拡張機能を併用できますか？'),
    L('只启用一种。两个都开时只有先加载的那个生效。', 'Enable just one; if both are on, only the one that loads first runs.', 'どちらか 1 つだけ有効に。両方オンだと先に読み込まれた方だけが動きます。')],
  [L('设置会丢吗？', 'Will I lose my settings?', '設定は消えますか？'),
    L('不会。设置和模板存在网站自己的本地存储里，升级、换装法都在。iwara.tv 和 iwara.ai 各存各的。',
      'No. Settings and templates live in the site’s own storage, so updates and switching install methods keep them. iwara.tv and iwara.ai are stored separately.',
      'いいえ。設定とテンプレートはサイト側に保存されるので、更新や導入方法の変更でも残ります。iwara.tv と iwara.ai は別々です。')],
  [L('这是官方出品吗？', 'Is this official?', '公式のものですか？'),
    L('不是。这是社区做的非官方项目，与 Iwara 没有关联。请遵守网站规则。', 'No. It’s an unofficial community project, not affiliated with Iwara. Please follow the site’s rules.', 'いいえ。コミュニティによる非公式プロジェクトで、Iwara とは関係ありません。サイトのルールを守ってご利用ください。')],
];

// ── 示意图：照访客真正会看到的「别的软件」画（Chrome / Firefox / 资源管理器 / Tampermonkey / AMO 的配色、字体、控件） ──
// 2026-12-01 用户反馈：旧示意图和我们页面的 UI 太像，又放在真按钮正下方，很多人以为能点。所以：
// - 示意图固定用对方软件的浅色界面，不跟随本页主题，字体用系统字体（不是本页的 Geist）
// - 整块放在每步卡片最上面的「画面」区，左上角标「示意图」，不可点击、不可选中、对读屏隐藏
// - 要点的地方不再画成发光按钮，而是标注：橙红色圈 + 鼠标指针，像教程截图
// - 真正要用户点的按钮只放在卡片底部，与示意图隔开
const svg = (d, size = 10, sw = 1.6) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const SX = {
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  fwd: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  reload: '<path d="M20 12a8 8 0 1 1-2.3-5.7L20 8.6M20 4v4.6h-4.6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  puzzle: '<path d="M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
};
// Windows 的窗口按钮（大多数访客在 Windows 上）
const winCtl = `<span class="sx-wc"><i class="min"></i><i class="max"></i><i class="cls"></i></span>`;
// 鼠标指针：标在要点的地方
const cursor = '<svg class="sx-cur" width="16" height="20" viewBox="0 0 16 20"><path d="M1 1v15l4-3.6 2.6 6 2.6-1.1-2.5-5.9H13Z" fill="#fff" stroke="#111" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const tap = (html, cls = '') => `<span class="sx-tap${cls ? ' ' + cls : ''}">${html}${cursor}</span>`;
const fav = (cls) => `<i class="sx-fav ${cls}"></i>`;
// Chrome 窗口：标签栏 + 工具栏（地址栏）+ 页面
const chromeWin = ({ tab, favCls = '', url, lock = true, page, cls = '' }) => `<div class="sx sx-cr${cls ? ' ' + cls : ''}">
      <div class="sx-strip"><span class="sx-tab">${fav(favCls)}<span>${tab}</span></span><span class="sx-plus">+</span>${winCtl}</div>
      <div class="sx-tool"><span class="sx-navs">${svg(SX.back)}${svg(SX.fwd)}${svg(SX.reload)}</span><span class="sx-omni">${lock ? svg(SX.lock, 9) : ''}<span>${url}</span></span><span class="sx-navs">${svg(SX.puzzle, 11)}</span></div>
      <div class="sx-page">${page}</div></div>`;
// Firefox 窗口
const firefoxWin = ({ tab, favCls = '', url, page, cls = '' }) => `<div class="sx sx-ff${cls ? ' ' + cls : ''}">
      <div class="sx-strip"><span class="sx-tab">${fav(favCls)}<span>${tab}</span></span><span class="sx-plus">+</span>${winCtl}</div>
      <div class="sx-tool"><span class="sx-navs">${svg(SX.back)}${svg(SX.fwd)}${svg(SX.reload)}</span><span class="sx-omni">${svg(SX.lock, 9)}<span>${url}</span></span><span class="sx-navs">${svg(SX.puzzle, 11)}${svg(SX.menu, 11)}</span></div>
      <div class="sx-page">${page}</div></div>`;
// Tampermonkey 的图标（黑底两个白点）
const tmLogo = (cls = '') => `<span class="sx-tm${cls ? ' ' + cls : ''}"><i></i><i></i></span>`;
const ourIcon = (size) => `<img src="icon.png" alt="" width="${size}" height="${size}">`;
// Chrome（Material 3）的开关
const crTog = (on) => `<span class="cr-tog${on ? ' on' : ''}"><i></i></span>`;

const MOCK = {
  // tampermonkey.net 首页右侧的「下载」卡片
  store: () => chromeWin({ tab: L('首页 | Tampermonkey', 'Home | Tampermonkey', 'ホーム | Tampermonkey'), favCls: 'tm', url: 'tampermonkey.net',
    page: `<div class="tmw-hdr">${tmLogo()}<b>Tampermonkey<sup>®</sup></b></div>
      <div class="tmw-nav"><i></i><i></i><i></i></div>
      <div class="tmw-body"><div class="tmw-dl">${L('下载', 'Download', 'ダウンロード')}</div>
        <div class="tmw-tile">${tmLogo('lg')}<div class="sx-grow"><b>Tampermonkey</b><small>Chrome 120+</small></div>${tap(`<span class="tmw-btn">${L('去商店', 'Get from Store', 'ストアから入手')}</span>`)}</div></div>` }),
  // Chrome 应用商店里的 Tampermonkey
  cws: () => chromeWin({ cls: 'v-chrome', tab: 'Tampermonkey - ' + L('Chrome 应用商店', 'Chrome Web Store', 'Chrome ウェブストア'), favCls: 'cr', url: 'chromewebstore.google.com',
    page: `<div class="cws-hdr"><span class="sx-fav cr"></span><b>chrome</b> <span>${L('应用商店', 'web store', 'ウェブストア')}</span></div>
      <div class="cws-item">${tmLogo('lg')}<div class="sx-grow"><b>Tampermonkey</b><small>★★★★☆ · ${L('扩展程序', 'Extension', '拡張機能')}</small></div>${tap('<span class="cws-btn">' + L('添加至 Chrome', 'Add to Chrome', 'Chrome に追加') + '</span>')}</div>` }),
  // Edge 加载项里的 Tampermonkey
  edgeStore: () => chromeWin({ cls: 'v-edge', tab: L('Tampermonkey - Microsoft Edge 加载项', 'Tampermonkey - Microsoft Edge Add-ons', 'Tampermonkey - Microsoft Edge アドオン'), favCls: 'edge', url: 'microsoftedge.microsoft.com',
    page: `<div class="eds-hdr"><b>Microsoft Edge</b> ${L('加载项', 'Add-ons', 'アドオン')}</div>
      <div class="cws-item">${tmLogo('lg')}<div class="sx-grow"><b>Tampermonkey</b><small>Jan Biniok</small></div>${tap('<span class="eds-btn">' + L('获取', 'Get', '入手') + '</span>')}</div>` }),
  // Firefox 附加组件里的 Tampermonkey（电脑和 Android 的 Firefox 都一样）
  amoTm: () => firefoxWin({ cls: 'v-firefox', tab: L('Tampermonkey – 下载 Firefox 扩展', 'Tampermonkey – Get this Extension', 'Tampermonkey – Firefox 拡張機能'), favCls: 'amo', url: 'addons.mozilla.org',
    page: `<div class="amo-hdr"><small>Firefox Browser</small><b>ADD-ONS</b></div>
      <div class="amo-card"><div class="amo-name">${tmLogo('lg')}<b>Tampermonkey</b></div>
        ${tap(`<span class="amo-btn">${L('添加到 Firefox', 'Add to Firefox', 'Firefox へ追加')}</span>`, 'blk')}</div>` }),
  // App Store 里的 Userscripts（iPhone / iPad）
  iosStore: () => `<div class="sx sx-ios v-ios"><div class="ios-bar"><span>9:41</span><span class="ios-dots"><i></i><i></i><i></i></span></div>
      <div class="ios-app"><span class="ios-ic">{ }</span><div class="sx-grow"><b>Userscripts</b><small>Justin Wasack</small></div>${tap(`<span class="ios-btn">${L('获取', 'Get', '入手')}</span>`)}</div></div>`,
  // Chrome / Edge 的扩展详情页
  allow: () => chromeWin({ tab: L('扩展程序', 'Extensions', '拡張機能'), favCls: 'cr', url: '<span class="v-chrome">chrome</span><span class="v-edge">edge</span>://extensions/?id=…', lock: false,
    page: `<div class="crx-top">${svg(SX.menu, 12)}<b>${L('扩展程序', 'Extensions', '拡張機能')}</b></div>
      <div class="crx-card">
        <div class="crx-row">${tmLogo()}<b class="sx-grow">Tampermonkey</b></div>
        <div class="crx-row crx-line"><span class="sx-grow">${L('开启', 'On', 'オン')}</span>${crTog(true)}</div>
        <div class="crx-row crx-line crx-target"><span class="sx-grow">${L('允许用户脚本', 'Allow User Scripts', 'ユーザー スクリプトを許可')}</span>${tap(crTog(true))}</div>
        <div class="crx-row crx-line crx-dim"><span class="sx-grow">${L('网站访问权限', 'Site access', 'サイトへのアクセス')}</span><span class="crx-sel"></span></div>
      </div>` }),
  // Tampermonkey 的安装确认页
  tminstall: (v) => chromeWin({ tab: 'Tampermonkey', favCls: 'tm', url: 'chrome-extension://dhdg…/ask.html', lock: false,
    page: `<div class="tmi-hdr">${tmLogo('sm')}<b>Tampermonkey<sup>®</sup></b><small>by Jan Biniok</small></div>
      <div class="tmi-body"><div class="tmi-h">${L('用户脚本安装', 'Userscript installation', 'ユーザースクリプトのインストール')}</div>
        <div class="tmi-name">${ourIcon(22)}<div class="sx-grow"><b>Iwara Enhanced</b><small>${L('版本', 'Version', 'バージョン')} ${v}</small></div></div>
        <div class="tmi-btns">${tap(`<span class="tmi-btn">${L('安装', 'Install', 'インストール')}</span>`)}<span class="tmi-btn">${L('取消', 'Cancel', 'キャンセル')}</span></div></div>` }),
  // AMO 商品页
  amo: () => firefoxWin({ tab: L('Iwara Enhanced – 下载 Firefox 扩展', 'Iwara Enhanced – Get this Extension', 'Iwara Enhanced – Firefox 拡張機能'), favCls: 'amo', url: 'addons.mozilla.org',
    page: `<div class="amo-hdr"><small>Firefox Browser</small><b>ADD-ONS</b></div>
      <div class="amo-card"><div class="amo-name">${ourIcon(30)}<b>Iwara Enhanced</b></div>
        ${tap(`<span class="amo-btn">${L('添加到 Firefox', 'Add to Firefox', 'Firefox へ追加')}</span>`, 'blk')}</div>` }),
  // Firefox 的添加确认弹窗（挂在地址栏下面）
  ffprompt: () => firefoxWin({ tab: 'Iwara Enhanced', favCls: 'amo', url: 'addons.mozilla.org', cls: 'sx-dim',
    page: `<div class="ffp">
        <div class="ffp-h">${ourIcon(18)}<b>${L('添加 Iwara Enhanced？', 'Add Iwara Enhanced?', 'Iwara Enhanced を追加しますか？')}</b></div>
        <ul><li>${L('访问您在 iwara.tv 和 iwara.ai 上的数据', 'Access your data for iwara.tv and iwara.ai', 'iwara.tv と iwara.ai のデータへのアクセス')}</li></ul>
        <div class="ffp-btns"><span class="ff-btn">${L('取消', 'Cancel', 'キャンセル')}</span>${tap(`<span class="ff-btn pri">${L('添加', 'Add', '追加')}</span>`)}</div>
      </div>` }),
  // about:addons 里的条目
  ffdone: (v) => firefoxWin({ tab: L('附加组件管理器', 'Add-ons Manager', 'アドオンマネージャー'), favCls: 'puz', url: 'about:addons',
    page: `<div class="ffa"><div class="ffa-h">${L('管理您的扩展', 'Manage Your Extensions', '拡張機能の管理')}</div>
      <div class="ffa-card">${ourIcon(24)}<div class="sx-grow"><b>Iwara Enhanced</b><small>${v}</small></div><span class="ff-tog on"><i></i></span></div></div>` }),
  // Windows 资源管理器：解压出来的文件夹（zip 里文件在根目录，系统解压时按 zip 名建文件夹）
  folder: (v) => `<div class="sx sx-ex">
      <div class="ex-title"><span class="ex-dir"></span><span>${L('下载', 'Downloads', 'ダウンロード')}</span>${winCtl}</div>
      <div class="ex-addr">${svg(SX.back)}${svg(SX.fwd)}<span class="ex-path">${L('下载', 'Downloads', 'ダウンロード')} ${svg(SX.chev, 8)} iwara-enhanced-chromium-${v}</span></div>
      <div class="ex-list">
        <div class="ex-row"><span class="ex-dir"></span>icons</div>
        <div class="ex-row"><span class="ex-js"></span>iwara-enhanced.js</div>
        <div class="ex-row"><span class="ex-js"></span>manifest.json</div>
        <div class="ex-row"><span class="ex-js"></span>vendor-milkdown.js</div>
      </div></div>`,
  // chrome://extensions 顶栏：开发者模式
  devmode: () => chromeWin({ tab: L('扩展程序', 'Extensions', '拡張機能'), favCls: 'cr', url: 'chrome://extensions', lock: false,
    page: `<div class="crx-top">${svg(SX.menu, 12)}<b>${L('扩展程序', 'Extensions', '拡張機能')}</b><span class="sx-grow"></span><span class="crx-dev">${L('开发者模式', 'Developer mode', 'デベロッパー モード')}</span>${tap(crTog(true))}</div>
      <div class="crx-ghost"></div>` }),
  // 加载已解压的扩展程序
  unpacked: () => chromeWin({ tab: L('扩展程序', 'Extensions', '拡張機能'), favCls: 'cr', url: 'chrome://extensions', lock: false,
    page: `<div class="crx-top">${svg(SX.menu, 12)}<b>${L('扩展程序', 'Extensions', '拡張機能')}</b><span class="sx-grow"></span><span class="crx-dev">${L('开发者模式', 'Developer mode', 'デベロッパー モード')}</span>${crTog(true)}</div>
      <div class="crx-bar">${tap(`<span class="crx-pill">${L('加载已解压的扩展程序', 'Load unpacked', 'パッケージ化されていない拡張機能を読み込む')}</span>`)}<span class="crx-pill">${L('打包扩展程序', 'Pack extension', '拡張機能をパッケージ化')}</span><span class="crx-pill">${L('更新', 'Update', '更新')}</span></div>` }),
  // 扩展卡片：刷新按钮
  card: (v) => chromeWin({ tab: L('扩展程序', 'Extensions', '拡張機能'), favCls: 'cr', url: 'chrome://extensions', lock: false,
    page: `<div class="crx-ext"><div class="crx-row">${ourIcon(24)}<div class="sx-grow"><b>Iwara Enhanced <span class="crx-ver">${v}</span></b></div></div>
      <div class="crx-row crx-foot"><span class="crx-link">${L('详情', 'Details', '詳細')}</span><span class="crx-link">${L('移除', 'Remove', '削除')}</span><span class="sx-grow"></span>${tap(`<span class="crx-rl">${svg(SX.reload, 13, 2)}</span>`)}${crTog(true)}</div></div>` }),
};

// 每一步：上面是示意图（别的软件的画面），下面是我们的说明和真按钮
const step = (n, title, text, mock, action = '', cls = '') => `
          <li class="g-step${cls}">
            <figure class="shot" aria-hidden="true"><figcaption class="shot-tag">${ico('eye', 12, 2)}${L('示意图', 'Preview', 'イメージ')}</figcaption>${mock}</figure>
            <div class="g-head"><span class="g-n">${n}</span><b>${title}</b></div>
            <div class="g-text">${text}</div>
            ${action ? `<div class="g-act">${action}</div>` : ''}
          </li>`;

// 一步里的小步骤：写到「在哪个页面、点哪个按钮」这一级（2026-12-01 用户：「普通人不会用」）
const sub = (...items) => `<ol class="g-sub">${items.map((x) => `<li>${x}</li>`).join('')}</ol>`;
// 按浏览器显示不同内容：v-chrome / v-edge / v-firefox / v-ios / v-other（页面脚本按 UA 设置 html[data-vendor]，不开脚本时按 Chrome）
const V = (vendor, html) => `<span class="v-${vendor}">${html}</span>`;
// Tampermonkey 在各商店的地址；扩展详情页（chrome:// / edge://）网页不能直接链接，只能让用户复制到地址栏
const TM = {
  chrome: 'https://chromewebstore.google.com/detail/dhdgffkkebhmkfjojejmpbldmpobfkfo',
  edge: 'https://microsoftedge.microsoft.com/addons/detail/iikmkjmpaadaobahmlepeloendndfphd',
  firefox: 'https://addons.mozilla.org/firefox/addon/tampermonkey/',
  chromeDetails: 'chrome://extensions/?id=dhdgffkkebhmkfjojejmpbldmpobfkfo',
  edgeDetails: 'edge://extensions/?id=iikmkjmpaadaobahmlepeloendndfphd',
};
// 版本号比较：a < b 返回负数（构建时用；页面脚本里有一份同样的）
const cmpVer = (a, b) => { const x = String(a).split('.'), y = String(b).split('.'); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (+x[i] || 0) - (+y[i] || 0); if (d) return d; } return 0; };
// Firefox 商店版本说明：商店里比最新版旧 = 新版还在审核；{s} / {l} 在页面脚本里替换
const ffVerNote = (store, latestV) => cmpVer(store, latestV) < 0
  ? L(`商店里目前是 v${store}，v${latestV} 正在审核；装好后会自动更新到新版。`, `The store has v${store}; v${latestV} is in review. Once installed, it updates itself.`, `ストアは現在 v${store}。v${latestV} は審査中です。入れておけば自動で更新されます。`)
  : L(`商店里已是最新版 v${store}。`, `The store has the latest version, v${store}.`, `ストアは最新版 v${store} です。`);
const IOS_USERSCRIPTS = 'https://apps.apple.com/app/userscripts/id1463298887';

export function releasePage(latest, { repoUrl = '', baseUrl = '' } = {}) {
  const ff = latest.firefox;
  const ffReady = ff.channel === 'unlisted' || !!ff.listing;
  // 公开上架：没有商品页地址时先用扩展 ID 拼（AMO 的商品页认 ID），页面打开后查到上架状态再换成正式地址
  const ffHref = ff.channel === 'unlisted' ? ff.xpi : (ff.listing || `https://addons.mozilla.org/firefox/addon/${encodeURIComponent(ff.id)}/`);
  const v = esc(latest.version);
  const abs = (f) => (baseUrl ? `${esc(baseUrl)}/${f}` : f);
  const check = `<span class="ck">${ico('check', 15, 2)}</span>`;

  const copyAddr = (vendor, addr) => `<span class="addr v-${vendor}"><code>${esc(addr)}</code><button class="btn sm copy-addr" type="button" data-copy-text="${esc(addr)}"><span class="cp-ic">${ico('copy', 13)}</span><span class="ok-ic">${ico('check', 13, 2)}</span><span>${L('复制地址', 'Copy address', 'アドレスをコピー')}</span></button></span>`;
  const scriptSteps = [
    step('1', V('ios', L('安装 Userscripts', 'Install Userscripts', 'Userscripts を入れる')) + `<span class="v-chrome v-edge v-firefox v-other">${L('安装 Tampermonkey', 'Install Tampermonkey', 'Tampermonkey を入れる')}</span>`,
      V('chrome', sub(L('点下面的按钮，打开 Chrome 应用商店', 'Click the button below to open the Chrome Web Store', '下のボタンで Chrome ウェブストアを開く'),
        L('点蓝色的「添加至 Chrome」', 'Click the blue “Add to Chrome”', '青い「Chrome に追加」を押す'),
        L('弹出的窗口里点「添加扩展程序」', 'In the pop-up, click “Add extension”', '表示された確認で「拡張機能を追加」'))) +
      V('edge', sub(L('点下面的按钮，打开 Edge 加载项', 'Click the button below to open Edge Add-ons', '下のボタンで Edge アドオンを開く'),
        L('点「获取」', 'Click “Get”', '「入手」を押す'),
        L('弹出的窗口里点「添加扩展」', 'In the pop-up, click “Add extension”', '表示された確認で「拡張機能の追加」'))) +
      V('firefox', sub(L('点下面的按钮，打开 Firefox 附加组件', 'Click the button below to open Firefox Add-ons', '下のボタンで Firefox アドオンを開く'),
        L('点蓝色的「添加到 Firefox」', 'Click the blue “Add to Firefox”', '青い「Firefox へ追加」を押す'),
        L('弹出的窗口里点「添加」', 'In the pop-up, click “Add”', '表示された確認で「追加」'))) +
      V('ios', sub(L('在 App Store 安装免费的 Userscripts', 'Install the free Userscripts app from the App Store', 'App Store で無料の Userscripts を入れる'),
        L('打开 Userscripts，按提示选一个存放脚本的文件夹', 'Open Userscripts and pick a folder for your scripts', 'Userscripts を開き、スクリプトの保存先フォルダーを選ぶ'),
        L('在 Safari 的「扩展」里打开 Userscripts，并允许它访问 iwara.tv', 'Turn on Userscripts in Safari’s Extensions and allow it on iwara.tv', 'Safari の「機能拡張」で Userscripts をオンにし、iwara.tv で許可'))) +
      V('other', sub(L('打开 Tampermonkey 官网，选你的浏览器', 'Open tampermonkey.net and pick your browser', 'tampermonkey.net を開き、ブラウザーを選ぶ'),
        L('按商店页面的提示添加', 'Add it from the store page it links to', 'リンク先のストアで追加'))),
      MOCK.cws() + MOCK.edgeStore() + MOCK.amoTm() + MOCK.iosStore() + MOCK.store().replace('class="sx sx-cr"', 'class="sx sx-cr v-other"'),
      `<a class="btn sm v-chrome" href="${TM.chrome}" rel="noopener">${L('打开 Chrome 应用商店', 'Open Chrome Web Store', 'Chrome ウェブストアを開く')}${ico('ext', 13)}</a>`
      + `<a class="btn sm v-edge" href="${TM.edge}" rel="noopener">${L('打开 Edge 加载项', 'Open Edge Add-ons', 'Edge アドオンを開く')}${ico('ext', 13)}</a>`
      + `<a class="btn sm v-firefox" href="${TM.firefox}" rel="noopener">${L('打开 Firefox 附加组件', 'Open Firefox Add-ons', 'Firefox アドオンを開く')}${ico('ext', 13)}</a>`
      + `<a class="btn sm v-ios" href="${IOS_USERSCRIPTS}" rel="noopener">${L('打开 App Store', 'Open the App Store', 'App Store を開く')}${ico('ext', 13)}</a>`
      + `<a class="btn sm v-other" href="https://www.tampermonkey.net/" rel="noopener">${L('打开 Tampermonkey 官网', 'Open tampermonkey.net', 'tampermonkey.net を開く')}${ico('ext', 13)}</a>`),
    step('2', L('打开「允许用户脚本」', 'Turn on “Allow User Scripts”', '「ユーザー スクリプトを許可」をオン'),
      sub(L('点下面的「复制地址」', 'Click “Copy address” below', '下の「アドレスをコピー」を押す'),
        L('新建一个标签页，把地址粘贴到最上面的地址栏，按回车', 'Open a new tab, paste it into the address bar and press Enter', '新しいタブのアドレスバーに貼り付けて Enter'),
        L('在打开的 Tampermonkey 详情页里，找到「允许用户脚本」，把开关打开（变成蓝色）', 'On the Tampermonkey details page, find “Allow User Scripts” and switch it on (it turns blue)', '開いた Tampermonkey の詳細ページで「ユーザー スクリプトを許可」をオン（青色になる）'),
        L('回到这个页面，继续第 3 步', 'Come back here for step 3', 'このページに戻って手順 3 へ'))
      + `<p class="g-hint">${L('找不到这个开关？在扩展程序页面右上角打开「开发者模式」（旧版 Chrome 用这个）。', 'No such switch? Turn on “Developer mode” at the top right of the extensions page instead (older Chrome).', 'スイッチがない場合は、拡張機能ページ右上の「デベロッパー モード」をオン（古い Chrome）。')}</p>`,
      MOCK.allow(), copyAddr('chrome', TM.chromeDetails) + copyAddr('edge', TM.edgeDetails), ' for-chromium'),
    step('<span class="for-chromium">3</span><span class="for-nochromium">2</span>', L('安装本脚本', 'Install this script', 'このスクリプトを入れる'),
      V('ios', sub(L('用 Safari 点下面的「安装脚本」', 'In Safari, tap “Install script” below', 'Safari で下の「スクリプトを入れる」をタップ'),
        L('点地址栏里的扩展图标 → Userscripts → 「安装」', 'Tap the extensions icon in the address bar → Userscripts → “Install”', 'アドレスバーの機能拡張アイコン → Userscripts →「インストール」'),
        L('打开或刷新 iwara.tv，就能用了', 'Open or reload iwara.tv and you’re done', 'iwara.tv を開く（再読み込み）と使えます'))) +
      `<span class="v-chrome v-edge v-firefox v-other">${sub(L('点下面黑色的「安装脚本」', 'Click the black “Install script” button below', '下の黒い「スクリプトを入れる」を押す'),
        L('Tampermonkey 会打开一个安装页，点「安装」（Violentmonkey 是「确认安装」）', 'Tampermonkey opens an install page: click “Install” (Violentmonkey: “Confirm installation”)', 'Tampermonkey のインストール画面で「インストール」（Violentmonkey は「インストールを確認」）'),
        L('打开或刷新 iwara.tv，就能用了', 'Open or reload iwara.tv and you’re done', 'iwara.tv を開く（再読み込み）と使えます'))}</span>`,
      MOCK.tminstall(v),
      `<a class="btn primary sm" href="${esc(latest.userscript.install)}">${L('安装脚本', 'Install script', 'スクリプトを入れる')}${ico('arrow', 13)}</a>`),
  ].join('');

  const firefoxSteps = [
    step('1', L('打开附加组件页面', 'Open the add-on page', 'アドオンページを開く'),
      L('点「添加到 Firefox」。', 'Click “Add to Firefox”.', '「Firefox へ追加」を押します。'),
      MOCK.amo(),
      `<a class="btn primary sm ff-yes" id="ff-go" href="${esc(ffHref)}" rel="noopener">${ff.channel === 'unlisted' ? L('安装 Firefox 版', 'Install for Firefox', 'Firefox 版を入れる') : L('前往 Firefox 附加组件', 'Go to Firefox Add-ons', 'Firefox アドオンへ')}${ico('arrow', 13)}</a>`),
    step('2', L('确认添加', 'Confirm', '追加を確認'), L('弹窗里点「添加」。', 'Click “Add” in the prompt.', '表示された確認で「追加」。'), MOCK.ffprompt()),
    step('3', L('完成', 'Done', '完了'), L('以后由 Firefox 自动更新。', 'Firefox keeps it up to date from now on.', '以後は Firefox が自動で更新します。'), MOCK.ffdone(v)),
  ].join('');

  const chromiumSteps = [
    step('1', L('下载并解压', 'Download and unzip', 'ダウンロードして展開'),
      L('得到的文件夹放在不会被删掉的地方。', 'Keep the folder somewhere you won’t delete.', 'できたフォルダーは消さない場所に置きます。'),
      MOCK.folder(v),
      `<a class="btn primary sm" href="${esc(latest.chromium.zip)}">${ico('down', 13)}${L('下载 .zip', 'Download .zip', '.zip を入手')}</a>`),
    step('2', L('打开开发者模式', 'Turn on Developer mode', 'デベロッパー モードをオン'),
      `${L('打开', 'Open', '')} <code>chrome://extensions</code> ${L('页面，再打开右上角的开关。', 'and flip the switch at the top right.', 'を開き、右上のスイッチをオン。')}`, MOCK.devmode()),
    step('3', L('加载扩展', 'Load it', '読み込む'),
      L('点「加载已解压的扩展程序」，选刚才的文件夹。', 'Click “Load unpacked” and pick that folder.', '「パッケージ化されていない拡張機能を読み込む」でフォルダーを選択。'), MOCK.unpacked()),
    step('4', L('以后更新', 'Updating', '更新するとき'),
      L('有新版会提示；解压覆盖后点刷新。', 'You’ll be told when one is out; unzip over the folder and click reload.', 'お知らせが出たら上書き展開して再読み込み。'), MOCK.card(v)),
  ].join('');

  return `<!doctype html>
<html lang="zh-CN" data-lang="zh" data-device="desktop" data-os="desktop" data-browser="chromium" data-vendor="chrome" data-ff-ready="${ffReady ? 1 : 0}" data-ff-channel="${esc(ff.channel)}" data-ff-id="${esc(ff.id)}" data-version="${v}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="referrer" content="no-referrer">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<title>Iwara Enhanced — 让 Iwara 用起来更顺手</title>
<meta name="description" content="Iwara Enhanced ${v}: a creator studio, advanced search, card previews, subscription filters and more for the official Iwara site.">
<meta property="og:type" content="website">
<meta property="og:title" content="Iwara Enhanced ${v}">
<meta property="og:description" content="Makes the official Iwara site more convenient: creator studio, search, previews, filters and more.">
<meta property="og:image" content="${abs('shot-studio.jpg')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="favicon.png">
<link rel="apple-touch-icon" href="icon.png">
<link rel="preload" href="Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
<script>
  // 先定主题和语言，避免闪一下。语言：手动选过的 → 浏览器语言偏好列表里第一个支持的 → 英文
  (function () {
    var d = document.documentElement, t = null, l = null;
    try { t = localStorage.getItem('iwe-theme'); l = localStorage.getItem('iwe-lang'); } catch (e) {}
    if (t === 'light' || t === 'dark') d.dataset.theme = t;
    if (l !== 'zh' && l !== 'en' && l !== 'ja') {
      l = 'en';
      var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
      for (var i = 0; i < list.length; i++) {
        var c = String(list[i]).toLowerCase().slice(0, 2);
        if (c === 'zh' || c === 'ja' || c === 'en') { l = c; break; }
      }
    }
    d.dataset.lang = l; d.lang = l === 'zh' ? 'zh-CN' : l; d.classList.add('js');
  })();
</script>
<style>
  @font-face { font-family: "Geist"; src: url(Geist-Variable.woff2) format("woff2"); font-weight: 100 900; font-display: swap; }
  @font-face { font-family: "Geist Mono"; src: url(GeistMono-Variable.woff2) format("woff2"); font-weight: 100 900; font-display: swap; }

  :root {
    --sans: "Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif;
    --mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    --r: 12px; --ease: cubic-bezier(.2,.8,.2,1); --hdr: 64px;
    --bg: #000; --bg-1: #0a0a0a; --bg-2: #141414; --bg-3: #1c1c1c; --line: #1f1f1f; --line-2: #2e2e2e; --line-3: #454545;
    --fg: #ededed; --fg-2: #a1a1a1; --fg-3: #707070; --inv: #ededed; --inv-fg: #0a0a0a;
    --grid: rgba(255,255,255,.06); --glow: rgba(120,119,198,.26); --spot: rgba(255,255,255,.06);
    --ok: #45d483; --wait: #f5a524; --info: #52a8ff; --shadow: 0 0 0 1px rgba(255,255,255,.06), 0 24px 80px -24px rgba(0,0,0,.9);
    --cr: #8ab4f8; --cr-fg: #0b1a33; --ffb: #00ddff; --ffb-fg: #0a1a20; --hl: #52a8ff; --menu: #0f0f0f;
    --iw-bg: #181818; --iw-hd: #202020; --iw-card: #242424; --iw-line: #333; --iw-tx: #e8e8e8; --iw-dim: #9b9b9b; --iw-ac: #1aae92; --iw-ac2: #4fd8bc; --iw-chip: #2e2e2e; --iw-bad: #ff6b6b;
  }
  :root[data-theme="light"] {
    --bg: #fff; --bg-1: #fafafa; --bg-2: #f2f2f2; --bg-3: #ebebeb; --line: #ebebeb; --line-2: #e0e0e0; --line-3: #c9c9c9;
    --fg: #171717; --fg-2: #5e5e5e; --fg-3: #8f8f8f; --inv: #171717; --inv-fg: #fff;
    --grid: rgba(0,0,0,.055); --glow: rgba(120,119,198,.2); --spot: rgba(0,0,0,.035);
    --ok: #1a9e55; --wait: #b26b00; --info: #0068d6; --shadow: 0 0 0 1px rgba(0,0,0,.06), 0 24px 60px -28px rgba(0,0,0,.35);
    --cr: #1a73e8; --cr-fg: #fff; --ffb: #0061e0; --ffb-fg: #fff; --hl: #0068d6; --menu: #fff;
    --iw-bg: #f3f3f3; --iw-hd: #eaeaea; --iw-card: #fff; --iw-line: #e0e0e0; --iw-tx: #1f1f1f; --iw-dim: #767676; --iw-ac: #17a88c; --iw-ac2: #0e8770; --iw-chip: #ebebeb; --iw-bad: #d93844;
  }
  @media (prefers-color-scheme: light) {
    :root:not([data-theme="dark"]) {
      --bg: #fff; --bg-1: #fafafa; --bg-2: #f2f2f2; --bg-3: #ebebeb; --line: #ebebeb; --line-2: #e0e0e0; --line-3: #c9c9c9;
      --fg: #171717; --fg-2: #5e5e5e; --fg-3: #8f8f8f; --inv: #171717; --inv-fg: #fff;
      --grid: rgba(0,0,0,.055); --glow: rgba(120,119,198,.2); --spot: rgba(0,0,0,.035);
      --ok: #1a9e55; --wait: #b26b00; --info: #0068d6; --shadow: 0 0 0 1px rgba(0,0,0,.06), 0 24px 60px -28px rgba(0,0,0,.35);
      --cr: #1a73e8; --cr-fg: #fff; --ffb: #0061e0; --ffb-fg: #fff; --hl: #0068d6; --menu: #fff;
    --iw-bg: #f3f3f3; --iw-hd: #eaeaea; --iw-card: #fff; --iw-line: #e0e0e0; --iw-tx: #1f1f1f; --iw-dim: #767676; --iw-ac: #17a88c; --iw-ac2: #0e8770; --iw-chip: #ebebeb; --iw-bad: #d93844;
    }
  }

  *, *::before, *::after { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; scroll-padding-top: calc(var(--hdr) + 16px); }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 15px/1.6 var(--sans); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; overflow-x: hidden; }
  a { color: inherit; text-decoration: none; }
  img { display: block; max-width: 100%; height: auto; }
  svg.i { display: block; flex: none; }
  button { font: inherit; color: inherit; }
  ::selection { background: var(--fg); color: var(--bg); }
  [data-l] { display: none; }
  [data-lang="zh"] [data-l="zh"], [data-lang="en"] [data-l="en"], [data-lang="ja"] [data-l="ja"] { display: inline; }
  .wrap { width: 100%; max-width: 1140px; margin: 0 auto; padding: 0 24px; }
  :focus-visible { outline: 2px solid var(--info); outline-offset: 2px; border-radius: 6px; }
  [data-lang="zh"] :is(h1, h2, .lead, .sub, .detect, .cl-title), [data-lang="ja"] :is(h1, h2, .lead, .sub, .detect, .cl-title) { word-break: keep-all; overflow-wrap: anywhere; line-break: strict; }
  .g-text, .notice { line-break: strict; }

  /* 按访客环境显示的片段（不开脚本时按桌面 Chrome） */
  .for-android, .for-ios, .for-nochromium { display: none !important; }
  [data-os="android"] .for-android, [data-os="ios"] .for-ios { display: inline !important; }
  [data-os="android"] .for-desktop, [data-os="ios"] .for-desktop, [data-os="ios"] .for-noios { display: none !important; }
  [data-os="ios"] a.for-ios { display: inline-flex !important; }
  [data-browser]:not([data-browser="chromium"]) .for-chromium { display: none !important; }
  [data-browser]:not([data-browser="chromium"]) .for-nochromium { display: inline !important; }
  /* 按浏览器显示的商店、地址、示意图（html[data-vendor]，见页面脚本） */
  :root .v-chrome, :root .v-edge, :root .v-firefox, :root .v-ios, :root .v-other { display: none; }
  [data-vendor="chrome"] span.v-chrome, [data-vendor="edge"] span.v-edge, [data-vendor="firefox"] span.v-firefox, [data-vendor="ios"] span.v-ios, [data-vendor="other"] span.v-other { display: contents; }
  [data-vendor="chrome"] a.v-chrome, [data-vendor="edge"] a.v-edge, [data-vendor="firefox"] a.v-firefox, [data-vendor="ios"] a.v-ios, [data-vendor="other"] a.v-other { display: inline-flex; }
  [data-vendor="chrome"] .sx.v-chrome, [data-vendor="edge"] .sx.v-edge, [data-vendor="firefox"] .sx.v-firefox, [data-vendor="ios"] .sx.v-ios, [data-vendor="other"] .sx.v-other { display: block; }
  [data-vendor="chrome"] .addr.v-chrome, [data-vendor="edge"] .addr.v-edge, [data-vendor="firefox"] .addr.v-firefox, [data-vendor="ios"] .addr.v-ios, [data-vendor="other"] .addr.v-other { display: flex; }
  /* Firefox 版上架状态：构建时定一次，页面打开后向 AMO 再查一次 */
  [data-ff-ready="0"] .ff-yes, [data-ff-ready="1"] .ff-no { display: none !important; }
  /* 手机上扩展版都装不了，只留油猴脚本 */
  [data-device="mobile"] .methods, [data-device="mobile"] #p-firefox, [data-device="mobile"] #p-chromium { display: none !important; }

  /* ── header ── */
  header.top { position: sticky; top: 0; z-index: 40; border-bottom: 1px solid transparent; transition: border-color .2s, background .2s; }
  header.top.scrolled { border-bottom-color: var(--line); background: color-mix(in srgb, var(--bg) 78%, transparent); backdrop-filter: saturate(180%) blur(12px); -webkit-backdrop-filter: saturate(180%) blur(12px); }
  .bar { height: var(--hdr); display: flex; align-items: center; gap: 4px; }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 600; letter-spacing: -.015em; line-height: 1; margin-right: 8px; white-space: nowrap; }
  .brand img { width: 26px; height: 26px; border-radius: 7px; box-shadow: 0 0 0 1px var(--line-2); }
  .ver { display: inline-flex; align-items: center; height: 22px; font: 12px/1 var(--mono); color: var(--fg-2); border: 1px solid var(--line-2); border-radius: 999px; padding: 0 8px; }
  nav.links { display: flex; align-items: center; gap: 2px; margin-left: 12px; }
  nav.links a { display: inline-flex; align-items: center; height: 32px; font-size: 14px; line-height: 1; color: var(--fg-2); padding: 0 10px; border-radius: 8px; transition: color .15s, background .15s; }
  nav.links a:hover { color: var(--fg); background: var(--bg-2); }
  .grow-x { flex: 1; }
  .tool { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 34px; min-width: 34px; padding: 0 8px; border-radius: 8px; border: 0; background: none; color: var(--fg-2); cursor: pointer; font-size: 13px; line-height: 1; vertical-align: middle; transition: color .15s, background .15s; }
  .tool:hover, .tool[aria-expanded="true"] { color: var(--fg); background: var(--bg-2); }
  .tool .ic { display: grid; place-items: center; }
  .tool .chev { opacity: .6; margin-left: -2px; }

  /* dropdown */
  .dd { position: relative; display: flex; }
  .menu { position: absolute; right: 0; top: calc(100% + 8px); z-index: 60; min-width: 200px; padding: 6px; border-radius: 12px; border: 1px solid var(--line-2); background: var(--menu);
    box-shadow: 0 16px 40px -12px rgba(0,0,0,.45), 0 4px 12px -4px rgba(0,0,0,.2); transform-origin: top right; animation: pop .14s var(--ease); }
  .menu[hidden] { display: none; }
  @keyframes pop { from { opacity: 0; transform: scale(.96) translateY(-4px); } }
  .menu .mi { width: 100%; display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 10px; border: 0; border-radius: 8px; background: none; color: var(--fg-2); font-size: 14px; line-height: 1; text-align: left; cursor: pointer; }
  .menu .mi:hover, .menu .mi:focus-visible { background: var(--bg-2); color: var(--fg); outline: none; }
  .menu .mi .sp { width: 16px; flex: none; }
  .menu .mi .ck { margin-left: auto; opacity: 0; color: var(--fg); }
  .menu .mi[aria-checked="true"] { color: var(--fg); }
  .menu .mi[aria-checked="true"] .ck { opacity: 1; }
  .menu .sep { height: 1px; margin: 6px 4px; background: var(--line); }
  .menu .hint { font: 11px/1 var(--mono); color: var(--fg-3); margin-left: auto; }
  .menu .hint + .ck { margin-left: 8px; }
  .menu .mi[aria-checked="true"] .hint { display: none; }
  .menu .mi[aria-checked="true"] .hint + .ck { margin-left: auto; }

  /* ── buttons ── */
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 42px; padding: 0 18px; border-radius: 10px; font-weight: 500; font-size: 14px; line-height: 1; white-space: nowrap;
    border: 1px solid var(--line-2); background: var(--bg); color: var(--fg); cursor: pointer; transition: background .15s, border-color .15s, transform .15s var(--ease); }
  .btn:hover { background: var(--bg-2); border-color: var(--line-3); }
  .btn:active { transform: scale(.98); }
  .btn.primary { background: var(--inv); color: var(--inv-fg); border-color: var(--inv); }
  .btn.primary:hover { background: color-mix(in srgb, var(--inv) 86%, var(--bg)); }
  .btn.lg { height: 48px; padding: 0 22px; font-size: 15px; border-radius: 12px; }
  .btn.sm { height: 36px; padding: 0 14px; font-size: 13px; border-radius: 9px; gap: 6px; }
  .btn-hdr { height: 34px; padding: 0 12px; font-size: 13px; margin-left: 6px; }

  /* ── hero ── */
  .hero { position: relative; isolation: isolate; padding: 72px 0 0; overflow-x: clip; }
  .hero::before { content: ""; position: absolute; inset: calc(var(--hdr) * -1) 0 0; z-index: -2; pointer-events: none;
    background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size: 64px 64px; background-position: center -1px;
    -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 18%, #000 20%, transparent 72%); mask-image: radial-gradient(ellipse 60% 50% at 50% 18%, #000 20%, transparent 72%); }
  .hero::after { content: ""; position: absolute; z-index: -1; left: 50%; top: 300px; width: min(1100px, 100%); height: 520px; transform: translateX(-50%); pointer-events: none;
    background: radial-gradient(closest-side, var(--glow), transparent); filter: blur(20px); }
  .hero-txt { text-align: center; }
  .badge-link { display: inline-flex; align-items: center; gap: 10px; height: 32px; padding: 0 6px 0 12px; border-radius: 999px; border: 1px solid var(--line-2); background: color-mix(in srgb, var(--bg) 70%, transparent);
    font-size: 13px; line-height: 1; color: var(--fg-2); transition: border-color .15s, color .15s; }
  .badge-link:hover { border-color: var(--line-3); color: var(--fg); }
  .badge-link .pill { font: 12px/1 var(--mono); color: var(--fg); background: var(--bg-2); border-radius: 999px; padding: 5px 8px; display: inline-flex; gap: 4px; align-items: center; }
  h1 { margin: 26px auto 0; max-width: 13em; font-size: clamp(40px, 7vw, 74px); line-height: 1.02; font-weight: 650; letter-spacing: -.05em; text-wrap: balance;
    background: linear-gradient(180deg, var(--fg) 30%, color-mix(in srgb, var(--fg) 62%, var(--bg))); -webkit-background-clip: text; background-clip: text; color: transparent; padding-bottom: .06em; }
  [data-lang="zh"] h1, [data-lang="ja"] h1 { letter-spacing: -.03em; line-height: 1.1; }
  .lead { margin: 22px auto 0; max-width: 34em; color: var(--fg-2); font-size: 18px; line-height: 1.6; text-wrap: pretty; }
  .cta { margin-top: 34px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  .detect { margin: 16px auto 0; min-height: 22px; font-size: 13px; color: var(--fg-3); display: flex; gap: 8px; justify-content: center; align-items: center; }

${CHANGELOG_CSS}

  /* ── sections ── */
  section.block { padding: 112px 0 0; }
  .eyebrow { display: inline-flex; align-items: center; gap: 8px; font: 12px/1 var(--mono); color: var(--fg-3); text-transform: uppercase; letter-spacing: .1em; }
  .eyebrow::before { content: ""; width: 14px; height: 1px; background: var(--fg-3); }
  h2 { margin: 14px 0 0; font-size: clamp(28px, 4vw, 40px); line-height: 1.12; font-weight: 650; letter-spacing: -.04em; text-wrap: balance; }
  [data-lang="zh"] h2, [data-lang="ja"] h2 { letter-spacing: -.02em; }
  .sub { margin: 12px 0 0; color: var(--fg-2); font-size: 16px; max-width: 38em; text-wrap: pretty; }

  /* bento */
  .bento { margin-top: 40px; display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--line); border-radius: var(--r); overflow: hidden; background: var(--line); gap: 1px; }
  .cell { position: relative; background: var(--bg); padding: 26px 28px; }
  .cell h3 { display: flex; align-items: center; gap: 8px; margin: 18px 0 0; font-size: 16px; font-weight: 600; letter-spacing: -.015em; }
  .cell h3 > .i { flex: none; color: var(--fg-3); }
  /* 每格顶上的小示意 */
  .cell-fig { height: 132px; display: grid; place-items: center; padding: 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--bg-1); overflow: hidden; }
  .bf { width: 100%; max-width: 300px; display: grid; gap: 10px; font-size: 12.5px; color: var(--fg); }
  .bf-seg { justify-self: start; display: inline-flex; padding: 2px; border-radius: 8px; background: var(--bg-3); }
  .bf-seg > b { padding: 3px 9px; border-radius: 6px; font-size: 12px; font-weight: 500; color: var(--fg-2); white-space: nowrap; }
  .bf-seg > .on { background: var(--bg); color: var(--fg); box-shadow: 0 0 0 1px var(--line-2); }
  .bf-av { flex: none; display: block; width: 24px; height: 24px; border-radius: 50%; background: hsl(var(--a) 55% 62%); }
  .bf-pgr { display: flex; align-items: center; gap: 4px; }
  .bf-pgr > i { flex: none; display: grid; place-items: center; min-width: 26px; height: 26px; padding: 0 4px; border-radius: 7px; font-style: normal; font-variant-numeric: tabular-nums; color: var(--fg-2); box-shadow: inset 0 0 0 1px var(--line-2); }
  .bf-pgr > .on { background: var(--inv); color: var(--inv-fg); box-shadow: none; font-weight: 600; }
  .bf-pgr > .gap { box-shadow: none; min-width: 14px; padding: 0; }
  .bf-pgr .l { transform: rotate(90deg); } .bf-pgr .r { transform: rotate(-90deg); }
  .bf-jump { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; color: var(--fg-3); white-space: nowrap; }
  .bf-jump > em { font-style: normal; color: var(--fg); padding: 3px 8px; border-radius: 6px; box-shadow: inset 0 0 0 1px var(--line-2); background: var(--bg); }
  .bf-tg { gap: 8px; }
  .bf-tg > div { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .bf-tg code { font: 11.5px/1 var(--mono); color: var(--fg-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bf-tg .i { flex: none; color: var(--fg-3); }
  .bf-tg b { flex: none; padding: 4px 10px; border-radius: 999px; font-weight: 500; white-space: nowrap; box-shadow: inset 0 0 0 1px var(--line-2); background: var(--bg); }
  .bf-tg b.on { background: var(--inv); color: var(--inv-fg); box-shadow: none; }
  .bf-tl { grid-template-columns: auto minmax(0, 1fr); gap: 10px; align-items: start; }
  .bf-tl p { margin: 0; line-height: 1.45; }
  .bf-tl p.o { color: var(--fg-3); font-size: 11.5px; text-decoration: line-through; text-decoration-color: var(--line-3); }
  .bf-pill { display: inline-flex; align-items: center; gap: 5px; margin-top: 8px; padding: 3px 9px; border-radius: 999px; font-size: 11.5px; color: var(--fg-2); background: var(--bg-3); white-space: nowrap; }
  .bf-ed { gap: 0; border-radius: 9px; background: var(--bg); box-shadow: 0 0 0 1px var(--line-2); overflow: hidden; }
  .bf-tb { display: flex; align-items: center; gap: 2px; padding: 5px 6px; border-bottom: 1px solid var(--line); color: var(--fg-2); }
  .bf-tb > * { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 6px; font-size: 12.5px; }
  .bf-tb > b { background: var(--bg-3); color: var(--fg); }
  .bf-tb > u { width: 1px; height: 14px; margin: 0 4px; border-radius: 0; background: var(--line-2); }
  .bf-doc { padding: 9px 11px 11px; }
  .bf-doc > b { display: block; font-size: 14px; letter-spacing: -.01em; }
  .bf-doc p { margin: 3px 0 0; color: var(--fg-2); }
  .bf-doc strong { color: var(--fg); font-weight: 650; }
  .bf-caret { display: inline-block; width: 1.5px; height: 1.05em; margin-left: 2px; vertical-align: -.15em; background: var(--hl); }
  .bf-ph { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .bf-ph > b { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  .bf-ph > .bf-seg { margin-left: auto; flex: none; }
  .bf-th { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .bf-th > i { aspect-ratio: 16 / 10; border-radius: 5px; background: linear-gradient(160deg, hsl(var(--a) 50% 55%), hsl(var(--b) 45% 30%)); }
  .bf-sd { max-width: 190px; gap: 9px; padding: 9px 10px; border-radius: 9px; background: var(--bg); box-shadow: 0 0 0 1px var(--line-2); }
  .bf-nav { display: grid; gap: 6px; }
  .bf-nav > i { height: 8px; border-radius: 4px; background: var(--bg-3); width: 72%; }
  .bf-nav > i:nth-child(2) { width: 54%; } .bf-nav > i:nth-child(3) { width: 64%; }
  .bf-sw { display: flex; gap: 6px; padding-top: 9px; border-top: 1px solid var(--line); }
  .bf-sw > span { display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 8px; border-radius: 8px; color: var(--fg-2); box-shadow: inset 0 0 0 1px var(--line-2); white-space: nowrap; }
  .bf-sw > .on { color: var(--iw-ac2); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--iw-ac) 55%, transparent); }
  .bf-sw em { font-style: normal; font-size: 11.5px; font-weight: 600; }
  .cell p { margin: 4px 0 0; font-size: 14px; color: var(--fg-2); }
  .spot { isolation: isolate; }
  .spot::before { content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .3s; pointer-events: none;
    background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), var(--spot), transparent 60%); }
  @media (hover: hover) { .spot:hover::before { opacity: 1; } }

  /* ── install guide ── */
  .methods { margin-top: 36px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .method { position: relative; display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 2px 12px; padding: 16px 18px; border-radius: 14px; border: 1px solid var(--line); background: var(--bg-1); text-align: left; cursor: pointer; color: var(--fg); transition: border-color .2s, background .2s, box-shadow .2s; }
  .method:hover { border-color: var(--line-2); }
  .method[aria-selected="true"] { border-color: var(--fg-3); background: var(--bg); box-shadow: 0 0 0 1px var(--fg-3); }
  .method .mg { grid-row: span 2; width: 38px; height: 38px; display: grid; place-items: center; border-radius: 10px; border: 1px solid var(--line-2); background: var(--bg); }
  .method b { font-size: 16px; font-weight: 600; letter-spacing: -.015em; line-height: 1.3; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .method small { display: flex; align-items: center; gap: 7px; font: 12px/1.4 var(--mono); color: var(--fg-3); }
  .rec { display: none; height: 20px; padding: 0 8px; align-items: center; border-radius: 999px; font: 500 11.5px/1 var(--sans); letter-spacing: 0; background: var(--inv); color: var(--inv-fg); }
  .method.is-rec .rec { display: inline-flex; }
  .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--fg-3); flex: none; }
  .dot.ok { background: var(--ok); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ok) 22%, transparent); }
  .dot.wait { background: var(--wait); box-shadow: 0 0 0 3px color-mix(in srgb, var(--wait) 22%, transparent); }

  .mpanel { margin-top: 20px; }
  .mpanel[hidden] { display: none; }
  html:not(.js) .mpanel[hidden] { display: block; margin-top: 48px; }
  .notice { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 12px 12px 12px 16px; margin-bottom: 16px; border-radius: 12px; border: 1px dashed var(--line-3); color: var(--fg-2); font-size: 14px; }
  .notice > span:nth-child(2) { flex: 1 1 18em; }
  ol.guide { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
  .g-step { display: flex; flex-direction: column; gap: 10px; padding: 20px; border-radius: 14px; border: 1px solid var(--line); background: var(--bg-1); min-width: 0; }
  .g-head { display: flex; align-items: center; gap: 10px; }
  .g-head b { font-size: 15.5px; font-weight: 600; letter-spacing: -.01em; line-height: 1.3; }
  .g-n { width: 24px; height: 24px; flex: none; display: grid; place-items: center; border-radius: 50%; font: 600 12px/1 var(--mono); background: var(--inv); color: var(--inv-fg); }
  .g-text { margin: 0 0 4px; font-size: 14px; color: var(--fg-2); }
  .g-sub { list-style: none; margin: 0; padding: 0; counter-reset: gs; display: grid; gap: 7px; }
  .g-sub li { counter-increment: gs; position: relative; padding-left: 26px; line-height: 1.5; }
  .g-sub li::before { content: counter(gs); position: absolute; left: 0; top: 2px; width: 18px; height: 18px; border-radius: 50%; display: grid; place-items: center;
    font: 600 10.5px/1 var(--mono); color: var(--fg-2); background: var(--bg-2); border: 1px solid var(--line-2); }
  .g-hint { margin: 10px 0 0; padding: 8px 10px; border-radius: 8px; background: var(--bg-2); font-size: 12.5px; color: var(--fg-3); }
  .addr { width: 100%; flex-direction: column; gap: 8px; }
  .addr code { display: block; white-space: normal; word-break: break-all; padding: 6px 8px; font-size: 12px; }
  /* .g-act 里的按钮是 flex: 1，放进竖排的 .addr 会被压扁（2026-12-01 用户：「复制地址按钮好小」）：这里固定高度、撑满宽度 */
  .g-act .addr .btn { flex: none; width: 100%; height: 36px; justify-content: center; gap: 6px; }
  .copy-addr .ok-ic { display: none; } .copy-addr.done .ok-ic { display: grid; color: var(--ok); } .copy-addr.done .cp-ic { display: none; }
  .g-act { display: flex; gap: 8px; flex-wrap: wrap; }
  .g-act { margin-top: auto; padding-top: 14px; border-top: 1px solid var(--line); }
  .g-act .btn { flex: 1; justify-content: center; }
  /* 同一行的卡片：示意图、标题、说明、按钮各自对齐（示意图高度不一样时标题也在同一条线上） */
  @supports (grid-template-rows: subgrid) {
    .g-step { display: grid; grid-row: span 4; grid-template-rows: subgrid; align-content: start; }
    .g-step .shot { align-self: stretch; display: flex; flex-direction: column; justify-content: center; }
    .g-act { margin-top: 0; align-self: end; }
  }
  code { font: 12.5px/1.4 var(--mono); background: var(--bg-2); border: 1px solid var(--line); border-radius: 6px; padding: 1px 5px; white-space: nowrap; }
  .g-foot { margin: 16px 0 0; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-size: 13px; color: var(--fg-3); }
  .hash { display: inline-flex; align-items: center; gap: 8px; max-width: 100%; border: 1px solid var(--line); border-radius: 8px; padding: 2px 2px 2px 10px; background: var(--bg); }
  .hash .k { font: 11px/1 var(--mono); color: var(--fg-3); }
  .hash code { border: 0; padding: 0; background: none; color: var(--fg-2); overflow: hidden; text-overflow: ellipsis; max-width: 22em; min-width: 0; }
  .copy { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 6px; border: 0; background: none; color: var(--fg-2); cursor: pointer; }
  .copy:hover { color: var(--fg); background: var(--bg-2); }
  .copy .ok-ic { display: none; } .copy.done .ok-ic { display: grid; color: var(--ok); } .copy.done .cp-ic { display: none; }

  /* 示意图：别的软件的真实样子（固定浅色、系统字体），放在「画面」区里，不可交互 */
  .shot { position: relative; margin: 0 0 6px; padding: 30px 14px 14px; border-radius: 10px; border: 1px solid var(--line); overflow: hidden;
    background-color: var(--bg-2); background-image: radial-gradient(var(--line-2) 1px, transparent 1px); background-size: 12px 12px;
    pointer-events: none; user-select: none; -webkit-user-select: none; cursor: default; }
  .shot-tag { position: absolute; top: 8px; left: 10px; display: inline-flex; align-items: center; gap: 5px; height: 18px; padding: 0 7px; border-radius: 999px;
    font: 500 11px/1 var(--sans); color: var(--fg-3); background: var(--bg); border: 1px solid var(--line); }
  .sx { --sx-font: "Segoe UI", system-ui, -apple-system, Roboto, "Microsoft YaHei", "PingFang SC", "Hiragino Sans", "Meiryo", sans-serif;
    font: 400 11px/1.35 var(--sx-font); color: #1f1f1f; background: #fff; border-radius: 7px; overflow: hidden;
    box-shadow: 0 0 0 1px rgba(0,0,0,.14), 0 10px 24px -12px rgba(0,0,0,.45); transform: rotate(-.4deg); }
  .sx b { font-weight: 600; }
  .sx small { display: block; color: #5f6368; font-size: 10px; }
  .sx img { border-radius: 4px; flex: none; display: block; }
  .sx svg { flex: none; display: block; }
  .sx-grow { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sx-grow b, .sx-grow small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  /* 浏览器外框 */
  .sx-strip { display: flex; align-items: flex-end; gap: 4px; height: 26px; padding: 0 0 0 8px; background: #dfe3e8; }
  .sx-tab { display: flex; align-items: center; gap: 6px; height: 21px; max-width: 62%; min-width: 0; padding: 0 10px; border-radius: 7px 7px 0 0; background: #fff; font-size: 10.5px; }
  .sx-tab > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sx-plus { align-self: center; color: #5f6368; font-size: 13px; line-height: 1; padding: 0 4px; }
  .sx-wc { margin-left: auto; align-self: stretch; display: flex; }
  .sx-wc i { width: 22px; position: relative; }
  .sx-wc i::before, .sx-wc i::after { content: ""; position: absolute; left: 50%; top: 50%; }
  .sx-wc .min::before { width: 8px; height: 1px; background: #444; transform: translate(-50%, -50%); }
  .sx-wc .max::before { width: 6px; height: 6px; border: 1px solid #444; transform: translate(-50%, -50%); }
  .sx-wc .cls::before, .sx-wc .cls::after { width: 9px; height: 1px; background: #444; transform: translate(-50%, -50%) rotate(45deg); }
  .sx-wc .cls::after { transform: translate(-50%, -50%) rotate(-45deg); }
  .sx-tool { display: flex; align-items: center; gap: 8px; height: 26px; padding: 0 8px; background: #fff; border-bottom: 1px solid #e3e3e3; color: #5f6368; }
  .sx-navs { display: flex; gap: 7px; }
  .sx-omni { flex: 1; min-width: 0; display: flex; align-items: center; gap: 5px; height: 18px; padding: 0 8px; border-radius: 999px; background: #eef1f4; color: #1f1f1f; font-size: 10.5px; }
  .sx-omni span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sx-fav { flex: none; width: 11px; height: 11px; border-radius: 3px; background: #9aa0a6; }
  .sx-fav.tm { background: #111; border-radius: 2px; }
  .sx-fav.cr { border-radius: 50%; background: conic-gradient(#ea4335 0 33%, #fbbc04 0 66%, #34a853 0); box-shadow: inset 0 0 0 3px transparent; position: relative; }
  .sx-fav.cr::after { content: ""; position: absolute; inset: 3px; border-radius: 50%; background: #4285f4; box-shadow: 0 0 0 1px #fff; }
  .sx-fav.amo { border-radius: 50%; background: linear-gradient(135deg, #ff9500, #e31587 70%, #7542e5); }
  .sx-fav.puz { background: #5b5b66; border-radius: 2px; }
  .sx-page { position: relative; background: #fff; }
  .sx-ff .sx-strip { background: #f0f0f4; }
  .sx-ff .sx-tab { border-radius: 4px; height: 20px; margin-bottom: 3px; box-shadow: 0 0 2px rgba(0,0,0,.25); }
  .sx-ff .sx-tool { background: #f9f9fb; border-bottom-color: #e0e0e6; color: #5b5b66; }
  .sx-ff .sx-omni { background: #f0f0f4; border-radius: 4px; }
  /* 标注：要点的地方 = 橙红色圈 + 鼠标指针（像教程截图，不像本页的按钮） */
  .sx-tap { position: relative; display: inline-flex; flex: none; border-radius: 6px; box-shadow: 0 0 0 2px #fff, 0 0 0 4px #ff5a1f; animation: sxPulse 2.4s ease-in-out infinite; }
  .sx-tap.blk { display: flex; }
  .sx-cur { position: absolute; right: -9px; bottom: -14px; z-index: 2; filter: drop-shadow(0 1px 1px rgba(0,0,0,.35)); }
  @keyframes sxPulse { 0%, 100% { box-shadow: 0 0 0 2px #fff, 0 0 0 4px #ff5a1f; } 50% { box-shadow: 0 0 0 2px #fff, 0 0 0 4px #ff5a1f, 0 0 0 9px rgba(255,90,31,.18); } }
  /* tampermonkey.net */
  .sx-tm { flex: none; width: 18px; height: 18px; border-radius: 4px; background: #111; display: flex; align-items: flex-end; justify-content: center; gap: 2px; padding-bottom: 4px; }
  .sx-tm i { width: 5px; height: 5px; border-radius: 50%; background: #fff; }
  .sx-tm.lg { width: 28px; height: 28px; border-radius: 6px; gap: 4px; padding-bottom: 6px; } .sx-tm.lg i { width: 7px; height: 7px; }
  .sx-tm.sm { width: 14px; height: 14px; padding-bottom: 3px; } .sx-tm.sm i { width: 4px; height: 4px; }
  .tmw-hdr { display: flex; align-items: center; gap: 7px; height: 30px; padding: 0 10px; background: #00485b; color: #fff; font: 600 12.5px/1 Lato, Arial, sans-serif; }
  .tmw-hdr .sx-tm { background: #fff; } .tmw-hdr .sx-tm i { background: #00485b; }
  .tmw-hdr sup { font-size: 7px; }
  .tmw-nav { height: 9px; background: #000; display: flex; justify-content: flex-end; gap: 3px; padding: 0 10px; }
  .tmw-nav i { width: 22px; height: 6px; margin-top: 3px; background: #333; }
  .tmw-body { padding: 8px 10px 12px; background: #eeeeed; font-family: Lato, Arial, sans-serif; }
  .tmw-dl { height: 16px; padding: 0 6px; background: #444; color: #fff; font-size: 9.5px; font-weight: 600; line-height: 16px; }
  .tmw-tile { display: flex; align-items: center; gap: 8px; padding: 9px 8px; background: #ddd; }
  .tmw-tile small { color: #555; }
  .tmw-btn { display: inline-flex; align-items: center; height: 24px; padding: 0 12px; border-radius: 2px; background: #4caf50; color: #fff; font-size: 11px; white-space: nowrap; }
  /* chrome://extensions（Material 3） */
  .crx-top { display: flex; align-items: center; gap: 10px; height: 30px; padding: 0 10px; background: #fff; border-bottom: 1px solid #e3e3e3; color: #1f1f1f; }
  .crx-top b { font-size: 12px; font-weight: 500; white-space: nowrap; }
  .crx-dev { color: #444746; font-size: 10.5px; white-space: nowrap; }
  .crx-card { margin: 8px; border-radius: 8px; background: #fff; box-shadow: 0 0 0 1px #e3e3e3; padding: 0 10px; }
  .crx-row { display: flex; align-items: center; gap: 8px; min-height: 30px; min-width: 0; }
  .crx-line { border-top: 1px solid #e8eaed; }
  .crx-target { font-weight: 600; }
  .crx-dim { color: #80868b; }
  .crx-sel { width: 46px; height: 14px; border-radius: 4px; background: #f1f3f4; }
  .crx-ghost { height: 34px; margin: 8px; border-radius: 8px; background: #f8f9fa; box-shadow: 0 0 0 1px #eceef0; }
  .crx-bar { display: flex; align-items: center; gap: 6px; padding: 8px 10px 12px; flex-wrap: wrap; }
  .crx-pill { display: inline-flex; align-items: center; height: 22px; padding: 0 10px; border-radius: 999px; border: 1px solid #c4c7c5; color: #0b57d0; font-size: 10.5px; font-weight: 500; white-space: nowrap; }
  .crx-ext { margin: 8px; padding: 8px 10px 4px; border-radius: 8px; box-shadow: 0 0 0 1px #e3e3e3; }
  .crx-ver { color: #5f6368; font-weight: 400; margin-left: 4px; }
  .crx-foot { margin-top: 4px; border-top: 1px solid #e8eaed; gap: 10px; }
  .crx-link { color: #0b57d0; font-weight: 500; }
  .crx-rl { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; color: #444746; }
  .cr-tog { position: relative; flex: none; display: inline-block; width: 26px; height: 15px; border-radius: 999px; border: 1.5px solid #747775; background: #e3e3e3; box-sizing: border-box; }
  .cr-tog i { position: absolute; top: 2.5px; left: 2.5px; width: 7px; height: 7px; border-radius: 50%; background: #747775; }
  .cr-tog.on { background: #0b57d0; border-color: #0b57d0; }
  .cr-tog.on i { left: auto; right: 1.5px; top: 1.5px; width: 9px; height: 9px; background: #fff; }
  /* Tampermonkey 安装页 */
  .tmi-hdr { display: flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px; background: #333; color: #fff; font-size: 11px; }
  .tmi-hdr .sx-tm { background: #fff; } .tmi-hdr .sx-tm i { background: #333; }
  .tmi-hdr sup { font-size: 7px; } .tmi-hdr small { color: #bbb; margin-left: 2px; }
  .tmi-body { padding: 8px 10px 12px; font-family: Arial, var(--sx-font); }
  .tmi-h { font-size: 10px; color: #666; padding-bottom: 6px; margin-bottom: 8px; border-bottom: 1px solid #ddd; }
  .tmi-name { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .tmi-name b { font-size: 12.5px; }
  .tmi-btns { display: flex; gap: 8px; }
  .tmi-btn { display: inline-flex; align-items: center; height: 22px; padding: 0 12px; border-radius: 3px; border: 1px solid #b5b5b5; background: linear-gradient(#fafafa, #e6e6e6); color: #222; font-size: 11px; white-space: nowrap; }
  /* addons.mozilla.org */
  .amo-hdr { display: flex; align-items: baseline; gap: 6px; height: 28px; padding: 0 10px; background: #20123a; color: #fff; font-family: Inter, var(--sx-font); }
  .amo-hdr b { font-size: 12px; font-weight: 800; letter-spacing: .02em; line-height: 28px; } .amo-hdr small { color: #fff; opacity: .8; font-size: 8.5px; }
  .amo-card { padding: 10px 10px 14px; background: #fff; font-family: Inter, var(--sx-font); }
  .amo-name { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; } .amo-name b { font-size: 14px; font-weight: 400; color: #333; }
  .amo-btn { flex: 1; display: flex; justify-content: center; align-items: center; height: 26px; border-radius: 4px; background: #0060df; color: #fff; font-size: 11px; }
  /* Firefox 的添加弹窗、附加组件管理器 */
  .sx-dim .sx-page { min-height: 118px; background: repeating-linear-gradient(#fff 0 14px, #f4f4f6 14px 22px); }
  .ffp { position: absolute; top: 2px; left: 22px; right: 12px; padding: 10px; border-radius: 6px; background: #fff; box-shadow: 0 0 0 1px rgba(0,0,0,.12), 0 6px 18px rgba(0,0,0,.28); font-family: var(--sx-font); }
  .ffp-h { display: flex; align-items: center; gap: 7px; margin-bottom: 6px; } .ffp-h b { font-size: 11.5px; }
  .ffp ul { margin: 0 0 10px; padding-left: 14px; color: #5b5b66; font-size: 10px; }
  .ffp-btns { display: flex; justify-content: flex-end; gap: 6px; }
  .ff-btn { display: inline-flex; align-items: center; height: 22px; padding: 0 12px; border-radius: 4px; background: #e9e9ed; color: #15141a; font-size: 10.5px; font-weight: 600; white-space: nowrap; }
  .ff-btn.pri { background: #0061e0; color: #fff; }
  .ffa { padding: 10px; background: #f9f9fb; }
  .ffa-h { font-size: 12.5px; margin-bottom: 8px; color: #15141a; }
  .ffa-card { display: flex; align-items: center; gap: 8px; padding: 9px 10px; border-radius: 4px; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.12); }
  .ff-tog { position: relative; flex: none; width: 26px; height: 14px; border-radius: 999px; background: #8f8f9d; }
  .ff-tog i { position: absolute; top: 2px; left: 2px; width: 10px; height: 10px; border-radius: 50%; background: #fff; }
  .ff-tog.on { background: #0061e0; } .ff-tog.on i { left: 14px; }
  /* Chrome 应用商店 / Edge 加载项 / App Store */
  .sx-fav.edge { border-radius: 50%; background: conic-gradient(from 200deg, #0c59a4, #1fb3ec, #50e5a0, #0c59a4); }
  .cws-hdr { display: flex; align-items: center; gap: 5px; height: 28px; padding: 0 10px; border-bottom: 1px solid #e3e3e3; color: #444746; font-size: 11.5px; }
  .cws-hdr b { color: #1f1f1f; font-weight: 500; }
  .cws-item { display: flex; align-items: center; gap: 9px; padding: 14px 10px 16px; }
  .cws-item small { color: #5f6368; }
  .cws-btn { display: inline-flex; align-items: center; height: 26px; padding: 0 13px; border-radius: 999px; background: #0b57d0; color: #fff; font-size: 11px; font-weight: 500; white-space: nowrap; }
  .eds-hdr { display: flex; align-items: center; gap: 5px; height: 28px; padding: 0 10px; background: #f3f3f3; color: #424242; font-size: 11.5px; }
  .eds-hdr b { color: #242424; font-weight: 600; }
  .eds-btn { display: inline-flex; align-items: center; height: 26px; padding: 0 18px; border-radius: 4px; background: #0f6cbd; color: #fff; font-size: 11px; font-weight: 600; white-space: nowrap; }
  .sx-ios { max-width: 260px; margin: 0 auto; border-radius: 16px; font-family: -apple-system, system-ui, "PingFang SC", sans-serif; transform: none; }
  .ios-bar { display: flex; justify-content: space-between; align-items: center; height: 24px; padding: 0 16px; font-size: 10.5px; font-weight: 600; }
  .ios-dots { display: flex; gap: 2px; } .ios-dots i { width: 4px; height: 7px; border-radius: 1px; background: #111; }
  .ios-app { display: flex; align-items: center; gap: 10px; padding: 12px 14px 18px; }
  .ios-ic { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; background: linear-gradient(#3f4652, #1d2128); color: #fff; font: 700 13px/1 ui-monospace, monospace; }
  .ios-btn { display: inline-flex; align-items: center; height: 24px; padding: 0 16px; border-radius: 999px; background: #eef1f6; color: #007aff; font-size: 11.5px; font-weight: 700; }
  /* Windows 资源管理器 */
  .sx-ex .ex-title { display: flex; align-items: center; gap: 6px; height: 26px; padding-left: 10px; background: #eef3f9; font-size: 10.5px; }
  .ex-addr { display: flex; align-items: center; gap: 7px; height: 26px; padding: 0 8px; background: #f9f9f9; border-bottom: 1px solid #e5e5e5; color: #555; }
  .ex-path { flex: 1; min-width: 0; display: flex; align-items: center; gap: 4px; height: 18px; padding: 0 7px; border: 1px solid #d6d6d6; border-radius: 4px; background: #fff; color: #1f1f1f; font-size: 10px; overflow: hidden; white-space: nowrap; }
  .ex-list { padding: 4px 6px 8px; }
  .ex-row { display: flex; align-items: center; gap: 7px; height: 20px; padding: 0 6px; font-size: 10.5px; }
  .ex-dir { flex: none; width: 13px; height: 10px; border-radius: 1px 2px 2px 2px; background: #f8c94a; box-shadow: inset 0 3px 0 #f3b63a; }
  .ex-js { flex: none; width: 10px; height: 12px; border-radius: 1px; background: #fff; box-shadow: inset 0 0 0 1px #9aa0a6; }
  @keyframes ring { 0%, 100% { box-shadow: 0 0 0 2px var(--hl), 0 0 0 4px color-mix(in srgb, var(--hl) 30%, transparent); } 50% { box-shadow: 0 0 0 2px var(--hl), 0 0 0 8px color-mix(in srgb, var(--hl) 8%, transparent); } }

  /* faq */
  .faq-grid { display: grid; grid-template-columns: .8fr 1.2fr; gap: 48px; align-items: start; }
  @media (min-width: 1024px) { .faq-grid > div:first-child { position: sticky; top: calc(var(--hdr) + 40px); } }
  .faq { border-top: 1px solid var(--line); }
  .faq details { border-bottom: 1px solid var(--line); }
  .faq summary { list-style: none; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 20px 4px; font-size: 16px; font-weight: 500; letter-spacing: -.01em; }
  .faq summary::-webkit-details-marker { display: none; }
  .faq summary svg { color: var(--fg-3); transition: transform .25s var(--ease); }
  .faq details[open] summary svg { transform: rotate(180deg); }
  .faq .a { padding: 0 4px 22px; color: var(--fg-2); max-width: 46em; }

  /* footer */
  footer { margin-top: 120px; border-top: 1px solid var(--line); padding: 32px 0 calc(40px + env(safe-area-inset-bottom)); color: var(--fg-3); font-size: 13px; }
  footer .wrap { display: flex; gap: 12px 24px; justify-content: space-between; align-items: center; flex-wrap: wrap; }
  footer .row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
  footer img { width: 20px; height: 20px; border-radius: 5px; }
  footer a:hover { color: var(--fg); }

  .dock { display: none; }
  .js .rv { opacity: 0; transform: translateY(14px); transition: opacity .7s var(--ease), transform .7s var(--ease); }
  .js .rv.in { opacity: 1; transform: none; }

  /* ── 中等宽度 ── */
  @media (max-width: 1023px) {
    nav.links { display: none; }
    .bento { grid-template-columns: repeat(2, 1fr); }
    .methods { grid-template-columns: 1fr; }
    .faq-grid { grid-template-columns: 1fr; gap: 0; }
  }
  @media (max-width: 640px) {
    :root { --hdr: 56px; }
    .wrap { padding: 0 16px; }
    .ver, .tool .lbl, .btn-hdr, .tool .chev { display: none; }
    .brand { margin-right: 0; }
    .hero { padding-top: 44px; }
    h1 { font-size: clamp(36px, 11vw, 48px); }
    .lead { font-size: 16px; margin-top: 18px; }
    .cta { margin-top: 28px; flex-direction: column; align-items: stretch; }
    section.block { padding-top: 80px; }
    .bento { grid-template-columns: 1fr; }
    .cell { padding: 18px 18px 20px; }
    .cell-fig { height: auto; min-height: 120px; }
    .cell h3 { margin-top: 14px; }
    .method { padding: 14px; }
    ol.guide { grid-template-columns: 1fr; }
    .g-step { padding: 16px; }
    .g-text { min-height: 0; }
    .g-act .btn { flex: 1; height: 44px; }
    .g-act .addr .btn { height: 44px; }
    .faq summary { padding: 18px 2px; font-size: 15px; min-height: 56px; }
    .menu { position: fixed; left: auto; right: 12px; top: calc(var(--hdr) + 6px); }
    footer { margin-top: 88px; padding-bottom: calc(96px + env(safe-area-inset-bottom)); }
    footer .wrap { flex-direction: column; align-items: flex-start; }
    .dock { display: flex; position: fixed; z-index: 50; left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom)); padding: 8px; border-radius: 16px;
      border: 1px solid var(--line-2); background: color-mix(in srgb, var(--bg-1) 85%, transparent); backdrop-filter: saturate(180%) blur(16px); -webkit-backdrop-filter: saturate(180%) blur(16px);
      box-shadow: 0 10px 40px -10px rgba(0,0,0,.5); transform: translateY(140%); transition: transform .35s var(--ease); }
    .dock.show { transform: none; }
    .dock .btn { flex: 1; height: 46px; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { transition: none !important; animation: none !important; }
    .js .rv { opacity: 1; transform: none; }
  }
</style>
</head>
<body>
<header class="top" id="hdr">
  <div class="wrap bar">
    <a class="brand" href="#top" aria-label="Iwara Enhanced"><img src="icon.png" alt="" width="26" height="26">Iwara Enhanced</a>
    <span class="ver">v${v}</span>
    <nav class="links" aria-label="Sections">
      <a href="#changelog">${L('更新日志', 'Changelog', '更新履歴')}</a>
      <a href="#install">${L('安装', 'Install', '導入')}</a>
      <a href="#faq">${L('常见问题', 'FAQ', 'よくある質問')}</a>
    </nav>
    <span class="grow-x"></span>
    <div class="dd" id="dd-lang">
      <button class="tool" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Language">${ico('globe', 17)}<span class="lbl" id="lang-lbl">中文</span>${ico('chev', 13, 1.8, 'chev')}</button>
      <div class="menu" role="menu" hidden>
        <button class="mi" type="button" role="menuitemradio" data-val="auto" aria-checked="false">${ico('auto', 16)}${L('自动', 'Automatic', '自動')}<span class="hint">${L('跟随浏览器', 'browser', 'ブラウザ')}</span>${check}</button>
        <div class="sep" role="separator"></div>
        <button class="mi" type="button" role="menuitemradio" data-val="zh" aria-checked="false" lang="zh-CN"><span class="sp"></span>中文${check}</button>
        <button class="mi" type="button" role="menuitemradio" data-val="en" aria-checked="false" lang="en"><span class="sp"></span>English${check}</button>
        <button class="mi" type="button" role="menuitemradio" data-val="ja" aria-checked="false" lang="ja"><span class="sp"></span>日本語${check}</button>
      </div>
    </div>
    <div class="dd" id="dd-theme">
      <button class="tool" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Theme"><span class="ic" id="theme-ic">${ico('monitor', 17)}</span>${ico('chev', 13, 1.8, 'chev')}</button>
      <div class="menu" role="menu" hidden>
        <button class="mi" type="button" role="menuitemradio" data-val="system" aria-checked="false">${ico('monitor', 16)}${L('跟随系统', 'System', 'システム')}${check}</button>
        <button class="mi" type="button" role="menuitemradio" data-val="light" aria-checked="false">${ico('sun', 16)}${L('浅色', 'Light', 'ライト')}${check}</button>
        <button class="mi" type="button" role="menuitemradio" data-val="dark" aria-checked="false">${ico('moon', 16)}${L('深色', 'Dark', 'ダーク')}${check}</button>
      </div>
    </div>
    ${repoUrl ? `<a class="tool" href="${esc(repoUrl)}" rel="noopener" aria-label="GitHub">${ico('github', 17)}</a>` : ''}
    <a class="btn primary btn-hdr" href="#install">${L('安装', 'Install', '導入')}</a>
  </div>
</header>

<main id="top">
  <section class="hero">
    <div class="wrap">
      <div class="hero-txt">
        <a class="badge-link rv" href="#${latestId(latest)}"><span>${L('新版本已发布', 'New release', '新バージョン公開')}</span><span class="pill">v${v} ${ico('arrow', 12, 2)}</span></a>
        <h1 class="rv">${L('让 Iwara 用起来<br>更顺手', 'Iwara, made<br>more convenient', 'Iwara を、<br>もっと快適に')}</h1>
        <p class="lead rv">${L(
          '创作工作台、高级搜索、卡片预览、订阅筛选、原地翻译……直接加在官方网站上，原来的页面照常可用。',
          'A creator studio, advanced search, card previews, subscription filters, in-place translation and more — right on the official site, which keeps working as before.',
          'クリエイタースタジオ、詳細検索、カードプレビュー、購読フィルター、その場翻訳など。公式サイトにそのまま追加し、元のページもいつも通り使えます。')}</p>
        <div class="cta rv">
          <a class="btn primary lg" href="#install" id="hero-cta">${L('开始安装', 'Get started', 'インストール')}${ico('arrow', 15)}</a>
          <a class="btn lg" href="#changelog">${L('看看更新了什么', 'See what’s new', '更新内容を見る')}</a>
        </div>
        <p class="detect rv" id="detect" aria-live="polite"></p>
      </div>

    </div>
  </section>
${changelogSection(latest, { esc, repoUrl })}

  <section class="block">
    <div class="wrap">
      <div class="eyebrow rv">${L('还有更多', 'And more', 'ほかにも')}</div>
      <h2 class="rv">${L('每天都会用到的小改进', 'Small things you’ll use every day', '毎日使う小さな改善')}</h2>
      <div class="bento rv">
        ${MORE.map(([ic, t, d]) => `<div class="cell spot"><div class="cell-fig" aria-hidden="true">${BF[ic]}</div><h3>${ico(ic, 16)}${t}</h3><p>${d}</p></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="block" id="install">
    <div class="wrap">
      <div class="eyebrow rv">${L('安装', 'Install', '導入')}</div>
      <h2 class="rv">${L('两分钟装好', 'Up and running in two minutes', '2 分で導入')}</h2>
      <p class="sub rv">${L('推荐油猴脚本或 Firefox 版，装好以后都会自动更新。', 'Use the userscript or the Firefox add-on — both keep themselves up to date.', 'ユーザースクリプトか Firefox 版がおすすめ。どちらも自動で更新されます。')}</p>

      <div class="methods rv" role="tablist" aria-label="Install method">
        <button class="method is-rec" type="button" role="tab" id="m-script" aria-controls="p-script" aria-selected="true" data-m="script">
          <span class="mg">${ico('script', 18)}</span><b>${L('油猴脚本', 'Userscript', 'ユーザースクリプト')}<span class="rec">${L('推荐', 'Recommended', 'おすすめ')}</span></b>
          <small><i class="dot ok"></i>${L('自动更新 · 电脑和手机', 'Auto-updates · desktop & mobile', '自動更新・PC とスマホ')}</small>
        </button>
        <button class="method${ffReady ? ' is-rec' : ''}" type="button" role="tab" id="m-firefox" aria-controls="p-firefox" aria-selected="false" data-m="firefox">
          <span class="mg">${ico('firefox', 18)}</span><b>${L('Firefox 版', 'Firefox add-on', 'Firefox 版')}<span class="rec">${L('推荐', 'Recommended', 'おすすめ')}</span></b>
          <small class="ff-yes"><i class="dot ok"></i>${L('自动更新 · 不用脚本管理器', 'Auto-updates · no manager needed', '自動更新・管理ツール不要')}</small><small class="ff-no"><i class="dot wait"></i>${L('审核中，即将上架', 'In review, coming soon', '審査中・まもなく公開')}</small>
        </button>
        <button class="method" type="button" role="tab" id="m-chromium" aria-controls="p-chromium" aria-selected="false" data-m="chromium">
          <span class="mg">${ico('chrome', 18)}</span><b>${L('Chrome 手动安装', 'Chrome, by hand', 'Chrome 手動導入')}</b>
          <small><i class="dot"></i>${L('有新版会提示，需手动更新', 'Notifies you; update by hand', '更新は手動（通知あり）')}</small>
        </button>
      </div>

      <div class="mpanel" id="p-script" role="tabpanel" aria-labelledby="m-script">
        <ol class="guide">${scriptSteps}
        </ol>
        <p class="g-foot"><i class="dot ok"></i>${L('装好后由脚本管理器自动检查更新。', 'Your script manager checks for updates automatically.', 'スクリプト管理が自動で更新を確認します。')}</p>
      </div>

      <div class="mpanel" id="p-firefox" role="tabpanel" aria-labelledby="m-firefox" hidden>
        <div class="notice ff-no"><i class="dot wait"></i><span>${L('Firefox 版还在 Mozilla 审核中。现在可以先用油猴脚本，同样会自动更新。', 'The Firefox add-on is still in review at Mozilla. Use the userscript meanwhile — it updates itself too.', 'Firefox 版は Mozilla で審査中です。それまではユーザースクリプトをどうぞ（自動更新されます）。')}</span><button class="btn sm" type="button" data-goto="script">${L('改用油猴脚本', 'Use the userscript', 'スクリプト版にする')}${ico('arrow', 13)}</button></div>
        <div class="notice ff-yes" id="ff-ver"${ff.storeVersion ? '' : ' hidden'}><i class="dot ok"></i><span>${ff.storeVersion ? ffVerNote(ff.storeVersion, latest.version) : ''}</span></div>
        <template id="ff-ver-old">${ffVerNote('0', '1').replaceAll('v0', 'v{s}').replaceAll('v1', 'v{l}')}</template>
        <template id="ff-ver-same">${ffVerNote('1', '1').replaceAll('v1', 'v{s}')}</template>
        <ol class="guide">${firefoxSteps}
        </ol>
      </div>

      <div class="mpanel" id="p-chromium" role="tabpanel" aria-labelledby="m-chromium" hidden>
        <div class="notice"><i class="dot"></i><span>${L('应用商店不收录，只能手动加载，以后也要手动更新。想省事请用油猴脚本。', 'Not in the store, so it’s loaded — and updated — by hand. The userscript is less work.', 'ストア非掲載のため、読み込みも更新も手動です。手間を省くならスクリプト版を。')}</span><button class="btn sm" type="button" data-goto="script">${L('改用油猴脚本', 'Use the userscript', 'スクリプト版にする')}${ico('arrow', 13)}</button></div>
        <ol class="guide">${chromiumSteps}
        </ol>
        <div class="g-foot">
          <span>Chrome ${esc(latest.chromium.minVersion)}+ · Edge · Brave</span>
          <span class="hash"><span class="k">SHA-256</span><code id="sha" title="${esc(latest.chromium.sha256)}">${esc(latest.chromium.sha256)}</code><button class="copy" type="button" data-copy="sha" aria-label="Copy SHA-256"><span class="cp-ic">${ico('copy', 14)}</span><span class="ok-ic">${ico('check', 14, 2)}</span></button></span>
        </div>
      </div>
    </div>
  </section>

  <section class="block" id="faq">
    <div class="wrap faq-grid">
      <div>
        <div class="eyebrow rv">FAQ</div>
        <h2 class="rv">${L('常见问题', 'Questions', 'よくある質問')}</h2>
        ${repoUrl ? `<p class="sub rv">${L('没找到答案？到 <a href="' + esc(repoUrl) + '/issues" rel="noopener" style="text-decoration:underline;text-underline-offset:3px">GitHub</a> 提问。', 'Not answered here? Ask on <a href="' + esc(repoUrl) + '/issues" rel="noopener" style="text-decoration:underline;text-underline-offset:3px">GitHub</a>.', '見つからなければ <a href="' + esc(repoUrl) + '/issues" rel="noopener" style="text-decoration:underline;text-underline-offset:3px">GitHub</a> へ。')}</p>` : ''}
      </div>
      <div class="faq rv">
        ${FAQ.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}${ico('chev', 18)}</summary><div class="a">${a}</div></details>`).join('')}
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <div class="row"><img src="icon.png" alt="" width="20" height="20"><span>Iwara Enhanced v${v} · ${esc(latest.date)} · MIT</span></div>
    <div class="row">
      <span>${L('非官方项目，与 Iwara 无关联', 'Unofficial, not affiliated with Iwara', '非公式・Iwara とは無関係')}</span>
      <span aria-hidden="true">·</span>
      <span>${L('本页无 Cookie、无统计', 'No cookies, no analytics', 'Cookie・解析なし')}</span>
      ${repoUrl ? `<span aria-hidden="true">·</span><a href="${esc(repoUrl)}" rel="noopener">GitHub</a>` : ''}
    </div>
  </div>
</footer>

<div class="dock" id="dock" aria-hidden="true">
  <a class="btn primary" id="dock-main" href="#install" tabindex="-1">${L('开始安装', 'Get started', 'インストール')}${ico('arrow', 15)}</a>
</div>

<script>
(() => {
  const d = document.documentElement, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const store = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  const read = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── 下拉菜单：点外面 / Esc 关闭，上下键移动 ──
  const menus = [];
  const dropdown = (root, onPick) => {
    const btn = $('button.tool', root), menu = $('.menu', root), items = $$('.mi', menu);
    const close = (focus) => { if (menu.hidden) return; menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus(); };
    const open = () => {
      menus.forEach((c) => c !== close && c());
      menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
      (items.find((i) => i.getAttribute('aria-checked') === 'true') || items[0]).focus();
    };
    menus.push(close);
    btn.addEventListener('click', (e) => { e.stopPropagation(); menu.hidden ? open() : close(); });
    btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' && menu.hidden) { e.preventDefault(); open(); } });
    menu.addEventListener('click', (e) => e.stopPropagation());
    items.forEach((it, i) => {
      it.addEventListener('click', () => { onPick(it.dataset.val); close(true); });
      it.addEventListener('keydown', (e) => {
        const k = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (k) { e.preventDefault(); items[(i + k + items.length) % items.length].focus(); }
        else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
        else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
        else if (e.key === 'Tab') close();
      });
    });
    return items;
  };
  document.addEventListener('click', () => menus.forEach((c) => c()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menus.forEach((c) => c(true)); });

  // ── 语言：没手动选过就跟随浏览器的语言偏好列表 ──
  const NAMES = { zh: '中文', en: 'English', ja: '日本語' };
  const TITLES = { zh: '让 Iwara 用起来更顺手', en: 'Iwara, made more convenient', ja: 'Iwara をもっと快適に' };
  const browserLang = () => {
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (const x of list) { const c = String(x).toLowerCase().slice(0, 2); if (c === 'zh' || c === 'ja' || c === 'en') return c; }
    return 'en';
  };
  let applyLang = () => {};
  const langItems = dropdown($('#dd-lang'), (val) => { store('iwe-lang', val === 'auto' ? null : val); applyLang(); });
  applyLang = () => {
    const saved = read('iwe-lang'), manual = !!NAMES[saved], l = manual ? saved : browserLang();
    d.dataset.lang = l; d.lang = l === 'zh' ? 'zh-CN' : l; document.title = 'Iwara Enhanced — ' + TITLES[l];
    $('#lang-lbl').textContent = NAMES[l];
    langItems.forEach((it) => it.setAttribute('aria-checked', String(manual ? it.dataset.val === saved : it.dataset.val === 'auto')));
  };
  applyLang();
  addEventListener('languagechange', applyLang);

  // ── 主题：跟随系统 / 浅色 / 深色 ──
  const ICONS = { system: ${JSON.stringify(ico('monitor', 17))}, light: ${JSON.stringify(ico('sun', 17))}, dark: ${JSON.stringify(ico('moon', 17))} };
  let applyTheme = () => {};
  const themeItems = dropdown($('#dd-theme'), (val) => { store('iwe-theme', val === 'system' ? null : val); applyTheme(); });
  applyTheme = () => {
    const t = read('iwe-theme'), cur = t === 'light' || t === 'dark' ? t : 'system';
    if (cur === 'system') delete d.dataset.theme; else d.dataset.theme = cur;
    $('#theme-ic').innerHTML = ICONS[cur];
    themeItems.forEach((it) => it.setAttribute('aria-checked', String(it.dataset.val === cur)));
  };
  applyTheme();

  // ── 顶栏滚动后加边框 ──
  const hdr = $('#hdr');
  const onScroll = () => hdr.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ── 访客环境：决定推荐哪种装法、显示哪些步骤 ──
  const ua = navigator.userAgent, iPadOS = ua.includes('Macintosh') && navigator.maxTouchPoints > 1;
  const os = /Android/i.test(ua) ? 'android' : (/iPhone|iPad|iPod/i.test(ua) || iPadOS) ? 'ios' : 'desktop';
  const firefox = ua.includes('Firefox/') || ua.includes('FxiOS');
  const chromium = !firefox && (ua.includes('Chrome/') || ua.includes('Chromium/') || ua.includes('Edg/'));
  d.dataset.device = os === 'desktop' ? 'desktop' : 'mobile';
  d.dataset.os = os;
  d.dataset.browser = os !== 'desktop' ? os : firefox ? 'firefox' : chromium ? 'chromium' : 'other';
  // 第 1 步给哪个商店：Android 上用 Firefox 装 Tampermonkey；Brave / Opera 等也走 Chrome 应用商店
  d.dataset.vendor = os === 'ios' ? 'ios' : os === 'android' ? 'firefox' : firefox ? 'firefox' : ua.includes('Edg/') ? 'edge' : chromium ? 'chrome' : 'other';
  const recFor = () => (os === 'desktop' && firefox && d.dataset.ffReady === '1' ? 'firefox' : 'script');
  let rec = recFor();
  const NAME = os === 'ios' ? 'iPhone / iPad' : os === 'android' ? 'Android'
    : firefox ? 'Firefox' : ua.includes('Edg/') ? 'Edge' : ua.includes('OPR/') ? 'Opera' : chromium ? 'Chrome' : ua.includes('Safari/') ? 'Safari' : '';
  const span = (t) => '<span data-l="zh">' + t[0] + '</span><span data-l="en">' + t[1] + '</span><span data-l="ja">' + t[2] + '</span>';
  const paintDetect = () => { if (NAME) {
    const what = rec === 'firefox' ? ['Firefox 版', 'the Firefox add-on', 'Firefox 版'] : ['油猴脚本', 'the userscript', 'ユーザースクリプト'];
    $('#detect').innerHTML = '<i class="dot ok"></i>' + span([
      '检测到 ' + NAME + '，推荐' + what[0] + '，装好后自动更新',
      NAME + ' detected — we suggest ' + what[1] + ', which updates itself',
      NAME + ' を検出：' + what[2] + 'がおすすめ（自動更新）']);
  } };
  paintDetect();

  // ── 安装方式切换 ──
  const methods = $$('.method');
  const panels = { script: $('#p-script'), firefox: $('#p-firefox'), chromium: $('#p-chromium') };
  const pick = (m, focus) => {
    methods.forEach((b) => { const on = b.dataset.m === m; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    Object.entries(panels).forEach(([k, p]) => { p.hidden = k !== m; });
  };
  let userPicked = false;
  methods.forEach((b, i) => {
    b.addEventListener('click', () => { userPicked = true; pick(b.dataset.m); });
    b.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (k) { e.preventDefault(); pick(methods[(i + k + methods.length) % methods.length].dataset.m, true); }
    });
  });
  $$('[data-goto]').forEach((b) => b.addEventListener('click', () => { pick(b.dataset.goto); $('#install').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }));
  pick(rec);

  // ── Firefox 版上架状态：每次打开页面向 AMO 查一次（公开接口，不带 Cookie），上架了就切成「可安装」，并比对商店里的版本 ──
  // 查不到（离线、被拦）就保持构建时的状态
  if (d.dataset.ffChannel === 'listed') {
    const cmp = (a, b) => { const x = String(a).split('.'), y = String(b).split('.'); for (let i = 0; i < Math.max(x.length, y.length); i++) { const k = (+x[i] || 0) - (+y[i] || 0); if (k) return k; } return 0; };
    fetch('https://addons.mozilla.org/api/v5/addons/addon/' + encodeURIComponent(d.dataset.ffId) + '/', { credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then((r) => (r.ok ? r.json() : null))
      .then((a) => {
        if (!a || a.status !== 'public' || a.is_disabled || !/^[a-z0-9_-]+$/i.test(a.slug || '')) return;
        d.dataset.ffReady = '1';
        $('#m-firefox').classList.add('is-rec');
        $('#ff-go').href = 'https://addons.mozilla.org/firefox/addon/' + a.slug + '/';
        const sv = a.current_version && a.current_version.version, lv = d.dataset.version;
        if (sv && /^[0-9.]+$/.test(sv)) {
          const box = $('#ff-ver');
          box.querySelector('span').innerHTML = $(cmp(sv, lv) < 0 ? '#ff-ver-old' : '#ff-ver-same').innerHTML.split('{s}').join(sv).split('{l}').join(lv);
          box.hidden = false;
        }
        const next = recFor();
        if (next !== rec) { rec = next; paintDetect(); if (!userPicked) pick(rec); }
      })
      .catch(() => {});
  }

  // ── 手机底部安装栏：首屏按钮滚出后出现，到了安装区收起 ──
  const dock = $('#dock'), dockBtn = $('#dock-main'), seen = { hero: true, install: false };
  const paintDock = () => { const on = !seen.hero && !seen.install; dock.classList.toggle('show', on); dock.setAttribute('aria-hidden', String(!on)); dockBtn.tabIndex = on ? 0 : -1; };
  new IntersectionObserver(([e]) => { seen.hero = e.isIntersecting; paintDock(); }).observe($('#hero-cta'));
  new IntersectionObserver(([e]) => { seen.install = e.isIntersecting; paintDock(); }, { rootMargin: '0px 0px -30% 0px' }).observe($('#install'));

  // ── 进入视口时淡入 ──
  const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach((el) => rio.observe(el));

  // ── 卡片聚光灯（只在有鼠标的设备上） ──
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.spot').forEach((el) => el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }));
  }

  // ── 复制校验值 ──
  $$('[data-copy-text]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copyText); b.classList.add('done'); setTimeout(() => b.classList.toggle('done', false), 1500); } catch (e) {}
  }));
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#' + b.dataset.copy).textContent.trim()); b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1500); } catch (e) {}
  }));
})();
</script>
</body>
</html>
`;
}
