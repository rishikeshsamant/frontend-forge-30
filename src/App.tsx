import { useState, useMemo } from 'react';
import { ArrowUpRight, Code2, Search } from 'lucide-react';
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
    <div className="min-h-screen bg-[#131314] text-[#e3e3e3]">
      {/* Minimal Sticky Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[#282a2c] bg-[#131314]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e3e3e3] text-xs font-bold tracking-tighter text-[#131314]">
              30
            </div>
            <span className="text-sm font-medium tracking-tight text-[#e3e3e3]">
              Frontend Forge 30
            </span>
            <span className="hidden rounded-full border border-[#333537] bg-[#1e1f20] px-2.5 py-0.5 text-[11px] text-[#9aa0a6] sm:inline-block">
              #BuildInPublic
            </span>
          </div>

          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#333537] bg-[#1e1f20] px-4 py-1.5 text-xs font-medium text-[#e3e3e3] transition hover:border-[#5f6368] hover:bg-[#282a2c]"
          >
            <Code2 className="h-3.5 w-3.5 text-[#9aa0a6]" />
            <span>Source</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-14">
        {/* Clean Editorial Hero */}
        <section className="mb-12">
          <p className="text-xs font-medium tracking-widest text-[#9aa0a6] uppercase">
            React • TypeScript • Tailwind CSS v4
          </p>

          <h1 className="mt-3 max-w-2xl text-3xl font-medium tracking-tight text-[#f1f3f4] sm:text-5xl sm:leading-[1.15]">
            30 Days. 30 Frontend Builds.
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9aa0a6] sm:text-base">
            A daily engineering log by <span className="text-[#e3e3e3]">Rishikesh Samant</span>.
            Building core browser mechanics, typed components, and production UI patterns from scratch.
          </p>

          {/* Minimalist Progress Strip */}
          <div className="mt-8 flex max-w-sm flex-col gap-2">
            <div className="flex items-center justify-between text-xs text-[#9aa0a6]">
              <span>Progress</span>
              <span className="font-mono text-[#e3e3e3]">
                {liveCount} / 30 shipped
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1e1f20]">
              <div
                className="h-full rounded-full bg-[#e3e3e3] transition-all duration-500"
                style={{ width: `${(liveCount / 30) * 100}%` }}
              />
            </div>
          </div>
        </section>

        {/* Pill Filters & Search Bar */}
        <section className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['all', 1, 2, 3, 4] as const).map((week) => (
              <button
                key={week}
                onClick={() => setSelectedWeek(week)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  selectedWeek === week
                    ? 'bg-[#e3e3e3] text-[#131314]'
                    : 'border border-[#333537] bg-[#1e1f20] text-[#9aa0a6] hover:border-[#5f6368] hover:text-[#e3e3e3]'
                }`}
              >
                {week === 'all' ? 'All' : `Week ${week}`}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9aa0a6]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter builds..."
              className="w-full rounded-full border border-[#333537] bg-[#1e1f20] py-1.5 pr-4 pl-9 text-xs text-[#e3e3e3] placeholder-[#9aa0a6] transition focus:border-[#9aa0a6] focus:bg-[#282a2c] focus:outline-none"
            />
          </div>
        </section>

        {/* Monochrome Bento Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isLive = project.status === 'live';
            const liveUrl = `${import.meta.env.BASE_URL}projects/${project.folder}/`;
            const sourceUrl = `${GITHUB_REPO}/tree/main/projects/${project.folder}`;

            return (
              <article
                key={project.day}
                className="group flex flex-col justify-between rounded-3xl border border-[#282a2c] bg-[#1e1f20] p-6 transition duration-200 hover:border-[#444746] hover:bg-[#242628]"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#9aa0a6]">
                      DAY {String(project.day).padStart(2, '0')}
                    </span>

                    {isLive ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#e3e3e3]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#e3e3e3]" />
                        Live
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#757575]">Queued</span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h2 className="mt-4 text-base font-medium leading-snug text-[#f1f3f4]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#9aa0a6]">
                    {project.description}
                  </p>

                  {/* Subtle Monochrome Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.concepts.map((concept) => (
                      <span
                        key={concept}
                        className="rounded-full bg-[#131314] px-2.5 py-1 text-[11px] text-[#9aa0a6]"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 flex items-center gap-2 pt-2">
                  {isLive ? (
                    <>
                      <a
                        href={liveUrl}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#e3e3e3] px-4 py-2 text-xs font-medium text-[#131314] transition hover:bg-white"
                      >
                        <span>Open Build</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#333537] bg-[#131314] text-[#9aa0a6] transition hover:border-[#5f6368] hover:text-[#e3e3e3]"
                        title="View Source Code"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                      </a>
                    </>
                  ) : (
                    <div className="w-full rounded-full border border-[#282a2c] bg-[#131314]/60 py-2 text-center text-[11px] text-[#757575]">
                      Day {project.day}
                    </div>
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