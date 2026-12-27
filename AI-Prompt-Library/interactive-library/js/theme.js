// Runs before the first paint, so that the page does not flash in the wrong theme.
try { var m = JSON.parse(localStorage.getItem('gr-studio')); } catch (e) { /* storage blocked */ }
document.documentElement.dataset.theme = (m && m.theme) || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
