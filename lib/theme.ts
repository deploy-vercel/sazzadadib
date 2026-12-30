// lib/theme.ts

/**
 * Runs before the first paint: applies the saved theme, or the system preference when
 * there is none, and flags that scripting is available. Rendered inline by the root layout.
 */
export const themeScript = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.theme=t;d.classList.add('js')})()`;
