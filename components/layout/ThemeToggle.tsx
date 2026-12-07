"use client";

/**
 * Light / dark switch. The icon is chosen with CSS (`dark:` classes), not React state,
 * so the server HTML and the browser always agree and there is no hydration mismatch.
 */
export function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      /* private mode: the toggle still works for this visit */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="flex h-9 w-9 items-center justify-center border border-rule font-mono text-sm transition-colors hover:border-ink hover:bg-ink hover:text-paper"
    >
      <span className="dark:hidden" aria-hidden="true">
        ☾
      </span>
      <span className="hidden dark:inline" aria-hidden="true">
        ☀
      </span>
    </button>
  );
}
