const education = [
  {
    place: 'Національний університет «Львівська політехніка» (НУЛП)',
    degree: 'Бакалавр · КБ ЗІ',
    period: '2023 — 2027 · 4 курс',
    details: 'Спеціальність: кібербезпека та захист інформації. Група КБ-301.',
  },
  {
    place: 'Самоосвіта',
    degree: 'Онлайн-курси та документація',
    period: 'постійно',
    details: 'HTML, CSS, JavaScript, React, Node.js; курс з інтернет-безпеки на Prometheus.',
  },
];

function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-4 py-8">
      <h2 className="mb-5 flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-white">
        <span className="h-6 w-1.5 rounded-full bg-indigo-500" />
        Освіта
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {education.map((item) => (
          <article
            key={item.place}
            className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:from-slate-900 dark:to-slate-900/60"
          >
            <h3 className="font-semibold text-slate-900 dark:text-white">{item.place}</h3>
            <p className="mt-1 text-blue-600 dark:text-blue-400">{item.degree}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.period}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.details}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Education;
