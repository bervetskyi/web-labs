import { useEffect, useState } from 'react';

const REVIEWS_URL = 'https://jsonplaceholder.typicode.com/posts/1/comments';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadReviews() {
      try {
        const response = await fetch(REVIEWS_URL);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!cancelled) setReviews(data.slice(0, 3));
      } catch (err) {
        if (!cancelled) setError('Не вдалося завантажити відгуки.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadReviews();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="reviews" className="mx-auto max-w-5xl px-4 py-8">
      <h2 className="mb-5 flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-white">
        <span className="h-6 w-1.5 rounded-full bg-amber-500" />
        Відгуки
      </h2>

      {loading && <p className="text-slate-500 dark:text-slate-400">Завантаження відгуків…</p>}
      {error && <p className="text-red-600 dark:text-red-400">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                {review.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{review.name}</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{review.email}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{review.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
