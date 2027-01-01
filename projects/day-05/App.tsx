
import { useState } from "react";

export type Category =
  | "React"
  | "TypeScript"
  | "Tailwind"
  | "Vite";

export type CategoryFilter = "All" | Category;

export interface FaqItem {
  id: string;
  category: Category;
  question: string;
  answer: string;
}

const CATEGORIES: CategoryFilter[] = [
  "All",
  "React",
  "TypeScript",
  "Tailwind",
  "Vite",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "React",
    question: "When should I derive state instead of creating another useState?",
    answer:
      "Whenever a value can be calculated directly from existing state or props during render, compute it as a plain variable.",
  },
  {
    id: "faq-2",
    category: "React",
    question: "Why must state arrays and objects be updated immutably?",
    answer:
      "React compares object references. Returning a new array using spread, map or filter helps React detect changes.",
  },
  {
    id: "faq-3",
    category: "TypeScript",
    question: "What is the difference between a union type and a generic string?",
    answer:
      'A union type like "low" | "medium" | "high" restricts a value to specific strings.',
  },
  {
    id: "faq-4",
    category: "TypeScript",
    question: "When should I use Record in React components?",
    answer:
      "Record creates a type-safe lookup dictionary.",
  },
  {
    id: "faq-5",
    category: "Tailwind",
    question: "How does Tailwind CSS v4 configure custom theme tokens?",
    answer:
      "Tailwind v4 uses CSS-first @theme blocks.",
  },
  {
    id: "faq-6",
    category: "Tailwind",
    question: "How do responsive grid prefixes work?",
    answer:
      "Tailwind uses a mobile-first breakpoint system.",
  },
  {
    id: "faq-7",
    category: "Vite",
    question: "Why is Vite faster during development?",
    answer:
      "Vite uses native browser ES modules and dependency pre-bundling.",
  },
  {
    id: "faq-8",
    category: "Vite",
    question: "How does a multi-entry Vite build work?",
    answer:
      "Configure rollupOptions.input in vite.config.ts.",
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");

  const [openIds, setOpenIds] = useState<string[]>([]);
  const [allowMultiple, setAllowMultiple] = useState(false);

  // Toggle FAQ
  const handleToggleFaq = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);

      if (isOpen) {
        return prev.filter((item) => item !== id);
      }

      return allowMultiple ? [...prev, id] : [id];
    });
  };

  // Toggle accordion mode
  const handleToggleMode = () => {
    setAllowMultiple((prevAllow) => {
      const nextAllow = !prevAllow;

      if (!nextAllow) {
        setOpenIds((prevIds) => prevIds.slice(0, 1));
      }

      return nextAllow;
    });
  };

  // Search and category filtering
  const query = search.trim().toLowerCase();

  const filteredFaqs = FAQ_ITEMS.filter((faq) => {
    const matchesCategory =
      selectedCategory === "All" ||
      faq.category === selectedCategory;

    const matchesSearch =
      query === "" ||
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#131314] p-8 text-[#e3e3e3]">

      {/* Header */}
      <a
        href="../../"
        className="text-xs text-[#9aa0a6]"
      >
        ← Back to All Projects
      </a>

      <h1 className="mt-4 text-3xl font-medium">
        Filterable Tech Stack FAQ Accordion
      </h1>

      <button
        type="button"
        onClick={handleToggleMode}
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2"
      >
        {allowMultiple ? "Multi-Open: ON" : "Multi-Open: OFF"}
      </button>

      {/* Search */}
      <input
        type="text"
        placeholder="Search FAQs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mt-6 block w-full rounded-lg bg-[#202124] p-3"
      />

      {/* Category filters */}
      <div className="mt-6 flex flex-wrap gap-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={
              selectedCategory === cat
                ? "rounded-full bg-blue-600 px-4 py-2 text-white"
                : "rounded-full bg-[#303134] px-4 py-2 text-[#e3e3e3]"
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ accordion */}
      <div className="mt-8 space-y-4">
        {filteredFaqs.length === 0 ? (
          <p>No matching FAQs found.</p>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                className="rounded-lg border border-[#3c4043] p-4"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleToggleFaq(faq.id)}
                  className="flex w-full items-center gap-4 text-left"
                >
                  <span className="text-sm text-blue-400">
                    {faq.category}
                  </span>

                  <span className="flex-1">
                    {faq.question}
                  </span>

                  <span className="text-xl">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-4 text-sm leading-7 text-[#bdc1c6]">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>

    </main>
  );
}
