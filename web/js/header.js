// Wires the header appearance menu to the theme manager in js/theme.js.
document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll("[data-theme-choice]");

    function markActive() {
        const current = window.fireflyTheme.get();
        buttons.forEach((btn) => {
            const active = btn.dataset.themeChoice === current;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
    }

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            window.fireflyTheme.set(btn.dataset.themeChoice);
            markActive();
        });
    });

    markActive();
});
