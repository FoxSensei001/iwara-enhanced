// 统一标签选择 / 浏览组件（tagKit）。三种形态共用一份「一次选择」的上下文（createState）：
// - 一栏 mountField：嵌在表单 / 卡片 / 浮层里。已选托盘 + 搜索 + 首页分区（常用、最近…）+ 「浏览全部标签」整行按钮
// - 面板 mountPanel：浏览全部。按自己的宽度切换：≥640 左分组栏 + 右内容两栏；<640 一栏，分组列成目录、点进去再返回（下钻）
// - 展示 mountDisplay：只读的一段，按组排序，作品和它的角色靠在一起；「⋯」出逐行的操作表
// openPanel 按视口宽度给面板选容器：宽屏是锚在元素旁（或居中）的浮层，<760 是底部弹层。
//
// 硬规则（都是用户点过名的）：
// - 每个功能都有点一下就能用的可见控件；右键、长按、悬停、快捷键只做加速。排除 = 托盘里每枚左侧的 +/− 钮、搜索结果行尾的「排除」钮
// - 组件里没有横向滚动，全部换行；标签墙不截断、没有「+N」（只有一栏里的预览分区只取前几个）
// - 搜索结果原地替换列表；选中不改变标签宽度；托盘只对新加入的那一枚播出现动画；不写解释性的灰字
// - 键盘监听挂在组件自己的根元素上，不挂 document（放到站点页面上会吃掉站点自己的按键）
//
// 词库没有分组字段（线上还是旧词库、本地是旧缓存）时退化：面板只有搜索、首页分区和一个不分组的全量列表，没有分组栏和目录条。
// 样式按挂载点所在的根各插一份：站点页面插进 document.head，工作台 / 编辑器的影子 DOM 插进那个影子根。
// 类名一律 iwe-tk- 开头（和站点 CSS、插件里别的功能都不撞；修饰类也带前缀，比如 iwe-tk-on）。

const tagKit = (() => {

defineStrings({
  tk_tags: '标签', tk_search: '搜索标签', tk_clearQuery: '清空搜索', tk_back: '返回', tk_close: '关闭',
  tk_browseAll: '浏览全部标签', tk_browseGroups: '按分组浏览', tk_manage: '管理常用',
  tk_display: '标签显示', tk_showName: '译', tk_showId: '原', tk_showNameAria: '显示译名', tk_showIdAria: '显示原名',
  tk_exclude: '排除', tk_include: '改为包含', tk_toExclude: '改为排除', tk_remove: '移除', tk_removeN: '移除 {n}',
  tk_pick: '选中', tk_unpick: '取消选中', tk_jump: '看这个标签的视频', tk_jumpN: '看 {n} 的视频',
  tk_poolAdd: '加入常用', tk_poolDel: '移出常用', tk_copyId: '复制原名', tk_block: '屏蔽这个标签',
  tk_noMatch: '没有匹配的标签', tk_unknown: '未收录', tk_sameAs: '同 {n}', tk_fromSite: '站点标签',
  tk_modeLabel: '多个标签', tk_all: '全部', tk_any: '任一', tk_clear: '清空', tk_cancel: '取消', tk_apply: '应用', tk_done: '完成',
  tk_picked: '已选 {n} 个', tk_used: '已用 {n} / {limit}', tk_category: '分类',
  tk_home: '推荐', tk_allGroups: '全部分组', tk_allTags: '全部标签', tk_mine: '我的常用', tk_searchTitle: '搜索', tk_other: '其他',
  tk_h_pool: '常用', tk_h_recent: '最近', tk_h_used: '用过', tk_h_sens: '站点标记为敏感', tk_h_folderTop: '夹内标签', tk_h_hot: '热门',
  tk_kidsAria: '{n} 下的 {k} 个标签', tk_wk_c: '角色', tk_wk_w: '分部 · 续作',
  tk_toc: '本页目录', tk_groupsNav: '分组', tk_more: '标签操作',
  tk_colJump: '看视频', tk_colPool: '常用', tk_colBlock: '屏蔽', tk_colCopy: '复制',
  tk_g_work: '作品', tk_g_character: '角色', tk_g_music: '音乐', tk_g_genre: '题材', tk_g_appearance: '外观', tk_g_outfit: '服装',
  tk_g_adult: '成人', tk_g_creator: '作者', tk_g_format: '规格', tk_g_category: '分类', tk_g_other: '其他',
  tk_s_work_game: '游戏', tk_s_work_anime_manga: '动漫', tk_s_work_vtuber: 'VTuber', tk_s_work_vocal_synth: '虚拟歌手', tk_s_work_film_tv: '影视',
  tk_s_character_game: '游戏', tk_s_character_anime_manga: '动漫', tk_s_character_vtuber: 'VTuber', tk_s_character_vocal_synth: '虚拟歌手', tk_s_character_film_tv: '影视', tk_s_character_original: '原创',
  tk_s_music_song: '歌曲', tk_s_music_artist: '歌手 · 组合',
  tk_s_appearance_hair_eyes: '发色 · 瞳色', tk_s_appearance_body: '身材', tk_s_appearance_species: '种族 · 兽耳',
  tk_s_outfit_swimwear: '泳装', tk_s_outfit_underwear: '内衣', tk_s_outfit_uniform: '制服', tk_s_outfit_traditional: '传统服饰', tk_s_outfit_costume: '角色服', tk_s_outfit_accessory: '配饰', tk_s_outfit_exposure: '着装状态',
  tk_s_act_sex: '性爱', tk_s_act_oral: '口', tk_s_act_anal: '后庭', tk_s_act_masturbation: '自慰', tk_s_act_toy: '道具', tk_s_act_group: '多人', tk_s_act_position: '体位', tk_s_act_other: '其他行为',
  tk_s_fetish_relationship: '关系', tk_s_fetish_domination: '支配', tk_s_fetish_body: '身体', tk_s_fetish_fluid: '体液', tk_s_fetish_monster: '异种', tk_s_fetish_other: '其他癖好',
  tk_s_genre_dance: '舞蹈', tk_s_genre_story: '剧情', tk_s_genre_music_video: 'MV · 翻跳', tk_s_genre_animation: '画风 · 动画', tk_s_genre_parody: '恶搞', tk_s_genre_setting: '场景 · 节日',
  tk_s_format_quality: '画质', tk_s_format_orientation: '画幅', tk_s_format_camera: '镜头 · 视角', tk_s_format_vr: 'VR', tk_s_format_tool: '工具',
}, {
  tk_tags: 'Tags', tk_search: 'Search tags', tk_clearQuery: 'Clear search', tk_back: 'Back', tk_close: 'Close',
  tk_browseAll: 'Browse all tags', tk_browseGroups: 'Browse by group', tk_manage: 'Manage',
  tk_display: 'Show tags as', tk_showName: 'Name', tk_showId: 'ID', tk_showNameAria: 'Show names', tk_showIdAria: 'Show original IDs',
  tk_exclude: 'Exclude', tk_include: 'Include instead', tk_toExclude: 'Exclude instead', tk_remove: 'Remove', tk_removeN: 'Remove {n}',
  tk_pick: 'Select', tk_unpick: 'Deselect', tk_jump: 'Open this tag', tk_jumpN: 'Open {n}',
  tk_poolAdd: 'Add to favorites', tk_poolDel: 'Remove from favorites', tk_copyId: 'Copy original name', tk_block: 'Block this tag',
  tk_noMatch: 'No matching tags', tk_unknown: 'Not in the list', tk_sameAs: 'same as {n}', tk_fromSite: 'Site tag',
  tk_modeLabel: 'Multiple tags', tk_all: 'All', tk_any: 'Any', tk_clear: 'Clear', tk_cancel: 'Cancel', tk_apply: 'Apply', tk_done: 'Done',
  tk_picked: '{n} selected', tk_used: '{n} of {limit} used', tk_category: 'Category',
  tk_home: 'Suggested', tk_allGroups: 'All groups', tk_allTags: 'All tags', tk_mine: 'My favorites', tk_searchTitle: 'Search', tk_other: 'Other',
  tk_h_pool: 'Favorites', tk_h_recent: 'Recent', tk_h_used: 'Used before', tk_h_sens: 'Marked sensitive by the site', tk_h_folderTop: 'In this folder', tk_h_hot: 'Popular',
  tk_kidsAria: '{k} tags under {n}', tk_wk_c: 'Characters', tk_wk_w: 'Parts & sequels',
  tk_toc: 'On this page', tk_groupsNav: 'Groups', tk_more: 'Tag actions',
  tk_colJump: 'Videos', tk_colPool: 'Favorite', tk_colBlock: 'Block', tk_colCopy: 'Copy',
  tk_g_work: 'Works', tk_g_character: 'Characters', tk_g_music: 'Music', tk_g_genre: 'Genres', tk_g_appearance: 'Appearance', tk_g_outfit: 'Outfits',
  tk_g_adult: 'Adult', tk_g_creator: 'Creators', tk_g_format: 'Format', tk_g_category: 'Categories', tk_g_other: 'Other',
  tk_s_work_game: 'Games', tk_s_work_anime_manga: 'Anime & manga', tk_s_work_vtuber: 'VTuber', tk_s_work_vocal_synth: 'Virtual singers', tk_s_work_film_tv: 'Film & TV',
  tk_s_character_game: 'Games', tk_s_character_anime_manga: 'Anime & manga', tk_s_character_vtuber: 'VTuber', tk_s_character_vocal_synth: 'Virtual singers', tk_s_character_film_tv: 'Film & TV', tk_s_character_original: 'Original',
  tk_s_music_song: 'Songs', tk_s_music_artist: 'Artists',
  tk_s_appearance_hair_eyes: 'Hair & eyes', tk_s_appearance_body: 'Body', tk_s_appearance_species: 'Species & animal ears',
  tk_s_outfit_swimwear: 'Swimwear', tk_s_outfit_underwear: 'Underwear', tk_s_outfit_uniform: 'Uniforms', tk_s_outfit_traditional: 'Traditional', tk_s_outfit_costume: 'Costumes', tk_s_outfit_accessory: 'Accessories', tk_s_outfit_exposure: 'State of dress',
  tk_s_act_sex: 'Sex', tk_s_act_oral: 'Oral', tk_s_act_anal: 'Anal', tk_s_act_masturbation: 'Masturbation', tk_s_act_toy: 'Toys', tk_s_act_group: 'Group', tk_s_act_position: 'Positions', tk_s_act_other: 'Other acts',
  tk_s_fetish_relationship: 'Relationships', tk_s_fetish_domination: 'Domination', tk_s_fetish_body: 'Body', tk_s_fetish_fluid: 'Fluids', tk_s_fetish_monster: 'Monsters', tk_s_fetish_other: 'Other fetishes',
  tk_s_genre_dance: 'Dance', tk_s_genre_story: 'Story', tk_s_genre_music_video: 'Music videos & covers', tk_s_genre_animation: 'Art style & animation', tk_s_genre_parody: 'Parody', tk_s_genre_setting: 'Settings & holidays',
  tk_s_format_quality: 'Quality', tk_s_format_orientation: 'Orientation', tk_s_format_camera: 'Camera & POV', tk_s_format_vr: 'VR', tk_s_format_tool: 'Tools',
}, {
  tk_tags: 'タグ', tk_search: 'タグを検索', tk_clearQuery: '検索をクリア', tk_back: '戻る', tk_close: '閉じる',
  tk_browseAll: 'すべてのタグを見る', tk_browseGroups: 'グループ別に見る', tk_manage: '管理',
  tk_display: 'タグの表示', tk_showName: '訳', tk_showId: '原', tk_showNameAria: '訳名を表示', tk_showIdAria: '原名を表示',
  tk_exclude: '除外', tk_include: '含めるに変更', tk_toExclude: '除外に変更', tk_remove: '外す', tk_removeN: '{n} を外す',
  tk_pick: '選択', tk_unpick: '選択を解除', tk_jump: 'このタグの動画を見る', tk_jumpN: '{n} の動画を見る',
  tk_poolAdd: 'よく使うに追加', tk_poolDel: 'よく使うから外す', tk_copyId: '原名をコピー', tk_block: 'このタグをブロック',
  tk_noMatch: '一致するタグがありません', tk_unknown: '未収録', tk_sameAs: '{n} と同じ', tk_fromSite: 'サイトのタグ',
  tk_modeLabel: '複数のタグ', tk_all: 'すべて', tk_any: 'いずれか', tk_clear: 'クリア', tk_cancel: 'キャンセル', tk_apply: '適用', tk_done: '完了',
  tk_picked: '{n} 個選択中', tk_used: '{n} / {limit} 使用中', tk_category: 'カテゴリ',
  tk_home: 'おすすめ', tk_allGroups: 'すべてのグループ', tk_allTags: 'すべてのタグ', tk_mine: 'よく使うタグ', tk_searchTitle: '検索', tk_other: 'その他',
  tk_h_pool: 'よく使う', tk_h_recent: '最近', tk_h_used: '使ったことがある', tk_h_sens: 'サイトでセンシティブ指定', tk_h_folderTop: 'フォルダ内のタグ', tk_h_hot: '人気',
  tk_kidsAria: '{n} の {k} 個のタグ', tk_wk_c: 'キャラクター', tk_wk_w: 'シリーズ作品',
  tk_toc: 'このページの目次', tk_groupsNav: 'グループ', tk_more: 'タグの操作',
  tk_colJump: '動画', tk_colPool: 'よく使う', tk_colBlock: 'ブロック', tk_colCopy: 'コピー',
  tk_g_work: '作品', tk_g_character: 'キャラクター', tk_g_music: '音楽', tk_g_genre: 'ジャンル', tk_g_appearance: '外見', tk_g_outfit: '衣装',
  tk_g_adult: 'アダルト', tk_g_creator: 'クリエイター', tk_g_format: '形式', tk_g_category: 'カテゴリ', tk_g_other: 'その他',
  tk_s_work_game: 'ゲーム', tk_s_work_anime_manga: 'アニメ・漫画', tk_s_work_vtuber: 'VTuber', tk_s_work_vocal_synth: 'バーチャルシンガー', tk_s_work_film_tv: '映画・ドラマ',
  tk_s_character_game: 'ゲーム', tk_s_character_anime_manga: 'アニメ・漫画', tk_s_character_vtuber: 'VTuber', tk_s_character_vocal_synth: 'バーチャルシンガー', tk_s_character_film_tv: '映画・ドラマ', tk_s_character_original: 'オリジナル',
  tk_s_music_song: '楽曲', tk_s_music_artist: 'アーティスト',
  tk_s_appearance_hair_eyes: '髪色・瞳', tk_s_appearance_body: '体型', tk_s_appearance_species: '種族・ケモミミ',
  tk_s_outfit_swimwear: '水着', tk_s_outfit_underwear: '下着', tk_s_outfit_uniform: '制服', tk_s_outfit_traditional: '民族衣装', tk_s_outfit_costume: 'コスチューム', tk_s_outfit_accessory: 'アクセサリー', tk_s_outfit_exposure: '着衣の状態',
  tk_s_act_sex: 'セックス', tk_s_act_oral: 'オーラル', tk_s_act_anal: 'アナル', tk_s_act_masturbation: 'オナニー', tk_s_act_toy: 'おもちゃ', tk_s_act_group: '複数人', tk_s_act_position: '体位', tk_s_act_other: 'その他の行為',
  tk_s_fetish_relationship: '関係', tk_s_fetish_domination: '支配', tk_s_fetish_body: '身体', tk_s_fetish_fluid: '体液', tk_s_fetish_monster: '異種', tk_s_fetish_other: 'その他のフェチ',
  tk_s_genre_dance: 'ダンス', tk_s_genre_story: 'ストーリー', tk_s_genre_music_video: 'MV・踊ってみた', tk_s_genre_animation: '画風・アニメーション', tk_s_genre_parody: 'パロディ', tk_s_genre_setting: 'シーン・季節行事',
  tk_s_format_quality: '画質', tk_s_format_orientation: '画面の向き', tk_s_format_camera: 'カメラ・視点', tk_s_format_vr: 'VR', tk_s_format_tool: 'ツール',
});

// ── 分组的名字和颜色（颜色取中间调，深浅两套主题下都看得见）──
const GC = { work: '#5b8def', character: '#26a69a', music: '#e0609f', genre: '#e8893a', appearance: '#9575e6', outfit: '#c9a020', adult: '#e5484d', creator: '#43a047', format: '#5f8fb0', category: '#8f8f8f', other: '#a1a1a1' };
const gName = (k) => t('tk_g_' + (GC[k] ? k : 'other'));
/** 二级组的名字；act / fetish 的「其他」各有自己的叫法，其余的「其他」共用一个。 */
const subName = (g, k) => (k === 'other' && g !== 'act' && g !== 'fetish' ? t('tk_other') : t(`tk_s_${g}_${k}`));
/** 目录条窄的时候只显示「发色 · 瞳色」的前半。 */
const shortOf = (s) => String(s).split(' · ')[0];

// ── 图标：拼成字符串（墙上一次上千个标签，用 innerHTML 一次建好）──
const PATHS = {
  search: ICONS.search, x: ICONS.x, star: ICONS.star, lock: ICONS.lock, more: ICONS.more, copy: ICONS.copy, play: ICONS.play,
  layers: ICONS.layers, check: ICONS.check, plus: ICONS.plus, minus: ICONS.minus,
  right: 'm9 6 6 6-6 6', left: 'm15 6-6 6 6 6',
  grid: 'M4 5.5A1.5 1.5 0 0 1 5.5 4h3A1.5 1.5 0 0 1 10 5.5v3A1.5 1.5 0 0 1 8.5 10h-3A1.5 1.5 0 0 1 4 8.5v-3Zm10 0A1.5 1.5 0 0 1 15.5 4h3A1.5 1.5 0 0 1 20 5.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 14 8.5v-3Zm-10 10A1.5 1.5 0 0 1 5.5 14h3a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 8.5 20h-3A1.5 1.5 0 0 1 4 18.5v-3Zm10 0a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5v-3Z',
  ban: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM5.6 5.6l12.8 12.8',
  translate: 'm5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1m14 20-5-10-5 10m2-4h6',
};
const ico = (n, s = 16) => `<svg class="iwe-tk-ic" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${n === 'more' ? 2.8 : 1.6}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATHS[n] || ''}"/></svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const coarse = () => matchMedia('(pointer:coarse)').matches;

// ── 样式 ──
// 颜色、阴影用插件现有的变量（--fg / --card / --line / --red …）：工作台里由 .app[data-theme] 给，站点页面上由 iwe-site-tokens 挂在 iwe- 开头的类上，
// 都分深浅两套。选中态沿用插件已有的约定（实心 --fg 底、--inv 字），排除是红色
const TK_CSS = `
.iwe-tk{--tk-chip:30px;--tk-ctl:34px;--tk-fill:color-mix(in srgb,var(--fg) 5%,transparent);--tk-fill2:color-mix(in srgb,var(--fg) 10%,transparent);color:var(--fg);font-size:13px;line-height:1.4;text-align:left;-webkit-tap-highlight-color:transparent}
@media (pointer:coarse){.iwe-tk{--tk-chip:38px;--tk-ctl:44px}}
.iwe-tk *,.iwe-tk *::before,.iwe-tk *::after{box-sizing:border-box}
.iwe-tk :where(button){-webkit-appearance:none;appearance:none;margin:0;font:inherit;color:inherit;letter-spacing:inherit;line-height:inherit;text-transform:none;cursor:pointer;-webkit-touch-callout:none}
.iwe-tk :where(button:disabled){cursor:not-allowed}
.iwe-tk :where(b,i,em,u){font-style:normal;text-decoration:none}
.iwe-tk [hidden]{display:none!important}
.iwe-tk :focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.iwe-tk-ic{flex:none;display:block}
.iwe-tk-sp{flex:1}
.iwe-tk-field,.iwe-tk-panel,.iwe-tk-disp{display:flex;flex-direction:column;min-width:0;position:relative}
.iwe-tk-field{gap:10px}
.iwe-tk-panel{flex:1;height:100%;min-height:0}
.iwe-tk-disp{gap:8px}

/* 标签 */
.iwe-tk-wall{display:flex;flex-wrap:wrap;gap:8px}
.iwe-tk-chip{display:inline-flex;align-items:center;gap:6px;height:var(--tk-chip);max-width:100%;padding:0 12px;border-radius:999px;border:1px solid var(--line2);background:var(--card);color:var(--fg);font-size:13px;white-space:nowrap;-webkit-user-select:none;user-select:none;transition:background .12s,border-color .12s,color .12s}
.iwe-tk-chip:hover{border-color:var(--fg3)}
.iwe-tk-chip.iwe-tk-on{background:var(--fg);border-color:var(--fg);color:var(--inv)}
.iwe-tk-chip.iwe-tk-ex{background:color-mix(in srgb,var(--red) 14%,transparent);border-color:var(--red);color:var(--red)}
.iwe-tk-chip.iwe-tk-ex .iwe-tk-l{text-decoration:line-through}
.iwe-tk-chip.iwe-tk-lock{opacity:.5;cursor:default}
.iwe-tk-l{overflow:hidden;text-overflow:ellipsis}
.iwe-tk-dot{display:inline-block;flex:none;width:7px;height:7px;border-radius:50%}
.iwe-tk-chip.iwe-tk-on .iwe-tk-dot{background:var(--inv)!important}
.iwe-tk-st{display:inline-flex;color:var(--amber)}
.iwe-tk-chip.iwe-tk-on .iwe-tk-st{color:inherit}
.iwe-tk-n{font-size:11px;color:var(--fg3);font-variant-numeric:tabular-nums}
.iwe-tk-chip.iwe-tk-on .iwe-tk-n,.iwe-tk-chip.iwe-tk-ex .iwe-tk-n{color:inherit;opacity:.75}
.iwe-tk-split{display:inline-flex;max-width:100%}
.iwe-tk-split>.iwe-tk-chip{min-width:0;border-radius:999px 0 0 999px;border-right-width:0}
.iwe-tk-drill{display:inline-flex;align-items:center;gap:2px;flex:none;height:var(--tk-chip);padding:0 9px 0 8px;border-radius:0 999px 999px 0;border:1px solid var(--line2);background:var(--tk-fill);color:var(--fg2);font-size:12px;font-variant-numeric:tabular-nums}
.iwe-tk-drill:hover{background:var(--tk-fill2);color:var(--fg)}
.iwe-tk-drows{display:flex;flex-direction:column;gap:10px}
.iwe-tk-dlab{margin:0 0 4px;font-size:12px;font-weight:500;color:var(--fg3)}

/* 分段开关（译 / 原、全部 / 任一） */
.iwe-tk-seg{display:inline-flex;flex:none;padding:2px;border-radius:999px;border:1px solid var(--line)}
.iwe-tk-seg>button{height:calc(var(--tk-ctl) - 6px);min-width:calc(var(--tk-ctl) - 6px);padding:0 8px;border:0;border-radius:999px;background:none;color:var(--fg3);font-size:12px}
.iwe-tk-seg>button.iwe-tk-on{background:var(--tk-fill2);color:var(--fg)}

/* 搜索框 */
.iwe-tk-search{display:flex;align-items:center;gap:8px;min-width:0;height:38px;margin:0;padding:0 6px 0 10px;border-radius:8px;border:0;background:var(--body,var(--card));box-shadow:inset 0 0 0 1px rgba(128,128,128,.3);color:var(--fg3);font-weight:400;cursor:text;transition:box-shadow .15s}
@media (pointer:coarse){.iwe-tk-search{height:44px}}
.iwe-tk-search:focus-within{box-shadow:inset 0 0 0 1.5px var(--primary,var(--blue)),0 0 0 3px var(--primary-faded,color-mix(in srgb,var(--blue) 22%,transparent))}
.iwe-tk-qin{flex:1;min-width:0;height:100%;margin:0;padding:0;border:0;outline:0;background:none;box-shadow:none;color:var(--fg);font:inherit;-webkit-appearance:none;appearance:none}
.iwe-tk-qin:focus-visible{outline:0}
.iwe-tk-qin::placeholder{color:var(--fg3)}
.iwe-tk-qin::-webkit-search-cancel-button{display:none}
.iwe-tk-sx{display:grid;place-items:center;flex:none;width:26px;height:26px;padding:0;border:0;border-radius:6px;background:var(--tk-fill2);color:var(--fg2)}

/* 已选托盘里的一枚：[+/−][名字][×]，三个都是看得见的按钮 */
.iwe-tk-tray{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.iwe-tk-tok{display:inline-flex;max-width:100%;height:var(--tk-chip);border-radius:999px;background:var(--fg);color:var(--inv);font-size:13px;animation:iwe-tk-pop .18s}
.iwe-tk-tok.iwe-tk-ex{background:color-mix(in srgb,var(--red) 16%,transparent);color:var(--red);box-shadow:inset 0 0 0 1px var(--red)}
.iwe-tk-tok.iwe-tk-cat{box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--inv) 55%,transparent)}
.iwe-tk-tok>button{display:inline-flex;align-items:center;height:100%;padding:0;border:0;background:none;color:inherit}
.iwe-tk-tok>.iwe-tk-tf{justify-content:center;width:28px;padding-left:6px}
.iwe-tk-tok>.iwe-tk-tk{gap:6px;min-width:0;padding:0 10px 0 12px}
.iwe-tk-tok>.iwe-tk-tf+.iwe-tk-tk{padding-left:3px}
.iwe-tk-tk>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iwe-tk-tok.iwe-tk-ex .iwe-tk-tk>span{text-decoration:line-through}
.iwe-tk-tk>.iwe-tk-ic:last-child{flex:none;opacity:.7}
.iwe-tk-tk:hover>.iwe-tk-ic:last-child{opacity:1}
.iwe-tk-tok>button:focus-visible{outline-offset:-2px}
@keyframes iwe-tk-pop{from{transform:scale(.8);opacity:0}}
.iwe-tk-need{display:inline-flex;align-items:center;gap:6px;height:var(--tk-chip);padding:0 12px;border-radius:999px;border:1px dashed var(--red);background:none;color:var(--red)}
.iwe-tk-need::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--red)}
.iwe-tk-needdot{background:var(--red)}

