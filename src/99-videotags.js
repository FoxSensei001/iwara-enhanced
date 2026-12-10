// 视频 / 图库详情页的标签：站点是一排不分组的链接，这里换成统一标签组件的展示形态（tagKit.mountDisplay）——
// 按分组排、组名在上，作品和它的角色靠在一起；点标签 = 跳这个标签的列表（走站点原来那条链接）；「⋯」里有看视频 / 常用 / 复制原名。
// 站点原来的那排链接只是藏起来，不删：它是站点自己渲染、会复用的节点，换作品时还要往里写新标签，我们据此重画。
// 词库没有分组字段（旧词库）时不接管，保持站点原样。

(() => {
  let view = null, host = null, src = null, sig = '', watch = null;

  function drop() {
    if (watch) { watch.disconnect(); watch = null; }
    if (view) view.destroy();
    if (host) host.remove();
    if (src) src.classList.remove('iwe-vtags-src');
    view = host = src = null;
    sig = '';
  }
  const idOf = (a) => { try { return new URL(a.href, location.origin).searchParams.get('tags'); } catch { return null; } };

  site.register('detailTags', {
    match: (path) => /^\/(video|image)\//.test(path),
    css: '.iwe-vtags-src{display:none!important}',
    scan() {
      if (!tagDict.size || !tagDict.hasGroups) { drop(); return; }
      const ul = document.querySelector('.page-video__tags, .page-image__tags');
      if (!ul) { drop(); return; }
      const links = [...ul.querySelectorAll('a[href*="tags="]')];
      const ids = links.map(idOf).filter(Boolean);
      const next = ids.join(',');
      if (view && host.isConnected && src === ul && sig === next) {
        if (!ul.classList.contains('iwe-vtags-src')) ul.classList.add('iwe-vtags-src'); // 站点重写了它的 class
        return;
      }
      drop();
      if (!ids.length) return;
      src = ul;
      sig = next;
      host = h('div.iwe-vtags');
      ul.before(host);
      ul.classList.add('iwe-vtags-src');
      // 站点换作品时可能只改链接的 href 和文字、不增删节点：框架的观察器不看这两样，这里自己盯着
      watch = new MutationObserver(() => site.schedule());
      watch.observe(ul, { subtree: true, attributes: true, attributeFilter: ['href'], characterData: true });
      view = tagKit.mountDisplay(host, ids, {
        onJump: (id, ev) => {
          const a = [...ul.querySelectorAll('a[href*="tags="]')].find((x) => idOf(x) === id);
          if (!a) return;
          // 按着修饰键点：和原来的链接一样开新标签页
          if (ev && (ev.metaKey || ev.ctrlKey || ev.shiftKey)) { window.open(a.href, '_blank', 'noopener'); return; }
          a.click(); // 站点自己的路由链接：不整页刷新
        },
        actions: { pool: iweTagFilterKit.pool },
      });
    },
    leave: drop,
  });
})();
