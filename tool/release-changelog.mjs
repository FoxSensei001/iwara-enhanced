// 下载页的「更新日志」：hero 下面按版本列出重要的更新和优化（由 tool/release-page.mjs 调用）。
//
// 发新版时只改这个文件：
// 1. 在 CHANGELOG 顶上加一段，version 写 null（构建时换成 latest.json 的版本号），date 写 null（用 latest.json 的发布日期）。
// 2. 把原来顶上那一段的 version / date 改成写死的值（例如 '0.2'、'2026-12-09'），它就变成普通的历史版本。
// 3. 每段写 title、lead 和几组 groups（icon 取 ICONS 的键名，items 是一句一条）；只挑用户能感觉到的变化，内部重构、构建细节不写。
// 4. 要配图：
//    - 截图：从 docs/screenshots/.raw/*.after.png 裁出要用的区域，转成 JPEG（质量约 80、宽 ≤ 1600），放进 extension/page/，
//      文件名用 cl- 前缀，构建时会自动复制到 extension/release/。分组旁边的单张图用 shot('cl-xxx.jpg', w, h, 说明)，
//      一排三张用 shots: [...]。不要直接引用 .raw（它被 gitignore）。
//    - 截图拍不出来的（播放器、评论排序、提示框等）就照下面 FIG 的写法用 HTML 画静态示意，颜色用页面的 CSS 变量，跟随深浅色。
// 文案三种语言都要写，英文、日文按产品文案的口吻写，不逐字直译。不写用户数、评价这类没法核实的内容。

const L = (zh, en, ja) => `<span data-l="zh">${zh}</span><span data-l="en">${en}</span><span data-l="ja">${ja}</span>`;

const ICONS = {
  play: '<path d="M8 5.5v13l10.5-6.5Z" fill="currentColor" stroke="none"/>',
  vol: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  fs: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  player: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9.5 4.5 2.5-4.5 2.5Z"/>',
  comment: '<path d="M4 5h16v11H9l-5 4Z"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  spark: '<path d="m12 3 1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/>',
  lang: '<path d="M4 5h8M8 3v2M11 5c-1 4-3.6 7-7 8M6 9c1.4 2 3.4 3.4 6 4M13 21l4-9 4 9M14.5 18h5"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8Z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
  rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 4.5-8 12-9-1 7.5-5 11-9 12Z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
};
const ico = (n, size = 16, sw = 1.7) => `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

// 一张截图（放在 extension/page/，构建时复制到页面同一目录）
const shot = (file, w, h, cap) => `<figure class="cl-shot"><div class="cl-img"><img src="${file}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"></div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;