/* 一栏 */
.iwe-tk-fhead{display:flex;align-items:center;gap:6px;min-height:var(--tk-ctl)}
.iwe-tk-ftitle{font-size:13px;font-weight:600}
.iwe-tk-fcount{color:var(--fg3);font-variant-numeric:tabular-nums}
.iwe-tk-fbody{display:flex;flex-direction:column;gap:10px}
.iwe-tk-cap{display:flex;align-items:center;gap:6px;margin:0 0 6px;font-size:11px;color:var(--fg3)}
.iwe-tk-cap em{font-variant-numeric:tabular-nums}
.iwe-tk-browse{display:flex;align-items:center;gap:8px;width:100%;height:calc(var(--tk-ctl) + 6px);padding:0 10px 0 12px;border-radius:12px;border:1px solid var(--line);background:var(--tk-fill);text-align:left}
.iwe-tk-browse:hover{background:var(--tk-fill2)}
.iwe-tk-browse em{margin-left:auto;color:var(--fg3);font-variant-numeric:tabular-nums}
.iwe-tk-lnk{height:var(--tk-ctl);padding:0 6px;border:0;border-radius:8px;background:none;color:var(--fg2)}
.iwe-tk-lnk:hover{color:var(--fg)}

/* 搜索结果 */
.iwe-tk-rows{display:flex;flex-direction:column;gap:2px}
.iwe-tk-row{display:flex;align-items:stretch;gap:6px}
.iwe-tk-rmain{display:flex;align-items:center;gap:8px;flex:1;min-width:0;min-height:calc(var(--tk-ctl) + 6px);padding:4px 10px;border:0;border-radius:10px;background:none;text-align:left;-webkit-user-select:none;user-select:none}
.iwe-tk-rmain:hover{background:var(--tk-fill)}
.iwe-tk-rmain b{flex:none;max-width:60%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.iwe-tk-rmain i{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;color:var(--fg3)}
.iwe-tk-rmain .iwe-tk-n{margin-left:auto}
.iwe-tk-rmain.iwe-tk-on{background:var(--tk-fill2)}
.iwe-tk-rmain.iwe-tk-on b{color:var(--blue)}
.iwe-tk-rmain.iwe-tk-ex b{color:var(--red);text-decoration:line-through}
.iwe-tk-rex{flex:none;padding:0 12px;border-radius:10px;border:1px solid var(--line);background:none;color:var(--red)}
.iwe-tk-rex:hover{background:color-mix(in srgb,var(--red) 12%,transparent)}
.iwe-tk-none{padding:18px 0;text-align:center;color:var(--fg3)}

/* 一栏里的搜索结果：悬浮下拉，不占页面位置。方向和高度由 mountField 的 place() 定 */
.iwe-tk-drop{position:fixed;z-index:10055;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;padding:6px;border-radius:12px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);transform-origin:top center;animation:iwe-tk-drop .14s}
.iwe-tk-drop[data-up]{transform-origin:bottom center}
.iwe-tk-drop .iwe-tk-none{padding:12px 0}
@keyframes iwe-tk-drop{from{opacity:0;transform:scale(.97)}}
@media (prefers-reduced-motion:reduce){.iwe-tk-drop{animation:none}}
.iwe-tk-selrow{margin-bottom:-2px}

