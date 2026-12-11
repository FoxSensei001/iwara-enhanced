// 把 src/ 下的分段按文件名顺序拼成一个可直接安装的用户脚本。
// 第三方编辑器内核（vendor/milkdown.js）用 esbuild 单独打成 dist/vendor-milkdown.<内容哈希>.js，里面只定义一个函数 IWE_MILKDOWN()（调用后返回 MK）。
// 配了 release.config.json 的 baseUrl：脚本头写 @require 指向托管目录里的这个文件（带 #sha256= 校验），主脚本里不再带编辑器内核，
// 油猴编辑器只显示我们自己的代码（2026-12-01：内核压成长行塞在主脚本里，Windows Chrome 打开油猴编辑器整机卡死）。
// 没配 baseUrl 或 IWE_ONLY 开发构建：没有可 @require 的地址，内核照旧拼进主脚本最前面。
// 用法：npm install && node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { build } from 'esbuild';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, 'src');
// 油猴自动更新地址不写死在脚本头里：配了 release.config.json 的 baseUrl 才插入（详见 extension/README.md）
const { loadReleaseConfig } = await import('./tool/release-config.mjs');
const release = loadReleaseConfig(root);
let header = fs.readFileSync(path.join(src, '00-header.txt'), 'utf8').trimEnd();
if (/@(update|download)URL/.test(header)) throw new Error('00-header.txt 里别手写 @updateURL / @downloadURL，改 release.config.json 的 baseUrl');
if (release.baseUrl && !process.env.IWE_ONLY) {
  header = header.replace(/^\/\/ ==\/UserScript==$/m,
    `// @updateURL    ${release.url('iwara-enhanced.meta.js')}\n// @downloadURL  ${release.url('iwara-enhanced.user.js')}\n// ==/UserScript==`);
}
const vendor = await build({
  entryPoints: [path.join(root, 'vendor', 'milkdown.js')],
  // 不压空白：压成一行的 8 万字符长行会让油猴的脚本编辑器（CodeMirror）卡死整个浏览器（2026-12-01 Windows Chrome 实测），只缩短变量名、简化语法
  bundle: true, format: 'iife', globalName: 'MK', minifySyntax: true, minifyIdentifiers: true, write: false, target: 'es2020', legalComments: 'inline',
});
// 脚本在 document-start 运行，那时页面还没有 body，编辑器内核一加载就会读页面样式：包成函数，DOM 就绪后由 initVendor() 调用
// 油猴 / 暴力猴把 @require 的文件和主脚本拼在同一个包装函数里，扩展版（MAIN world）是两个先后注入的脚本，顶层 var 都能被主脚本看到
// 保留换行也就保留了源码注释，里面有 ’ … 这类非 ASCII 字符；代码里的字符串 esbuild 已经转义过，剩下的只在注释里。
// 全部换成 \uXXXX，文件是纯 ASCII，不管托管端和脚本管理器按什么编码读，#sha256= 校验算出来都一样
const vendorText = vendor.outputFiles[0].text.trimEnd().replace(/[^\x00-\x7f]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
const vendorJs = `// Milkdown (MIT, https://milkdown.dev) bundled for Iwara Enhanced. Loaded via @require / as an extension content script.\nvar IWE_MILKDOWN = function () {\n${vendorText}\nreturn MK;\n};\n`;
const vendorName = `vendor-milkdown.${crypto.createHash('sha256').update(vendorJs).digest('hex').slice(0, 12)}.js`;
const vendorSha = crypto.createHash('sha256').update(vendorJs).digest('hex');
const useRequire = Boolean(release.baseUrl && !process.env.IWE_ONLY);
if (useRequire) {
  // 文件名带内容哈希：内容变了地址就变，油猴必定重新下载；旧地址的文件留在托管目录，老版本照样能装
  header = header.replace(/^\/\/ ==\/UserScript==$/m, `// @require      ${release.url(vendorName)}#sha256=${vendorSha}\n// ==/UserScript==`);
}
const parts = fs
  .readdirSync(src)
  .filter((f) => f.endsWith('.js'))
  // 开发时只带一个功能文件单独构建：IWE_ONLY=91-search.js node build.mjs → dist/dev-91-search.user.js
  // （91 及以后的功能文件只留指定的那个，免得别人写到一半的文件把你的构建弄坏）
  .filter((f) => !process.env.IWE_ONLY || f < '91' || process.env.IWE_ONLY.split(',').includes(f))
  .sort()
  .map((f) => `// ── ${f} ${'─'.repeat(Math.max(4, 60 - f.length))}\n${fs.readFileSync(path.join(src, f), 'utf8').trimEnd()}`);

// 编辑器内核没加载到（@require 下载失败、哈希不符）时只报错，不连累其他功能；用到编辑器的地方会因 MK 为空失败
const initVendorJs = `// ── vendor: Milkdown (MIT)，${useRequire ? `由脚本头 @require 加载（${vendorName}）` : '拼在本文件最前面'} ──
let MK = null;
function initVendor() {
  if (MK) return;
  try { MK = IWE_MILKDOWN(); } catch (e) { console.error('[Iwara Enhanced] 编辑器内核没有加载（@require 失败？）/ Milkdown failed to load', e); }
}`;
const out = `${header}\n\n${useRequire ? '' : vendorJs + '\n'}(function () {\n'use strict';\nif (window.__iweLoaded) { console.warn('[Iwara Enhanced] 已经有一份在运行（同时装了油猴脚本和扩展？），这一份不再启动 / another copy is already running (userscript and extension both installed?), this one stays off'); return; }\nwindow.__iweLoaded = true;\n\n${initVendorJs}\n\n${parts.join('\n\n')}\n})();\n`;
// 产物里不许有超长行：油猴编辑器打开脚本时要排版每一行，几万字符的一行会把浏览器卡死。头部 @icon 的 data URI 除外
const MAX_LINE = 3000;
for (const [name, text] of [['主脚本', out], [vendorName, vendorJs]]) {
  const longLines = text.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => l.length > MAX_LINE && !l.startsWith('// @icon'));
  if (longLines.length) throw new Error(`${name}里有 ${longLines.length} 行超过 ${MAX_LINE} 字符（会卡死油猴编辑器），例如第 ${longLines[0][0]} 行 ${longLines[0][1].length} 字符：${longLines[0][1].slice(0, 80)}`);
}
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
if (!process.env.IWE_ONLY) {
  // 只留这一次的内核文件；build-extension.mjs 和开发壳脚本按 vendor-milkdown.json 找它
  for (const f of fs.readdirSync(path.join(root, 'dist'))) if (/^vendor-milkdown\.[0-9a-f]+\.js$/.test(f) && f !== vendorName) fs.rmSync(path.join(root, 'dist', f));
  fs.writeFileSync(path.join(root, 'dist', vendorName), vendorJs);
  fs.writeFileSync(path.join(root, 'dist', 'vendor-milkdown.js'), vendorJs); // 固定文件名的副本，给开发壳脚本 @require（dev-loader.mjs）
  fs.writeFileSync(path.join(root, 'dist', 'vendor-milkdown.json'), `${JSON.stringify({ file: vendorName, sha256: vendorSha, required: useRequire }, null, 2)}\n`);
}
const target = path.join(root, 'dist', process.env.IWE_ONLY ? `dev-${process.env.IWE_ONLY.split(',')[0].replace(/\.js$/, '')}.user.js` : 'iwara-enhanced.user.js');
fs.writeFileSync(target, out);
// 开发壳脚本只 @require 这一个固定文件：内核 + 主脚本拼好（去掉脚本头）。以后依赖怎么变，壳都不用重装
// 开发包自带本机的标签词库（仓库里 tool/data/iwara_tags/ 那份）：还没推送的词库改动（比如分组字段）在开发版里直接看得到。
// 只进 dev-bundle.js，正式脚本照常从线上取。一个标签一行，不出超长行
const devDictFile = path.join(root, '..', '..', 'tool', 'data', 'iwara_tags', 'iwara_tags.min.json');
let devDict = '';
if (fs.existsSync(devDictFile)) {
  const j = JSON.parse(fs.readFileSync(devDictFile, 'utf8'));
  const rows = Object.entries(j.tags).map(([id, e]) => `${JSON.stringify(id)}:${JSON.stringify(e)}`).join(',\n');
  devDict = `var IWE_DEV_DICT = { rev: ${JSON.stringify(String(j.rev || ''))}, tags: {\n${rows}\n} };\n`;
}
if (!process.env.IWE_ONLY) fs.writeFileSync(path.join(root, 'dist', 'dev-bundle.js'), `${vendorJs}\n${devDict}${out.slice(header.length)}`);
console.log(`${path.relative(process.cwd(), target)}  ${(out.length / 1024).toFixed(1)} KB${useRequire ? `  + @require ${vendorName}  ${(vendorJs.length / 1024).toFixed(1)} KB` : '（编辑器内核已拼在里面）'}`);

