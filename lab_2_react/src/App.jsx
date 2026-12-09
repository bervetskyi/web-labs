import { useEffect, useState } from 'react';
import Header from './components/Header';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';
import ThemeToggle from './components/ThemeToggle';

function getInitialTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;

  const hour = new Date().getHours();
  return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Через 60 секунд після відкриття сторінки показуємо модальне вікно.
  useEffect(() => {
    const timer = setTimeout(() => setContactOpen(true), 60000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header onContactClick={() => setContactOpen(true)} />

      <main className="mx-auto max-w-5xl px-4 pt-10">
        <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-8 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-400/20 blur-2xl" />
          <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-indigo-400/20 blur-2xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-xl">
              <p className="mb-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                Відкритий до пропозицій
              </p>
              <h2 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl dark:text-white">
                Створюю швидкі та зручні вебінтерфейси
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">
                Студент НУЛП (КБ ЗІ, група КБ-301), захоплююся фронтенд-розробкою:
                React, сучасний CSS та чистий семантичний HTML. Люблю, коли інтерфейс
                не лише гарний, а й доступний і швидкий.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700 active:scale-95"
                >
                  Зв’язатися зі мною
                </button>
                <a
                  href="#experience"
                  className="rounded-xl border border-slate-300 px-5 py-2.5 font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-300"
                >
                  Дивитися досвід
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
            </div>
          </div>

          <dl className="relative mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-slate-700">
            {[
              { value: '6+', label: 'завершених лаб' },
              { value: '3', label: 'роки з HTML/CSS' },
              { value: '100%', label: 'адаптивність' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">{stat.value}</dt>
                <dd className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Experience />
        <Education />
        <Skills />
        <Reviews />
      </main>

      <Footer />
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