// ── 截图拍不出来的，用 HTML 画静态示意 ──
const tg = (on) => `<i class="pl-tg${on ? ' on' : ''}"></i>`;
const FIG = {
  // 0.2：播放器控制栏 + 打开的「更多设置」+ 进度条悬停预览（视频画面固定深色）
  player: `<figure class="cl-hero" role="img" aria-label="Player controls">
  <div class="pl">
    <div class="pl-pic cl-th" style="--a:200;--b:240"></div>
    <div class="pl-menu">
      <div class="pl-row">${L('循环播放', 'Loop', 'ループ')}${tg(false)}</div>
      <div class="pl-row">${L('剧院模式', 'Theater mode', 'シアターモード')}${tg(true)}</div>
      <div class="pl-row">${L('宽屏模式', 'Wide mode', 'ワイドモード')}${tg(false)}</div>
      <div class="pl-row">${L('画中画', 'Picture-in-picture', 'ピクチャー・イン・ピクチャー')}${tg(false)}</div>
      <div class="pl-row">${L('画面比例', 'Aspect ratio', '画面比率')}<span class="pl-val">${L('适应', 'Fit', 'フィット')}${ico('chev', 13, 2)}</span></div>
    </div>
    <div class="pl-ctl">
      <div class="pl-seek">
        <div class="pl-tip"><span class="pl-prev cl-th" style="--a:150;--b:200"></span><b>2:12</b></div>
        <i class="pl-buf"></i><i class="pl-hov"></i><i class="pl-played"></i><i class="pl-knob"></i>
      </div>
      <div class="pl-bar">${ico('play', 18)}${ico('vol', 18)}<span class="pl-time">1:24 / 5:00</span><span class="pl-gap"></span><span class="pl-pill">1.75×</span><span class="pl-pill">1080p</span><span class="pl-on">${ico('gear', 18)}</span>${ico('fs', 18)}</div>
    </div>
  </div>
  <figcaption class="kbd-row"><kbd>Space</kbd><kbd>K</kbd>${L('播放', 'Play', '再生')}<kbd>M</kbd>${L('静音', 'Mute', 'ミュート')}<kbd>F</kbd>${L('全屏', 'Full screen', '全画面')}<kbd>T</kbd>${L('剧院', 'Theater', 'シアター')}<kbd>0–9</kbd>${L('跳到 0–90%', 'Jump to 0–90%', '0〜90% へ移動')}<kbd>→</kbd>${L('按住 1.75×', 'Hold for 1.75×', '長押しで 1.75×')}</figcaption>
</figure>`,
  comments: `<figure class="cl-fig mini" aria-hidden="true">
  <div class="cm-hd"><b>${L('评论 128', 'Comments 128', 'コメント 128')}</b><span class="seg"><span class="on">${L('最新', 'Newest', '新しい順')}</span><span>${L('最早', 'Oldest', '古い順')}</span></span></div>
  <div class="cm"><i class="av" style="--a:20"></i><div><b>Saffron</b><small>${L('3 分钟前', '3 min ago', '3分前')}</small><p>${L('第 12 期也太快了，作者辛苦！', 'Episode 12 already? Thanks for all the work!', 'もう第12話！お疲れさまです！')}</p><span class="cm-more">${L('收起回复', 'Hide replies', '返信を隠す')}</span>
    <div class="sk"><i></i><i></i></div><div class="sk"><i></i><i></i></div></div></div>
  <div class="cm"><i class="av" style="--a:210"></i><div><b>Kaede</b><small>${L('1 小时前', '1 hr ago', '1時間前')}</small><p>${L('镜头运动很稳，求相机设置。', 'Such smooth camera work. What settings did you use?', 'カメラワークが安定してる。設定を知りたいです。')}</p></div></div>
</figure>`,
  cards: `<figure class="cl-fig cards" aria-hidden="true">
  <div class="mc"><div class="cl-th" style="--a:330;--b:280"></div><b>Rainy Night Walk</b><span class="by"><i class="av fb" style="--a:330"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></i>Rin</span></div>
  <div class="mc"><div class="cl-th" style="--a:120;--b:160"></div><b>Camera Path Showcase</b><span class="by"><i class="av" style="--a:210"></i>Amber Arc</span></div>
</figure>`,
  notice: `<figure class="cl-fig notice-fig" aria-hidden="true">
  <b>${L('你的账号开着「隐藏敏感内容」', '“Hide sensitive content” is on for your account', 'アカウントで「センシティブなコンテンツを非表示」がオンです')}</b>
  <p>${L('开着时站点会直接隐藏一部分视频，这和标签黑名单不是一回事。', 'While it’s on, the site hides some videos outright. That’s separate from your tag blacklist.', 'オンの間は一部の動画がそもそも表示されません。タグのブラックリストとは別の設定です。')}</p>
  <div class="nt-act"><span class="nb">${L('以后不提醒', 'Don’t remind me', '今後表示しない')}</span><span class="nb pri">${L('关掉这个开关', 'Turn it off', 'オフにする')}</span></div>
</figure>`,
  // 0.3：详情页的标签按分组显示
  vtags: `<figure class="cl-fig vt" aria-hidden="true">
  <div class="tkf-cap"><i style="--c:215"></i>${L('作品', 'Series', '作品')}</div>
  <div class="tkf-w"><span>${L('原神', 'Genshin Impact', '原神')}</span></div>
  <div class="tkf-cap"><i style="--c:265"></i>${L('角色', 'Characters', 'キャラクター')}</div>
  <div class="tkf-w"><span>${L('甘雨', 'Ganyu', '甘雨')}</span><span>${L('刻晴', 'Keqing', '刻晴')}</span></div>
  <div class="tkf-cap"><i style="--c:28"></i>${L('题材', 'Genre', 'ジャンル')}</div>
  <div class="tkf-w"><span>${L('舞蹈', 'Dance', 'ダンス')}</span><span>MMD</span><span class="more">⋯</span></div>
  <div class="vt-menu"><span>${L('加入常用', 'Add to favorites', 'よく使うタグに追加')}</span><span>${L('复制原名', 'Copy original name', '元の名前をコピー')}</span></div>
</figure>`,
  // 0.3：「更多设置」里的自动播放开关
  autoplay: `<figure class="cl-fig ap" aria-hidden="true">
  <div class="pl-row">${L('循环播放', 'Loop', 'ループ')}${tg(false)}</div>
  <div class="pl-row">${L('自动播放', 'Autoplay', '自動再生')}${tg(true)}</div>
  <div class="pl-row">${L('剧院模式', 'Theater mode', 'シアターモード')}${tg(false)}</div>
</figure>`,
  // 0.2.1：评论框平时一行，点进去展开
  composer: `<figure class="cl-fig cpz" aria-hidden="true">
  <div class="cpz-row"><i class="av" style="--a:150"></i><span class="cpz-in">${L('写下你的评论…', 'Write a comment…', 'コメントを書く…')}</span></div>
  <div class="cpz-row"><i class="av" style="--a:150"></i><div class="cpz-card">
    <p>${L('镜头运动很稳，求相机设置。', 'Such smooth camera work. What settings did you use?', 'カメラワークが安定してる。設定を知りたいです。')}<i class="cpz-caret"></i></p>
    <div class="cpz-ft"><span>Markdown</span><kbd>Ctrl</kbd><kbd>Enter</kbd><span class="nb pri">${L('发送', 'Send', '送信')}</span></div>
  </div></div>
</figure>`,
  // 0.3：「浏览全部标签」面板（左边分组，右边按小组排开）
  tags: `<figure class="cl-hero" role="img" aria-label="Tag browser">
  <div class="cl-fig tkf">
    <div class="tkf-top"><b>${L('标签', 'Tags', 'タグ')}</b><span class="tkf-q">${ico('search', 14)}${L('搜索标签', 'Search tags', 'タグを検索')}</span></div>
    <div class="tkf-main">
      <div class="tkf-rail">
        <span class="on">${L('推荐', 'Featured', 'おすすめ')}</span>
        <span style="--c:215"><i></i>${L('作品', 'Series', '作品')}<em>231</em></span>
        <span style="--c:265"><i></i>${L('角色', 'Characters', 'キャラクター')}<em>1308</em></span>
        <span style="--c:330"><i></i>${L('音乐', 'Music', '音楽')}<em>148</em></span>
        <span style="--c:28"><i></i>${L('题材', 'Genre', 'ジャンル')}<em>121</em></span>
        <span style="--c:150"><i></i>${L('外观', 'Appearance', '外見')}<em>189</em></span>
        <span style="--c:190"><i></i>${L('服装', 'Outfits', '衣装')}<em>146</em></span>
      </div>
      <div class="tkf-body">
        <div class="tkf-cap">${L('最近', 'Recent', '最近')}</div>
        <div class="tkf-w"><span class="on">${L('原神', 'Genshin Impact', '原神')}</span><span>${L('舞蹈', 'Dance', 'ダンス')}</span></div>
        <div class="tkf-cap">${L('热门', 'Popular', '人気')}</div>
        <div class="tkf-w"><span>${L('碧蓝档案', 'Blue Archive', 'ブルーアーカイブ')}</span><span>${L('东方Project', 'Touhou Project', '東方Project')}</span><span>Hololive</span><span>${L('初音未来', 'Hatsune Miku', '初音ミク')}</span><span>2B</span><span>K-pop</span><span>PMV</span><span>${L('重音Teto', 'Kasane Teto', '重音テト')}</span><span>${L('舰队Collection', 'Kantai Collection', '艦隊これくしょん')}</span></div>
      </div>
    </div>
  </div>
</figure>`,
};

