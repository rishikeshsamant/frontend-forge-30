import { useState, useMemo } from 'react';
import { ExternalLink, Code2, Search, Sparkles, CheckCircle2, Clock } from 'lucide-react';
import { PROJECTS, GITHUB_REPO } from './projects';

export function App() {
  const [selectedWeek, setSelectedWeek] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const liveCount = useMemo(
    () => PROJECTS.filter((p) => p.status === 'live').length,
    []
  );

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesWeek = selectedWeek === 'all' || project.week === selectedWeek;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.concepts.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesWeek && matchesSearch;
    });
  }, [selectedWeek, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white shadow-lg shadow-indigo-500/20">
              FF
            </div>
            <div>
              <span className="font-bold tracking-tight text-white">Frontend Forge 30</span>
              <span className="ml-2 hidden rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-400 sm:inline-block">
                #BuildInPublic
              </span>
            </div>
          </div>

          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
          >
            <Code2 className="h-4 w-4 text-indigo-400" />
            <span>GitHub Repo</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <section className="mb-12 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>30 Days • 30 Projects • React + TypeScript + Tailwind CSS v4</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Mastering Frontend by Shipping Every Day.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            A 30-day hands-on engineering log by <strong className="text-slate-200">Rishikesh Samant</strong>.
            Every card below is a standalone typed React & Tailwind build deployed straight from a single monorepo.
          </p>

          {/* Progress Bar */}
          <div className="mt-8 max-w-md">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-300">Challenge Progress</span>
              <span className="font-semibold text-indigo-400">
                {liveCount} / 30 Shipped ({Math.round((liveCount / 30) * 100)}%)
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                style={{ width: `${(liveCount / 30) * 100}%` }}
              />
            </div>
          </div>
        </section>

        {/* Filter & Search Bar */}
        <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['all', 1, 2, 3, 4] as const).map((week) => (
              <button
                key={week}
                onClick={() => setSelectedWeek(week)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  selectedWeek === week
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'border border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {week === 'all' ? 'All Weeks' : `Week ${week}`}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or concepts..."
              className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2 pr-4 pl-9 text-sm text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </section>

        {/* Project Cards Grid */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isLive = project.status === 'live';
            const liveUrl = `${import.meta.env.BASE_URL}projects/${project.folder}/`;
            const sourceUrl = `${GITHUB_REPO}/tree/main/projects/${project.folder}`;

            return (
              <article
                key={project.day}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-indigo-500/50 hover:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-slate-800 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-400">
                      DAY {String(project.day).padStart(2, '0')}
                    </span>

                    {isLive ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Live
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        Upcoming
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-white group-hover:text-indigo-300">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Concept Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.concepts.map((concept) => (
                      <span
                        key={concept}
                        className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-0.5 text-xs text-slate-300"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="mt-6 flex items-center gap-3 border-t border-slate-800/80 pt-4">
                  {isLive ? (
                    <>
                      <a
                        href={liveUrl}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800/60 p-2 text-slate-300 transition hover:border-slate-600 hover:text-white"
                        title="View Source Code"
                      >
                        <Code2 className="h-4 w-4" />
                      </a>
                    </>
                  ) : (
                    <span className="w-full rounded-lg border border-slate-800 bg-slate-950/60 py-2 text-center text-xs font-medium text-slate-500">
                      Scheduled for Day {project.day}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}

export default App;