/* 面板 */
.iwe-tk-phead{display:flex;flex:none;flex-wrap:wrap;align-items:center;gap:8px;padding:12px 12px 8px}
.iwe-tk-ptitle{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px;font-weight:650}
.iwe-tk-pdim{color:var(--fg3);font-weight:400}
.iwe-tk-phead>.iwe-tk-search{flex:1;min-width:160px}
.iwe-tk-panel[data-w=narrow] .iwe-tk-phead>.iwe-tk-search{order:9;flex-basis:100%}
.iwe-tk-panel[data-w=narrow] .iwe-tk-ptitle{flex:1}
.iwe-tk-ib{display:inline-grid;place-items:center;flex:none;width:var(--tk-ctl);height:var(--tk-ctl);padding:0;border-radius:999px;border:1px solid var(--line);background:var(--tk-fill);color:var(--fg2)}
.iwe-tk-ib:hover{background:var(--tk-fill2);color:var(--fg)}
.iwe-tk-ib.iwe-tk-ibsm{width:calc(var(--tk-ctl) - 4px);height:calc(var(--tk-ctl) - 4px)}
.iwe-tk-ib.iwe-tk-act{color:var(--amber);border-color:var(--amber)}
.iwe-tk-ib.iwe-tk-og.iwe-tk-on{background:var(--tk-fill2);border-color:var(--line2);color:var(--fg)}
.iwe-tk-pmain{display:flex;flex:1;min-height:0;position:relative}
.iwe-tk-rail{display:none;flex:none;flex-direction:column;gap:2px;width:164px;padding:4px 8px 12px 12px;overflow-y:auto;scrollbar-width:none}
.iwe-tk-rail::-webkit-scrollbar{display:none}
.iwe-tk-panel[data-w=wide]:not(.iwe-tk-nog) .iwe-tk-rail{display:flex}
.iwe-tk-rail>button{display:flex;align-items:center;gap:9px;flex:none;height:var(--tk-ctl);padding:0 10px;border:0;border-radius:10px;background:none;color:var(--fg2);text-align:left}
.iwe-tk-rail>button>span:not(.iwe-tk-dot){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iwe-tk-rail>button:hover{background:var(--tk-fill)}
.iwe-tk-rail>button.iwe-tk-on{background:var(--tk-fill2);color:var(--fg)}
.iwe-tk-rail em{font-size:11px;color:var(--fg3);font-variant-numeric:tabular-nums}
.iwe-tk-pbody{flex:1;min-width:0;position:relative;overflow-y:auto;overscroll-behavior:contain;padding:0 14px 16px;scrollbar-width:thin}
.iwe-tk-panel.iwe-tk-hastoc .iwe-tk-pbody{padding-right:10px;scrollbar-width:none}
.iwe-tk-panel.iwe-tk-hastoc .iwe-tk-pbody::-webkit-scrollbar{display:none}
.iwe-tk-sec,.iwe-tk-self,.iwe-tk-blk{padding:0 0 12px}
/* 组名吸顶：现在在哪一组随时看得见 */
.iwe-tk-pbody .iwe-tk-h4,.iwe-tk-pbody .iwe-tk-cap{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;margin:0 -14px 6px;padding:9px 14px 7px;font-size:12px;font-weight:500;color:var(--fg2);background:var(--tk-here,var(--card))}
.iwe-tk-panel.iwe-tk-hastoc .iwe-tk-pbody .iwe-tk-h4,.iwe-tk-panel.iwe-tk-hastoc .iwe-tk-pbody .iwe-tk-cap{margin-right:-10px}
.iwe-tk-h4 em{color:var(--fg3);font-variant-numeric:tabular-nums}
.iwe-tk-h5{display:flex;align-items:center;gap:6px;margin:2px 0 7px;font-size:11px;color:var(--fg3)}
.iwe-tk-h5::before{content:"";width:10px;height:1px;background:var(--fg3);opacity:.6}
.iwe-tk-h5 em{font-variant-numeric:tabular-nums;opacity:.8}
.iwe-tk-irow{display:flex;align-items:center;gap:10px;width:100%;min-height:calc(var(--tk-ctl) + 14px);padding:6px 4px 6px 6px;border:0;border-bottom:1px solid var(--line);background:none;text-align:left}
.iwe-tk-irow:hover{background:var(--tk-fill)}
.iwe-tk-irow b{flex:none;min-width:44px;font-weight:600}
.iwe-tk-irow i{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--fg3)}
.iwe-tk-irow em{font-size:11px;color:var(--fg3);font-variant-numeric:tabular-nums}