// 每一版：{ version, date, title, lead, hero?, groups: [{ icon, name, items, fig? }], shots? }
// version / date 为 null 的那一段是最新版，构建时取 latest.json 的版本号和日期。
export const CHANGELOG = [
  {
    version: null,
    date: null,
    title: L('高级搜索里点标签候选不再关掉面板', 'Picking a suggested tag keeps advanced search open', '詳細検索でタグ候補を選んでもパネルが閉じないように'),
    lead: L('修了 0.3 里的一个问题：在高级搜索的标签栏里打字后用鼠标点候选，整个搜索面板会被关掉。',
      'This fixes a bug in 0.3: typing in the advanced search tag field and clicking a suggestion closed the whole search panel.',
      '0.3 の不具合を直しました。詳細検索のタグ欄で入力してから候補をクリックすると、検索パネルごと閉じていました。'),
    groups: [
      { icon: 'spark', name: L('修复', 'Fixes', '修正'), items: [
        L('高级搜索的标签栏里，点候选就把标签加进去，面板保持打开', 'In the advanced search tag field, clicking a suggestion adds the tag and the panel stays open', '詳細検索のタグ欄で候補をクリックするとタグが追加され、パネルは開いたままです'),
      ] },
    ],
  },
  {
    version: '0.3',
    date: '2026-12-10',
    title: L('标签按分组浏览，视频自动播放', 'Browse tags by group, and videos start on their own', 'タグをグループで探せるように、動画は自動で再生'),
    lead: L('以前选标签得先知道它叫什么。现在 3000 多个标签按作品、角色、音乐、外观等分好了组，筛选、搜索、发布和详情页用的是同一套。',
      'Picking a tag used to mean already knowing its name. Now more than 3,000 tags are sorted into groups such as series, characters, music and appearance, and filters, search, publishing and detail pages all share one picker.',
      'これまでは名前を知らないとタグを選べませんでした。3000 以上のタグを作品・キャラクター・音楽・外見などのグループに分け、絞り込み・検索・投稿・詳細ページで同じ選び方ができます。'),
    hero: FIG.tags,
    groups: [
      { icon: 'tag', name: L('标签', 'Tags', 'タグ'), fig: FIG.vtags, items: [
        L('「浏览全部标签」面板：左边一列分组，右边按小组排开，角色跟在所属作品下面；宽屏居中，手机上从底部弹出', '“Browse all tags” opens a panel with groups down the left and their tags on the right, with characters listed under their series. It’s centered on wide screens and slides up from the bottom on phones', '「すべてのタグを見る」パネル：左にグループ、右にその中のタグが並び、キャラクターは作品の下に。広い画面では中央に、スマホでは下から開きます'),
        L('搜标签时，结果出现在搜索框下面的浮层里，不再把下面的内容挤走；下面放不下就朝上开', 'Tag search results appear in a menu under the search box instead of pushing the page down, and the menu opens upward when there’s no room below', 'タグの検索結果は検索欄の下のメニューに出て、ページを押し下げません。下に余裕がなければ上に開きます'),
        L('简体、繁体、日文、英文名都能搜到同一个标签', 'Search finds the same tag by its Simplified or Traditional Chinese, Japanese or English name', '簡体字・繁体字・日本語・英語のどの名前でも同じタグが見つかります'),
        L('列表页「按标签过滤」：常用和最近的标签点一下就筛、再点一下取消，选中的一直亮着', 'In “Filter by tag” on lists, tap a favorite or recent tag to filter and tap again to clear it. Selected tags stay highlighted in place', '一覧の「タグで絞り込み」では、よく使うタグや最近のタグをタップして絞り込み、もう一度タップで解除。選んだタグはその場で点灯したままです'),
        L('视频、图库详情页和卡片预览里的标签按分组显示；点标签跳到它的列表，「⋯」里可以加入常用、复制原名', 'Tags on video and gallery pages and in card previews are shown by group. Click one to open its list, or use “⋯” to add it to your favorites or copy its original name', '動画・ギャラリーの詳細ページとカードのプレビューでは、タグをグループごとに表示。クリックでそのタグの一覧へ、「⋯」からよく使うタグへの追加や元の名前のコピーができます'),
        L('侧栏「视频 / 图片」的分类菜单最后多了一项「浏览全部标签」；高级搜索和发布向导用的也是同一个选择器', 'The category menus under Videos and Images in the sidebar end with “Browse all tags”, and advanced search and the publishing wizard use the same picker', 'サイドバーの「動画 / 画像」のカテゴリメニューの最後に「すべてのタグを見る」を追加。詳細検索と投稿ウィザードも同じ選び方になりました'),
      ] },
      { icon: 'player', name: L('播放器', 'Player', 'プレーヤー'), fig: FIG.autoplay, items: [
        L('打开视频页就开始播放；不想要可以在「更多设置」里关掉「自动播放」，选择会记住', 'Videos start playing when you open the page. Turn “Autoplay” off under “More settings” if you’d rather not, and your choice is remembered', '動画ページを開くと再生が始まります。不要なら「その他の設定」の「自動再生」をオフに。選択は記憶されます'),
        L('浏览器不允许带声音自动播放时保持暂停，不会擅自静音', 'When the browser blocks autoplay with sound, the video stays paused instead of being muted for you', 'ブラウザーが音声付きの自動再生を止めた場合は一時停止のままで、勝手にミュートしません'),
      ] },
    ],
  },
  {
    version: '0.2.1',
    date: '2026-12-09',
    title: L('评论框重做，手机上更好写', 'A rebuilt comment box that works on phones', 'コメント欄を作り直し、スマホでも書きやすく'),
    lead: L('写评论的地方挪到了评论列表最上面，平时只占一行，点进去才展开。',
      'The comment box now sits at the top of the comments. It stays one line tall until you click into it.',
      'コメント入力欄をコメント一覧のいちばん上へ。ふだんは 1 行だけで、クリックすると広がります。'),
    groups: [
      { icon: 'comment', name: L('评论', 'Comments', 'コメント'), fig: FIG.composer, items: [
        L('输入框在排序开关下面，左边是你的头像；格式说明、同意规则和发送都在卡片底行', 'The box sits under the sort switch, next to your avatar. Formatting help, the rules checkbox and Send share its bottom row', '入力欄は並び替えスイッチの下、あなたのアバターの隣に。書式ヘルプ、規約への同意、送信は下の行にまとまりました'),
        L('Ctrl / ⌘ + Enter 发送，Esc 收起；字数快到上限才显示', 'Ctrl or ⌘ + Enter sends and Esc folds it away. The character count only shows up near the limit', 'Ctrl / ⌘ + Enter で送信、Esc でたたみます。文字数は上限が近づいたときだけ表示'),
        L('手机上滚到评论区，底部浮出一条输入框，点开是底部面板，键盘弹起时跟着上移；点外面收起，草稿留着', 'On phones, a comment bar appears at the bottom once you reach the comments. Tap it for a sheet that rides above the keyboard. Tap outside to close it; your draft stays', 'スマホではコメント欄までスクロールすると下に入力バーが現れ、タップするとキーボードの上に乗るシートが開きます。外をタップすれば閉じ、下書きは残ります'),
        L('评论分页的页码和跳页并成居中的一条，窄屏显示「2 / 9」；只有一页时不再显示分页栏', 'Comment page numbers and the jump box share one centered row, with a compact “2 / 9” on narrow screens. A single page shows no pager at all', 'コメントのページ番号とページ移動は中央の 1 行に。狭い画面では「2 / 9」と表示し、1 ページだけならページ送りは出しません'),
      ] },
      { icon: 'spark', name: L('修复', 'Fixes', '修正'), items: [
        L('鼠标停在播放器控制栏上滚轮，页面照常滚动，不再调音量', 'Scrolling over the player’s control bar scrolls the page again instead of changing the volume', 'プレーヤーのコントロールバー上でホイールを回すと、音量ではなくページがスクロールするようになりました'),
        L('评论框里能正常打数字和字母，不再触发播放器快捷键', 'Typing digits and letters in the comment box no longer triggers player shortcuts', 'コメント欄で数字や文字を入力しても、プレーヤーのショートカットが反応しなくなりました'),
      ] },
    ],
  },
  {
    version: '0.2',
    date: '2026-12-09',
    title: L('播放器重做，评论默认最新在前', 'A new video player, and newest comments first', 'プレーヤーを一新、コメントは新しい順に'),
    lead: L('控制栏换成我们自己画的一套：常用设置一层就到，进度条上能看到那一刻的画面，键盘和触屏都顺手了。',
      'The control bar is ours now. Common settings are one click away, the seek bar previews the moment you point at, and it’s comfortable with a keyboard or a finger.',
      'コントロールバーを独自のものに。よく使う設定はワンクリックで届き、シークバーではその瞬間のプレビューが見られ、キーボードでもタッチでも快適です。'),
    hero: FIG.player,
    groups: [
      { icon: 'player', name: L('播放器', 'Player', 'プレーヤー'), items: [
        L('倍速、清晰度做成控制栏上的胶囊，点开就选；点时间可以切成剩余时间', 'Speed and quality sit right on the bar. Click the time to show what’s left instead', '再生速度と画質はバー上のボタンからすぐ選べます。時間を押すと残り時間の表示に'),
        L('「更多设置」里有循环播放、剧院模式、宽屏模式、画中画和画面比例（适应 / 填充 / 拉伸会记住，16:9、4:3、21:9、1:1 只对当前视频生效）',
          '“More settings” holds loop, theater mode, wide mode, picture-in-picture and aspect ratio (fit, fill and stretch are remembered; 16:9, 4:3, 21:9 and 1:1 apply to the current video only)',
          '「その他の設定」にループ、シアターモード、ワイドモード、ピクチャー・イン・ピクチャー、画面比率（フィット・フィル・ストレッチは記憶、16:9・4:3・21:9・1:1 は今の動画だけ）'),
        L('鼠标停在进度条上，气泡里显示那一刻的预览画面', 'Point at the seek bar to see a preview frame of that moment', 'シークバーにマウスを乗せると、その位置のプレビュー画面が出ます'),
        L('快捷键：空格 / K 播放，M 静音，F 全屏，T 剧院模式，0–9 跳到第几成，按住方向键临时 1.75 倍速',
          'Shortcuts: Space or K to play, M to mute, F for full screen, T for theater mode, 0–9 to jump to 0–90%, and hold an arrow key for 1.75× speed',
          'ショートカット：Space / K で再生、M でミュート、F で全画面、T でシアターモード、0〜9 で 0〜90% へ移動、矢印キー長押しで一時的に 1.75 倍速'),
        L('手机上第一下点按只唤出控制栏，不会误暂停；全屏时自动横屏', 'On phones the first tap just brings up the controls instead of pausing, and full screen turns to landscape', 'スマホでは最初のタップはコントロールを出すだけで、誤って一時停止しません。全画面では自動で横向きに'),
      ] },
      { icon: 'comment', name: L('评论', 'Comments', 'コメント'), fig: FIG.comments, items: [
        L('默认最新的在最上面，一键切回最早，选择会记住；切换时列表位置不跳', 'Newest comments come first, and oldest is one click away. Your choice is remembered, and the list stays put when you switch', '新しいコメントが上に。ワンクリックで古い順にでき、選択は記憶されます。切り替えても位置は飛びません'),
        L('点「显示回复」先出骨架，回复到了平滑展开、逐条淡入', '“Show replies” puts placeholders up right away, then the replies slide open and fade in', '「返信を表示」を押すとすぐプレースホルダーが出て、届いた返信がなめらかに広がります'),
        L('评论翻页换成和列表页同一条分页栏，翻页后回到评论标题处', 'Comment pages use the same pager as lists, and turning a page brings you back to the comments heading', 'コメントのページ送りは一覧と同じページバーに。ページを移ると見出しの位置に戻ります'),
      ] },
      { icon: 'grid', name: L('列表', 'Lists', '一覧'), fig: FIG.cards, items: [
        L('你关注的人，头像右下角带一枚对勾：卡片、评论区、论坛、用户列表里都看得到；订阅列表里不标', 'People you follow get a small check on their avatar, on cards and in comments, the forum and user lists. Subscription feeds leave it off', 'フォロー中の人はアバターの右下にチェックが付きます。カードでもコメント欄、フォーラム、ユーザー一覧でも。購読一覧には付きません'),
        L('不多发请求：打开过个人页、或在页面上点过关注的人才会标上，取关后就地去掉', 'No extra requests: the check appears for people whose profile you’ve opened or whom you followed on the page, and goes away when you unfollow', '通信は増やしません。プロフィールを開いたことがある人や、ページ上でフォローした人に付き、解除するとその場で消えます'),
        L('原地翻页后的卡片也保留作者行和「⋯」预览按钮，缩略图先占位再淡入', 'Cards on pages you flip to in place keep the creator line and the “⋯” preview button, and thumbnails fade in over a placeholder', 'その場でページを送ったカードも投稿者の行と「⋯」プレビューを保ち、サムネイルは枠を先に出してからフェードイン'),
        L('右栏的筛选卡片不再被广告挤到底下', 'Sidebar ads no longer push the filter cards down', '右側の絞り込みカードが広告に押し下げられなくなりました'),
      ] },
      { icon: 'user', name: L('账号', 'Account', 'アカウント'), fig: FIG.notice, items: [
        L('账号开着「隐藏敏感内容」时提醒一次，说明它和标签黑名单的区别', 'If your account has “Hide sensitive content” on, we tell you once and explain how it differs from the tag blacklist', 'アカウントで「センシティブなコンテンツを非表示」がオンなら一度だけお知らせし、タグのブラックリストとの違いを説明します'),
        L('可以当场关掉这个开关，失败会告诉你原因；这条提醒也能在设置里关掉', 'You can turn it off right there, and if that fails you’ll see why. The reminder itself can be switched off in settings', 'その場でオフにでき、失敗したときは理由を表示します。このお知らせ自体も設定でオフにできます'),
      ] },
      { icon: 'spark', name: L('其他', 'Also', 'そのほか'), items: [
        L('视频、图片简介按 Markdown 显示：加粗、链接、列表照作者写的样子排', 'Video and image descriptions render as Markdown, so bold text, links and lists look the way the creator wrote them', '動画・画像の説明を Markdown で表示。太字やリンク、リストが投稿者の書いたとおりに'),
        L('创作工作台：文件还没传完就套模板，会停在上传这一步等它传完，不会再提示「N 处填空未填」', 'Creator studio: applying a template before your file finishes uploading now waits on the upload step instead of warning about unfilled blanks', 'クリエイタースタジオ：ファイルのアップロード中にテンプレートを適用しても、アップロードの手順で待つようになり、「空欄が未入力」と出なくなりました'),
        L('Windows 上打开油猴的脚本编辑器不再卡住整台电脑（编辑器内核拆成了单独文件）', 'On Windows, opening the script in Tampermonkey’s editor no longer freezes the whole computer (the editor core now ships as its own file)', 'Windows で Tampermonkey のエディターを開いても PC が固まらなくなりました（エディター本体を別ファイルに分離）'),
      ] },
    ],
  },
  {
    version: '0.1.1',
    date: '2026-11-26',
    title: L('支持 AI 站，翻译重做', 'iwara.ai support and reworked translation', 'AI サイトに対応、翻訳を一新'),
    lead: L('同一份脚本同时在 iwara.tv 和 iwara.ai 上工作；翻译按钮铺到了每一条评论和回复。',
      'The same script now works on iwara.tv and iwara.ai, and every comment and reply gets a translate button.',
      '同じスクリプトが iwara.tv と iwara.ai の両方で動き、すべてのコメントと返信に翻訳ボタンが付きました。'),
    groups: [
      { icon: 'globe', name: L('站点与语言', 'Sites & language', 'サイトと言語'), items: [
        L('支持 AI 站 iwara.ai，和主站同一套功能', 'Works on the AI site iwara.ai, with the same features as the main site', 'AI サイト iwara.ai に対応。機能はメインサイトと同じです'),
        L('界面语言跟随站点实际显示的语言；切换站点语言后整页刷新', 'The add-on speaks whatever language the site is showing, and switching the site’s language reloads the page', '表示言語はサイトで実際に表示されている言語に合わせます。サイトの言語を切り替えるとページを再読み込み'),
      ] },
      { icon: 'lang', name: L('翻译', 'Translation', '翻訳'), items: [
        L('译文直接替换原文，换行、链接、表情都保留，再点一次看原文', 'Translations replace the text in place and keep line breaks, links and emoji. Click again for the original', '訳文はその場で原文と置き換わり、改行・リンク・絵文字はそのまま。もう一度押すと原文に'),
        L('分段按钮：左边翻译，右边选语言（15 种），选过的语言会记住', 'A split button: translate on the left, choose from 15 languages on the right. Your pick is remembered', '分割ボタン：左で翻訳、右で 15 言語から選択。選んだ言語は記憶されます'),
        L('所有评论和回复都有翻译按钮，公告、卡片预览也能翻', 'Every comment and reply has the button, and so do announcements and card previews', 'すべてのコメントと返信、お知らせやカードプレビューにもボタンがあります'),
      ] },
      { icon: 'grid', name: L('浏览', 'Browsing', '閲覧'), fig: shot('cl-cardpreview.jpg', 1140, 540, L('卡片预览', 'Card preview', 'カードプレビュー')), items: [
        L('卡片预览优先播放站点的动图，按原比例显示', 'Card previews play the site’s animated preview first, at its original aspect ratio', 'カードプレビューはサイトのアニメーションを優先し、元の比率で表示'),
        L('详情页右栏变窄时，相关视频改成单列横排', 'When the sidebar on a video page gets narrow, related videos switch to a single column', '詳細ページの右欄が狭いときは関連動画を 1 列で表示'),
        L('论坛主题页的地址带标题时也换成我们的分页栏', 'Forum threads whose address includes the title get our pager too', 'タイトル付き URL のフォーラムスレッドでもページバーを使います'),
        L('过期的登录状态不再被当成已登录', 'An expired sign-in is no longer treated as signed in', '期限切れのログインをログイン中と扱わなくなりました'),
      ] },
    ],
  },
  {
    version: '0.1',
    date: '2026-11-24',
    title: L('第一个公开版本', 'First public release', '最初の公開版'),
    lead: L('给浏览的人补上搜索、筛选、预览和翻页，给发作品的人一个分步的创作工作台。',
      'Search, filters, previews and paging for viewers, and a step-by-step studio for creators.',
      '見る人には検索・絞り込み・プレビュー・ページ送りを、投稿する人には手順どおりに進めるクリエイタースタジオを。'),
    shots: [
      shot('cl-studio.jpg', 908, 568, L('创作工作台：上传 → 内容 → 标签 → 发布', 'Creator studio: upload → details → tags → publish', 'クリエイタースタジオ：アップロード → 内容 → タグ → 公開')),
      shot('cl-search.jpg', 700, 438, L('高级搜索：多标签、排除、作者、日期', 'Advanced search: several tags, exclusions, creator, date', '詳細検索：複数タグ・除外・投稿者・日付')),
      shot('cl-subs.jpg', 800, 500, L('订阅页筛选：排序、评级、年月、标签', 'Subscription filters: sort, rating, month, tags', '購読フィルター：並び順・レーティング・年月・タグ')),
    ],
    groups: [
      { icon: 'rocket', name: L('首发功能', 'Highlights', '主な機能'), items: [
        L('创作工作台：边传边填、自动草稿、发布模板（{填空}、{#} 自动期数）、多语言标签搜索、内容管理墙和发布冷却',
          'Creator studio: fill in details while uploading, automatic drafts, templates ({blanks} and auto-numbered {#}), tag search in several languages, a wall of your uploads and posting cooldowns',
          'クリエイタースタジオ：アップロード中に入力、自動下書き、テンプレート（{空欄}・{#} の自動連番）、多言語タグ検索、作品の管理ウォール、投稿クールダウン'),
        L('搜索增强：先选板块再搜，高级面板实时预览拼出来的搜索语句', 'Search: pick a section first, and watch the advanced panel build your query as you go', '検索：先にセクションを選び、詳細パネルでは組み立てた検索文をリアルタイムで表示'),
        L('标签按界面语言显示，列表可按多个标签筛选', 'Tags in your language, and lists you can filter by several tags', 'タグを表示言語で表示し、一覧を複数タグで絞り込み'),
        L('订阅页、作者页的筛选与原地翻页；传统分页或瀑布流任选', 'Filters and in-place paging on subscriptions and creator pages, with classic pages or infinite scroll', '購読・クリエイターページの絞り込みとその場ページ送り。ページ送りか無限スクロールを選べます'),
        L('卡片「⋯」预览、论坛引用条、站内 Markdown 输入框统一成所见即所得编辑器', 'Card “⋯” previews, forum quote headers, and one live editor for every Markdown box on the site', 'カードの「⋯」プレビュー、フォーラムの引用ヘッダー、サイト内の Markdown 入力欄を統一したライブエディター'),
      ] },
    ],
  },
];

