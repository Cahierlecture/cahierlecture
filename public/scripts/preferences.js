// Préférences utilisateur : mode sombre, mode quiet, taille de texte
// Stockées dans localStorage, appliquées au chargement.
(function () {
  try {
    var prefs = JSON.parse(localStorage.getItem('cahier-prefs') || '{}');

    // Mode sombre
    if (prefs.dark) {
      document.documentElement.classList.add('dark-mode');
    }

    // Mode quiet (sans décorations)
    if (prefs.quiet) {
      document.documentElement.classList.add('quiet-mode');
    }

    // Taille de texte
    if (prefs.textSize) {
      document.documentElement.style.fontSize = prefs.textSize;
    }
  } catch (e) {
    // localStorage indisponible — on continue sans préférences
  }

  // Gestionnaires de boutons (attachés au DOMContentLoaded)
  document.addEventListener('DOMContentLoaded', function () {
    function savePrefs() {
      try {
        var prefs = {
          dark: document.documentElement.classList.contains('dark-mode'),
          quiet: document.documentElement.classList.contains('quiet-mode'),
          textSize: document.documentElement.style.fontSize || '',
        };
        localStorage.setItem('cahier-prefs', JSON.stringify(prefs));
      } catch (e) {}
    }

    // Bouton mode sombre
    var btnDark = document.getElementById('btnToggleDark');
    if (btnDark) {
      btnDark.addEventListener('click', function () {
        document.documentElement.classList.toggle('dark-mode');
        var isDark = document.documentElement.classList.contains('dark-mode');
        btnDark.setAttribute('aria-pressed', String(isDark));
        var icon = document.getElementById('darkModeIcon');
        if (icon) icon.textContent = isDark ? '☀️' : '🌙';
        savePrefs();
      });
    }

    // Bouton mode quiet
    var btnQuiet = document.getElementById('btnToggleQuiet');
    if (btnQuiet) {
      btnQuiet.addEventListener('click', function () {
        document.documentElement.classList.toggle('quiet-mode');
        var isQuiet = document.documentElement.classList.contains('quiet-mode');
        btnQuiet.setAttribute('aria-pressed', String(isQuiet));
        savePrefs();
      });
    }

    // Taille de texte
    var currentSize = 100;
    var btnSmaller = document.getElementById('btnTextSmaller');
    var btnLarger = document.getElementById('btnTextLarger');

    function applySize() {
      document.documentElement.style.fontSize = currentSize + '%';
      savePrefs();
    }

    if (btnSmaller) {
      btnSmaller.addEventListener('click', function () {
        currentSize = Math.max(80, currentSize - 10);
        applySize();
      });
    }
    if (btnLarger) {
      btnLarger.addEventListener('click', function () {
        currentSize = Math.min(130, currentSize + 10);
        applySize();
      });
    }

    // Restaurer la taille sauvée
    try {
      var saved = JSON.parse(localStorage.getItem('cahier-prefs') || '{}');
      if (saved.textSize) {
        currentSize = parseInt(saved.textSize, 10) || 100;
        document.documentElement.style.fontSize = currentSize + '%';
      }
    } catch (e) {}
  });
})();
