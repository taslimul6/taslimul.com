/**
 * Inline script for <head>: applies the saved theme (or the OS preference) before the
 * page paints, so dark-mode visitors never see a white flash. Kept tiny on purpose.
 *
 * It lives here (not in ThemeToggle.tsx) because that file is "use client", and a server
 * component like app/layout.tsx can't import plain values from client files.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})()`;
