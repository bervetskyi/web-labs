/* ============================================================
   Лабораторна робота №6 — клієнтський скрипт
   Форма надсилає JSON на власний сервер: POST /api/contact
   ============================================================ */

const form = document.getElementById('contact-form');
const statusBox = document.getElementById('form-status');
const submitBtn = form.querySelector('button[type="submit"]');
const themeToggle = document.getElementById('theme-toggle');

/* ---------- Тема (з localStorage або за часом) ---------- */
function preferredTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  const hour = new Date().getHours();
  return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
}

let theme = preferredTheme();
applyTheme(theme);

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
});

/* ---------- Останній візит ---------- */
const visitInfo = document.getElementById('visit-info');
const lastVisit = localStorage.getItem('lastVisit');

if (lastVisit) {
  visitInfo.textContent = `Попередній візит: ${new Date(lastVisit).toLocaleString('uk-UA')}.`;
} else {
  visitInfo.textContent = 'Це ваш перший візит — дату збережено в localStorage.';
}
localStorage.setItem('lastVisit', new Date().toISOString());

/* ---------- Допоміжні функції ---------- */
function setStatus(text, type) {
  statusBox.textContent = text;
  statusBox.className = `form-status ${type || ''}`;
}

function isEmailValid(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

/* ---------- Відправка форми на власний сервер ---------- */
form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());
  const name = (data.name || '').trim();
  const email = (data.email || '').trim();
  const subject = (data.subject || '').trim();
  const message = (data.message || '').trim();
  const phone = (data.phone || '').trim();

  // Клієнтська валідація (сервер все одно перевірить повторно).
  if (!name || !email || !subject || !message) {
    setStatus("Заповніть, будь ласка, усі обов'язкові поля.", 'error');
    return;
  }
  if (!isEmailValid(email)) {
    setStatus('Вкажіть коректну email-адресу.', 'error');
    return;
  }
  if (phone && !/^[+0-9()\-\s]+$/.test(phone)) {
    setStatus('Телефон може містити лише +, цифри, пробіли, дужки та дефіс.', 'error');
    return;
  }

  submitBtn.disabled = true;
  setStatus('Надсилаю…', '');

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message, phone }),
    });

    const result = await response.json().catch(() => ({}));

    if (response.status === 201 && result.ok) {
      setStatus(result.message || 'Звернення збережено.', 'success');
      form.reset();
    } else {
      setStatus(result.error || `Помилка: ${response.status}`, 'error');
    }
  } catch (error) {
    console.error(error);
    setStatus('Сервер недоступний. Перевірте, чи запущено npm start.', 'error');
  } finally {
    submitBtn.disabled = false;
  }
});
