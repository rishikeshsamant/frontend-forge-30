import { useState, type ChangeEvent, type SubmitEvent } from "react";

type Priority = 'low' | 'medium' | 'high';
type FilterStatus = 'all' | 'active' | 'completed';

interface Task {
  id: string,
  title: string,
  priority: Priority,
  completed: boolean,
}

const PRIORITY_STYLES: Record<Priority, string> = {
  low: 'border-[#333537] text-[#9aa0a6]',
  medium: 'border-amber-500/40 text-amber-300',
  high: 'border-rose-500/40 text-rose-300',
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [search, setSearch] = useState('');

  const handleAddTask = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleaned = title.trim();

    if (!cleaned) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: cleaned,
      priority,
      completed: false
    };

    setTasks((prev) => [newTask, ...prev]);

    setTitle('');
  }

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task)
    );
  }

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active' && task.completed) {
      return false;
    }

    if (filter === 'completed' && !task.completed) {
      return false;
    }

    const matchesSearch = task.title
    .toLowerCase()
    .includes(search.trim().toLowerCase());

    return matchesSearch;
  })

  const activeCount = tasks.filter(
      (task) => !task.completed
    ).length;
  
  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <main className="min-h-screen bg-[#131314] p-6 text-[#e3e3e3]">
      <div className="mx-auto max-w-2xl">
        <header>
          <a
            href="../../"
            className="text-xs font-medium text-[#9aa0a6] transition hover:text-[#e3e3e3]"
          >
            ← Back to All Projects
          </a>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-[#f1f3f4]">
              Task Manager
            </h1>
            <p className="text-xs text-[#9aa0a6]">
              Total: {tasks.length} · Active: {activeCount} · Done: {completedCount}
            </p>
          </div>
        </header>

        
        <form
          onSubmit={handleAddTask}
          className="mt-6 flex flex-col gap-3 rounded-3xl border border-[#282a2c] bg-[#1e1f20] p-4 sm:flex-row"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 rounded-xl border border-[#333537] bg-[#131314] px-3.5 py-2 text-sm text-[#e3e3e3] focus:border-[#9aa0a6] focus:outline-none"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="rounded-xl border border-[#333537] bg-[#131314] px-3 py-2 text-sm text-[#e3e3e3] focus:border-[#9aa0a6] focus:outline-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            type="submit"
            disabled={!title.trim()}
            className="rounded-full bg-[#e3e3e3] px-5 py-2 text-sm font-medium text-[#131314] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Add
          </button>
        </form>

        
        <section className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex gap-2">
            {(['all', 'active', 'completed'] as FilterStatus[]).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition ${
                  filter === status
                    ? 'bg-[#e3e3e3] text-[#131314]'
                    : 'border border-[#333537] bg-[#1e1f20] text-[#9aa0a6] hover:text-[#e3e3e3]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="rounded-xl border border-[#333537] bg-[#1e1f20] px-3.5 py-1.5 text-xs text-[#e3e3e3] focus:border-[#9aa0a6] focus:outline-none"
          />
        </section>

        
        <ul className="mt-4 space-y-2">
          {visibleTasks.length === 0 ? (
            <li className="rounded-2xl border border-[#282a2c] bg-[#1e1f20] p-6 text-center text-sm text-[#9aa0a6]">
              No matching tasks found.
            </li>
          ) : (
            visibleTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#282a2c] bg-[#1e1f20] px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleTask(task.id)}
                    className="h-4 w-4 accent-[#e3e3e3]"
                  />
                  <span
                    className={`text-sm ${
                      task.completed ? 'text-[#9aa0a6] line-through' : 'text-[#e3e3e3]'
                    }`}
                  >
                    {task.title}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs capitalize ${
                      PRIORITY_STYLES[task.priority]
                    }`}
                  >
                    {task.priority}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteTask(task.id)}
                    className="rounded-full border border-[#333537] px-2.5 py-1 text-xs text-[#9aa0a6] transition hover:border-rose-500/40 hover:text-rose-300"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </main>
  );
}
