import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const rawDay = process.argv[2];
if (!rawDay) {
  console.error('Usage: npm run new <day-number>  (Example: npm run new 01)');
  process.exit(1);
}

const dayPadded = rawDay.padStart(2, '0');
const dir = resolve('projects', `day-${dayPadded}`);

if (existsSync(dir)) {
  console.error(`projects/day-${dayPadded} already exists.`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });

writeFileSync(
  resolve(dir, 'index.html'),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Day ${dayPadded} | Frontend Forge 30</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./main.tsx"></script>
  </body>
</html>
`
);

writeFileSync(
  resolve(dir, 'main.tsx'),
  `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../src/index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
`
);

writeFileSync(
  resolve(dir, 'App.tsx'),
  `export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-100">
      <a
        href="../../"
        className="text-sm font-medium text-indigo-400 hover:underline"
      >
        ← Back to All Projects
      </a>
      <h1 className="mt-4 text-3xl font-bold">Day ${dayPadded} Project</h1>
      <p className="mt-2 text-slate-400">Start building inside projects/day-${dayPadded}/App.tsx</p>
    </main>
  );
}
`
);

console.log(`Created projects/day-${dayPadded}/ — open http://localhost:5173/frontend-forge-30/projects/day-${dayPadded}/`);