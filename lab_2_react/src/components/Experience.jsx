const jobs = [
  {
    role: 'Навчальний проєкт',
    company: 'CV на React + Vite',
    period: '2026',
    points: [
      'Компонентна архітектура, JSX, props і хуки useState / useEffect.',
      'Стилізація Tailwind CSS, адаптивна верстка та темна тема.',
      'Запити до REST API через fetch, форма з валідацією.',
    ],
  },
  {
    role: 'Навчальний проєкт',
    company: 'Node.js + Express сервер',
    period: '2026',
    points: [
      'Роздача статичного сайту та маршрут POST /api/contact.',
      'Серверна валідація даних і збереження у JSON Lines.',
      'Перевірка доступу з іншого пристрою в локальній мережі.',
    ],
  },
  {
    role: 'Лабораторні роботи',
    company: 'Вебпрограмування',
    period: '2026',
    points: [
      'HTML5, CSS3 (Grid / Flexbox), семантика й адаптивність.',
      'JavaScript: localStorage, fetch, події, робота з датою.',
      'Git, Chrome DevTools, підготовка до деплою на Vercel.',
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-4 py-8">
      <h2 className="mb-5 flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-white">
        <span className="h-6 w-1.5 rounded-full bg-blue-600" />
        Досвід та проєкти
      </h2>

      <div className="grid gap-4">
        {jobs.map((job) => (
          <article
            key={job.role + job.company}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {job.role}
                <span className="text-slate-400"> · </span>
                <span className="text-blue-600 dark:text-blue-400">{job.company}</span>
              </h3>
              <span className="text-sm text-slate-500 dark:text-slate-400">{job.period}</span>
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
