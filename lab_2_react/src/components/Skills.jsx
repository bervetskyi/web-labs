const groups = [
  { title: 'Мови', items: ['HTML5', 'CSS3', 'JavaScript (ES2023)'] },
  { title: 'Фреймворки', items: ['React', 'Vite', 'Tailwind CSS', 'Node.js / Express'] },
  { title: 'Інструменти', items: ['Git', 'DevTools', 'VS Code', 'REST API'] },
];

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-4 py-8">
      <h2 className="mb-5 flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-white">
        <span className="h-6 w-1.5 rounded-full bg-emerald-500" />
        Навички
      </h2>

      <div className="grid gap-4 sm:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700 transition hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
