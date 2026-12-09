/* ============================================================
   Лабораторна робота №4 — клієнтський JavaScript
   ============================================================ */

const REVIEWS_URL = 'https://jsonplaceholder.typicode.com/posts/1/comments';

/* ---------- 1. Привітання залежно від часу ---------- */
function getGreeting(hour = new Date().getHours()) {
  if (hour >= 5 && hour < 11) return 'Добрий ранок!';
  if (hour >= 11 && hour < 17) return 'Добрий день!';
  if (hour >= 17 && hour < 22) return 'Добрий вечір!';
  return 'Доброї ночі!';
}

document.getElementById('greeting').textContent = getGreeting();

/* ---------- 2. Тема: з localStorage або за часом доби ---------- */
const themeToggle = document.getElementById('theme-toggle');

function preferredTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;

  const hour = new Date().getHours();
  return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  localStorage.setItem('theme', theme);
}

let theme = preferredTheme();
applyTheme(theme);

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
});

/* ---------- 3. localStorage: останній візит ---------- */
const visitInfo = document.getElementById('visit-info');
const lastVisit = localStorage.getItem('lastVisit');

if (lastVisit) {
  const date = new Date(lastVisit);
  visitInfo.textContent = `Ваш попередній візит: ${date.toLocaleString('uk-UA')}.`;
} else {
  visitInfo.textContent = 'Вітаю вперше! Цю дату я запам\u2019ятаю в localStorage.';
}

localStorage.setItem('lastVisit', new Date().toISOString());

/* ---------- 4. Відгуки через fetch ---------- */
const reviewsBox = document.getElementById('reviews');
const reloadBtn = document.getElementById('reload-reviews');

async function loadReviews() {
  reviewsBox.innerHTML = '<p class="loading">Завантаження відгуків…</p>';

  try {
    const response = await fetch(REVIEWS_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const comments = await response.json();
    const firstThree = comments.slice(0, 3);

    reviewsBox.innerHTML = firstThree
      .map(
        (comment) => `
          <article class="review">
            <div class="review-head">
              <span class="avatar">${comment.name.charAt(0)}</span>
              <div>
                <strong>${comment.name}</strong>
                <small>${comment.email}</small>
              </div>
            </div>
            <p>${comment.body}</p>
          </article>`,
      )
      .join('');
  } catch (error) {
    console.error(error);
    reviewsBox.innerHTML = '<p class="error">Не вдалося завантажити відгуки. Спробуйте ще раз.</p>';
  }
}

reloadBtn.addEventListener('click', loadReviews);
loadReviews();

/* ---------- 5. Форма зворотного зв'язку ---------- */
const form = document.getElementById('contact-form');
const statusBox = document.getElementById('form-status');

function setStatus(text, type) {
  statusBox.textContent = text;
  statusBox.className = `form-status ${type || ''}`;
}

function isEmailValid(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // не перезавантажуємо сторінку

  const data = Object.fromEntries(new FormData(form).entries());
  const name = (data.name || '').trim();
  const email = (data.email || '').trim();
  const subject = (data.subject || '').trim();
  const message = (data.message || '').trim();

  if (!name || !email || !subject || !message) {
    setStatus('Заповніть, будь ласка, усі обов\u2019язкові поля.', 'error');
    return;
  }
  if (!isEmailValid(email)) {
    setStatus('Вкажіть коректну email-адресу.', 'error');
    return;
  }
  if (message.length > 2000) {
    setStatus('Повідомлення задовге (максимум 2000 символів).', 'error');
    return;
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  setStatus('Надсилаю…', '');

  try {
    const endpoint = form.getAttribute('action');

    if (endpoint.includes('your-form-id')) {
      // Демонстраційний режим без реального Formspree endpoint.
      await new Promise((resolve) => setTimeout(resolve, 700));
    } else {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
    }

    setStatus('Дякую! Ваше повідомлення надіслано.', 'success');
    form.reset();
  } catch (error) {
    console.error(error);
    setStatus('Помилка надсилання. Спробуйте пізніше.', 'error');
  } finally {
    submitBtn.disabled = false;
  }
});
