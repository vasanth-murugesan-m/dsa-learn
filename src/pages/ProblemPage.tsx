import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Clock,
  Eye,
  EyeOff,
  ExternalLink,
  Film,
  ListChecks,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  isStudyProblem,
  type InteractiveProblem,
  type Language,
  type Problem,
  type StudyProblem,
} from '@/types';
import { problemById } from '@/data/problems';
import { patternById } from '@/data/patterns';
import { makeStub } from '@/lib/starter';
import { CodeEditor } from '@/components/CodeEditor';
import { SolutionPanel } from '@/components/SolutionPanel';
import { TestResults } from '@/components/TestResults';
import { RichText } from '@/components/RichText';
import { DifficultyBadge, StatusBadge } from '@/components/badges';
import { VisualizerPlayer } from '@/components/visualizer/VisualizerPlayer';
import { runUserCode } from '@/lib/runner';
import type { RunResult } from '@/lib/runnerTypes';
import { recordTrace } from '@/lib/tracer';
import { useProgress } from '@/store/progress';

export function ProblemPage() {
  const { problemId } = useParams();
  const problem = problemId ? problemById(problemId) : undefined;

  if (!problem) {
    return (
      <div className="py-20 text-center text-white/50">
        Problem not found.{' '}
        <Link to="/" className="text-brand-soft underline">
          Back to patterns
        </Link>
      </div>
    );
  }

  if (isStudyProblem(problem)) {
    return <StudyView key={problem.id} problem={problem} />;
  }
  return <ProblemView key={problem.id} problem={problem} />;
}

/** Shared title row: pattern crumb, title, difficulty, status. */
function ProblemHeader({ problem }: { problem: Problem }) {
  const pattern = patternById(problem.patternId);
  const status = useProgress((s) => s.records[problem.id]?.status) ?? 'todo';

  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-col gap-1">
        {pattern && (
          <Link
            to={`/pattern/${pattern.id}`}
            className="inline-flex w-fit items-center gap-1.5 text-sm text-white/50 transition hover:text-white"
          >
            <ArrowLeft size={15} /> {pattern.name}
          </Link>
        )}
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-white sm:text-2xl">{problem.title}</h1>
          <DifficultyBadge difficulty={problem.difficulty} />
        </div>
      </div>
      <StatusBadge status={status} />
    </div>
  );
}

