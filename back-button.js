/* Back button */
(function () {
  const header = document.querySelector('header.top'), main = document.querySelector('main');
  const button = (id, html, label) => {
    const b = document.createElement('button');
    b.type = 'button'; b.id = id; b.className = 'tool'; b.innerHTML = html; b.setAttribute('aria-label', label);
    return b;
  };

  /* ---------- back ---------- */
  const back = button('backBtn', '← <span class="word">Back</span>', 'Go to the previous page');
  header.querySelector('.brand').after(back);
  const openView = () => document.querySelector('.view.on').id;
  const trail = [openView()];
  let goingBack = false;
  const refresh = () => { back.hidden = trail.length < 2; };
  new MutationObserver(() => {
    const id = openView();
    if (goingBack || id === trail[trail.length - 1]) return;
    trail.push(id); refresh();
    try { history.pushState({ depth: trail.length }, ''); } catch (e) { }
  }).observe(main, { subtree: true, attributes: true, attributeFilter: ['class'] });
  function stepBack() {
    if (trail.length < 2) return;
    trail.pop(); goingBack = true;
    window.bodviyaGo(trail[trail.length - 1]);
    setTimeout(() => { goingBack = false; }, 0);
    refresh();
  }
  /* the browser's own back button does the same thing */
  addEventListener('popstate', stepBack);
  back.onclick = () => { if (history.state && history.state.depth) history.back(); else stepBack(); };
  refresh();

})();
