
import { useState } from "react";

interface Swatch {
  id: string;
  hex: string;
  locked: boolean;
}

const generateRandomHex = (): string => {
  const randomNum = Math.floor(Math.random() * 16777216);
  return `#${randomNum.toString(16).padStart(6, "0").toUpperCase()}`;
};

const hexToRgb = (hex: string): [number, number, number] => {
  const partA = parseInt(hex.slice(1, 3), 16);
  const partB = parseInt(hex.slice(3, 5), 16);
  const partC = parseInt(hex.slice(5, 7), 16);
  return [partA, partB, partC];
};

const getLuminance = (hex: string): number => {
  const [red, green, blue] = hexToRgb(hex);

  const convertChannel = (value: number): number => {
    const normalized = value / 255;

    if (normalized <= 0.04045) {
      return normalized / 12.92;
    }
    return ((normalized + 0.055) / 1.055) ** 2.4;
  };

  const r = convertChannel(red);
  const g = convertChannel(green);
  const b = convertChannel(blue);

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const getContrastRatio = (hex1: string, hex2: string): number => {
  const luminance1 = getLuminance(hex1);
  const luminance2 = getLuminance(hex2);

  const lighter = Math.max(luminance1, luminance2);
  const darker = Math.min(luminance1, luminance2);

  return (lighter + 0.05) / (darker + 0.05);
};

export default function App() {
  // Create the initial palette of 5 colors
  const createInitialPalette = (): Swatch[] => {
    return Array.from({ length: 5 }, (_, index) => ({
      id: `swatch-${index + 1}`,
      hex: generateRandomHex(),
      locked: false,
    }));
  };

  // State 1: Store all 5 swatches
  const [swatches, setSwatches] = useState<Swatch[]>(() =>
    createInitialPalette()
  );

  // State 2: Track which color or CSS variables were copied
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Handler 1: Generate new colors for unlocked swatches
  const handleGeneratePalette = (): void => {
    setSwatches((currentSwatches) =>
      currentSwatches.map((swatch) =>
        swatch.locked
          ? swatch
          : { ...swatch, hex: generateRandomHex() }
      )
    );
  };

  // Handler 2: Lock or unlock a swatch
  const handleToggleLock = (id: string): void => {
    setSwatches((currentSwatches) =>
      currentSwatches.map((swatch) =>
        swatch.id === id
          ? { ...swatch, locked: !swatch.locked }
          : swatch
      )
    );
  };

  // Handler 3: Copy an individual HEX color
  const handleCopyHex = async (swatch: Swatch): Promise<void> => {
    try {
      await navigator.clipboard.writeText(swatch.hex);
      setCopiedKey(swatch.id);

      setTimeout(() => {
        setCopiedKey(null);
      }, 1500);
    } catch (error) {
      console.error("Failed to copy HEX:", error);
    }
  };

  // Handler 4: Copy all colors as CSS variables
  const handleCopyCssVars = async (): Promise<void> => {
    const cssVariables = `:root {
${swatches
        .map((swatch, index) => `  --color-${index + 1}: ${swatch.hex};`)
        .join("\n")}
}`;

    try {
      await navigator.clipboard.writeText(cssVariables);
      setCopiedKey("css");

      setTimeout(() => {
        setCopiedKey(null);
      }, 1500);
    } catch (error) {
      console.error("Failed to copy CSS variables:", error);
    }
  };


  return (
    <main className="min-h-screen bg-[#131314] p-8 text-[#e3e3e3]">
      {/* 1. Header & Action Toolbar */}
      <a
        href="../../"
        className="text-xs font-medium text-[#9aa0a6] transition hover:text-[#e3e3e3]"
      >
        ← Back to All Projects
      </a>

      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-medium tracking-tight text-[#f1f3f4]">
            Dynamic Color Palette & Contrast Checker
          </h1>
          <p className="mt-2 text-sm text-[#9aa0a6]">
            Generate colors, lock your favorites, and check contrast accessibility.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleGeneratePalette}
            className="rounded-lg bg-[#8ab4f8] px-5 py-3 text-sm font-semibold text-[#131314] transition hover:bg-[#aecbfa]"
          >
            Generate Palette
          </button>

          <button
            type="button"
            onClick={handleCopyCssVars}
            className="rounded-lg border border-[#5f6368] px-5 py-3 text-sm font-semibold text-[#e3e3e3] transition hover:bg-[#292a2d]"
          >
            {copiedKey === "css" ? "Copied CSS!" : "Copy CSS Variables"}
          </button>
        </div>
      </div>

      {/* 2. Responsive 5-Swatch Grid */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {swatches.map((swatch) => {
          const [r, g, b] = hexToRgb(swatch.hex);

          const whiteRatio = getContrastRatio(swatch.hex, "#FFFFFF");
          const blackRatio = getContrastRatio(swatch.hex, "#000000");

          const textColor =
            whiteRatio >= blackRatio ? "#FFFFFF" : "#000000";

          const bestRatio = Math.max(whiteRatio, blackRatio);

          const wcagRating =
            bestRatio >= 7 ? "AAA" : bestRatio >= 4.5 ? "AA" : "Fail";

          return (
            <div
              key={swatch.id}
              style={{
                backgroundColor: swatch.hex,
                color: textColor,
              }}
              className="flex min-h-64 flex-col justify-between rounded-2xl p-5 shadow-lg"
            >
              {/* Lock / Unlock */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleToggleLock(swatch.id)}
                  className="rounded-full border border-current px-3 py-1.5 text-xs font-semibold transition hover:opacity-70"
                >
                  {swatch.locked ? "Locked 🔒" : "Lock 🔓"}
                </button>
              </div>

              {/* HEX and RGB */}
              <div>
                <button
                  type="button"
                  onClick={() => handleCopyHex(swatch)}
                  className="text-2xl font-bold tracking-wide transition hover:opacity-70"
                >
                  {copiedKey === swatch.id ? "Copied!" : swatch.hex}
                </button>

                <p className="mt-2 text-sm font-medium opacity-80">
                  rgb({r}, {g}, {b})
                </p>
              </div>

              {/* WCAG Contrast Badge */}
              <div className="mt-6">
                <span className="inline-block rounded-lg border border-current px-3 py-2 text-xs font-bold">
                  {wcagRating} · {bestRatio.toFixed(2)}:1
                </span>
                <p className="mt-2 text-xs opacity-75">
                  Best contrast
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Live CSS Variables Preview */}
      <section className="mt-10">
        <h2 className="mb-3 text-lg font-semibold text-[#f1f3f4]">
          CSS Variables Preview
        </h2>

        <pre className="overflow-x-auto rounded-xl border border-[#3c4043] bg-[#1e1f20] p-5 text-sm leading-7 text-[#a8c7fa]">
          {`:root {
${swatches
              .map(
                (swatch, index) =>
                  `  --color-${index + 1}: ${swatch.hex};`
              )
              .join("\n")}
}`}
        </pre>
      </section>
    </main>
  );

}
