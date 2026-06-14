import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Boxes } from 'lucide-react';
import { problems } from '@/data/problems';
import { useProgress } from '@/store/progress';

export function Layout() {
  const location = useLocation();
  const records = useProgress((s) => s.records);
  const solved = problems.filter((p) => records[p.id]?.status === 'solved').length;

  return (
    <div className="min-h-full">
      <header className="glass sticky top-0 z-30 border-x-0 border-t-0 border-b border-white/[0.06]">
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-brand/40 to-transparent" />
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-brand to-accent shadow-lg shadow-brand/40 transition group-hover:shadow-brand/60">
              <span className="absolute inset-0 rounded-xl bg-brand/40 blur-md transition-opacity group-hover:opacity-80" />
              <Boxes size={20} className="relative text-white" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight text-white">
                Pattern<span className="text-brand-soft">DSA</span>
              </span>
              <span className="text-[11px] text-white/40">learn by pattern, not by luck</span>
            </span>
          </Link>

          <nav className="flex items-center gap-4 text-sm">
            <Link
              to="/concepts"
              className={`hidden transition-colors hover:text-white sm:inline ${
                location.pathname === '/concepts' ? 'text-white' : 'text-white/50'
              }`}
            >
              Concepts
            </Link>
            <Link
              to="/how-patterns-work"
              className={`hidden transition-colors hover:text-white sm:inline ${
                location.pathname === '/how-patterns-work' ? 'text-white' : 'text-white/50'
              }`}
            >
              How patterns work
            </Link>
            <Link
              to="/"
              className={`transition-colors hover:text-white ${
                location.pathname === '/' ? 'text-white' : 'text-white/50'
              }`}
            >
              Patterns
            </Link>
            <span className="rounded-full border border-white/10 bg-surface/70 px-3 py-1 font-mono text-xs text-white/70 shadow-premium">
              <span className="font-semibold text-emerald-300">{solved}</span>
              <span className="text-white/40"> / {problems.length} solved</span>
            </span>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="mx-auto max-w-6xl px-5 py-10 text-center text-xs text-white/30">
        Built to drill DSA patterns — write code, run real tests, and watch the
        algorithm animate step by step.
      </footer>
    </div>
  );
}