/* 右侧文字目录条：本页各小组，当前小组下面展开它的作品块 */
.iwe-tk-toc{display:flex;flex:none;flex-direction:column;position:relative;width:84px;min-height:0;padding:6px 0 10px;border-left:1px solid var(--line);overflow-y:auto;scrollbar-width:none;-webkit-user-select:none;user-select:none}
.iwe-tk-toc::-webkit-scrollbar{display:none}
.iwe-tk-panel[data-w=wide] .iwe-tk-toc{width:140px}
.iwe-tk-toc button{flex:none;padding:0;border:0;background:none;color:var(--fg3);text-align:left}
.iwe-tk-toc button:hover{color:var(--fg)}
.iwe-tk-toc button:focus-visible{outline-offset:-2px}
.iwe-tk-tbrk{flex:none;height:1px;margin:5px 8px;background:var(--line)}
.iwe-tk-toc .iwe-tk-t1{position:relative;display:flex;align-items:center;gap:6px;width:100%;min-height:calc(var(--tk-ctl) - 6px);padding:0 6px 0 10px;font-size:12px}
.iwe-tk-t1 b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.iwe-tk-t1 em{font-size:10px;font-variant-numeric:tabular-nums}
.iwe-tk-panel[data-w=narrow] .iwe-tk-t1 em{display:none}
.iwe-tk-toc .iwe-tk-t2{display:block;width:100%;padding:0 6px 0 18px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:11px;line-height:calc(var(--tk-ctl) - 10px)}
.iwe-tk-t2s{flex:none;max-height:0;opacity:0;overflow:hidden;transition:max-height .22s,opacity .2s}
.iwe-tk-t2s.iwe-tk-open{max-height:var(--tk-t2max,320px);opacity:1;overflow-y:auto;scrollbar-width:none;-webkit-mask-image:linear-gradient(#0000,#000 10px,#000 calc(100% - 10px),#0000);mask-image:linear-gradient(#0000,#000 10px,#000 calc(100% - 10px),#0000)}
.iwe-tk-t2s::-webkit-scrollbar{display:none}
.iwe-tk-toc .iwe-tk-t1.iwe-tk-cur1{color:var(--fg)}
.iwe-tk-toc .iwe-tk-t2.iwe-tk-cur{color:var(--blue)}
.iwe-tk-toc .iwe-tk-t1.iwe-tk-cur1::before{content:"";position:absolute;left:-1px;top:6px;bottom:6px;width:2px;border-radius:2px;background:var(--fg)}

/* 面板底栏：已选 + 提交 */
.iwe-tk-dock{display:flex;flex:none;flex-wrap:wrap;align-items:flex-end;gap:10px;padding:10px 12px 12px;border-top:1px solid var(--line);background:color-mix(in srgb,var(--fg) 3%,transparent)}
.iwe-tk-dock:empty{display:none}
.iwe-tk-dtray{display:flex;flex:1;flex-wrap:wrap;align-items:center;gap:6px;min-width:180px;max-height:calc(var(--tk-chip) * 2 + 10px);overflow-y:auto;scrollbar-width:thin}
.iwe-tk-dbtn{display:flex;align-items:center;gap:8px;margin-left:auto}
.iwe-tk-cnt{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 6px;border-radius:999px;background:var(--tk-fill2);font-size:12px;color:var(--fg2);font-variant-numeric:tabular-nums}
.iwe-tk-meter{display:inline-flex;align-items:center;gap:6px;color:var(--fg2);font-variant-numeric:tabular-nums}
.iwe-tk-meter b{color:var(--fg);font-weight:600}
.iwe-tk-meter i{width:52px;height:5px;border-radius:3px;background:var(--tk-fill2);overflow:hidden}
.iwe-tk-meter u{display:block;height:100%;background:var(--fg);transition:width .2s}
.iwe-tk-meter.iwe-tk-full,.iwe-tk-meter.iwe-tk-full b{color:var(--amber)}
.iwe-tk-meter.iwe-tk-full u{background:var(--amber)}
.iwe-tk-meter.iwe-tk-shake{animation:iwe-tk-shake .3s}
@keyframes iwe-tk-shake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.iwe-tk-btn{height:var(--tk-ctl);min-width:72px;padding:0 16px;border-radius:999px;border:1px solid var(--line2);background:var(--card);font-weight:500;white-space:nowrap}
.iwe-tk-btn:hover{background:var(--sunk)}
.iwe-tk-btn.iwe-tk-pri{background:var(--fg);border-color:var(--fg);color:var(--inv)}
.iwe-tk-btn:disabled{opacity:.4}

/* 容器：浮层 / 居中 / 底部弹层（openPanel），操作表（mountDisplay 的「⋯」），菜单 */
.iwe-tk-layer{position:fixed;inset:0;z-index:2147483000;pointer-events:none}
.iwe-tk-layer>*{pointer-events:auto}
.iwe-tk-scrim{position:fixed;inset:0;z-index:10039;background:rgba(0,0,0,.4);opacity:0;transition:opacity .2s}
.iwe-tk-scrim:not(.iwe-tk-show){visibility:hidden}
.iwe-tk-scrim.iwe-tk-show.iwe-tk-in{opacity:1}
.iwe-tk-scrim.iwe-tk-hi{z-index:10049}
.iwe-tk-ov{position:fixed;z-index:10040;display:flex;flex-direction:column;overflow:hidden;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);opacity:0;transition:opacity .18s,transform .24s cubic-bezier(.22,1,.36,1)}
.iwe-tk-ov:focus{outline:0}
.iwe-tk-ov.iwe-tk-pop{border-radius:14px;transform:translateY(-6px)}
.iwe-tk-ov.iwe-tk-center{border-radius:18px;transform:scale(.97)}
.iwe-tk-ov.iwe-tk-sheet{left:0;right:0;bottom:0;height:88vh;height:88dvh;border-bottom:0;border-radius:18px 18px 0 0;padding-bottom:env(safe-area-inset-bottom);transform:translateY(100%)}
.iwe-tk-ov.iwe-tk-in{opacity:1;transform:none}
.iwe-tk-asheet{position:fixed;z-index:10050;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);opacity:0;transition:opacity .2s,transform .24s cubic-bezier(.22,1,.36,1)}
.iwe-tk-asheet:focus{outline:0}
.iwe-tk-asheet.iwe-tk-bottom{left:0;right:0;bottom:0;max-height:76vh;border-bottom:0;border-radius:18px 18px 0 0;padding-bottom:env(safe-area-inset-bottom);transform:translateY(30px)}
.iwe-tk-asheet.iwe-tk-center{left:50%;top:50%;width:min(480px,calc(100vw - 32px));max-height:80vh;border-radius:18px;transform:translate(-50%,-46%)}
.iwe-tk-asheet.iwe-tk-in{opacity:1}
.iwe-tk-asheet.iwe-tk-bottom.iwe-tk-in{transform:none}
.iwe-tk-asheet.iwe-tk-center.iwe-tk-in{transform:translate(-50%,-50%)}
.iwe-tk-ahead{display:flex;align-items:center;gap:8px;padding:12px 12px 4px 16px}
.iwe-tk-ahead b{font-size:15px;font-weight:600}
.iwe-tk-acols,.iwe-tk-arow{display:grid;grid-template-columns:1fr repeat(var(--tk-cols,4),var(--tk-ctl));gap:6px;align-items:center;padding:0 12px 0 16px}
.iwe-tk-acols{padding-bottom:4px;font-size:10px;color:var(--fg3);text-align:center}
.iwe-tk-acols span:first-child{text-align:left}
.iwe-tk-alist{overflow-y:auto;overscroll-behavior:contain;padding-bottom:12px;scrollbar-width:thin}
.iwe-tk-arow{min-height:calc(var(--tk-ctl) + 8px)}
.iwe-tk-arow>div{min-width:0}
.iwe-tk-arow b{display:flex;align-items:center;gap:6px;min-width:0;font-weight:500}
.iwe-tk-arow b>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iwe-tk-arow i{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;color:var(--fg3)}
.iwe-tk-menu{position:fixed;z-index:10060;min-width:190px;max-width:260px;padding:6px;border-radius:14px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);animation:iwe-tk-pop .14s}
.iwe-tk-mh{margin-bottom:4px;padding:6px 10px 8px;border-bottom:1px solid var(--line)}
.iwe-tk-mh b{display:block;font-weight:600}
.iwe-tk-mh i{font-size:11px;color:var(--fg3);word-break:break-all}
.iwe-tk-menu button{display:flex;align-items:center;gap:10px;width:100%;min-height:var(--tk-ctl);padding:0 10px;border:0;border-radius:8px;background:none;text-align:left}
.iwe-tk-menu button:hover,.iwe-tk-menu button:focus-visible{background:var(--tk-fill2);outline:0}
.iwe-tk-menu button.iwe-tk-dg{color:var(--red)}
@media (prefers-reduced-motion:reduce){.iwe-tk,.iwe-tk *{animation:none!important;transition:none!important}}
`;
/** 按节点所在的根插样式（每个根只插一次）。节点还没挂进文档时插到 document，挂进影子根之后的下一次绘制会补插。 */
function ensureCss(node) {
  const r = node && node.getRootNode ? node.getRootNode() : document;
  if (r && r.nodeType === 11) {
    if (!r.querySelector('style[data-iwe-tk]')) r.append(h('style', { data: { iweTk: '1' } }, TK_CSS));
    return;
  }
  if (!document.getElementById('iwe-tk-css')) (document.head || document.documentElement).append(h('style', { id: 'iwe-tk-css' }, TK_CSS));
}
// 标签组件挂在 body（或影子根）上的浮层：候选下拉、标签菜单、面板与遮罩、操作表。
// 宿主浮层（搜索面板等）判断「点到外面就关」时，点到这些不算外面——新增浮层只改这里。
const TK_FLOATING = '.iwe-tk-drop,.iwe-tk-menu,.iwe-tk-ov,.iwe-tk-scrim,.iwe-tk-asheet';
/**
 * 浮层 / 菜单挂在哪：锚点在影子 DOM 里（工作台、编辑器）就挂在同一个影子根里——工作台有 ui.layer 就用它，
 * 没有就在那个影子根里建一层；锚点在站点页面上就挂 document.body（站点页面上没有 ui.layer，见 tool/check-site-toast.mjs）。
 */
function layerFor(anchor) {
  const r = anchor && anchor.getRootNode ? anchor.getRootNode() : document;
  if (r && r.nodeType === 11) {
    if (ui.layer && ui.layer.isConnected && ui.layer.getRootNode() === r) return ui.layer;
    // 建在那个影子根的 .app 里：颜色变量（--fg / --card …）挂在 .app 上，建在外面就取不到
    const app = r.querySelector('.app') || r;
    let l = [...app.children].find((c) => c.classList.contains('iwe-tk-layer'));
    if (!l) { l = h('div.iwe-tk-layer'); app.append(l); }
    return l;
  }
  return document.body;
}

// ── 译名 / 原名：和列表页标签筛选共用一个开关（tagfilterShowOriginal） ──
let ORIG = null;
const orig = () => (ORIG == null ? (ORIG = store.get('tagfilterShowOriginal', false) === true) : ORIG);
const syncOrig = () => { ORIG = null; }; // 每次整块绘制前重读一次：别的功能可能改过
const nameOf = (id) => (orig() ? id : tagDict.name(id));
const altOf = (id) => (orig() ? tagDict.name(id) : id);
const live = new Set(); // 挂着的组件根节点：切换译名 / 原名时一起换字
function setOrig(v) {
  store.set('tagfilterShowOriginal', !!v);
  ORIG = !!v;
  closeMenu();
  for (const r of live) relabel(r);
}
function relabel(r) {
  r.querySelectorAll('[data-nm]').forEach((e) => { e.textContent = nameOf(e.dataset.nm); });
  r.querySelectorAll('.iwe-tk-chip[data-id]').forEach((e) => { e.title = altOf(e.dataset.id); });
  paintOrig(r);
}
/** 只改译名 / 原名切换钮本身的状态（标题行是静态的，整块重画时不会跟着变）。 */
function paintOrig(r) {
  r.querySelectorAll('.iwe-tk-og').forEach((b) => { const on = !orig(); b.classList.toggle('iwe-tk-on', on); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', origLabel()); b.title = origLabel(); });
}
/** 标签在分组里的位置：「角色 › 原神」。不在词库里的写「未收录」；词库没有分组字段时不写。 */
function pathOf(id) {
  if (!tagDict.tag(id)) return t('tk_unknown');
  if (!tagDict.hasGroups) return '';
  const p = tagDict.parent(id);
  return gName(tagDict.group(id)) + (p && tagDict.tag(p) ? ' › ' + nameOf(p) : '');
}
const isCat = (id) => (tagDict.tag(id) || {}).type === 'category';
function copyText(s) { try { navigator.clipboard.writeText(s).catch(() => {}); } catch { /* 剪贴板不可用就算了 */ } }

// ── 一次选择的上下文：一栏和面板共用一份 ──
/**
 * cfg：
 * - title：标题；commit：'live'（点一下就生效）| 'staged'（底栏「取消 / 应用」）| 'jump'（点一下 = 跳到这个标签）
 * - home：首页分区，键的顺序就是显示顺序。值是返回 id 数组的函数，或 true（用内置的数据：sens = 词库里的敏感标签，
 *   hot = 各组知名度最高的，folderTop = allowed 按 counts 排序）。也可以直接给键名数组，等于每个键都是 true。
 *   可用的键：pool（常用）、recent（最近）、used（用过）、sens、folderTop（夹内标签）、hot
 * - exclude：可排除；mode：选了 2 个以上出现「全部 / 任一」；limit：上限（含 existing）；existing：已在名单里的 id（锁住，不能再选）
 * - single：单选；cta：「应用」按钮的字；category：必须恰好一个分类（分类置顶、底栏有占位钮）；inPlace：一栏里不出已选托盘，已选的就在分区里亮着，点一下用、再点一下不用
 * - categories：可选，分类的 id 列表（以站点配置为准时给；不给就用词库里类型是分类的标签）
 * - allowed：只在这些 id 里选（Set / 数组 / Map）；counts：id → 条数（Map 或对象），给了就显示条数并按条数排
 * - defaultTab：面板打开时直接进的一级组；isPool：管理常用标签本身（首页置顶「我的常用」）
 * - poolAction：{ has(id), toggle(id) }，给了就在菜单里出现「加入 / 移出常用」、墙上常用的标签带星标
 * - remote(q)：可选，返回 Promise<id 数组>。搜索时停顿一下再问一次（同一个词只问一次），回来的 id 里本地结果没有的接在结果后面、标「站点标签」
 * - init / initEx：初始包含 / 排除的 id；initMode：'all' | 'any'
 * - onChange(value)：每次选择变化；onCommit(value)：staged 点「应用」；onCancel()；onJump(id)：jump 点标签；onBlock(id)：菜单里出现「屏蔽」
 * value = { include: [...], exclude: [...], mode: 'all' | 'any' }
 */
function createState(cfg = {}) {
  const st = {
    cfg, sel: new Map(), mode: cfg.initMode === 'any' ? 'any' : 'all', parts: new Set(), full: false, close: null,
    existing: new Set(cfg.existing || []),
    home: Array.isArray(cfg.home) ? Object.fromEntries(cfg.home.map((k) => [k, true])) : { ...(cfg.home || {}) },
  };
  const counts = cfg.counts || null;
  const allowed = cfg.allowed ? new Set(cfg.allowed instanceof Map ? cfg.allowed.keys() : cfg.allowed) : null;
  st.allowed = allowed;
  st.ok = (id) => !allowed || allowed.has(id);
  const catSet = cfg.categories ? new Set(cfg.categories) : null;
  /** 是不是分类：给了 cfg.categories 就以它为准（词库没加载出来也认得），否则看词库 */
  st.isCat = (id) => (catSet ? catSet.has(id) : isCat(id));
  st.cats = () => (catSet ? [...catSet] : tagDict.ofType('category')).filter(st.ok);
  st.count = (id) => (counts ? (typeof counts.get === 'function' ? counts.get(id) : counts[id]) || 0 : 0);
  st.remoteHits = new Map(); // 搜索词（小写）→ cfg.remote 给的 id；null = 还在路上
  let remoteT = 0;
  /** 停顿 250ms 后问一次 cfg.remote（同一个词只问一次）；回来了调 redraw(词)，由调用方判断搜索框里还是不是这个词。 */
  st.askRemote = (q, redraw) => {
    if (!cfg.remote) return;
    const k = String(q || '').trim().toLowerCase();
    clearTimeout(remoteT);
    if (!k || st.remoteHits.has(k)) return;
    remoteT = setTimeout(() => {
      st.remoteHits.set(k, null);
      Promise.resolve().then(() => cfg.remote(k)).then((ids) => { st.remoteHits.set(k, (ids || []).filter((x) => typeof x === 'string')); redraw(k); }, () => { st.remoteHits.delete(k); });
    }, 250);
  };
  for (const id of cfg.init || []) st.sel.set(id, 'in');
  if (cfg.exclude) for (const id of cfg.initEx || []) st.sel.set(id, 'ex');
  let saved = [new Map(st.sel), st.mode];

  st.value = () => {
    const include = [], exclude = [];
    for (const [id, s] of st.sel) (s === 'ex' ? exclude : include).push(id);
    return { include, exclude, mode: st.mode };
  };
  st.paint = () => st.parts.forEach((p) => p.paint());
  st.changed = () => { st.paint(); if (cfg.onChange) cfg.onChange(st.value()); };
  /** 整块重画（首页分区的数据变了，比如常用标签在别处被改了）。 */
  st.refresh = () => st.parts.forEach((p) => p.draw && p.draw(true));
  st.used = () => st.existing.size + st.sel.size;
  st.inCount = () => { let n = 0; for (const s of st.sel.values()) if (s === 'in') n++; return n; };
  st.hasCat = () => [...st.sel.keys()].some(st.isCat);
  st.trayIds = () => { const ids = [...st.sel.keys()]; return cfg.category ? ids.sort((a, b) => st.isCat(b) - st.isCat(a)) : ids; };
  /** 选中 / 取消 / 排除。as = 'ex' 时：没选的直接排除，已包含的改成排除，已排除的取消。 */
  st.pick = (id, as) => {
    if (!id) return;
    // 第二个参数是触发这次跳转的点击事件（键盘触发时没有）：调用方据此判断修饰键，决定要不要开新标签页
    if (cfg.commit === 'jump') { const ev = st.lastClick; st.lastClick = null; if (cfg.onJump) cfg.onJump(id, ev); if (st.close) st.close(); return; }
    if (st.existing.has(id)) return;
    if (st.sel.has(id)) {
      if (as === 'ex' && cfg.exclude && st.sel.get(id) !== 'ex') st.sel.set(id, 'ex'); else st.sel.delete(id);
    } else {
      if (cfg.single) st.sel.clear();
      if (cfg.category && st.isCat(id)) for (const k of [...st.sel.keys()]) if (st.isCat(k)) st.sel.delete(k);
      if (cfg.limit && st.used() >= cfg.limit) { st.full = true; st.paint(); st.full = false; return; } // 满了：底栏计数条变色并抖一下
      st.sel.set(id, cfg.exclude && as === 'ex' ? 'ex' : 'in');
    }
    st.changed();
  };
  st.remove = (id) => { if (st.sel.delete(id)) st.changed(); };
  st.flip = (id) => { if (!cfg.exclude || !st.sel.has(id)) return; st.sel.set(id, st.sel.get(id) === 'ex' ? 'in' : 'ex'); st.changed(); };
  st.clear = () => { if (!st.sel.size) return; st.sel.clear(); st.changed(); };
  st.setMode = (m) => { m = m === 'any' ? 'any' : 'all'; if (m === st.mode) return; st.mode = m; st.changed(); };
  /** 外面改了选择（比如地址栏变了）：照着改，默认不触发 onChange。 */
  st.set = ({ include = [], exclude = [], mode } = {}, { silent = true } = {}) => {
    st.sel.clear();
    for (const id of include) st.sel.set(id, 'in');
    if (cfg.exclude) for (const id of exclude) st.sel.set(id, 'ex');
    if (mode) st.mode = mode === 'any' ? 'any' : 'all';
    saved = [new Map(st.sel), st.mode];
    if (silent) st.paint(); else st.changed();
  };
  st.commit = () => {
    if (cfg.onCommit) cfg.onCommit(st.value());
    saved = [new Map(st.sel), st.mode];
    if (st.close) st.close();
  };
  /** 放弃这次的改动，回到上一次「应用」（或创建）时的选择。 */
  st.cancel = () => {
    st.sel = new Map(saved[0]); st.mode = saved[1];
    st.changed();
    if (cfg.onCancel) cfg.onCancel();
    if (st.close) st.close();
  };
  return st;
}

// ── 首页分区的数据 ──
const PREVIEW = new Set(['sens', 'folderTop', 'hot']); // 一栏里只取前几个的分区
function hotIds(st) {
  if (!tagDict.hasGroups) return [];
  const pick = (g, n) => tagDict.browsable(g, st.allowed).filter((id) => tagDict.rank(id) >= 3).slice(0, n);
  return [...pick('work', 8), ...pick('character', 8), ...pick('genre', 5), ...pick('outfit', 4)];
}
function homeIds(key, st) {
  const v = key in st.home ? st.home[key] : true;
  let ids = [];
  if (typeof v === 'function') ids = v() || [];
  else if (Array.isArray(v)) ids = v;
  else if (v) {
    if (key === 'sens') ids = tagDict.browsable(null, st.allowed).filter((id) => tagDict.tag(id).sensitive);
    else if (key === 'hot') ids = hotIds(st);
    else if (key === 'folderTop') ids = st.allowed ? [...st.allowed].sort((a, b) => st.count(b) - st.count(a)) : [];
  }
  return [...new Set(ids.map((x) => (typeof x === 'string' ? x : x && x.id)).filter(Boolean))].filter(st.ok);
}

// ── 共用的小块 HTML ──
const dotHTML = (id) => `<span class="iwe-tk-dot" style="background:${GC[tagDict.group(id) || 'other']}"></span>`;
function chipHTML(id, st, o = {}) {
  const cfg = st.cfg, s = st.sel.get(id), lock = st.existing.has(id), e = esc(id);
  const star = cfg.poolAction && !o.noStar && cfg.poolAction.has(id) ? `<span class="iwe-tk-st">${ico('star', 12)}</span>` : '';
  const n = cfg.counts ? `<span class="iwe-tk-n">${st.count(id)}</span>` : '';
  const b = `<button type="button" class="iwe-tk-chip${s === 'in' ? ' iwe-tk-on' : s === 'ex' ? ' iwe-tk-ex' : ''}${lock ? ' iwe-tk-lock' : ''}" data-id="${e}" tabindex="-1" aria-pressed="${!!s}"${lock ? ' aria-disabled="true"' : ''} title="${esc(altOf(id))}">${lock ? ico('lock', 12) : ''}${o.dot ? dotHTML(id) : ''}${star}<span class="iwe-tk-l" data-nm="${e}">${esc(nameOf(id))}</span>${n}</button>`;
  const k = o.split ? tagDict.childrenOf(id, st.allowed).length : 0;
  return k ? `<span class="iwe-tk-split">${b}<button type="button" class="iwe-tk-drill" data-act="drill" data-id="${e}" tabindex="-1" aria-label="${esc(t('tk_kidsAria', { n: nameOf(id), k }))}">${k}${ico('right', 12)}</button></span>` : b;
}
/** 一面标签墙。不截断：一组有多少排多少，靠右侧目录条定位。top 只给「一栏」里的预览分区用。 */
function wallHTML(ids, key, st, o = {}) {
  let list = st.cfg.counts && !o.keep ? [...ids].sort((a, b) => st.count(b) - st.count(a)) : ids;
  if (o.top) list = list.slice(0, o.top);
  return `<div class="iwe-tk-wall" data-wall="${esc(key)}">${list.map((id) => chipHTML(id, st, o)).join('')}</div>`;
}
function tokHTML(id, st) {
  const s = st.sel.get(id), cat = st.cfg.category && st.isCat(id), e = esc(id), nm = esc(nameOf(id));
  const flip = st.cfg.exclude ? `<button type="button" class="iwe-tk-tf" data-act="flip" data-id="${e}" aria-label="${esc(t(s === 'ex' ? 'tk_include' : 'tk_toExclude'))}" title="${esc(t(s === 'ex' ? 'tk_include' : 'tk_toExclude'))}">${ico(s === 'ex' ? 'minus' : 'plus', 12)}</button>` : '';
  return `<span class="iwe-tk-tok${s === 'ex' ? ' iwe-tk-ex' : ''}${cat ? ' iwe-tk-cat' : ''}" data-tok="${e}">${flip}<button type="button" class="iwe-tk-tk" data-act="rm" data-id="${e}" aria-label="${esc(t('tk_removeN', { n: nameOf(id) }))}" title="${esc(altOf(id))}">${cat ? ico('layers', 12) : ''}<span data-nm="${e}">${nm}</span>${ico('x', 12)}</button></span>`;
}
/** 换托盘内容：只有新加入的那一枚播出现动画；第一次填（刚挂上）一枚都不播。 */
function fillTray(el, html) {
  const first = !el._tkIds, prev = el._tkIds || new Set(), now = new Set();
  el.innerHTML = html;
  el.querySelectorAll('.iwe-tk-tok').forEach((x) => { const id = x.dataset.tok; now.add(id); if (first || prev.has(id)) x.style.animation = 'none'; });
  el._tkIds = now;
}
const modeHTML = (st) => `<span class="iwe-tk-seg iwe-tk-mode" role="group" aria-label="${esc(t('tk_modeLabel'))}">${['all', 'any'].map((v) => `<button type="button" data-act="mode" data-v="${v}" class="${st.mode === v ? 'iwe-tk-on' : ''}" aria-pressed="${st.mode === v}">${esc(t('tk_' + v))}</button>`).join('')}</span>`;
const origLabel = () => t(orig() ? 'tk_showNameAria' : 'tk_showIdAria');
const origToggle = () => `<button type="button" class="iwe-tk-ib iwe-tk-ibsm iwe-tk-og${orig() ? '' : ' iwe-tk-on'}" data-act="orig" aria-pressed="${!orig()}" aria-label="${esc(origLabel())}" title="${esc(origLabel())}">${ico('translate')}</button>`;
const searchHTML = () => `<label class="iwe-tk-search">${ico('search')}<input class="iwe-tk-qin" type="search" placeholder="${esc(t('tk_search'))}" autocomplete="off" spellcheck="false" aria-label="${esc(t('tk_search'))}"><button type="button" class="iwe-tk-sx" data-act="clearq" aria-label="${esc(t('tk_clearQuery'))}" hidden>${ico('x', 12)}</button></label>`;
/** 搜索结果的行（一栏里出在悬浮下拉里，面板里就是内容区）。每行是一个「选中」按钮，可排除时行尾再有一个「排除」按钮。 */
function rowsHTML(q, st, max) {
  const cfg = st.cfg, groups = tagDict.hasGroups;
  const local = tagDict.find(q, { limit: max, allowed: st.allowed });
  let s = local.map((id) => {
    const v = st.sel.get(id), e = esc(id), path = pathOf(id), al = tagDict.alias(id);
    return `<div class="iwe-tk-row"><button type="button" class="iwe-tk-rmain${v === 'in' ? ' iwe-tk-on' : v === 'ex' ? ' iwe-tk-ex' : ''}" data-act="pick" data-id="${e}">${groups ? dotHTML(id) : ''}<b data-nm="${e}">${esc(nameOf(id))}</b><i>${e}${path ? ' · ' + esc(path) : ''}${al && tagDict.tag(al) ? ' · ' + esc(t('tk_sameAs', { n: nameOf(al) })) : ''}</i>${cfg.counts ? `<span class="iwe-tk-n">${st.count(id)}</span>` : ''}</button>${cfg.exclude ? `<button type="button" class="iwe-tk-rex" data-act="pickex" data-id="${e}">${esc(t('tk_exclude'))}</button>` : ''}</div>`;
  }).join('');
  // cfg.remote 给的：本地词库里没有的接在后面
  const seen = new Set(local);
  const far = (st.remoteHits.get(q.trim().toLowerCase()) || []).filter((id) => !seen.has(id) && !tagDict.tag(id) && st.ok(id));
  far.forEach((id) => seen.add(id));
  s += far.map((id) => {
    const v = st.sel.get(id), e = esc(id);
    return `<div class="iwe-tk-row"><button type="button" class="iwe-tk-rmain${v === 'in' ? ' iwe-tk-on' : v === 'ex' ? ' iwe-tk-ex' : ''}" data-act="pick" data-id="${e}"><b>${e}</b><i>${esc(t('tk_fromSite'))}</i></button>${cfg.exclude ? `<button type="button" class="iwe-tk-rex" data-act="pickex" data-id="${e}">${esc(t('tk_exclude'))}</button>` : ''}</div>`;
  }).join('');
  return `<div class="iwe-tk-rows">${s || `<div class="iwe-tk-none">${esc(t('tk_noMatch'))}</div>`}</div>`;
}
function homeSecHTML(key, st, top) {
  const ids = homeIds(key, st);
  if (!ids.length) return '';
  const label = key === 'folderTop' ? '' : t('tk_h_' + key);
  return `<div class="iwe-tk-sec" data-sec="home.${key}" data-label="${esc(label || t('tk_h_folderTop'))}" data-n="${ids.length}">${label ? `<div class="iwe-tk-cap">${esc(label)}<em>${ids.length}</em></div>` : ''}${wallHTML(ids, 'home.' + key, st, { top, keep: !st.cfg.counts, noStar: key === 'pool' })}</div>`;
}
function catHTML(st) {
  const ids = st.cats();
  if (!ids.length) return '';
  return `<div class="iwe-tk-sec" data-sec="home.cat" data-label="${esc(t('tk_category'))}" data-n="${ids.length}"><div class="iwe-tk-cap">${esc(t('tk_category'))}<span class="iwe-tk-dot iwe-tk-needdot"${st.hasCat() ? ' hidden' : ''}></span></div>${wallHTML(ids, 'cat', st, { keep: true })}</div>`;
}
/** 选择变了：只改标签的选中样式，不重建墙（不闪、不丢焦点、宽度不变）。 */
function paintChips(root, st) {
  root.querySelectorAll('.iwe-tk-chip[data-id],.iwe-tk-rmain[data-id]').forEach((el) => {
    const s = st.sel.get(el.dataset.id);
    el.classList.toggle('iwe-tk-on', s === 'in');
    el.classList.toggle('iwe-tk-ex', s === 'ex');
    if (el.classList.contains('iwe-tk-chip')) el.setAttribute('aria-pressed', String(!!s));
  });
  root.querySelectorAll('.iwe-tk-needdot').forEach((d) => { d.hidden = st.hasCat(); });
}
/** 每面墙只有一个 Tab 停靠点，墙里用方向键走。 */
function rove(root) { root.querySelectorAll('.iwe-tk-wall').forEach((w) => w.querySelectorAll('button').forEach((b, i) => { b.tabIndex = i ? -1 : 0; })); }

// ── 标签菜单（托盘里点名字；墙上右键 / 长按 / 菜单键是加速）──
let menuCur = null;
function closeMenu(refocus) {
  if (!menuCur) return;
  const m = menuCur;
  menuCur = null;
  m.el.remove();
  document.removeEventListener('pointerdown', onMenuDown, true);
  removeEventListener('resize', onMenuAway);
  removeEventListener('scroll', onMenuScroll, true);
  if (refocus && m.anchor.isConnected) m.anchor.focus({ preventScroll: true });
}
const onMenuDown = (e) => { if (menuCur && !e.composedPath().includes(menuCur.el)) closeMenu(); };
const onMenuAway = () => closeMenu();
const onMenuScroll = (e) => { if (menuCur && !(e.target instanceof Node && menuCur.el.contains(e.target))) closeMenu(); };
function openMenu(part, anchor, id, kind) {
  closeMenu();
  const st = part.st, cfg = st.cfg, s = st.sel.get(id), items = [];
  if (kind === 'tok') { if (cfg.exclude) items.push(['flip', t(s === 'ex' ? 'tk_include' : 'tk_toExclude')]); }
  else if (cfg.commit === 'jump') { if (cfg.onJump) items.push(['jump', t('tk_jump')]); }
  else if (!st.existing.has(id)) { items.push(['pick', t(s ? 'tk_unpick' : 'tk_pick')]); if (cfg.exclude && s !== 'ex') items.push(['ex', t('tk_exclude')]); }
  if (cfg.poolAction) items.push(['pool', t(cfg.poolAction.has(id) ? 'tk_poolDel' : 'tk_poolAdd')]);
  items.push(['copy', t('tk_copyId')]);
  if (cfg.onBlock) items.push(['block', t('tk_block'), 1]);
  if (kind === 'tok') items.push(['rm', t('tk_remove'), 1]);
  const path = pathOf(id);
  const el = h('div.iwe-tk.iwe-tk-menu', { role: 'menu', 'aria-label': tagDict.name(id) });
  el.innerHTML = `<div class="iwe-tk-mh"><b>${esc(tagDict.name(id))}</b><i>${esc(id)}${path ? ' · ' + esc(path) : ''}</i></div>`
    + items.map(([k, l, dg]) => `<button type="button" role="menuitem" data-mi="${k}" class="${dg ? 'iwe-tk-dg' : ''}">${esc(l)}</button>`).join('');
  layerFor(anchor).append(el);
  ensureCss(el);
  const ar = anchor.getBoundingClientRect(), w = el.offsetWidth, hh = el.offsetHeight;
  let y = ar.bottom + 6;
  if (y + hh > innerHeight - 8) y = Math.max(8, ar.top - hh - 6);
  el.style.left = clamp(ar.left, 8, Math.max(8, innerWidth - w - 8)) + 'px';
  el.style.top = y + 'px';
  menuCur = { el, anchor, id, part };
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-mi]'); if (b) runMenu(b.dataset.mi); });
  el.addEventListener('keydown', (e) => {
    const bs = [...el.querySelectorAll('button')], i = bs.indexOf(e.target);
    const go = (n) => { e.preventDefault(); e.stopPropagation(); bs[(n + bs.length) % bs.length].focus(); };
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); }
    else if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i < 0 ? bs.length - 1 : i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(bs.length - 1);
    else if (e.key === 'Tab') { e.preventDefault(); closeMenu(true); }
  });
  document.addEventListener('pointerdown', onMenuDown, true);
  addEventListener('resize', onMenuAway);
  addEventListener('scroll', onMenuScroll, true);
  const first = el.querySelector('button');
  if (first) first.focus({ preventScroll: true });
}
function runMenu(k) {
  if (!menuCur) return;
  const { part, id } = menuCur, st = part.st, cfg = st.cfg;
  closeMenu(true);
  if (k === 'flip') st.flip(id);
  else if (k === 'pick' || k === 'jump') st.pick(id);
  else if (k === 'ex') st.pick(id, 'ex');
  else if (k === 'rm') st.remove(id);
  else if (k === 'pool') { cfg.poolAction.toggle(id); st.refresh(); }
  else if (k === 'copy') copyText(id);
  else if (k === 'block') cfg.onBlock(id);
  // 被操作的那一枚重画掉了（移除、改了常用）：焦点回到搜索框。影子 DOM 里 document.activeElement 只是宿主，要问所在的根
  const ae = part.root.isConnected ? part.root.getRootNode().activeElement : null;
  if (part.input && part.root.isConnected && !(ae && part.root.contains(ae))) part.input.focus({ preventScroll: true });
}

// ── 事件：都挂在组件自己的根元素上 ──
function common(part, a, id, el, e) {
  const st = part.st;
  if (a === 'pick') st.pick(id, e && e.shiftKey ? 'ex' : undefined);
  else if (a === 'pickex') st.pick(id, 'ex');
  else if (a === 'rm') st.remove(id);
  else if (a === 'flip') st.flip(id);
  else if (a === 'mode') st.setMode(el.dataset.v);
  else if (a === 'clear') st.clear();
  else if (a === 'orig') setOrig(!orig());
}
const MENU_TARGET = '.iwe-tk-chip[data-id],.iwe-tk-rmain[data-id],.iwe-tk-tk[data-id]';
/** 点击 / 右键 / 长按 / 键盘。返回解绑函数。 */
function bind(root, part) {
  let lp = 0, lpAt = null, suppress = false;
  const onClick = (e) => {
    if (suppress) { suppress = false; e.preventDefault(); e.stopPropagation(); return; } // 长按出了菜单：抬手那一下不算点击
    const el = e.target.closest('[data-act],.iwe-tk-chip[data-id]');
    if (!el || !root.contains(el) || el.disabled) return;
    const a = el.dataset.act || 'pick', id = el.dataset.id, v = el.dataset.v;
    part.st.lastClick = e;
    if (!(part.act && part.act(a, el, e))) common(part, a, id, el, e);
    // 键盘点的、点完那个按钮被重画掉了（托盘、底栏）：焦点落到重画后的同一个按钮上，找不到就回搜索框
    if (e.detail === 0 && !el.isConnected && root.isConnected) {
      const same = root.querySelector(`[data-act="${a}"]${id ? `[data-id="${CSS.escape(id)}"]` : ''}${v ? `[data-v="${CSS.escape(v)}"]` : ''}`);
      if (same) same.focus(); else if (part.input) part.input.focus();
    }
  };
  const onCtx = (e) => {
    const el = e.target.closest(MENU_TARGET);
    if (!el || !root.contains(el)) return;
    e.preventDefault();
    if (menuCur && menuCur.anchor === el) return; // 触屏长按：我们自己已经开过了
    openMenu(part, el, el.dataset.id, el.classList.contains('iwe-tk-tk') ? 'tok' : 'chip');
  };
  const onDown = (e) => {
    if (e.pointerType === 'mouse') return;
    const el = e.target.closest('.iwe-tk-chip[data-id],.iwe-tk-rmain[data-id]');
    if (!el || !root.contains(el)) return;
    clearTimeout(lp);
    lpAt = [e.clientX, e.clientY];
    lp = setTimeout(() => {
      lp = 0;
      suppress = true;
      setTimeout(() => { suppress = false; }, 700);
      if (!(menuCur && menuCur.anchor === el)) openMenu(part, el, el.dataset.id, 'chip'); // 系统的长按菜单事件可能先到，已经开过了
    }, 480);
  };
  const onUp = (e) => {
    if (!lp) return;
    if (e.type === 'pointermove' && lpAt && Math.abs(e.clientX - lpAt[0]) + Math.abs(e.clientY - lpAt[1]) <= 6) return;
    clearTimeout(lp);
    lp = 0;
  };
  const stop = (e) => { e.preventDefault(); e.stopPropagation(); };
  const onKey = (e) => {
    const el = e.target, typing = isTypingIn(el), cfg = part.st.cfg;
    const id = el && el.dataset && el.matches && el.matches(MENU_TARGET) ? el.dataset.id : null;
    if (e.key === 'Escape') { if (part.esc && part.esc()) stop(e); return; }
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && part.input) { stop(e); part.input.focus(); return; }
    if ((e.key === 'ContextMenu' || (e.key === 'F10' && e.shiftKey)) && id) { stop(e); openMenu(part, el, id, el.classList.contains('iwe-tk-tk') ? 'tok' : 'chip'); return; }
    if (e.key === 'Enter' && e.shiftKey && id && cfg.exclude) { stop(e); part.st.pick(id, 'ex'); return; }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { const b = root.querySelector('[data-act=commit]:not(:disabled),[data-act=done]'); if (b) { stop(e); b.click(); } return; }
    if ((e.key === '[' || e.key === ']') && !typing && part.tocStep) { if (part.tocStep(e.key === ']' ? 1 : -1)) stop(e); return; }
    if (/^Arrow/.test(e.key) && !typing && !e.altKey && !e.metaKey && !e.ctrlKey) arrow(e, el);
  };
  // 方向键：墙里左右走、上下按位置找最近的一个；结果列表 / 分组栏 / 目录条里上下走；最上面再往上回到搜索框
  function arrow(e, el) {
    const wall = el.closest && el.closest('.iwe-tk-wall,.iwe-tk-rows,.iwe-tk-rail,.iwe-tk-toc,.iwe-tk-pbody');
    if (!wall || !root.contains(wall)) return;
    const isWall = wall.classList.contains('iwe-tk-wall');
    const bs = [...wall.querySelectorAll('button')].filter((b) => b === el || (b.offsetParent !== null && !b.closest('.iwe-tk-t2s:not(.iwe-tk-open)')));
    const i = bs.indexOf(el);
    if (i < 0) return;
    let n = null;
    if (isWall && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) n = bs[i + (e.key === 'ArrowRight' ? 1 : -1)];
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const r = el.getBoundingClientRect(), dir = e.key === 'ArrowDown' ? 1 : -1;
      const scope = el.closest('.iwe-tk-pbody,.iwe-tk-fbody') || root;
      const all = isWall ? [...scope.querySelectorAll('.iwe-tk-wall button,.iwe-tk-irow,.iwe-tk-rmain')].filter((b) => b.offsetParent !== null) : bs;
      let best = 1e9;
      for (const b of all) {
        const q = b.getBoundingClientRect(), dy = (q.top - r.top) * dir;
        if (dy < 6) continue;
        const d = dy * 3 + Math.abs(q.left - r.left);
        if (d < best) { best = d; n = b; }
      }
      if (!n && dir < 0 && part.input && !wall.closest('.iwe-tk-rail,.iwe-tk-toc')) { stop(e); part.input.focus(); return; }
    }
    if (!n) return;
    stop(e);
    if (isWall) { el.tabIndex = -1; n.tabIndex = 0; }
    n.focus();
    n.scrollIntoView({ block: 'nearest' });
  }
  root.addEventListener('click', onClick);
  root.addEventListener('contextmenu', onCtx);
  root.addEventListener('pointerdown', onDown);
  for (const ev of ['pointerup', 'pointercancel', 'pointermove']) root.addEventListener(ev, onUp);
  root.addEventListener('keydown', onKey);
  return () => {
    clearTimeout(lp);
    root.removeEventListener('click', onClick);
    root.removeEventListener('contextmenu', onCtx);
    root.removeEventListener('pointerdown', onDown);
    for (const ev of ['pointerup', 'pointercancel', 'pointermove']) root.removeEventListener(ev, onUp);
    root.removeEventListener('keydown', onKey);
    if (menuCur && menuCur.part === part) closeMenu();
  };
}

// ── 一栏：嵌在表单分区 / 右栏卡片 / 浮层里 ──
/**
 * o：onBrowse()：给了就在底部出「浏览全部标签」整行按钮；compact：窄卡片里预览和搜索结果少放几个；onManage()：标题行出「管理常用」
 * 返回 { el, refresh(), focus(), destroy() }
 */
function mountField(el, state, o = {}) {
  const st = state, cfg = st.cfg;
  let q = '', alive = true;
  const root = h('div.iwe-tk.iwe-tk-field');
  el.append(root);
  root.innerHTML = `<div class="iwe-tk-fhead"><span class="iwe-tk-ftitle">${esc(cfg.title || t('tk_tags'))}</span><span class="iwe-tk-fcount"></span><span class="iwe-tk-sp"></span>${origToggle()}${o.onManage ? `<button type="button" class="iwe-tk-lnk" data-act="manage">${esc(t('tk_manage'))}</button>` : ''}</div>
