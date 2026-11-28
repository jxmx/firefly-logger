/*
 * Firefly Logger appearance manager (Packet Warriors "Carbon & Signal").
 *
 * Load synchronously in <head> BEFORE any stylesheet so the page never
 * flashes the wrong theme. Keeps data-bs-theme (Bootstrap), data-pw-theme
 * (Packet Warriors tokens) and the legacy data-theme attribute in sync.
 *
 * Preference is stored in localStorage under the existing "theme" key so
 * settings saved by earlier versions keep working. Values: light|dark|auto.
 */
(() => {
    const KEY = "theme";
    const MODES = ["light", "dark", "auto"];
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    let preference = "auto";
    try { preference = localStorage.getItem(KEY) || "auto"; } catch (e) {}
    if (!MODES.includes(preference)) preference = "auto";

    function apply() {
        const mode = preference === "auto" ? (media.matches ? "dark" : "light") : preference;
        root.dataset.pwTheme = mode;
        root.dataset.bsTheme = mode;
        root.dataset.theme = mode;
        root.dataset.themePreference = preference;
    }

    window.fireflyTheme = {
        get: () => preference,
        set: (mode) => {
            if (!MODES.includes(mode)) return;
            preference = mode;
            try { localStorage.setItem(KEY, mode); } catch (e) {}
            apply();
            document.dispatchEvent(new CustomEvent("firefly-theme-change", { detail: mode }));
        },
    };

    media.addEventListener("change", apply);

    // Follow changes made in another tab or in the parent page of an iframe.
    window.addEventListener("storage", (e) => {
        if (e.key === KEY && MODES.includes(e.newValue)) {
            preference = e.newValue;
            apply();
        }
    });

    apply();
})();
