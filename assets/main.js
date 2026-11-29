const root = document.documentElement;

const getStoredMode = () => {
    try {
        const mode = localStorage.getItem("color-mode");
        return mode === "dark" || mode === "light" ? mode : null;
    } catch {
        return null;
    }
};

/* The theme-color tags key off the OS preference, so they need syncing to the toggle. */
const syncTheme = (mode) => {
    root.setAttribute("color-mode", mode);
    const surface = getComputedStyle(root).getPropertyValue("--surface1").trim();
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
        meta.setAttribute("content", surface);
    }
};

const toggle = document.querySelector("#toggleMode");
const mq = matchMedia("(prefers-color-scheme: dark)");
const initial = getStoredMode() ?? (mq.matches ? "dark" : "light");

syncTheme(initial);
if (toggle) {
    toggle.checked = initial === "dark";
    toggle.addEventListener("change", (e) => {
        const mode = e.target.checked ? "dark" : "light";
        syncTheme(mode);
        try {
            localStorage.setItem("color-mode", mode);
        } catch { /* storage unavailable (private mode, blocked cookies) */ }
    });
}

mq.addEventListener("change", (e) => {
    if (!getStoredMode()) {
        const mode = e.matches ? "dark" : "light";
        syncTheme(mode);
        if (toggle) toggle.checked = e.matches;
    }
});

// Reveals the theme toggle, which is hidden by default for no-script visitors.
root.classList.add("js");
