export const WORKSPACE_TAB_KEYS = ['library', 'carnet', 'avis', 'sagas', 'editors', 'stats'] as const;
export type WorkspaceTabKey = (typeof WORKSPACE_TAB_KEYS)[number];

/** Anciens identifiants legacy acceptés en alias (ex. data-hometab="reviews"). */
const HASH_ALIASES: Readonly<Record<string, WorkspaceTabKey>> = {
  reviews: 'avis',
};

/** Traduit un hash (#library, #carnet, #sagas, #editors, #stats, #avis…) en clé d'onglet. */
export function workspaceTabKeyFromHash(hash: string): WorkspaceTabKey | undefined {
  const raw = hash.replace(/^#/, '').trim().toLowerCase();
  if (!raw) return undefined;
  const key = HASH_ALIASES[raw] ?? raw;
  return (WORKSPACE_TAB_KEYS as readonly string[]).includes(key) ? (key as WorkspaceTabKey) : undefined;
}

/**
 * Onglets de l'espace de lecture. Sans JavaScript, tous les panneaux restent
 * lisibles (aucun attribut hidden côté serveur) ; avec JavaScript, seul
 * l'onglet actif est affiché et les hash sont synchronisés.
 */
export function initReadingWorkspaces(): void {
  document.querySelectorAll<HTMLElement>('[data-reading-workspace]').forEach((root) => {
    if (root.dataset.workspaceInitialized === 'true') return;
    root.dataset.workspaceInitialized = 'true';
    const tablist = root.querySelector<HTMLElement>('[data-workspace-tabs]');
    const tabs = [...root.querySelectorAll<HTMLAnchorElement>('[data-workspace-tab]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[data-workspace-panel]')];
    if (!tablist || tabs.length === 0 || panels.length === 0) return;

    const panelFor = (tab: HTMLAnchorElement): HTMLElement | undefined =>
      panels.find((panel) => panel.dataset.workspacePanel === tab.dataset.workspaceTab);

    tablist.setAttribute('role', 'tablist');
    for (const tab of tabs) {
      const panel = panelFor(tab);
      if (!panel) continue;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
    }

    const tabForLocationHash = (): HTMLAnchorElement | undefined => {
      const panelTab = tabs.find((tab) => `#${panelFor(tab)?.id ?? ''}` === window.location.hash);
      if (panelTab) return panelTab;
      const key = workspaceTabKeyFromHash(window.location.hash);
      return tabs.find((tab) => tab.dataset.workspaceTab === key);
    };

    const activate = (selected: HTMLAnchorElement, focus = false, updateHash = true) => {
      for (const tab of tabs) {
        const active = tab === selected;
        const panel = panelFor(tab);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        tab.classList.toggle('active', active);
        if (panel) panel.hidden = !active;
      }
      root.dataset.workspaceEnhanced = 'true';
      if (focus) selected.focus();
      if (updateHash) {
        const hash = `#${panelFor(selected)?.id ?? selected.dataset.workspaceTab}`;
        if (window.location.hash !== hash) {
          window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
        }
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

    const initial = tabForLocationHash() ?? tabs[0];
    activate(initial, false, false);
    window.addEventListener('hashchange', () => {
      const target = tabForLocationHash();
      if (target) activate(target, false, false);
    });
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initReadingWorkspaces, { once: true });
  else initReadingWorkspaces();
}
