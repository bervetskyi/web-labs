/**
 * Лабораторна робота №6 — Node.js + Express
 * Варіант 1: Express, необов'язкове поле phone.
 *
 * Сервер:
 *  - роздає статичні файли з public/;
 *  - приймає POST /api/contact (JSON, до 10 КБ);
 *  - валідує дані на сервері;
 *  - дописує звернення у data/feedback.jsonl (JSON Lines, UTF-8).
 */

const express = require('express');
const path = require('node:path');
const { mkdir, appendFile } = require('node:fs/promises');
const { randomUUID } = require('node:crypto');

const app = express();

const HOST = '0.0.0.0';
const PORT = 3000;

const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.jsonl');

const LIMITS = {
  name: 80,
  email: 120,
  subject: 120,
  message: 2000,
  phone: 30,
};

// Дозволені символи для phone: +, цифри, пробіли, дужки та дефіс.
const PHONE_PATTERN = /^[+0-9()\-\s]*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

app.disable('x-powered-by');

// JSON-тіло запиту, обмежене ~10 КБ.
app.use(express.json({ limit: '10kb' }));

// Роздача статичного сайту. data/ лежить ПОЗА public/, тому недоступна.
app.use(express.static(PUBLIC_DIR));

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function fail(res, error) {
  return res.status(400).json({ ok: false, error });
}

app.post('/api/contact', async (req, res) => {
  const body = req.body;

  // 1. Тіло має бути JSON-об'єктом.
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return fail(res, 'Request body must be a JSON object.');
  }

  const { name, email, subject, message, phone } = body;

  // 2. Обов'язкові поля мають бути непорожніми рядками.
  if (!isNonEmptyString(name)) return fail(res, 'Name is required.');
  if (!isNonEmptyString(email)) return fail(res, 'Email is required.');
  if (!isNonEmptyString(subject)) return fail(res, 'Subject is required.');
  if (!isNonEmptyString(message)) return fail(res, 'Message is required.');

  // 3. Обмеження довжини.
  if (name.trim().length > LIMITS.name) return fail(res, 'Name is too long.');
  if (email.trim().length > LIMITS.email) return fail(res, 'Email is too long.');
  if (subject.trim().length > LIMITS.subject) return fail(res, 'Subject is too long.');
  if (message.trim().length > LIMITS.message) return fail(res, 'Message is too long.');

  // 4. Базовий формат email.
  if (!EMAIL_PATTERN.test(email.trim())) {
    return fail(res, 'A valid email address is required.');
  }

  // 5. Необов'язкове поле phone (варіант 1).
  let normalizedPhone = '';
  if (phone !== undefined && phone !== null && phone !== '') {
    if (typeof phone !== 'string') return fail(res, 'Phone must be a string.');
    normalizedPhone = phone.trim();
    if (normalizedPhone.length > LIMITS.phone) return fail(res, 'Phone is too long.');
    if (!PHONE_PATTERN.test(normalizedPhone)) {
      return fail(res, 'Phone may contain only +, digits, spaces, parentheses and dashes.');
    }
  }

  // 6. Сервер сам створює id та createdAt — не довіряємо клієнту.
  const record = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    phone: normalizedPhone,
  };

  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(FEEDBACK_FILE, JSON.stringify(record) + '\n', 'utf8');

    return res.status(201).json({
      ok: true,
      message: 'Feedback saved locally.',
      id: record.id,
    });
  } catch (error) {
    // Технічну помилку — у журнал сервера, клієнту — загальна відповідь.
    console.error('Failed to save feedback:', error);
    return res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
});

// Обробка помилок парсингу JSON / завеликого тіла.
app.use((err, req, res, next) => {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, error: 'Request body is too large (max 10 KB).' });
  }
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ ok: false, error: 'Invalid JSON.' });
  }
  console.error(err);
  return res.status(500).json({ ok: false, error: 'Internal server error.' });
});

// Усе інше — 404 (зокрема /data/feedback.jsonl).
app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Not found.' });
});

app.listen(PORT, HOST, () => {
  console.log(`Lab 6 server is running: http://localhost:${PORT}`);
  console.log(`Static directory: ${PUBLIC_DIR}`);
  console.log(`Feedback file:    ${FEEDBACK_FILE}`);
  console.log(`Local network:    http://<your-LAN-IP>:${PORT}`);
});
