import React, { useEffect, useRef, useState } from 'react';

const NAV_MENUS: Record<string, { label: string; desc: string; href: string }[]> = {
  Products: [
    { label: 'Video Detection', desc: 'Detect manipulated & AI-generated video', href: '#products' },
    { label: 'Audio Detection', desc: 'Identify synthetic voice & audio', href: '#products' },
    { label: 'Text Detection', desc: 'Verify AI-generated text content', href: '#products' },
  ],
  Solution: [
    { label: 'Media & Journalism', desc: 'Protect integrity of reporting', href: '#solutions' },
    { label: 'Education', desc: 'Uphold academic integrity', href: '#solutions' },
    { label: 'Enterprises', desc: 'Reduce synthetic media risk', href: '#solutions' },
    { label: 'Individuals', desc: 'Verify content you see online', href: '#solutions' },
  ],
  Resources: [
    { label: 'How It Works', desc: '3-step verification workflow', href: '#how-it-works' },
    { label: 'Documentation', desc: 'Guides & API reference', href: '#resources' },
    { label: 'Trust & Safety', desc: 'Privacy & security practices', href: '#resources' },
  ],
  Company: [
    { label: 'About', desc: 'Our mission & team', href: '#company' },
    { label: 'Blog', desc: 'Research & product updates', href: '#company' },
    { label: 'Contact', desc: 'Get in touch with us', href: '#company' },
  ],
};

function CybarLogo({
  className = 'h-8 w-8',
  variant = 'dark',
}: {
  className?: string;
  /** 'dark' = black mark for light surfaces, 'light' = white mark for dark surfaces */
  variant?: 'dark' | 'light';
}) {
  if (variant === 'light') {
    return (
      <img src="/images/cybar-logo-light.png" alt="Cybar AI" className={`${className} object-contain`} />
    );
  }
  return (
    <picture className="contents">
      <source media="(prefers-color-scheme: dark)" srcSet="/images/cybar-logo-light.png" />
      <img src="/images/cybar-logo.png" alt="Cybar AI" className={`${className} object-contain`} />
    </picture>
  );
}

const WAVEFORM_BARS = [
  18, 28, 22, 40, 32, 48, 24, 36, 56, 44, 64, 52, 34, 46, 26, 38, 60, 48, 30, 42,
  54, 36, 22, 34, 46, 58, 40, 28, 44, 52, 32, 24, 38, 48, 26, 20,
];

