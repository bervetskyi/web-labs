import { useEffect, useState } from 'react';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/your-form-id';

const EMPTY = { name: '', email: '', subject: '', message: '', phone: '' };

function ContactForm({ open, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Заповніть, будь ласка, усі обов’язкові поля.' });
      return;
    }

    setSending(true);
    try {
      if (FORMSPREE_ENDPOINT.includes('your-form-id')) {
        // Демонстраційний режим: реальний endpoint Formspree не налаштований.
        await new Promise((resolve) => setTimeout(resolve, 600));
      } else {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!response.ok) throw new Error('Formspree error');
      }
      setStatus({ type: 'success', text: 'Дякую! Повідомлення надіслано.' });
      setForm(EMPTY);
    } catch (error) {
      setStatus({ type: 'error', text: 'Не вдалося надіслати. Спробуйте пізніше.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Зворотний зв’язок</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Напишіть мені — я відповім протягом дня.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити"
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Ім’я *
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Ваше ім’я"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-blue-900"
              />
            </label>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Email *
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-blue-900"
              />
            </label>
          </div>

          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Телефон
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+380 (67) 123-45-67"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-blue-900"
            />
          </label>

          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Тема *
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
              placeholder="Пропозиція / питання"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-blue-900"
            />
          </label>

          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Повідомлення *
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="4"
              placeholder="Ваше повідомлення…"
              className="mt-1 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-blue-900"
            />
          </label>

          {status.text && (
            <p
              className={`rounded-lg px-3 py-2 text-sm ${
                status.type === 'success'
                  ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                  : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300'
              }`}
            >
              {status.text}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="mt-1 rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? 'Надсилаю…' : 'Надіслати'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
