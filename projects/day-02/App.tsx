import { useState, type ChangeEvent } from 'react';

const MIN_COUNT = 0;
const MAX_COUNT = 100;

export default function App() {

  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState<string[]>([]);

  const handleIncrement = () => {
    const next = Math.min(MAX_COUNT, count + step);

    if (next === count) return;

    setCount(next);

    setHistory((history) =>
      [`+${step} -> ${next}`, ...history].slice(0, 5)
    );
  }

  const handleDecrement = () => {
    const next = Math.max(MIN_COUNT, count - step);

    if (next === count) return;

    setCount(next);

    setHistory((history) =>
      [`-${step} -> ${next}`, ...history].slice(0, 5)
    );
  }

  const handleReset = () => {
    if (count === 0) return;
    setCount(0);

    setHistory((history) =>
      [`Reset -> 0`, ...history].slice(0, 5)
    );
  }

  const handleStepChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const parsed = Number(e.target.value);

    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= MAX_COUNT) {
      setStep(parsed);
    }
  }

  return (
    <main className="min-h-screen bg-[#131314] text-[#e3e3e3] p-6 flex flex-col items-center justify-center">
      <a
        href="../../"
        className="text-xs font-medium text-[#9aa0a6] transition hover:text-[#e3e3e3] mb-4"
      >
        ← Back to All Projects
      </a>

      <section className="w-full max-w-md rounded-3xl border border-[#282a2c] bg-[#1e1f20] p-6">

        <h1 className='text-center text-6xl font-semibold tracking-tight text-[#f1f3f4]'>{count}</h1>
        <p className="mt-1 text-center text-xs text-[#9aa0a6]">Bounds: {MIN_COUNT} – {MAX_COUNT}</p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button onClick={handleDecrement} disabled={count <= MIN_COUNT} className='rounded-full border border-[#333537] bg-[#131314] px-4 py-2 text-sm text-[#e3e3e3] hover:bg-[#282a2c] disabled:opacity-40 disabled:cursor-not-allowed transition'>Decrement</button>
          <button onClick={handleReset} disabled={count === 0} className='rounded-full border border-[#333537] bg-[#131314] px-4 py-2 text-sm text-[#e3e3e3] hover:bg-[#282a2c] disabled:opacity-40 disabled:cursor-not-allowed transition'>Reset</button>
          <button onClick={handleIncrement} disabled={count >= MAX_COUNT} className='rounded-full bg-[#e3e3e3] px-4 py-2 text-sm font-medium text-[#131314] hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition'>Increment</button>
        </div>

        <div className="mt-6 flex items-center gap-2">
          <input type="number" min={1} max={MAX_COUNT} value={step} onChange={handleStepChange} className="w-full rounded-xl border border-[#333537] bg-[#131314] px-3.5 py-2 text-sm text-[#e3e3e3] focus:border-[#9aa0a6] focus:outline-none"/>
          <button onClick={() => setStep(1)} className="rounded-full border border-[#333537] bg-[#131314] px-4 py-2 text-sm text-[#e3e3e3] hover:bg-[#282a2c] transition">1</button>
          <button onClick={() => setStep(5)} className="rounded-full border border-[#333537] bg-[#131314] px-4 py-2 text-sm text-[#e3e3e3] hover:bg-[#282a2c] transition">5</button>
          <button onClick={() => setStep(10)} className="rounded-full border border-[#333537] bg-[#131314] px-4 py-2 text-sm text-[#e3e3e3] hover:bg-[#282a2c] transition">10</button>
        </div>

        <div className="mt-6 border-t border-[#282a2c] pt-4">
          <h2 className='text-xs font-medium uppercase tracking-wider text-[#9aa0a6]'>Recent Actions</h2>
          <ul className="mt-2 space-y-1 text-xs text-[#9aa0a6]">
            {
          history.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))
        }
          </ul>
        </div>
        


      </section>
    </main>
  );
}