export default function LandingPage() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center">
            <CybarLogo className="h-8 w-8" />
            <span className="-ml-1 text-lg font-bold tracking-tight text-slate-900">ybar AI</span>
          </a>

          <nav ref={navRef} className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            {(['Products', 'Solution'] as const).map((key) => (
              <div key={key} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === key ? null : key)}
                  className="flex items-center gap-1 hover:text-slate-900"
                >
                  {key}{' '}
                  <span
                    className={`text-xs text-slate-400 transition-transform ${
                      openMenu === key ? 'rotate-180' : ''
                    }`}
                  >
                    ▾
                  </span>
                </button>
                {openMenu === key && (
                  <div className="absolute left-0 top-full z-40 mt-3 w-64 rounded-xl border border-slate-200/80 bg-white p-2 shadow-lg">
                    {NAV_MENUS[key].map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-lg px-3 py-2 transition hover:bg-violet-50"
                      >
                        <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                        <p className="text-xs text-slate-500">{item.desc}</p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a href="#pricing" className="hover:text-slate-900">
              Pricing
            </a>
            {(['Resources', 'Company'] as const).map((key) => (
              <div key={key} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === key ? null : key)}
                  className="flex items-center gap-1 hover:text-slate-900"
                >
                  {key}{' '}
                  <span
                    className={`text-xs text-slate-400 transition-transform ${
                      openMenu === key ? 'rotate-180' : ''
                    }`}
                  >
                    ▾
                  </span>
                </button>
                {openMenu === key && (
                  <div className="absolute left-0 top-full z-40 mt-3 w-64 rounded-xl border border-slate-200/80 bg-white p-2 shadow-lg">
                    {NAV_MENUS[key].map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-lg px-3 py-2 transition hover:bg-violet-50"
                      >
                        <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                        <p className="text-xs text-slate-500">{item.desc}</p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#login"
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Log In
            </a>
            <a
              href="#trial"
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-violet-50/80 via-purple-50/40 to-white pb-16 pt-14 lg:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-700">
              Trusted Verification for Digital Content
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
              Verify the authenticity of your digital content
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              CYBARAI detects AI-generated and manipulated media in video, audio, and text, giving
              you clear assessments and evidence you can trust.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#analyze"
                className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
              >
                Analyze Media <span aria-hidden="true">→</span>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="text-violet-600">✓</span> No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-violet-600">✓</span> Fast results
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-violet-600">✓</span> Trusted by media, education, and
                enterprise teams
              </span>
            </div>
          </div>

          {/* Right App Preview Mockup */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-violet-950/5">
              <div className="grid grid-cols-12">
                {/* Mockup Sidebar */}
                <div className="col-span-4 hidden border-r border-slate-100 bg-slate-50/70 p-4 sm:flex sm:flex-col sm:justify-between">
                  <div>
                    <div className="flex items-center">
                      <CybarLogo className="h-5 w-5" />
                      <span className="-ml-0.5 text-xs font-bold text-slate-900">ybar AI</span>
                    </div>
                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Workspace
                    </p>
                    <ul className="mt-2 space-y-1 text-xs">
                      <li className="rounded-md px-2.5 py-1.5 text-slate-600">Home</li>
                      <li className="rounded-md bg-violet-100/80 px-2.5 py-1.5 font-medium text-violet-700">
                        Scan content
                      </li>
                      <li className="rounded-md px-2.5 py-1.5 text-slate-600">Scan history</li>
                    </ul>
                  </div>

                  <div className="mt-8 flex items-center gap-2 border-t border-slate-200/70 pt-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-100 text-[10px] font-bold text-violet-700">
                      AM
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-slate-800">Alex Morgan</p>
                      <p className="text-[10px] text-slate-400">Account</p>
                    </div>
                  </div>
                </div>

                {/* Mockup Main */}
                <div className="col-span-12 p-5 sm:col-span-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400">Home / Scan content / Audio / Results</p>
                      <h3 className="mt-0.5 text-sm font-bold text-slate-900">Detection results</h3>
                    </div>
                    <span className="rounded-md bg-violet-600 px-2.5 py-1 text-[10px] font-medium text-white">
                      Scan another →
                    </span>
                  </div>

                  {/* Outcome Card */}
                  <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3.5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          Detection Outcome
                        </p>
                        <p className="mt-1 text-sm font-bold text-amber-800">Likely AI-generated</p>
                        <p className="mt-0.5 text-[11px] text-slate-600">
                          Indicators associated with AI generation were identified.
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                        ✓ Completed
                      </span>
                    </div>
                  </div>

                  {/* Evidence + Info */}
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200/80 p-3">
                      <p className="text-[11px] font-semibold text-slate-800">Detection evidence</p>
                      <p className="text-[10px] text-slate-400">Findings available for this scan</p>
                      <div className="mt-3 flex h-12 items-center gap-[2px]">
                        {WAVEFORM_BARS.map((height, idx) => (
                          <span
                            key={idx}
                            style={{ height: `${height}%` }}
                            className={`w-1 rounded-full ${
                              idx >= 16 && idx <= 26 ? 'bg-amber-500' : 'bg-indigo-400/70'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="mt-1 flex justify-between text-[9px] text-slate-400">
                        <span>00:00</span>
                        <span>00:36</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 p-3">
                      <p className="text-[11px] font-semibold text-slate-800">Content information</p>
                      <p className="mt-1.5 rounded bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-700">
                        Voice recording.mp3
                      </p>
                      <dl className="mt-2 space-y-1 text-[10px]">
                        <div className="flex justify-between">
                          <dt className="text-slate-400">Detection type</dt>
                          <dd className="font-medium text-slate-700">Audio</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-400">Submission</dt>
                          <dd className="font-medium text-slate-700">File upload</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-400">Status</dt>
                          <dd className="font-medium text-emerald-600">Completed</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Feature Cards */}
        <div id="products" className="mx-auto mt-14 grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          {[
            {
              title: 'Video detection',
              desc: 'Detect AI-generated or manipulated videos with reliable assessments and supporting evidence.',
              icon: '🎬',
            },
            {
              title: 'Audio detection',
              desc: 'Detect synthetic or AI-generated audio, with evidence such as highlighted waveform segments.',
              icon: '〰️',
            },
            {
              title: 'Text detection',
              desc: 'Check if text was generated by AI or manipulated, with a clear, explainable assessment.',
              icon: '📄',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-violet-200 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-lg text-violet-600">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-end text-violet-600 transition group-hover:translate-x-1">
                →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-violet-50/50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-700">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Get verified results in 3 simple steps
          </h2>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
              {[
                {
                  step: '1',
                  title: 'Upload',
                  desc: 'Upload a video, audio, or text file (or paste content) to start your analysis.',
                },
                {
                  step: '2',
                  title: 'Analyze',
                  desc: 'Our AI models assess the content for AI generation or manipulation.',
                },
                {
                  step: '3',
                  title: 'Get results',
                  desc: 'Receive a clear assessment with a detection outcome and supporting evidence.',
                },
              ].map((s) => (
                <div key={s.step}>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-200 bg-white text-sm font-bold text-slate-900 shadow-sm">
                    {s.step}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    🛡️
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-amber-800">Likely AI-generated</p>
                    <p className="mt-0.5 text-xs text-slate-600">Confidence 92%</p>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[92%] rounded-full bg-violet-600" />
                    </div>
                  </div>
                </div>
                <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-700">
                  <div className="flex items-center justify-between">
                    <span>Key findings</span>
                    <span className="text-slate-400">›</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>View evidence</span>
                    <span className="text-slate-400">›</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why CYBARAI */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-700">
            Why CYBARAI
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            A verification platform built on trust
          </h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Accurate assessments',
                desc: 'State-of-the-art AI models deliver reliable, consistent results.',
                icon: '🛡️',
              },
              {
                title: 'Transparent evidence',
                desc: 'Go beyond a verdict with explainable findings, such as highlighted segments and key indicators.',
                icon: '📊',
              },
              {
                title: 'Privacy and security',
                desc: 'Your files are processed securely, with privacy controls and automatic deletion.',
                icon: '🔒',
              },
              {
                title: 'Built for everyone',
                desc: 'Simple, intuitive, and powerful for both individuals and teams across organizations.',
                icon: '👥',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-base text-violet-600">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="solutions" className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-700">
            Use Cases
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Trusted across key industries
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Media & Journalism',
                desc: 'Verify content, identify manipulation, and protect the integrity of reporting.',
                icon: '📰',
              },
              {
                title: 'Education',
                desc: 'Assess the authenticity of student work and uphold academic integrity.',
                icon: '🎓',
              },
              {
                title: 'Enterprises',
                desc: 'Reduce risk from synthetic media and misinformation across your organization.',
                icon: '🏢',
              },
              {
                title: 'Individuals',
                desc: 'Check the authenticity of content you see, hear, and read online.',
                icon: '👤',
              },
            ].map((u) => (
              <div
                key={u.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-base text-violet-600">
                  {u.icon}
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{u.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-gradient-to-r from-violet-100/80 via-purple-50 to-violet-100/70 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Start verifying content with CYBARAI today
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
                Detect AI-generated and manipulated video, audio, and text with clear results and
                evidence.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600">
                <span>
                  <span className="text-violet-600">✓</span> No credit card required
                </span>
                <span>
                  <span className="text-violet-600">✓</span> Fast results
                </span>
                <span>
                  <span className="text-violet-600">✓</span> Trusted by teams worldwide
                </span>
              </div>
            </div>

            <a
              href="#trial"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
            >
              Start Free Trial <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-6">
            <div className="md:col-span-2">
              <div className="flex items-center">
                <CybarLogo className="h-8 w-8" />
                <span className="-ml-1 text-lg font-bold text-slate-900">ybar AI</span>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Detect. Verify. Build a more trusted internet.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900">Products</h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-500">
                <li>Video Detection</li>
                <li>Audio Detection</li>
                <li>Text Detection</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900">Solution</h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-500">
                <li>Media &amp; Journalism</li>
                <li>Education</li>
                <li>Enterprises</li>
                <li>Individuals</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900">Company</h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-500">
                <li>About</li>
                <li>Blog</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900">Resources</h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-500">
                <li>Help Center</li>
                <li>Documentation</li>
                <li>Trust &amp; Safety</li>
                <li>API</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} CYBARAI. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#privacy" className="hover:text-slate-600">
                Privacy
              </a>
              <a href="#terms" className="hover:text-slate-600">
                Terms
              </a>
              <a href="#security" className="hover:text-slate-600">
                Security
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