<div class="iwe-tk-tray" hidden></div>${searchHTML()}<div class="iwe-tk-fbody"></div>${o.onBrowse ? `<button type="button" class="iwe-tk-browse" data-act="browse">${ico('grid')}<span></span><em></em>${ico('right')}</button>` : ''}`;
  const input = root.querySelector('.iwe-tk-qin'), body = root.querySelector('.iwe-tk-fbody'), tray = root.querySelector('.iwe-tk-tray');
  const sx = root.querySelector('.iwe-tk-sx'), count = root.querySelector('.iwe-tk-fcount'), browse = root.querySelector('.iwe-tk-browse');
  const label = root.querySelector('.iwe-tk-search');
  // ── 搜索结果的悬浮下拉 ──
  let drop = null, offDrop = null, shut = false; // shut：点了外面，收起到再打字 / 再点搜索框
  /** 方向按空间定：下面放得下就朝下，放不下而上面更宽裕就朝上；高度按内容、最多 6 行、不超出可见区域（手机键盘弹出时按可视视口算）。 */
  function place() {
    if (!drop) return;
    const r = label.getBoundingClientRect(), vv = window.visualViewport, gap = 6, edge = 8;
    const top = vv ? vv.offsetTop : 0, bottom = vv ? vv.offsetTop + vv.height : innerHeight;
    if (r.bottom < top || r.top > bottom || !r.width) { drop.style.visibility = 'hidden'; return; }
    drop.style.visibility = '';
    drop.style.maxHeight = 'none';
    const row = drop.querySelector('.iwe-tk-row'), rh = row ? row.offsetHeight + 2 : 44;
    const want = Math.min(drop.scrollHeight + 2, rh * 6 + 12);
    const below = bottom - r.bottom - gap - edge, above = r.top - top - gap - edge;
    const up = below < want && above > below;
    drop.toggleAttribute('data-up', up);
    drop.style.maxHeight = Math.max(rh + 12, Math.min(want, up ? above : below)) + 'px';
    drop.style.left = r.left + 'px';
    drop.style.width = r.width + 'px';
    drop.style.top = up ? 'auto' : r.bottom + gap + 'px';
    drop.style.bottom = up ? document.documentElement.clientHeight - r.top + gap + 'px' : 'auto';
  }
  const onAway = (e) => { const p = e.composedPath(); if (drop && !p.includes(drop) && !p.includes(label)) { shut = true; closeDrop(); } };
  const onScr = (e) => { if (drop && !(e.target instanceof Node && drop.contains(e.target))) place(); };
  function closeDrop() {
    if (!drop) return;
    offDrop();
    document.removeEventListener('pointerdown', onAway, true);
    removeEventListener('resize', place);
    removeEventListener('scroll', onScr, true);
    if (window.visualViewport) visualViewport.removeEventListener('resize', place);
    drop.remove();
    drop = offDrop = null;
  }
  function drawDrop() {
    if (!alive || shut || !q.trim()) { closeDrop(); return; }
    if (!drop) {
      drop = h('div.iwe-tk.iwe-tk-drop');
      layerFor(root).append(drop);
      ensureCss(drop);
      offDrop = bind(drop, part);
      document.addEventListener('pointerdown', onAway, true);
      addEventListener('resize', place);
      addEventListener('scroll', onScr, true);
      if (window.visualViewport) visualViewport.addEventListener('resize', place);
    }
    drop.innerHTML = rowsHTML(q, st, 30);
    paintChips(drop, st);
    place();
  }
  function draw() {
    if (!alive) return;
    syncOrig();
    ensureCss(root);
    paintOrig(root);
    sx.hidden = !q;
    body.innerHTML = (cfg.inPlace ? '<div class="iwe-tk-selrow" hidden></div>' : '')
      + Object.keys(st.home).map((k) => homeSecHTML(k, st, PREVIEW.has(k) ? (o.compact ? 8 : 12) : 0)).join('');
    if (browse) {
      browse.children[1].textContent = t(st.allowed ? 'tk_browseGroups' : 'tk_browseAll');
      browse.children[2].textContent = String(st.allowed ? st.allowed.size : tagDict.browsable().length);
    }
    paint();
    drawDrop();
  }
  function paint() {
    const ids = st.trayIds();
    if (cfg.inPlace) {
      // 已选、但不在下面任何分区里的（从搜索或浏览里选来的）：排在最前面一行，同样是点一下取消
      const row = body.querySelector('.iwe-tk-selrow');
      if (row) {
        const shown = new Set([...body.querySelectorAll('.iwe-tk-sec .iwe-tk-chip')].map((b) => b.dataset.id));
        const extra = ids.filter((id) => !shown.has(id));
        const key = extra.join('\n');
        if (row._tkKey !== key) { row._tkKey = key; row.innerHTML = extra.length ? wallHTML(extra, 'home.sel', st, { keep: true }) : ''; row.hidden = !extra.length; }
      }
      tray.hidden = true;
    } else {
      tray.hidden = !ids.length;
      fillTray(tray, ids.map((id) => tokHTML(id, st)).join('') + (cfg.mode && st.inCount() >= 2 ? modeHTML(st) : ''));
    }
    rove(body);
    paintChips(root, st);
    if (drop) paintChips(drop, st);
    count.textContent = ids.length ? String(ids.length) : '';
  }
  input.addEventListener('input', () => { q = input.value; shut = false; drawDrop(); sx.hidden = !q; st.askRemote(q, (k) => { if (alive && q.trim().toLowerCase() === k) drawDrop(); }); });
  input.addEventListener('focus', () => { if (shut) { shut = false; drawDrop(); } });
  label.addEventListener('pointerdown', () => { if (shut) { shut = false; drawDrop(); } });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !e.repeat && !st.cfg.inPlace && !input.value && st.sel.size) { st.remove([...st.sel.keys()].pop()); }
    else if (e.key === 'ArrowDown') { const f = (drop || body).querySelector('button'); if (f) { e.preventDefault(); e.stopPropagation(); f.focus(); } }
  });
  const clearQ = () => { q = input.value = ''; sx.hidden = true; closeDrop(); };
  const part = {
    st, root, input, paint, draw,
    act(a, el, e) {
      // 在下拉里选了一个：清空搜索词、收起下拉，焦点回搜索框
      if ((a === 'pick' || a === 'pickex') && drop && drop.contains(el)) {
        st.pick(el.dataset.id, a === 'pickex' || (e && e.shiftKey) ? 'ex' : undefined);
        clearQ(); input.focus({ preventScroll: true });
        return true;
      }
      if (a === 'clearq') { clearQ(); input.focus(); return true; }
      if (a === 'browse') { clearQ(); if (o.onBrowse) o.onBrowse(); return true; }
      if (a === 'manage') { clearQ(); if (o.onManage) o.onManage(); return true; }
      return false;
    },
    esc() { if (!q) return false; clearQ(); input.focus(); return true; },
  };
  const off = bind(root, part);
  st.parts.add(part);
  live.add(root);
  const size0 = tagDict.size;
  draw();
  tagDict.load().then(() => { if (tagDict.size !== size0) draw(); }); // 词库刚载入（第一次打开、缓存过期）才重画
  return {
    el: root, refresh: draw, focus: () => input.focus({ preventScroll: true }),
    destroy() { if (!alive) return; alive = false; closeDrop(); off(); st.parts.delete(part); live.delete(root); root.remove(); },
  };
}

// ── 面板：浏览全部。按自己的宽度决定两栏还是一栏 ──
/**
 * o：title；onBack()：给了就一直有返回钮（最后一级返回交给调用方）；onClose()：标题行出关闭钮、Esc 到头时调用；
 * onDone()：live 模式底栏出「完成」；start：{ t: 'home' } | { t: 'group', k: 一级组 }
 * el 要有确定的高度（面板自己在里面滚）。返回 { el, refresh(), focus(), destroy() }
 */
function mountPanel(el, state, o = {}) {
  const st = state, cfg = st.cfg;
  let q = '', alive = true, wide = false;
  let view = o.start || (cfg.defaultTab ? { t: 'group', k: cfg.defaultTab } : { t: 'home' });
  const root = h('div.iwe-tk.iwe-tk-panel');
  el.append(root);
  root.innerHTML = `<div class="iwe-tk-phead"><button type="button" class="iwe-tk-ib iwe-tk-back" data-act="back" aria-label="${esc(t('tk_back'))}">${ico('left')}</button><div class="iwe-tk-ptitle"></div>${searchHTML()}${origToggle()}${o.onClose ? `<button type="button" class="iwe-tk-ib" data-act="close" aria-label="${esc(t('tk_close'))}">${ico('x')}</button>` : ''}</div>