// 日期按语言写：2026 年 12 月 9 日 / Dec 9, 2026 / 2026年12月9日
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = (iso) => {
  const [y, m, d] = String(iso).split('-').map(Number);
  return L(`${y} 年 ${m} 月 ${d} 日`, `${MONTHS[m - 1]} ${d}, ${y}`, `${y}年${m}月${d}日`);
};
export const relId = (version) => 'v' + String(version).replace(/[^0-9a-z]+/gi, '-');

// 最新一版的锚点（hero 的「新版本已发布」跳过去）
export const latestId = (latest) => relId(CHANGELOG[0].version ?? latest.version);

export function changelogSection(latest, { esc, repoUrl = '' }) {
  // 顶上那段取 latest.version：要是和下面写死的历史版本撞了，说明还没升版本号（src/00-header.txt）或忘了把旧的顶段改成写死的值
  const vers = CHANGELOG.map((r) => r.version ?? latest.version);
  if (new Set(vers).size !== vers.length) console.warn(`  ⚠ 更新日志里版本号重复（${vers.join(' / ')}）：发版前先升 @version，或检查 tool/release-changelog.mjs 顶上那段`);
  const rels = CHANGELOG.map((r, i) => {
    const ver = r.version ?? latest.version;
    const date = r.date ?? latest.date;
    const groups = r.groups.map((g) => `
        <div class="cl-group${g.fig ? ' has-fig' : ''} rv">
          <div><h4>${ico(g.icon, 15)}${g.name}</h4><ul>${g.items.map((x) => `<li>${x}</li>`).join('')}</ul></div>${g.fig || ''}
        </div>`).join('');
    return `
    <article class="cl-rel" id="${relId(ver)}">
      <div class="cl-meta"><div class="cl-stick"><span class="cl-v">v${esc(ver)}</span><time datetime="${esc(date)}">${fmtDate(date)}</time>${i === 0 ? `<span class="cl-new">${L('最新', 'Latest', '最新')}</span>` : ''}</div></div>
      <div class="cl-body">
        <h3 class="cl-title rv">${r.title}</h3>
        <p class="cl-lead rv">${r.lead}</p>${r.hero ? `\n        <div class="rv">${r.hero}</div>` : ''}${r.shots ? `\n        <div class="cl-trio rv">${r.shots.join('')}</div>` : ''}${groups}
      </div>
    </article>`;
  }).join('');
  return `
  <section class="block" id="changelog">
    <div class="wrap">
      <div class="eyebrow rv">${L('更新日志', 'Changelog', '更新履歴')}</div>
      <h2 class="rv">${L('每一版都改了什么', 'What changed in each release', 'バージョンごとの変更点')}</h2>
      <p class="sub rv">${L('油猴脚本和 Firefox 版会自动更新到最新版。下面是最近几个版本里值得一提的变化。', 'The userscript and the Firefox add-on update themselves. Here’s what changed in recent releases.', 'ユーザースクリプトと Firefox 版は自動で最新版に更新されます。最近のバージョンの主な変更点です。')}</p>
      <div class="cl">${rels}
      </div>${repoUrl ? `
      <a class="cl-all rv" href="${esc(repoUrl)}/commits/master" rel="noopener">${ico('github', 16)}${L('在 GitHub 上看完整提交记录', 'See every commit on GitHub', 'GitHub ですべてのコミットを見る')}${ico('arrow', 14, 2)}</a>` : ''}
    </div>
  </section>`;
}