// 站点页面上我们建的元素，别用和站点 CSS 同名的类（详见 tool/check-site-classes.mjs）。产物照常写出，只报错、返回非 0
const { checkSiteClasses } = await import('./tool/check-site-classes.mjs');
const clash = checkSiteClasses(root);
if (clash.length) {
  console.error(`\n⚠ 这些类名和站点 CSS 同名，站点的样式会套到我们的元素上（改成 iwe- 开头的名字）：\n  ${clash.join('\n  ')}\n`);
  process.exitCode = 1;
}

// 原生 append / replaceChildren 等会把 null 当文字插进页面（详见 tool/check-dom-null.mjs）
const { checkDomNull } = await import('./tool/check-dom-null.mjs');
const nulls = await checkDomNull(root);
if (nulls.length) {
  console.error(`\n⚠ 这些插入调用的参数可能是空值，页面上会多出 "null" / "false" 字样（改用 add(el, [...]) 或先 filter(Boolean)）：\n  ${nulls.join('\n  ')}\n`);
  process.exitCode = 1;
}

// 站点页面上 ui.layer 可能不存在，toast() / menu() 这类函数会自己抛异常、什么都不显示（详见 tool/check-site-toast.mjs）
const { checkSiteToast } = await import('./tool/check-site-toast.mjs');
const toasts = checkSiteToast(root);
if (toasts.length) {
  console.error(`\n⚠ 站点增强里调了挂在 ui.layer 上的界面函数（站点页面上没有这一层，会抛异常且什么都不显示；状态放在按钮上，菜单自己挂到 body 上）：\n  ${toasts.join('\n  ')}\n`);
  process.exitCode = 1;
}

// 「是否已登录」只看 api.signedIn()：本地有刷新令牌不等于登录了（过期的令牌站点不删；详见 tool/check-login-state.mjs）
const { checkLoginState } = await import('./tool/check-login-state.mjs');
const tokenReads = checkLoginState(root);
if (tokenReads.length) {
  console.error(`\n⚠ 这些地方自己读了 localStorage.token 当登录判断（过期的令牌站点不会删；改用 api.signedIn()，读公开数据用 api.call(..., { auth: 'auto' })）：\n  ${tokenReads.join('\n  ')}\n`);
  process.exitCode = 1;
}

// 界面文案三种语言（中文 / English / 日本語）齐不齐、有没有写死的中日文（详见 tool/check-i18n.mjs）
const { checkI18n } = await import('./tool/check-i18n.mjs');
const i18n = await checkI18n(root);
if (i18n.length) {
  console.error(`\n⚠ 国际化检查（文案放进 STR / defineStrings(zh, en, ja)，用 t(key) 取）：\n  ${i18n.join('\n  ')}\n`);
  process.exitCode = 1;
}
