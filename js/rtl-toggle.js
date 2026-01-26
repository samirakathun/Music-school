// rtl-toggle.js
document.addEventListener('DOMContentLoaded', () => {
  const rtlToggle = document.getElementById('rtlToggle');
  if (!rtlToggle) return; // Avoid null errors

  rtlToggle.addEventListener('click', () => {
    const html = document.documentElement;
    const currentDir = html.getAttribute('dir') || 'ltr';
    const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';
    html.setAttribute('dir', newDir);
    localStorage.setItem('direction', newDir);
  });

  // Restore saved direction
  const savedDir = localStorage.getItem('direction');
  if (savedDir) document.documentElement.setAttribute('dir', savedDir);
});
