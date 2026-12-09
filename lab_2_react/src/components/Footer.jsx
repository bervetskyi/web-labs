import { useEffect, useState } from 'react';

function Footer() {
  const [device, setDevice] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('deviceInfo')) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
    };
    const saved = JSON.stringify(info);
    localStorage.setItem('deviceInfo', saved);
    setDevice(info);
  }, []);

  return (
    <footer className="mt-12 border-t border-slate-200 bg-white/70 px-4 py-8 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 text-sm text-slate-500 dark:text-slate-400">
        <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
          <p>© {new Date().getFullYear()} Бервецький Андрій. Усі права захищені.</p>
          <div className="flex gap-4">
            <a className="transition hover:text-blue-600 dark:hover:text-blue-400" href="mailto:bervetskyi@gmail.com">
              Email
            </a>
            <a className="transition hover:text-blue-600 dark:hover:text-blue-400" href="https://github.com/bervetskyi" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        {device && (
          <div className="rounded-lg bg-slate-100 px-3 py-2 text-xs leading-relaxed dark:bg-slate-800/60">
            <span className="font-semibold text-slate-600 dark:text-slate-300">Ваш пристрій:</span>{' '}
            {device.platform} · {device.language}
            <br />
            <span className="break-all opacity-70">{device.userAgent}</span>
          </div>
        )}
      </div>
    </footer>
  );
}

export default Footer;