<div class="iwe-tk-pmain"><div class="iwe-tk-rail" role="navigation" aria-label="${esc(t('tk_groupsNav'))}"></div><div class="iwe-tk-pbody"></div><div class="iwe-tk-toc" role="navigation" aria-label="${esc(t('tk_toc'))}" hidden></div></div><div class="iwe-tk-dock"></div>`;
  const $ = (s) => root.querySelector(s);
  const input = $('.iwe-tk-qin'), body = $('.iwe-tk-pbody'), rail = $('.iwe-tk-rail'), dock = $('.iwe-tk-dock'), ttl = $('.iwe-tk-ptitle');
  const backBtn = $('.iwe-tk-back'), toc = $('.iwe-tk-toc'), sx = $('.iwe-tk-sx');
  wide = root.getBoundingClientRect().width >= 640;

  const hasG = () => tagDict.hasGroups;
  const stackNav = () => !wide; // 窄的时候分组是一层目录，点进去再返回
  const canBack = () => !!q || view.t === 'work' || (stackNav() && view.t !== 'home') || !!o.onBack;
  const groups = () => (hasG() ? TAG_UI_GROUPS.map((k) => ({ k, ids: tagDict.browsable(k, st.allowed) })).filter((x) => x.ids.length) : []);
  const homeKeys = () => [...Object.keys(st.home), ...(st.allowed || stackNav() || 'hot' in st.home ? [] : ['hot'])];
  const orderIds = (ids) => (cfg.counts ? [...ids].sort((a, b) => st.count(b) - st.count(a)) : ids);
  const clearQ = () => { q = input.value = ''; };
  function back() {
    if (q) { clearQ(); draw(); return; }
    if (view.t === 'work') { const from = view.from || { t: 'group', k: view.gk || 'work' }; view = from; draw(); if (from.top) { body.scrollTop = from.top; spy(); } return; }
    if (stackNav() && view.t !== 'home') { view = { t: 'home' }; draw(); return; }
    if (o.onBack) o.onBack();
  }
  function title() {
    if (q) return esc(t('tk_searchTitle'));
    if (view.t === 'work') return `<span class="iwe-tk-pdim">${esc(gName(tagDict.group(view.id) || 'other'))} › </span><span data-nm="${esc(view.id)}">${esc(nameOf(view.id))}</span>`;
    if (view.t === 'group' && !wide) return (o.title ? `<span class="iwe-tk-pdim">${esc(o.title)} › </span>` : '') + esc(gName(view.k));
    return esc(o.title || cfg.title || t('tk_tags'));
  }
  function homeHTML(G) {
    let s = '';
    if (cfg.isPool) s += `<div class="iwe-tk-sec" data-sec="home.mine" data-label="${esc(t('tk_mine'))}" data-n="${st.sel.size}"><div class="iwe-tk-cap">${esc(t('tk_mine'))}<em class="iwe-tk-pooln"></em></div><div class="iwe-tk-tray iwe-tk-poolwall"></div></div>`;
    if (cfg.category) s += catHTML(st);
    const keys = homeKeys();
    if (!hasG()) { // 旧词库：首页分区 + 一个不分组的全量列表
      const all = tagDict.browsable(null, st.allowed);
      return s + keys.map((k) => homeSecHTML(k, st)).join('')
        + (all.length ? `<div class="iwe-tk-sec" data-sec="all" data-label="${esc(t('tk_allTags'))}" data-n="${all.length}"><div class="iwe-tk-cap">${esc(t('tk_allTags'))}<em>${all.length}</em></div>${wallHTML(all, 'all', st)}</div>` : '');
    }
    // 窄的时候分组目录就是导航：小的分区排在它前面，大的排在它后面，免得把目录压到很深
    const big = (k) => stackNav() && homeIds(k, st).length > 24;
    const dir = stackNav() ? `<div class="iwe-tk-sec" data-sec="home.groups" data-label="${esc(t('tk_allGroups'))}" data-n="${G.length}"><div class="iwe-tk-cap">${esc(t('tk_allGroups'))}</div>${G.map((x) => `<button type="button" class="iwe-tk-irow" data-act="group" data-k="${x.k}"><span class="iwe-tk-dot" style="background:${GC[x.k]}"></span><b>${esc(gName(x.k))}</b><i>${orderIds(x.ids).slice(0, 3).map((id) => `<span data-nm="${esc(id)}">${esc(nameOf(id))}</span>`).join(' · ')}</i><em>${x.ids.length}</em>${ico('right')}</button>`).join('')}</div>` : '';
    return s + keys.filter((k) => !big(k)).map((k) => homeSecHTML(k, st)).join('') + dir + keys.filter(big).map((k) => homeSecHTML(k, st)).join('');
  }
  function groupHTML(k) {
    const secs = tagDict.sectionsOf(k, st.allowed);
    return secs.map((sec, i) => {
      const label = sec.sub ? subName(sec.group, sec.sub) : gName(k);
      const brk = i && sec.group !== secs[i - 1].group; // 成人组里 act 和 fetish 之间，目录条上画一道分隔
      const inner = sec.blocks
        ? sec.blocks.map((b) => `<div class="iwe-tk-blk" data-n="${b.ids.length}" data-pid="${esc(b.parent)}"><div class="iwe-tk-h5">${b.parent ? `<span data-nm="${esc(b.parent)}">${esc(nameOf(b.parent))}</span>` : esc(t('tk_other'))}<em>${b.ids.length}</em></div>${wallHTML(b.ids, b.key, st, { split: true })}</div>`).join('')
        : wallHTML(sec.ids, sec.key, st, { split: true });
      return `<div class="iwe-tk-sec" data-sec="${esc(sec.key)}" data-label="${esc(label)}" data-n="${sec.ids.length}"${brk ? ' data-brk="1"' : ''}>${sec.sub ? `<div class="iwe-tk-h4">${esc(label)}<em>${sec.ids.length}</em></div>` : ''}${inner}</div>`;
    }).join('');
  }
  function workHTML(id) {
    const ks = tagDict.childrenOf(id, st.allowed);
    const part = (label, list, key) => (list.length ? `<div class="iwe-tk-sec" data-sec="w.${key}" data-label="${esc(label)}" data-n="${list.length}"><div class="iwe-tk-h4">${esc(label)}<em>${list.length}</em></div>${wallHTML(list, 'w.' + key, st, { split: true })}</div>` : '');
    const rg = (k) => tagDict.rawGroup(k);
    return `<div class="iwe-tk-self"><div class="iwe-tk-wall" data-wall="w.self">${chipHTML(id, st)}</div></div>`
      + part(t('tk_wk_c'), ks.filter((k) => rg(k) === 'character'), 'c') + part(t('tk_wk_w'), ks.filter((k) => rg(k) === 'work'), 'w')
      + part(t('tk_other'), ks.filter((k) => rg(k) !== 'character' && rg(k) !== 'work'), 'o');
  }
  function railHTML(G) {
    if (!G.length) return '';
    const cur = (k) => !q && view.t !== 'home' && (view.k === k || view.gk === k);
    return `<button type="button" data-act="home" class="${!q && view.t === 'home' ? 'iwe-tk-on' : ''}">${ico('star')}<span>${esc(t('tk_home'))}</span></button>`
      + G.map((x) => `<button type="button" data-act="group" data-k="${x.k}" class="${cur(x.k) ? 'iwe-tk-on' : ''}"><span class="iwe-tk-dot" style="background:${GC[x.k]}"></span><span>${esc(gName(x.k))}</span><em>${x.ids.length}</em></button>`).join('');
  }
  function dockHTML() {
    if (cfg.commit === 'jump' || (cfg.isPool && view.t === 'home' && !q)) return '';
    const ids = st.trayIds();
    let s = '<div class="iwe-tk-dtray">';
    if (cfg.limit) {
      const u = st.used();
      s += `<span class="iwe-tk-meter${u >= cfg.limit ? ' iwe-tk-full' : ''}${st.full ? ' iwe-tk-shake' : ''}" role="status" aria-label="${esc(t('tk_used', { n: u, limit: cfg.limit }))}"><span><b>${u}</b>/${cfg.limit}</span><i><u style="width:${Math.min(100, (u / cfg.limit) * 100)}%"></u></i></span>`;
    } else s += `<span class="iwe-tk-cnt" aria-label="${esc(t('tk_picked', { n: ids.length }))}">${ids.length}</span>`;
    s += ids.map((id) => tokHTML(id, st)).join('');
    if (cfg.category && !st.hasCat()) s += `<button type="button" class="iwe-tk-need" data-act="need">${esc(t('tk_category'))}</button>`;
    s += '</div><div class="iwe-tk-dbtn">';
    if (cfg.mode && st.inCount() >= 2) s += modeHTML(st);
    if (ids.length > 1 && !cfg.isPool) s += `<button type="button" class="iwe-tk-lnk" data-act="clear">${esc(t('tk_clear'))}</button>`;
    if (cfg.commit === 'staged') s += `<button type="button" class="iwe-tk-btn" data-act="cancel">${esc(t('tk_cancel'))}</button><button type="button" class="iwe-tk-btn iwe-tk-pri" data-act="commit"${ids.length ? '' : ' disabled'}>${esc(cfg.cta || t('tk_apply'))}${ids.length && !cfg.single ? ' ' + ids.length : ''}</button>`;
    else if (o.onDone) s += `<button type="button" class="iwe-tk-btn iwe-tk-pri" data-act="done">${esc(t('tk_done'))}</button>`;
    return s + '</div>';
  }

  // ── 右侧文字目录条：本页各小组（一级）和小组里的作品块（二级）。只在当前小组下展开它的作品块 ──
  let TI = [], tCur = -1, stickyH = 0, raf = 0, followT = 0;
  const topOf = (it) => Math.max(0, it.el.offsetTop - (it.lvl === 2 ? stickyH + 2 : 0));
  /** 吸顶组名的底色：取最近一个有背景色的祖先（穿过影子根），去掉透明度。 */
  function hereBg() {
    for (let n = root; n && n.nodeType === 1; n = n.parentElement || (n.getRootNode && n.getRootNode().host)) {
      const c = getComputedStyle(n).backgroundColor;
      if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') { root.style.setProperty('--tk-here', c.replace(/rgba\(([^)]+),[^,)]+\)/, 'rgb($1)')); return; }
    }
  }
  function buildToc() {
    hereBg();
    TI = []; tCur = -1;
    if (!q && hasG()) body.querySelectorAll('.iwe-tk-sec[data-sec]').forEach((sec) => {
      const p1 = TI.length;
      TI.push({ el: sec, lvl: 1, label: sec.dataset.label, n: +sec.dataset.n || 0, brk: !!sec.dataset.brk, p1 });
      sec.querySelectorAll('.iwe-tk-blk').forEach((b) => TI.push({ el: b, lvl: 2, pid: b.dataset.pid, n: +b.dataset.n || 0, p1 }));
    });
    // 页面不到一屏半不出目录条
    let show = TI.length >= 2;
    if (show && body.clientHeight && body.scrollHeight <= body.clientHeight * 1.5) show = false;
    toc.hidden = !show;
    root.classList.toggle('iwe-tk-hastoc', show);
    if (!show) { toc.innerHTML = ''; TI = []; return; }
    const head = body.querySelector('.iwe-tk-sec[data-sec]>.iwe-tk-h4,.iwe-tk-sec[data-sec]>.iwe-tk-cap');
    stickyH = head ? head.offsetHeight : 0;
    const lab = (it, full) => (it.lvl === 1 ? esc(full ? it.label : shortOf(it.label)) : it.pid ? `<span data-nm="${esc(it.pid)}">${esc(nameOf(it.pid))}</span>` : esc(t('tk_other')));
    toc.innerHTML = TI.map((it, i) => {
      if (it.lvl !== 1) return '';
      const kids = TI.map((x, j) => (x.lvl === 2 && x.p1 === i ? `<button type="button" class="iwe-tk-t2" data-ti="${j}" tabindex="-1">${lab(x)}</button>` : '')).join('');
      return (it.brk ? '<div class="iwe-tk-tbrk"></div>' : '') + `<button type="button" class="iwe-tk-t1" data-ti="${i}" tabindex="-1" title="${esc(it.label)}"><b>${lab(it, wide)}</b>${it.n ? `<em>${it.n}</em>` : ''}</button>` + (kids ? `<div class="iwe-tk-t2s" data-p1="${i}">${kids}</div>` : '');
    }).join('');
    layToc();
    spy();
  }
  /** 当前小组下的作品块有自己的高度上限、自己滚：所有一级小组始终都在目录条上。 */
  function layToc() {
    if (toc.hidden || !TI.length) return;
    let used = 16;
    toc.querySelectorAll('.iwe-tk-t1,.iwe-tk-tbrk').forEach((e) => { used += e.offsetHeight + (e.classList.contains('iwe-tk-tbrk') ? 10 : 0); });
    toc.style.setProperty('--tk-t2max', Math.max(84, toc.clientHeight - used) + 'px');
  }
  function spy() {
    if (!TI.length || toc.hidden) return;
    const y = body.scrollTop + stickyH + 8;
    let cur = 0;
    for (let i = 0; i < TI.length; i++) if (TI[i].el.offsetTop <= y) cur = i;
    if (cur === tCur) return;
    tCur = cur;
    const p1 = TI[cur].p1;
    toc.querySelectorAll('.iwe-tk-cur,.iwe-tk-cur1').forEach((e) => e.classList.remove('iwe-tk-cur', 'iwe-tk-cur1'));
    toc.querySelectorAll(`[data-ti="${cur}"]`).forEach((e) => e.classList.add('iwe-tk-cur'));
    toc.querySelectorAll(`[data-ti="${p1}"]`).forEach((e) => e.classList.add('iwe-tk-cur1'));
    toc.querySelectorAll('.iwe-tk-t2s').forEach((e) => e.classList.toggle('iwe-tk-open', +e.dataset.p1 === p1));
    toc.querySelectorAll('button[data-ti]').forEach((b) => { b.tabIndex = +b.dataset.ti === p1 ? 0 : -1; });
    follow();
  }
  /** 目录条自己滚，让当前项留在看得见的地方（展开动画走完再对一次）。 */
  function follow(again) {
    const b = toc.querySelector(`button[data-ti="${tCur}"]`);
    if (!b) return;
    const box = b.closest('.iwe-tk-t2s') || toc;
    const r = b.getBoundingClientRect(), R = box.getBoundingClientRect();
    if (r.top < R.top + 22) box.scrollTop -= R.top + 22 - r.top;
    else if (r.bottom > R.bottom - 22) box.scrollTop += r.bottom - R.bottom + 22;
    if (!again) { clearTimeout(followT); followT = setTimeout(() => follow(true), 260); }
  }
  function tocGo(i, smooth, kb) {
    const it = TI[i];
    if (!it) return;
    const y = topOf(it);
    // 近的滑过去，远的直接到：隔着几百个标签滑过去又慢又晃
    body.scrollTo({ top: y, behavior: smooth && Math.abs(y - body.scrollTop) < body.clientHeight * 1.5 ? 'smooth' : 'auto' });
    if (kb) { const f = it.el.querySelector('.iwe-tk-wall button,.iwe-tk-irow,.iwe-tk-tok button'); if (f) f.focus({ preventScroll: true }); }
  }
  function tocStep(d) {
    if (!TI.length) return false;
    tocGo(Math.max(0, Math.min(TI.length - 1, tCur + d)), false, true);
    spy();
    return true;
  }
  toc.addEventListener('click', (e) => { const b = e.target.closest('button[data-ti]'); if (b) tocGo(+b.dataset.ti, e.detail !== 0, e.detail === 0); });
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; spy(); }); };
  body.addEventListener('scroll', onScroll, { passive: true });
  let bw = 0, bh = 0;
  const roBody = new ResizeObserver(() => {
    if (!alive) return;
    const w = body.clientWidth + (toc.hidden ? 0 : toc.offsetWidth), hh = body.clientHeight;
    if (Math.abs(w - bw) < 2 && Math.abs(hh - bh) < 2) { layToc(); tCur = -1; spy(); return; }
    bw = w; bh = hh;
    buildToc();
  });
  roBody.observe(body);
  const roRoot = new ResizeObserver((es) => {
    if (!alive) return;
    const w = es[0].contentRect.width;
    if (!w) return;
    if ((w >= 640) !== wide) { wide = w >= 640; draw(true); }
  });
  roRoot.observe(root);
  // 站点切了深浅色，吸顶组名的底色要跟着换：指针进来 / 焦点进来时重取一次（只走几层祖先，不放进滚动回调里）
  root.addEventListener('pointerenter', hereBg);
  root.addEventListener('focusin', hereBg);

  function draw(keep) {
    if (!alive) return;
    syncOrig();
    ensureCss(root);
    paintOrig(root);
    if (!hasG() && view.t !== 'home') view = { t: 'home' };
    const top = body.scrollTop, G = groups();
    root.dataset.w = wide ? 'wide' : 'narrow';
    root.classList.toggle('iwe-tk-nog', !G.length);
    backBtn.hidden = !canBack();
    ttl.innerHTML = title();
    sx.hidden = !q;
    body.innerHTML = q ? rowsHTML(q, st, wide ? 14 : 9) : view.t === 'home' ? homeHTML(G) : view.t === 'group' ? groupHTML(view.k) : workHTML(view.id);
    rail.innerHTML = railHTML(G);
    rove(body);
    paint();
    body.scrollTop = keep ? top : 0;
    buildToc();
  }
  function paint() {
    paintChips(root, st);
    fillTray(dock, dockHTML());
    const pw = body.querySelector('.iwe-tk-poolwall');
    if (pw) { fillTray(pw, st.trayIds().map((id) => tokHTML(id, st)).join('')); const pn = body.querySelector('.iwe-tk-pooln'); if (pn) pn.textContent = String(st.sel.size); }
    const m = dock.querySelector('.iwe-tk-meter.iwe-tk-shake');
    if (m) m.addEventListener('animationend', () => m.classList.remove('iwe-tk-shake'), { once: true });
  }
  const focusFirst = () => { const f = body.querySelector('.iwe-tk-wall button,.iwe-tk-irow'); (f || backBtn).focus({ preventScroll: true }); };
  input.addEventListener('input', () => { q = input.value; draw(); st.askRemote(q, (k) => { if (alive && q.trim().toLowerCase() === k) draw(true); }); });
  input.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { const f = body.querySelector('button'); if (f) { e.preventDefault(); e.stopPropagation(); f.focus(); } } });
  const part = {
    st, root, input, paint, draw, tocStep,
    act(a, el) {
      if (a === 'back') { back(); return true; }
      if (a === 'home' || a === 'need') {
        clearQ(); view = { t: 'home' }; draw();
        if (a === 'need') { const c = body.querySelector('.iwe-tk-wall[data-wall="cat"] button'); if (c) c.focus(); }
        return true;
      }
      if (a === 'group') { clearQ(); view = { t: 'group', k: el.dataset.k }; draw(); focusFirst(); return true; }
      if (a === 'drill') { const id = el.dataset.id; view = { t: 'work', id, gk: tagDict.group(id), from: { ...view, top: body.scrollTop } }; draw(); focusFirst(); return true; }
      if (a === 'clearq') { clearQ(); draw(); input.focus(); return true; }
      if (a === 'close') { if (o.onClose) o.onClose(); return true; }
      if (a === 'done') { if (o.onDone) o.onDone(); return true; }
      if (a === 'cancel' || a === 'commit') { const outer = !!st.close; a === 'cancel' ? st.cancel() : st.commit(); if (!outer && o.onClose) o.onClose(); return true; }
      return false;
    },
    // Esc 逐级返回：清搜索 → 作品回到分组 → 窄的时候分组回到首页 → 调用方的返回 / 关闭
    esc() {
      if (canBack() && (q || view.t !== 'home' || o.onBack)) { back(); return true; }
      if (o.onClose) { o.onClose(); return true; }
      return false;
    },
  };
  const off = bind(root, part);
  st.parts.add(part);
  live.add(root);
  const size0 = tagDict.size;
  draw();
  tagDict.load().then(() => { if (tagDict.size !== size0) draw(true); });
  return {
    el: root, refresh: () => draw(true), focus: () => input.focus({ preventScroll: true }),
    destroy() {
      if (!alive) return;
      alive = false;
      off(); roBody.disconnect(); roRoot.disconnect(); cancelAnimationFrame(raf); clearTimeout(followT);
      body.removeEventListener('scroll', onScroll);
      root.removeEventListener('pointerenter', hereBg); root.removeEventListener('focusin', hereBg);
      st.parts.delete(part); live.delete(root); root.remove();
    },
  };
}

// ── 只读展示：详情页 / 预览卡片。点标签 = 跳过去；「⋯」出逐行的操作表 ──
/**
 * ids：作品自带的标签 id。o：onJump(id)：点标签 / 操作表「看视频」；title；
 * actions：{ pool: { has(id), toggle(id) }, block(id) }——给了哪个，操作表和菜单里就多哪一列（「复制原名」一直有）
 * 返回 { el, update(ids), destroy() }
 */
function mountDisplay(el, ids, o = {}) {
  const acts = o.actions || {};
  const st = createState({ commit: 'jump', onJump: o.onJump, poolAction: acts.pool || null, onBlock: acts.block || null });
  let list = [...new Set(ids || [])], alive = true, sheet = null;
  const root = h('div.iwe-tk.iwe-tk-disp');
  el.append(root);
  /** 按分组切开（分组栏的顺序）；角色里，作品也在列表里的排前面、跟着作品的顺序；不在词库里的归「其他」。 */
  function sections() {
    const by = new Map();
    for (const id of list) { const g = tagDict.tag(id) ? tagDict.group(id) : 'other'; const k = GC[g] ? g : 'other'; if (!by.has(k)) by.set(k, []); by.get(k).push(id); }
    const works = by.get('work') || [], chars = by.get('character');
    if (chars && works.length) {
      const rank = (id) => { const i = works.indexOf(tagDict.parent(id)); return i < 0 ? works.length : i; };
      const pos = new Map(chars.map((id, i) => [id, i]));
      chars.sort((x, y) => rank(x) - rank(y) || pos.get(x) - pos.get(y));
    }
    return TAG_UI_GROUPS.filter((g) => by.has(g)).map((g) => [g, by.get(g)]);
  }
  /** 两个以上分组时一组一块：组名在上、标签在下；否则就是一面标签墙。 */
  function body() {
    const secs = tagDict.hasGroups ? sections() : [];
    if (secs.length < 2) return `<div class="iwe-tk-wall" data-wall="disp">${list.map((id) => chipHTML(id, st, { dot: tagDict.hasGroups, noStar: true })).join('')}</div>`;
    return `<div class="iwe-tk-drows">${secs.map(([g, ids]) => `<div class="iwe-tk-dgrp"><div class="iwe-tk-dlab">${esc(gName(g))}</div><div class="iwe-tk-wall" data-wall="disp-${g}">${ids.map((id) => chipHTML(id, st, { noStar: true })).join('')}</div></div>`).join('')}</div>`;
  }
  function draw() {
    if (!alive) return;
    syncOrig();
    ensureCss(root);
    root.innerHTML = `<div class="iwe-tk-fhead"><span class="iwe-tk-ftitle">${esc(o.title || t('tk_tags'))}</span><span class="iwe-tk-fcount">${list.length || ''}</span><span class="iwe-tk-sp"></span>${origToggle()}<button type="button" class="iwe-tk-ib iwe-tk-ibsm" data-act="dispmore" aria-label="${esc(t('tk_more'))}" title="${esc(t('tk_more'))}" aria-haspopup="dialog">${ico('more')}</button></div>`
      + body();
    rove(root);
  }

  // 操作表：每个标签一行，四个带列名的按钮（看视频 / 常用 / 屏蔽 / 复制）；手机从底部出，宽的居中
  function closeSheet(refocus) {
    if (!sheet) return;
    const s = sheet;
    sheet = null;
    s.box.classList.remove('iwe-tk-in'); s.scrim.classList.remove('iwe-tk-in');
    removeEventListener('resize', s.lay);
    live.delete(s.box);
    unlockScroll();
    setTimeout(() => { s.box.remove(); s.scrim.remove(); }, 220);
    if (refocus && s.from && s.from.isConnected) s.from.focus({ preventScroll: true });
  }
  function openSheet(from) {
    closeSheet();
    const layer = layerFor(root);
    const scrim = h('div.iwe-tk.iwe-tk-scrim.iwe-tk-show.iwe-tk-hi');
    const box = h('div.iwe-tk.iwe-tk-asheet', { role: 'dialog', 'aria-label': t('tk_more'), tabIndex: -1 });
    layer.append(scrim, box);
    ensureCss(box);
    const cols = [o.onJump && ['jump', 'tk_colJump'], acts.pool && ['pool', 'tk_colPool'], acts.block && ['block', 'tk_colBlock'], ['copy', 'tk_colCopy']].filter(Boolean);
    const btnHTML = (k, id) => {
      const e = esc(id), nm = nameOf(id);
      if (k === 'jump') return `<button type="button" class="iwe-tk-ib iwe-tk-ibsm" data-ra="jump" data-id="${e}" aria-label="${esc(t('tk_jumpN', { n: nm }))}" title="${esc(t('tk_jump'))}">${ico('play')}</button>`;
      if (k === 'pool') { const on = acts.pool.has(id); return `<button type="button" class="iwe-tk-ib iwe-tk-ibsm${on ? ' iwe-tk-act' : ''}" data-ra="pool" data-id="${e}" aria-pressed="${on}" aria-label="${esc(t(on ? 'tk_poolDel' : 'tk_poolAdd'))}" title="${esc(t(on ? 'tk_poolDel' : 'tk_poolAdd'))}">${ico('star')}</button>`; }
      if (k === 'block') return `<button type="button" class="iwe-tk-ib iwe-tk-ibsm" data-ra="block" data-id="${e}" aria-label="${esc(t('tk_block'))}" title="${esc(t('tk_block'))}">${ico('ban')}</button>`;
      return `<button type="button" class="iwe-tk-ib iwe-tk-ibsm" data-ra="copy" data-id="${e}" aria-label="${esc(t('tk_copyId'))}" title="${esc(t('tk_copyId'))}">${ico('copy')}</button>`;
    };
    const fill = () => {
      syncOrig();
      box.style.setProperty('--tk-cols', String(cols.length));
      box.innerHTML = `<div class="iwe-tk-ahead"><b>${esc(o.title || t('tk_tags'))}</b><span class="iwe-tk-fcount">${list.length}</span><span class="iwe-tk-sp"></span><button type="button" class="iwe-tk-ib iwe-tk-ibsm" data-ra="close" aria-label="${esc(t('tk_close'))}">${ico('x')}</button></div>`
        + `<div class="iwe-tk-acols"><span></span>${cols.map((c) => `<span>${esc(t(c[1]))}</span>`).join('')}</div>`
        + `<div class="iwe-tk-alist">${(tagDict.hasGroups ? sections().flatMap((x) => x[1]) : list).map((id) => { const path = pathOf(id); return `<div class="iwe-tk-arow"><div><b>${tagDict.hasGroups ? dotHTML(id) : ''}<span data-nm="${esc(id)}">${esc(nameOf(id))}</span></b><i>${esc(id)}${path ? ' · ' + esc(path) : ''}</i></div>${cols.map((c) => btnHTML(c[0], id)).join('')}</div>`; }).join('')}</div>`;
    };
    const lay = () => { const b = innerWidth < 560; box.classList.toggle('iwe-tk-bottom', b); box.classList.toggle('iwe-tk-center', !b); };
    sheet = { box, scrim, from, lay };
    fill(); lay();
    live.add(box);
    lockScroll();
    addEventListener('resize', lay);
    scrim.addEventListener('pointerdown', () => closeSheet(true));
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSheet(true); } });
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ra]');
      if (!b) return;
      const k = b.dataset.ra, id = b.dataset.id;
      if (k === 'close') closeSheet(true);
      else if (k === 'jump') { closeSheet(false); o.onJump(id); }
      else if (k === 'pool') { acts.pool.toggle(id); fill(); const same = box.querySelector(`[data-ra="pool"][data-id="${CSS.escape(id)}"]`); if (same) same.focus(); }
      else if (k === 'block') acts.block(id);
      else if (k === 'copy') { copyText(id); b.innerHTML = ico('check'); setTimeout(() => { if (b.isConnected) b.innerHTML = ico('copy'); }, 1200); }
    });
    requestAnimationFrame(() => { box.classList.add('iwe-tk-in'); scrim.classList.add('iwe-tk-in'); });
    const first = box.querySelector('[data-ra]');
    if (first) first.focus({ preventScroll: true });
  }
  const part = {
    st, root, input: null, draw, paint() { paintChips(root, st); },
    act(a, el) { if (a === 'dispmore') { openSheet(el); return true; } return false; },
    esc() { return false; },
  };
  const off = bind(root, part);
  st.parts.add(part);
  live.add(root);
  const size0 = tagDict.size;
  draw();
  tagDict.load().then(() => { if (tagDict.size !== size0) draw(); });
  return {
    el: root,
    update(next) { list = [...new Set(next || [])]; draw(); },
    destroy() { if (!alive) return; alive = false; closeSheet(); off(); st.parts.delete(part); live.delete(root); root.remove(); },
  };
}

// ── 给面板选容器：宽屏锚在元素旁（没有锚点就居中），<760 是底部弹层 ──
/**
 * opts：anchor（浮层贴着它；也决定挂进哪个根）、title、start、width / height（浮层的最大尺寸，默认 720×560，居中 880×600）、
 * onClose()（关掉之后调用）、returnFocus（默认 true：关掉后焦点回到锚点）
 * state 里 commit 为 jump 时，点标签跳转后自动关掉；staged 点「应用 / 取消」后也自动关掉。返回 { el, panel, close() }
 */
function openPanel(state, opts = {}) {
  const st = state, anchor = opts.anchor || null;
  if (st.close) st.close(); // 同一份上下文同时只开一个
  const host = anchor ? layerFor(anchor) : document.body;
  const scrim = h('div.iwe-tk.iwe-tk-scrim');
  const box = h('div.iwe-tk.iwe-tk-ov', { role: 'dialog', 'aria-label': opts.title || st.cfg.title || t('tk_tags'), tabIndex: -1 });
  host.append(scrim, box);
  ensureCss(box);
  let mode = '', locked = false, closed = false;
  function layout() {
    if (closed) return;
    const vw = innerWidth, vh = innerHeight;
    const next = vw < 760 ? 'sheet' : anchor && anchor.isConnected ? 'pop' : 'center';
    if (next !== mode) {
      box.classList.remove('iwe-tk-sheet', 'iwe-tk-pop', 'iwe-tk-center');
      box.classList.add('iwe-tk-' + next);
      mode = next;
      Object.assign(box.style, { left: '', top: '', width: '', height: '' });
    }
    const dim = mode !== 'pop';
    scrim.classList.toggle('iwe-tk-show', dim);
    if (dim && !locked) { lockScroll(); locked = true; } else if (!dim && locked) { unlockScroll(); locked = false; }
    if (mode === 'pop') {
      // 放在锚点空间大的那一侧；两侧都放不下就对齐锚点左边、放在它下面
      const w = Math.min(opts.width || 720, vw - 32), hh = Math.min(opts.height || 560, vh - 32), r = anchor.getBoundingClientRect();
      const roomL = r.left - 28, roomR = vw - r.right - 28, need = Math.min(w, 480);
      let x, y, ww = w;
      if (roomL >= need && roomL >= roomR) { ww = Math.min(w, roomL); x = r.left - 12 - ww; y = r.top; }
      else if (roomR >= need) { ww = Math.min(w, roomR); x = r.right + 12; y = r.top; }
      else { x = clamp(r.left, 16, vw - w - 16); y = r.bottom + 8; }
      Object.assign(box.style, { width: ww + 'px', height: hh + 'px', left: x + 'px', top: clamp(y, 16, Math.max(16, vh - hh - 16)) + 'px' });
    } else if (mode === 'center') {
      const w = Math.min(opts.width || 880, vw - 48), hh = Math.min(opts.height || 600, vh - 48);
      Object.assign(box.style, { width: w + 'px', height: hh + 'px', left: (vw - w) / 2 + 'px', top: (vh - hh) / 2 + 'px' });
    }
  }
  // 浮层：点外面就关（锚点、标签菜单、操作表除外）；居中 / 弹层：点遮罩关
  const onDown = (e) => {
    if (mode !== 'pop') return;
    const path = e.composedPath();
    if (path.includes(box) || (anchor && path.includes(anchor))) return;
    if (path.some((n) => n && n.matches && n.matches(TK_FLOATING))) return;
    close();
  };
  const onScroll = () => { if (mode === 'pop') layout(); };
  function close() {
    if (closed) return;
    closed = true;
    if (st.close === close) st.close = null;
    closeMenu();
    document.removeEventListener('pointerdown', onDown, true);
    removeEventListener('resize', layout);
    removeEventListener('scroll', onScroll);
    box.classList.remove('iwe-tk-in'); scrim.classList.remove('iwe-tk-in');
    if (locked) { unlockScroll(); locked = false; }
    setTimeout(() => { panel.destroy(); box.remove(); scrim.remove(); }, 220);
    if (anchor && anchor.isConnected && opts.returnFocus !== false) anchor.focus({ preventScroll: true });
    if (opts.onClose) opts.onClose();
  }
  layout(); // 先定尺寸再挂面板：面板按自己的宽度决定一栏还是两栏
  const panel = mountPanel(box, st, { title: opts.title, start: opts.start, onClose: close, onDone: close });
  st.close = close;
  scrim.addEventListener('pointerdown', close);
  box.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); e.stopPropagation(); close(); } });
  setTimeout(() => { if (!closed) document.addEventListener('pointerdown', onDown, true); }); // 打开它的那一下点击不算「点外面」
  addEventListener('resize', layout);
  addEventListener('scroll', onScroll, { passive: true });
  requestAnimationFrame(() => { box.classList.add('iwe-tk-in'); scrim.classList.add('iwe-tk-in'); });
  if (coarse()) box.focus({ preventScroll: true }); else panel.focus(); // 触屏不主动弹键盘
  return { el: box, panel, close };
}

return {
  createState, mountField, mountPanel, mountDisplay, openPanel,
  /** 组件挂在外面的浮层的选择器：宿主浮层判断「点到外面」时排除它们。 */
  FLOATING: TK_FLOATING,
  /** 分组 / 二级组的界面名字和颜色（调用方画自己的分组提示时用）。 */
  groupName: gName, subName, groupColor: (k) => GC[k] || GC.other,
};
})();