/** Shared problem statement card: prompt, examples, LeetCode link. */
function StatementCard({ problem }: { problem: Problem }) {
  return (
    <div className="rounded-2xl border border-border bg-surface/50 p-5">
      <RichText text={problem.prompt} className="text-[15px] text-white/70" />

      <div className="mt-4 space-y-2">
        {problem.examples.map((ex, i) => (
          <div key={i} className="rounded-lg border border-border bg-bg/40 p-3 font-mono text-xs">
            <div className="text-white/45">
              Input: <span className="text-white/80">{ex.input}</span>
            </div>
            <div className="text-white/45">
              Output: <span className="text-emerald-300">{ex.output}</span>
            </div>
            {ex.note && <div className="mt-1 text-white/35">// {ex.note}</div>}
          </div>
        ))}
      </div>

      {problem.leetcodeUrl && (
        <a
          href={problem.leetcodeUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm text-brand-soft transition hover:text-white"
        >
          Open on LeetCode <ExternalLink size={14} />
        </a>
      )}
    </div>
  );
}

/** Shared notes card, persisted per problem. */
function NotesCard({ problemId }: { problemId: string }) {
  const notes = useProgress((s) => s.records[problemId]?.notes ?? '');
  const setNotes = useProgress((s) => s.setNotes);

  return (
    <div className="rounded-2xl border border-border bg-surface/50 p-5">
      <label className="mb-2 block text-sm font-semibold text-white">Your notes</label>
      <p className="mb-2 text-xs text-white/40">
        Jot the key idea, edge cases, or the recurrence — saved automatically.
      </p>
      <textarea
        value={notes}
        onChange={(e) => setNotes(problemId, e.target.value)}
        placeholder="e.g. Sort first, then two pointers. Watch out for duplicates…"
        className="h-28 w-full resize-y rounded-lg border border-border bg-bg/50 p-3 text-sm text-white/80 outline-none placeholder:text-white/25 focus:border-brand/60"
      />
    </div>
  );
}

type BottomTab = 'tests' | 'animation';

function ProblemView({ problem }: { problem: InteractiveProblem }) {
  const record = useProgress((s) => s.records[problem.id]);
  const setCode = useProgress((s) => s.setCode);
  const lang = useProgress((s) => s.language);
  const setLanguage = useProgress((s) => s.setLanguage);
  const markAttempted = useProgress((s) => s.markAttempted);
  const markSolved = useProgress((s) => s.markSolved);

  const status = record?.status ?? 'todo';
  const solved = status === 'solved';

  // Linked-list / tree problems rely on JS-only node codecs, so Python is hidden
  // for them. Array problems with a tracer solution get the step-by-step animation.
  const jsOnly = !!(problem.argTypes || problem.returnType);
  const canAnimate = !!(problem.solution && problem.vizInput);
  const effectiveLang: Language = jsOnly ? 'javascript' : lang;

  // Editor contents are kept per language so switching never loses your work.
  const [codeByLang, setCodeByLang] = useState<Record<Language, string>>(() => ({
    javascript: record?.solutions?.javascript ?? makeStub(problem, 'javascript'),
    python: record?.solutions?.python ?? makeStub(problem, 'python'),
  }));
  const code = codeByLang[effectiveLang];
  const setCodeLocal = (v: string) =>
    setCodeByLang((m) => ({ ...m, [effectiveLang]: v }));

  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [pyLoading, setPyLoading] = useState(false);
  const [tab, setTab] = useState<BottomTab>('tests');
  const [justSolved, setJustSolved] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const frames = useMemo(
    () => (canAnimate ? recordTrace(problem.solution!, problem.vizInput!) : []),
    [problem, canAnimate],
  );

  // Debounced persistence of the editor contents (per language).
  useEffect(() => {
    const t = setTimeout(() => setCode(problem.id, effectiveLang, code), 600);
    return () => clearTimeout(t);
  }, [code, effectiveLang, problem.id, setCode]);

  const run = async (submit: boolean) => {
    setRunning(true);
    setTab('tests');
    setCode(problem.id, effectiveLang, code);
    const res = await runUserCode(
      {
        language: effectiveLang,
        code,
        functionName: problem.functionName,
        argNames: problem.argNames,
        testCases: problem.testCases,
        argTypes: problem.argTypes,
        returnType: problem.returnType,
        unordered: problem.unordered,
      },
      { onLoading: () => setPyLoading(true) },
    );
    setPyLoading(false);
    setResult(res);
    setRunning(false);

    const passed = res.status === 'done' && res.passed;
    if (submit && passed) {
      markSolved(problem.id);
      setJustSolved(true);
      if (canAnimate) setTab('animation');
    } else {
      markAttempted(problem.id);
    }
  };

  const animationUnlocked = canAnimate && (solved || justSolved);

  return (
    <div>
      <ProblemHeader problem={problem} />

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Left: statement + notes + optional approach/complexity (kept collapsed
            so it never spoils the problem before you attempt it). */}
        <div className="flex flex-col gap-5">
          <StatementCard problem={problem} />
          {(problem.approach || problem.complexity) && (
            <div className="rounded-2xl border border-border bg-surface/50 p-5">
              {problem.approach && (
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-white">
                    <Eye size={14} className="text-brand-soft" />
                    Approach
                    <span className="ml-auto text-xs font-normal text-white/35 group-open:hidden">
                      tap to reveal
                    </span>
                  </summary>
                  <RichText
                    text={problem.approach}
                    className="mt-3 text-sm leading-relaxed text-white/70"
                  />
                </details>
              )}
              {problem.complexity && (
                <div className="mt-3 inline-flex w-fit items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-white/60">
                  <Clock size={13} className="text-brand-soft" /> {problem.complexity}
                </div>
              )}
            </div>
          )}
          <NotesCard problemId={problem.id} />
        </div>

        {/* Right: editor + run/submit + tabs */}
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-2xl border border-border bg-[#282c34]">
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-2">
              {jsOnly ? (
                <span
                  className="rounded-md border border-white/10 bg-bg/60 px-2 py-1 text-xs text-white/50"
                  title="Linked-list & tree problems run in JavaScript"
                >
                  JavaScript
                </span>
              ) : (
                <select
                  value={effectiveLang}
                  onChange={(e) => {
                    setShowSolution(false);
                    setLanguage(e.target.value as Language);
                  }}
                  className="rounded-md border border-white/10 bg-bg/60 px-2 py-1 text-xs text-white/70 outline-none transition hover:text-white focus:border-brand/60"
                  title="Choose your language"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                </select>
              )}
              <div className="flex items-center gap-3">
                {effectiveLang === 'javascript' && (
                  <button
                    onClick={() => setShowSolution((s) => !s)}
                    className="inline-flex items-center gap-1 text-xs text-white/40 transition hover:text-white"
                    title={showSolution ? 'Hide the reference solution' : 'Reveal the reference solution'}
                  >
                    {showSolution ? <EyeOff size={12} /> : <Eye size={12} />}
                    {showSolution ? 'Hide solution' : 'Show solution'}
                  </button>
                )}
                <button
                  onClick={() => {
                    setShowSolution(false);
                    setCodeLocal(makeStub(problem, effectiveLang));
                  }}
                  className="inline-flex items-center gap-1 text-xs text-white/40 transition hover:text-white"
                  title="Reset to a blank template"
                >
                  <RotateCcw size={12} /> Reset
                </button>
              </div>
            </div>
            {showSolution && effectiveLang === 'javascript' ? (
              <SolutionPanel problem={problem} />
            ) : (
              <div className="h-[360px]">
                {/* Keyed by language so the editor remounts cleanly on switch
                    instead of leaving the previous language's document behind. */}
                <CodeEditor
                  key={effectiveLang}
                  value={code}
                  onChange={setCodeLocal}
                  language={effectiveLang}
                />
              </div>
            )}
            <div className="flex items-center gap-2 border-t border-white/5 px-3 py-2.5">
              <button
                onClick={() => run(false)}
                disabled={running}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-white/80 transition hover:text-white disabled:opacity-50"
              >
                {running ? <Loader2 size={15} className="animate-spin" /> : <Play size={15} />}
                Run
              </button>
              <button
                onClick={() => run(true)}
                disabled={running}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-bg shadow-lg shadow-brand/30 transition hover:brightness-110 disabled:opacity-50"
              >
                <Send size={15} /> Submit
              </button>
              <span className="ml-auto text-xs text-white/35">
                {pyLoading
                  ? 'Loading Python runtime…'
                  : `${problem.testCases.length} hidden + sample tests`}
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-surface/40">
            <div className="flex border-b border-border">
              <TabButton active={tab === 'tests'} onClick={() => setTab('tests')}>
                <ListChecks size={15} /> Tests
              </TabButton>
              {canAnimate && (
                <TabButton
                  active={tab === 'animation'}
                  onClick={() => animationUnlocked && setTab('animation')}
                  disabled={!animationUnlocked}
                >
                  {animationUnlocked ? <Film size={15} /> : <Lock size={14} />} Animation
                </TabButton>
              )}
            </div>

            <div className="max-h-[460px] min-h-[220px] overflow-y-auto">
              {tab === 'tests' ? (
                <TestResults result={result} />
              ) : animationUnlocked ? (
                <div className="p-4">
                  {justSolved && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-3 flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300 ring-1 ring-emerald-500/30"
                    >
                      <Check size={16} /> Solved! Here's the algorithm running step by step.
                    </motion.div>
                  )}
                  <p className="mb-3 text-xs text-white/40">
                    Reference algorithm on example input — press play or step through it.
                  </p>
                  <VisualizerPlayer frames={frames} />
                </div>
              ) : (
                <div className="grid h-full place-items-center px-6 py-10 text-center text-sm text-white/40">
                  <div>
                    <Lock size={20} className="mx-auto mb-2 text-white/25" />
                    Submit a passing solution to unlock the step-by-step animation.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudyView({ problem }: { problem: StudyProblem }) {
  const status = useProgress((s) => s.records[problem.id]?.status) ?? 'todo';
  const markSolved = useProgress((s) => s.markSolved);
  const resetProblem = useProgress((s) => s.resetProblem);
  const reviewed = status === 'solved';

  return (
    <div>
      <ProblemHeader problem={problem} />

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Left: statement + notes */}
        <div className="flex flex-col gap-5">
          <StatementCard problem={problem} />
          <NotesCard problemId={problem.id} />
        </div>

        {/* Right: read-only reference solution + approach + complexity */}
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-2xl border border-border bg-[#282c34]">
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-2">
              <span className="font-mono text-xs text-white/50">Reference solution</span>
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[11px] text-white/40">
                read-only
              </span>
            </div>
            <div className="max-h-[460px] overflow-y-auto">
              <CodeEditor value={problem.referenceCode} readOnly />
            </div>
          </div>

          {problem.approach && (
            <div className="rounded-2xl border border-border bg-surface/50 p-5">
              <h3 className="mb-2 text-sm font-semibold text-white">Approach</h3>
              <RichText text={problem.approach} className="text-sm leading-relaxed text-white/70" />
            </div>
          )}

          {problem.complexity && (
            <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-white/60">
              <Clock size={13} className="text-brand-soft" /> {problem.complexity}
            </div>
          )}

          <button
            onClick={() => (reviewed ? resetProblem(problem.id) : markSolved(problem.id))}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
              reviewed
                ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/15'
                : 'bg-brand text-bg shadow-lg shadow-brand/30 hover:brightness-110'
            }`}
          >
            <Check size={15} /> {reviewed ? 'Reviewed — click to undo' : 'Mark as reviewed'}
          </button>
        </div>
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  disabled,
  children,
}: {
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex flex-1 items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium transition ${
        active
          ? 'border-b-2 border-brand bg-brand/5 text-white'
          : disabled
            ? 'cursor-not-allowed text-white/25'
            : 'text-white/55 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}
