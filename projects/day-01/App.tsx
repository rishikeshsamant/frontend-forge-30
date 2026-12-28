import { useState } from "react";

interface SocialLink {
  label: string;
  url: string;
}

interface ProfileData {
  name: string;
  role: string;
  bio: string;
  email: string;
  skills: string[];
  socials: SocialLink[]
}

const PROFILE: ProfileData = {
  name: "Rishi",
  role: "Student",
  bio: "I'am final year Computer Science Engineering Student.",
  email: "rishi@gmail.com",
  skills: ['Python', 'JavaScript', 'React', 'Node.js', 'Django'],
  socials: [
    { label: 'Github', url: '[https://github.com/rishi](https://github.com/rishi)' }
  ]
}

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#131314] p-6 text-[#e3e3e3]">

      <a href="../../" className="text-sm font-medium text-[#9aa0a6] hover:text-[#e3e3e3] hover:underline mb-4">← Back to All Projects</a>

      <article className="w-full max-w-md rounded-3xl border border-[#282a2c] bg-[#1e1f20] p-6">
        <h1 className="text-2xl font-semibold text-[#f1f3f4]">{PROFILE.name}</h1>
        <p className="text-sm text-[#9aa0a6]">{PROFILE.role}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#e3e3e3]">{PROFILE.bio}</p>

        <section className="mt-5 flex flex-wrap gap-2">
          {
            PROFILE.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-[#333537] bg-[#131314] px-3 py-1 text-xs text-[#9aa0a6]">{skill}</span>
            ))
          }
        </section>

        <nav className="mt-5 flex flex-wrap gap-2">
          {
            PROFILE.socials.map((social) => (
              <a
                key={social.label} href={social.url} target="_blank" rel="noreferrer" className="rounded-full border border-[#333537] px-4 py-1.5 text-xs font-medium text-[#e3e3e3] transition hover:bg-[#282a2c]">
                {social.label}
              </a>
            ))
          }
        </nav>

        <button onClick={handleCopyEmail} className={`mt-6 w-full rounded-full py-2.5 text-sm font-medium transition ${copied
            ? 'bg-emerald-500 text-slate-950'
            : 'bg-[#e3e3e3] text-[#131314] hover:bg-white'
          }`}>
          {
            copied ? 'Email Copied' : "Copy Email"
          }
        </button>

      </article>
    </main>
  )
}