export const CHANGELOG_CSS = `
  /* ── 更新日志 ── */
  .cl { margin-top: 48px; }
  .cl-rel { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 0 48px; padding: 48px 0 56px; border-top: 1px solid var(--line); }
  .cl-rel:first-child { border-top: 0; padding-top: 8px; }
  .cl-stick { position: sticky; top: calc(var(--hdr) + 28px); display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
  .cl-v { font-size: 22px; font-weight: 650; letter-spacing: -.03em; line-height: 1.1; }
  .cl-meta time { font-size: 14px; color: var(--fg-2); }
  .cl-new { display: inline-flex; align-items: center; height: 22px; padding: 0 8px; border-radius: 999px; font-size: 12px; font-weight: 500; color: var(--ok); background: color-mix(in srgb, var(--ok) 12%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ok) 30%, transparent); }
  .cl-title { margin: 0; font-size: 26px; line-height: 1.2; font-weight: 650; letter-spacing: -.03em; text-wrap: balance; }
  [data-lang="zh"] .cl-title, [data-lang="ja"] .cl-title { letter-spacing: -.01em; }
  .cl-lead { margin: 10px 0 0; color: var(--fg-2); font-size: 16px; max-width: 40em; text-wrap: pretty; }
  .cl-group { margin-top: 36px; }
  .cl-group.has-fig { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 32px; align-items: start; }
  .cl-group h4 { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 15px; font-weight: 600; letter-spacing: -.01em; }
  .cl-group h4 .i { color: var(--fg-3); }
  .cl-group ul { margin: 10px 0 0; padding: 0; list-style: none; display: grid; gap: 8px; }
  .cl-group li { position: relative; padding-left: 22px; font-size: 15px; color: var(--fg-2); line-height: 1.6; text-wrap: pretty; }
  .cl-group li::before { content: ""; position: absolute; left: 7px; top: .72em; width: 5px; height: 5px; border-radius: 50%; background: var(--line-3); }
  [data-lang="zh"] :is(.cl-lead, .cl-group li), [data-lang="ja"] :is(.cl-lead, .cl-group li) { line-break: strict; }
  .cl-all { display: inline-flex; align-items: center; gap: 8px; margin-top: 8px; font-size: 14px; color: var(--fg-2); padding: 8px 0; transition: color .15s; }
  .cl-all:hover { color: var(--fg); }

  /* 0.3 标签面板示意 */
  .tkf { padding: 0; overflow: hidden; }
  .tkf-top { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-bottom: 1px solid var(--line); font-size: 13.5px; }
  .tkf-q { flex: 1; display: flex; align-items: center; gap: 7px; height: 32px; padding: 0 10px; border-radius: 8px; color: var(--fg-3); background: var(--bg); box-shadow: inset 0 0 0 1px var(--line-2); }
  .tkf-main { display: grid; grid-template-columns: 168px minmax(0, 1fr); }
  .tkf-rail { display: flex; flex-direction: column; gap: 2px; padding: 10px 8px; border-right: 1px solid var(--line); }
  .tkf-rail > span { display: flex; align-items: center; gap: 8px; padding: 7px 9px; border-radius: 8px; color: var(--fg-2); white-space: nowrap; }
  .tkf-rail > .on { background: var(--bg-3); color: var(--fg); font-weight: 600; }
  .tkf-rail i { flex: none; width: 7px; height: 7px; border-radius: 50%; background: hsl(var(--c) 62% 56%); }
  .tkf-rail em { margin-left: auto; font: 11.5px/1 var(--mono, ui-monospace, monospace); font-style: normal; color: var(--fg-3); }
  .tkf-body { padding: 12px 14px 16px; min-width: 0; }
  .tkf-cap { margin: 0 0 7px; font-size: 12px; color: var(--fg-3); }
  .tkf-w + .tkf-cap { margin-top: 14px; }
  .tkf-w { display: flex; flex-wrap: wrap; gap: 6px; }
  .tkf-w > span { padding: 5px 11px; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--line-2); white-space: nowrap; }
  .tkf-w > .on { background: var(--inv, var(--fg)); color: var(--inv-fg, var(--bg)); box-shadow: none; }
  @media (max-width: 640px) { .tkf-main { grid-template-columns: minmax(0, 1fr); } .tkf-rail { flex-direction: row; overflow: hidden; border-right: 0; border-bottom: 1px solid var(--line); } .tkf-rail em { display: none; } }

  /* 详情页分组标签 / 自动播放开关 / 评论框 */
  .vt { position: relative; }
  .vt .tkf-cap { display: flex; align-items: center; gap: 6px; }
  .vt .tkf-cap > i { width: 7px; height: 7px; border-radius: 50%; background: hsl(var(--c) 62% 56%); }
  .vt .tkf-w > .more { padding: 5px 8px; background: var(--bg-3); box-shadow: none; }
  .vt-menu { position: absolute; right: 12px; bottom: -14px; display: grid; padding: 5px; border-radius: 10px; background: var(--menu, var(--bg)); box-shadow: var(--shadow); }
  .vt-menu > span { padding: 6px 10px; border-radius: 6px; white-space: nowrap; }
  .vt-menu > span:first-child { background: var(--bg-2); }
  .cl-group.has-fig > .vt { margin-bottom: 14px; }
  .ap { padding: 6px; background: #181818; border-color: #2e2e2e; color: #fff; font-size: 13px; }
  .cpz { display: grid; gap: 12px; }
  .cpz-row { display: flex; align-items: flex-start; gap: 9px; }
  .cpz-in { flex: 1; height: 32px; display: flex; align-items: center; padding: 0 11px; border-radius: 9px; color: var(--fg-3); background: var(--bg); box-shadow: inset 0 0 0 1px var(--line-2); }
  .cpz-card { flex: 1; min-width: 0; border-radius: 10px; background: var(--bg); box-shadow: inset 0 0 0 1px var(--line-3); }
  .cpz-card p { margin: 0; padding: 9px 11px 12px; line-height: 1.5; }
  .cpz-caret { display: inline-block; width: 1.5px; height: 1.05em; margin-left: 2px; vertical-align: -.15em; background: var(--hl); }
  .cpz-ft { display: flex; align-items: center; gap: 5px; padding: 7px 8px; border-top: 1px solid var(--line); color: var(--fg-3); font-size: 11.5px; }
  .cpz-ft > span:first-child { margin-right: auto; }
  .cpz-ft kbd { font: 10.5px/1 var(--mono); padding: 3px 5px; border-radius: 5px; border: 1px solid var(--line-2); color: var(--fg-2); }
  .cpz-ft .nb { margin-left: 4px; }

  /* 截图 */
  .cl-shot { margin: 0; }
  .cl-img { border-radius: 10px; overflow: hidden; border: 1px solid var(--line-2); background: var(--bg-2); }
  .cl-img img { width: 100%; }
  .cl-shot figcaption { margin-top: 10px; font-size: 13px; color: var(--fg-2); }
  .cl-trio { margin-top: 28px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .cl-trio .cl-img { aspect-ratio: 16 / 10; }
  .cl-trio .cl-img img { height: 100%; object-fit: cover; object-position: 50% 0; }

  /* 静态示意：缩略图（渐变底 + 山 + 月亮），以及跟随页面深浅色的小卡片 */
  .cl-th { position: relative; aspect-ratio: 16 / 10; border-radius: 6px; overflow: hidden; background: linear-gradient(160deg, hsl(var(--a) 50% 55%), hsl(var(--b) 45% 30%)); }
  .cl-th::before { content: ""; position: absolute; inset: 42% -10% 0; background: hsl(var(--b) 42% 22% / .8); clip-path: polygon(0 62%, 28% 14%, 50% 50%, 72% 0, 100% 46%, 100% 100%, 0 100%); }
  .cl-th::after { content: ""; position: absolute; width: 24%; aspect-ratio: 1; border-radius: 50%; right: 16%; top: 14%; background: rgba(255,255,255,.3); }
  .cl-fig { margin: 0; border-radius: 12px; border: 1px solid var(--line); background: var(--bg-1); padding: 14px; font-size: 12.5px; color: var(--fg); }
  .cl-fig .av { flex: none; display: inline-block; width: 22px; height: 22px; border-radius: 50%; background: hsl(var(--a) 55% 62%); }
  .mini .cm-hd { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; font-size: 13px; }
  .mini .seg { display: inline-flex; padding: 2px; border-radius: 8px; background: var(--bg-3); }
  .mini .seg span { padding: 3px 9px; border-radius: 6px; color: var(--fg-2); font-size: 12px; white-space: nowrap; }
  .mini .seg .on { background: var(--bg); color: var(--fg); box-shadow: 0 0 0 1px var(--line-2); }
  .mini .cm { display: flex; gap: 9px; padding: 8px 0; }
  .mini .cm + .cm { border-top: 1px solid var(--line); }
  .mini .cm > div { flex: 1; min-width: 0; }
  .mini .cm b { font-size: 12.5px; }
  .mini .cm small { margin-left: 6px; color: var(--fg-3); font-size: 11.5px; }
  .mini .cm p { margin: 2px 0 0; color: var(--fg-2); }
  .mini .cm-more { display: inline-block; margin-top: 6px; font-size: 11.5px; color: var(--fg-2); padding: 2px 9px; border-radius: 999px; background: var(--bg-3); }
  .mini .sk { display: flex; gap: 8px; align-items: center; margin-top: 9px; }
  .mini .sk::before { content: ""; width: 18px; height: 18px; border-radius: 50%; background: var(--bg-3); }
  .mini .sk i { display: block; height: 8px; border-radius: 4px; background: var(--bg-3); width: 34%; }
  .mini .sk i + i { width: 46%; }
  .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .cards .mc { display: grid; gap: 6px; min-width: 0; }
  .cards .mc b { font-size: 12.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cards .by { display: flex; align-items: center; gap: 6px; color: var(--fg-2); font-size: 12px; min-width: 0; }
  .cards .av { width: 20px; height: 20px; }
  .cl-fig .av.fb { position: relative; }
  .cl-fig .av.fb svg { position: absolute; right: -3px; bottom: -3px; width: 11px; height: 11px; padding: 1.5px; border-radius: 50%; background: var(--iw-ac); box-shadow: 0 0 0 2px var(--bg-1, #fff); fill: none; stroke: #fff; stroke-width: 3.6; stroke-linecap: round; stroke-linejoin: round; box-sizing: border-box; }
  .notice-fig { background: var(--bg); box-shadow: var(--shadow); border-color: var(--line-2); }
  .notice-fig b { font-size: 13px; }
  .notice-fig p { margin: 6px 0 12px; color: var(--fg-2); }
  .nt-act { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 8px; }
  .nb { padding: 5px 10px; border-radius: 7px; font-size: 12px; background: var(--bg-2); color: var(--fg); }
  .nb.pri { background: var(--iw-ac); color: #fff; }

  /* 播放器示意：视频画面固定深色，像真的播放器 */
  .cl-hero { margin: 28px 0 0; }
  .pl { position: relative; aspect-ratio: 16 / 8.2; border-radius: 12px; overflow: hidden; background: #000; border: 1px solid var(--line-2); color: #fff; font-size: 13px; }
  .pl-pic { position: absolute; inset: 0; border-radius: 0; aspect-ratio: auto; }
  .pl-ctl { position: absolute; left: 0; right: 0; bottom: 0; padding: 40px 18px 12px; background: linear-gradient(transparent, rgba(0,0,0,.72)); }
  .pl-seek { position: relative; height: 6px; border-radius: 3px; background: rgba(255,255,255,.22); }
  .pl-seek > i { position: absolute; top: 0; bottom: 0; left: 0; border-radius: inherit; }
  .pl-buf { width: 58%; background: rgba(255,255,255,.3); }
  .pl-hov { width: 44%; background: rgba(255,255,255,.32); }
  .pl-played { width: 28%; background: #fff; }
  .pl-seek > .pl-knob { left: 28%; top: 50%; bottom: auto; width: 14px; height: 14px; border-radius: 50%; background: #fff; transform: translate(-50%, -50%); }
  .pl-tip { position: absolute; left: 44%; bottom: 16px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 4px; border-radius: 8px; background: rgba(20,20,20,.92); }
  .pl-prev { display: block; width: 168px; aspect-ratio: 16 / 9; border-radius: 5px; }
  .pl-tip b { font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; padding-bottom: 2px; }
  .pl-bar { display: flex; align-items: center; gap: 14px; margin-top: 12px; }
  .pl-time { font-variant-numeric: tabular-nums; opacity: .92; white-space: nowrap; }
  .pl-gap { flex: 1; }
  .pl-pill { padding: 3px 9px; border-radius: 999px; background: rgba(255,255,255,.16); font-size: 12px; font-weight: 600; }
  .pl-on { display: grid; place-items: center; width: 30px; height: 30px; margin: -6px -8px; border-radius: 8px; background: rgba(255,255,255,.16); }
  .pl-menu { position: absolute; right: 18px; bottom: 74px; width: 236px; padding: 6px; border-radius: 12px; background: rgba(24,24,24,.94); box-shadow: 0 12px 40px rgba(0,0,0,.45); }
  .pl-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; height: 36px; padding: 0 10px; border-radius: 8px; white-space: nowrap; }
  .pl-row:nth-child(2) { background: rgba(255,255,255,.08); }
  .pl-tg { flex: none; position: relative; width: 30px; height: 18px; border-radius: 9px; background: rgba(255,255,255,.25); }
  .pl-tg::after { content: ""; position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; border-radius: 50%; background: #fff; }
  .pl-tg.on { background: var(--iw-ac); }
  .pl-tg.on::after { left: 14px; }
  .pl-val { display: inline-flex; align-items: center; gap: 2px; opacity: .8; }
  .kbd-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin-top: 14px; font-size: 13px; color: var(--fg-2); }
  .kbd-row kbd { font: 12px/1 var(--mono); color: var(--fg); padding: 4px 7px; border-radius: 6px; border: 1px solid var(--line-2); border-bottom-width: 2px; background: var(--bg-1); }
  .kbd-row span + kbd { margin-left: 10px; }

  @media (max-width: 1023px) {
    .cl-rel { grid-template-columns: minmax(0, 1fr); }
    .cl-stick { position: static; flex-direction: row; align-items: baseline; flex-wrap: wrap; gap: 4px 12px; margin-bottom: 16px; }
    .cl-group.has-fig { grid-template-columns: minmax(0, 1fr); gap: 18px; }
    .cl-group.has-fig > figure { max-width: 420px; }
  }
  @media (max-width: 640px) {
    .cl { margin-top: 32px; }
    .cl-rel { padding: 36px 0 40px; }
    .cl-v { font-size: 20px; }
    .cl-title { font-size: 22px; }
    .cl-lead { font-size: 15px; }
    .cl-group { margin-top: 28px; }
    .cl-group li { font-size: 14.5px; }
    .pl { aspect-ratio: 4 / 3.4; font-size: 12px; }
    .pl-ctl { padding: 32px 12px 10px; }
    .pl-bar { gap: 10px; }
    .pl-bar > .i:nth-child(2), .pl-pill + .pl-pill { display: none; }
    .pl-menu { right: 10px; bottom: 62px; width: 172px; }
    .pl-tip { left: 30%; }
    .pl-row { height: 30px; font-size: 11.5px; }
    .pl-prev { width: 112px; }
    .cl-trio { grid-template-columns: minmax(0, 1fr); }
  }
`;
