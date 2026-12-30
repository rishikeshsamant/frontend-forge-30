import { useState, type ChangeEvent } from "react";

export default function App() {

  const [text, setText] = useState('');

  const trimmed = text.trim();
  const words = trimmed === '' ? [] : trimmed.split(/\s+/);
  const wordCount = words.length;
  const charCount = text.length;
  const charNoSpaces = text.replace(/\s+/g, '').length;
  const readingMinutes = wordCount === 0 ? 0 : Math.ceil(wordCount / 200);

  const handleChange = (
    e: ChangeEvent<HTMLTextAreaElement>
  ) => {
    setText(e.target.value);
  }

  const handleClear = () => {
    setText('');
  }

  const renderPreview = (rawText: string) => {
    if (!rawText.trim()) {
      return <p className="text-sm text-[#9aa0a6]">Nothing to preview yet...</p>
    }

    return rawText.split('\n').map((line, index) => {
      if (line.startsWith('# ')) {
        return (
          <h1 key={index} className="mt-2 text-2xl font-semibold text-[#f1f3f4]">{line.slice(2)}</h1>
        );
      }
      if (line.startsWith('## ')) {
        return (
          <h2 key={index} className="mt-2 text-lg font-medium text-[#f1f3f4]">
            {line.slice(3)}
          </h2>
        );
      }
      if (line.startsWith('- ')) {
        return (
          <li key={index} className="ml-5 list-disc text-sm text-[#e3e3e3]">
            {line.slice(2)}
          </li>
        );
      }
      if (line.trim() === '') {
        return <div key={index} className="h-3" />;
      }
      return (
        <p key={index} className="text-sm leading-relaxed text-[#e3e3e3]">
          {line}
        </p>
      );
    })
  }

  return (
    <main className="min-h-screen bg-[#131314] p-8 text-[#e3e3e3]">

      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <a
            href="../../"
            className="text-xs font-medium text-[#9aa0a6] transition hover:text-[#e3e3e3]"
          >
            ← Back to All Projects
          </a>
          <h1 className="mt-4 text-3xl font-medium tracking-tight text-[#f1f3f4]">
            Live Markdown & Character Counter
          </h1>
          <button onClick={handleClear} disabled={text.length === 0} className="rounded-full border border-[#333537] bg-[#1e1f20] px-4 py-2 text-sm text-[#e3e3e3] transition hover:bg-[#282a2c] disabled:cursor-not-allowed disabled:opacity-40">Clear</button>
        </header>

        <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#282a2c] bg-[#1e1f20] p-4">
            <p className="text-xs text-[#9aa0a6]">Words</p>
            <p className="mt-1 text-2xl font-semibold text-[#f1f3f4]">{wordCount}</p>
          </div>
          <div className="rounded-2xl border border-[#282a2c] bg-[#1e1f20] p-4">
            <p className="text-xs text-[#9aa0a6]">Characters</p>
            <p className="mt-1 text-2xl font-semibold text-[#f1f3f4]">{charCount}</p>
          </div>
          <div className="rounded-2xl border border-[#282a2c] bg-[#1e1f20] p-4">
            <p className="text-xs text-[#9aa0a6]">No Spaces</p>
            <p className="mt-1 text-2xl font-semibold text-[#f1f3f4]">{charNoSpaces}</p>
          </div>
          <div className="rounded-2xl border border-[#282a2c] bg-[#1e1f20] p-4">
            <p className="text-xs text-[#9aa0a6]">Reading Time</p>
            <p className="mt-1 text-2xl font-semibold text-[#f1f3f4]">{readingMinutes} min</p>
          </div>

        </section>

        <section className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#282a2c] bg-[#1e1f20] p-6">
            <h2 className="text-xs font-medium uppercase tracking-wider text-[#9aa0a6]">
              Markdown Input
            </h2>
            <textarea
              value={text}
              onChange={handleChange}
              placeholder="Type # Heading, ## Subheading, or - List items..."
              className="mt-3 h-80 w-full resize-none rounded-2xl border border-[#333537] bg-[#131314] p-4 font-mono text-sm text-[#e3e3e3] focus:border-[#9aa0a6] focus:outline-none"
            />
          </div>

          <div className="rounded-3xl border border-[#282a2c] bg-[#1e1f20] p-6">
            <h2 className="text-xs font-medium uppercase tracking-wider text-[#9aa0a6]">
              Live Preview
            </h2>
            <div className="mt-3 h-80 overflow-y-auto rounded-2xl border border-[#333537] bg-[#131314] p-4">
              {renderPreview(text)}
            </div>
          </div>
        </section>
      </div>

    </main>
  );
}
