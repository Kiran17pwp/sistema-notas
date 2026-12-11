(() => {
  const STORAGE_KEY = "sistema-notas-theme";
  const DEFAULT_THEME = "claro-institucional";
  const THEMES = ["claro-institucional", "claro-moderno", "oscuro"];

  const normalize = (t) => (THEMES.includes(t) ? t : DEFAULT_THEME);

  const apply = (theme) => {
    const t = normalize(theme);
    document.documentElement.setAttribute("data-theme", t);
    const select = document.getElementById("themeSelect");
    if (select && select.value !== t) select.value = t;
    const status = document.getElementById("themeStatus");
    if (status) {
      const labels = {
        "claro-institucional": "Claro institucional",
        "claro-moderno": "Claro moderno",
        "oscuro": "Oscuro",
      };
      status.textContent = "Tema actual: " + (labels[t] || t);
    }
    return t;
  };

  const getSaved = () => {
    try {
      return normalize(localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME);
    } catch {
      return DEFAULT_THEME;
    }
  };

  const save = (theme) => {
    const t = normalize(theme);
    try {
      localStorage.setItem(STORAGE_KEY, t);
    } catch {
      /* ignore */
    }
    return t;
  };

  // Apply early
  apply(getSaved());

  window.SistemaNotasTheme = { apply, getSaved, save, THEMES };

  document.addEventListener("DOMContentLoaded", () => {
    apply(getSaved());
    const select = document.getElementById("themeSelect");
    if (select) {
      select.addEventListener("change", (e) => {
        apply(save(e.target.value));
      });
    }
  });
})();
