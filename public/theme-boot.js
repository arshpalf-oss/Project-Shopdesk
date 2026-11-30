const theme = localStorage.getItem('shopdesk-appearance');
if (theme) {
  try {
    const data = JSON.parse(theme);
    if (data.theme) document.documentElement.setAttribute('data-theme', data.theme);
    if (data.accent) document.documentElement.setAttribute('data-accent', data.accent);
    if (data.density) document.documentElement.setAttribute('data-density', data.density);
    if (data.motion) document.documentElement.setAttribute('data-motion', data.motion);
    
    // sync meta theme-color
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.content = data.theme === 'light' ? '#f4f6fc' : '#060a14';
    }
  } catch(e) {}
} else {
  // system default check
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    document.documentElement.setAttribute('data-theme', 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = '#f4f6fc';
  }
}
