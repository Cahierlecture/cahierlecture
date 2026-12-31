export function initEditorialTabs(): void {
  for (const root of document.querySelectorAll<HTMLElement>('[data-editorial-root]')) {
    const tablist = root.querySelector<HTMLElement>('[data-editorial-tabs]');
    const tabs = [...root.querySelectorAll<HTMLAnchorElement>('[data-editorial-tab]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[data-editorial-panel]')];
    if (!tablist || tabs.length === 0 || panels.length === 0) continue;

    tablist.setAttribute('role', 'tablist');
    for (const tab of tabs) {
      const panel = panels.find((candidate) => candidate.id === tab.hash.slice(1));
      if (!panel) continue;
      tab.id = `tab-${panel.id}`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
    }

    const activate = (selected: HTMLAnchorElement, focus = false, updateHash = true) => {
      for (const tab of tabs) {
        const active = tab === selected;
        const panel = panels.find((candidate) => candidate.id === tab.hash.slice(1));
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        tab.classList.toggle('active', active);
        if (panel) panel.hidden = !active;
      }
      if (focus) selected.focus();
      if (updateHash && window.location.hash !== selected.hash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${selected.hash}`);
      }
    };

    for (const [index, tab] of tabs.entries()) {
      tab.addEventListener('click', (event) => {
        event.preventDefault();
        activate(tab);
      });
      tab.addEventListener('keydown', (event) => {
        let target: HTMLAnchorElement | undefined;
        if (event.key === 'ArrowRight') target = tabs[(index + 1) % tabs.length];
        if (event.key === 'ArrowLeft') target = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === 'Home') target = tabs[0];
        if (event.key === 'End') target = tabs[tabs.length - 1];
        if (!target) return;
        event.preventDefault();
        activate(target, true);
      });
    }

    const initial = tabs.find((tab) => tab.hash === window.location.hash) ?? tabs[0];
    activate(initial, false, false);
    root.dataset.editorialEnhanced = 'true';
    window.addEventListener('hashchange', () => {
      const target = tabs.find((tab) => tab.hash === window.location.hash);
      if (target) activate(target, false, false);
    });
  }
}
