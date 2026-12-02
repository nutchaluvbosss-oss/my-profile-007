const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const registerForm = document.getElementById('registerForm');
const registerStatus = document.getElementById('registerStatus');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeToggleBtn.setAttribute('aria-label', isDark ? 'สลับเป็นโหมดสว่าง' : 'สลับเป็นโหมดมืด');
  themeToggleBtn.setAttribute('title', isDark ? 'สลับเป็นโหมดสว่าง' : 'สลับเป็นโหมดมืด');
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('nutcha-portfolio-theme');
} catch (error) {
  savedTheme = null;
}

const initialTheme = savedTheme || (
  window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
);
applyTheme(initialTheme);

themeToggleBtn.addEventListener('click', () => {
  const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'light'
    : 'dark';
  applyTheme(nextTheme);
  try {
    localStorage.setItem('nutcha-portfolio-theme', nextTheme);
  } catch (error) {
    // Keep the selected theme for this page even when storage is unavailable.
  }
});

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  registerStatus.textContent =
    'ตรวจสอบข้อมูลครบถ้วนแล้ว แต่ยังไม่ได้ส่งหรือบันทึกข้อมูล เนื่องจากเว็บไซต์ยังไม่มีระบบหลังบ้าน';
});

registerForm.addEventListener('reset', () => {
  registerStatus.textContent = '';
});
