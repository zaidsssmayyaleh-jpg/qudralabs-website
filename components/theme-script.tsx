/**
 * Inline script that runs before paint to set the theme attribute,
 * avoiding the flash-of-wrong-theme on first load. Light is the
 * committed default; system preference is intentionally ignored so
 * first-time visitors always see the brand's day-mode treatment.
 */
export function ThemeScript() {
  const code = `
    try {
      var saved = localStorage.getItem('theme');
      var theme = saved || 'light';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  `;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
