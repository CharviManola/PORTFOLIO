import { useEffect, useMemo, useState } from 'react';
import ProjectModal from './components/ProjectModal';
import { useScrollReveal } from './hooks/useScrollReveal';

const featuredProjects = [
  {
    id: 'montecarlo',
    title: 'MonteCarlo Systems',
    subtitle: 'Renewable energy decision engine',
    achievement: 'Top 25 HackIndia Spark 4',
    bullets: ['5,000 scenario simulation', '56-hour early crisis detection', '35–40% cost & carbon reduction'],
    problem: 'Grid planners lacked precise impact estimates for renewable deployment under uncertainty.',
    solution: 'Built a Monte Carlo decision engine that simulates energy scenarios and optimizes dispatch strategy.',
    impact: ['Reduced projection error by 26%', 'Delivered 40% faster scenario insights', 'Improved operational readiness for renewable adoption'],
    tech: ['Python', 'Streamlit', 'NumPy', 'Pandas', 'SciPy', 'PuLP']
  },
  {
    id: 'knowverse',
    title: 'KnowVerse AI',
    subtitle: 'Enterprise knowledge assistant',
    achievement: 'Semantic search powered by Pinecone',
    bullets: ['RAG-based document retrieval', 'Context-aware AI answers', 'Google Gemini integration'],
    problem: 'Teams struggled to access key knowledge from scattered documents and product data.',
    solution: 'Delivered an AI assistant that retrieves and synthesizes answers from enterprise content.',
    impact: ['Improved employee search efficiency by 33%', 'Reduced knowledge lookup time by 55%', 'Enabled faster decision making across teams'],
    tech: ['React', 'Tailwind CSS', 'Spring Boot', 'Google Gemini', 'Pinecone']
  }
];

const skillGroups = [
  { title: 'Languages', items: ['Java', 'Python', 'C'] },
  { title: 'Frontend', items: ['React', 'Tailwind CSS', 'JavaScript'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'Spring Boot'] },
  { title: 'Databases', items: ['MongoDB', 'MySQL'] },
  { title: 'AI / ML', items: ['Scikit-learn', 'Streamlit'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Pinecone', 'Google Gemini'] }
];

const otherProjects = [
  {
    title: 'Workaxis',
    description: 'RBAC workflow system with analytics and role-aware orchestration.',
    tech: ['Express.js', 'React', 'MongoDB']
  },
  {
    title: 'Intelligent Booking System',
    description: 'Real-time scheduling with adaptive availability and booking logic.',
    tech: ['Node.js', 'MySQL', 'React']
  },
  {
    title: 'CampusInsight AI',
    description: 'ML dashboard for student performance prediction and academic insights.',
    tech: ['Python', 'Scikit-learn', 'Streamlit']
  },
  {
    title: 'Library Management System',
    description: 'AngularJS portal with REST APIs and automated library operations.',
    tech: ['AngularJS', 'Spring Boot', 'MySQL']
  },
  {
    title: 'Student Management System',
    description: 'Django MVC portal for academic data workflows and role-based access.',
    tech: ['Django', 'Python', 'PostgreSQL']
  }
];

const statTargets = [
  { label: 'Projects Built', value: 6, suffix: '+' },
  { label: 'Technologies', value: 10, suffix: '+' },
  { label: 'Hackathon Finalist', value: 25, suffix: '' }
];

function formatNumber(value: number, suffix = '') {
  return `${value}${suffix}`;
}

function App() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [counters, setCounters] = useState(statTargets.map(() => 0));
  const [statsVisible, setStatsVisible] = useState(false);

  useScrollReveal();

  const activeProject = useMemo(
    () => featuredProjects.find(project => project.id === selectedProject) ?? null,
    [selectedProject]
  );

  useEffect(() => {
    if (!statsVisible) return;

    const timers = statTargets.map((target, index) => {
      let current = 0;
      const duration = 900;
      const step = Math.max(1, Math.floor(duration / target.value));
      const interval = window.setInterval(() => {
        current += 1;
        setCounters(prev => {
          const next = [...prev];
          next[index] = current;
          return next;
        });
        if (current >= target.value) {
          window.clearInterval(interval);
        }
      }, step);
      return interval;
    });

    return () => timers.forEach(timer => window.clearInterval(timer));
  }, [statsVisible]);

  useEffect(() => {
    const stats = document.querySelector('#hero-stats');
    if (!stats) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(stats);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative overflow-hidden bg-[#0a0a0f] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.22),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.16),transparent_22%)]" />
      <div className="pointer-events-none absolute left-[-10%] top-20 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10%] top-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
      <main className="relative mx-auto max-w-[1400px] px-6 py-10 sm:px-10 lg:px-14">
        <section id="landing" className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0d0d17]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.28),transparent_20%),radial-gradient(circle_at_bottom_left,rgba(6,182,212,0.18),transparent_26%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.05fr,0.95fr] items-center">
            <div className="space-y-8">
              <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/70">CHARVI MANOLA</p>
              <div className="space-y-4">
                <h1 className="text-5xl font-semibold leading-[0.96] text-white sm:text-6xl lg:text-7xl">
                  Charvi <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-300">Manola</span>
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                  Full Stack & AI Developer building scalable and intelligent systems.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: 'Age', value: '20' },
                  { label: 'Location', value: 'Delhi, India' },
                  { label: 'Phone', value: '+91 8851281517' },
                  { label: 'Email', value: 'c4harvi02@gmail.com' }
                ].map(card => (
                  <div key={card.label} className="rounded-[1.75rem] border border-cyan-500/25 bg-cyan-550/[0.08] p-5 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/50">
                    <p className="text-[0.7rem] uppercase tracking-[0.28em] text-slate-400">{card.label}</p>
                    <p className="mt-3 text-lg font-semibold text-white">{card.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a href="#featured" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                  View Projects
                </a>
                <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-950/20 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-950/40">
                  Contact
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-cyan-500/30 via-blue-500/15 to-indigo-400/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#11131f]/90 p-8 shadow-[0_0_50px_rgba(6,182,212,0.35)]">
                <div className="flex h-[560px] w-full flex-col justify-between rounded-[2.5rem] bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-950 p-8 text-white shadow-inner">
                  <div>
                    <span className="inline-flex rounded-full bg-cyan-400/15 px-4 py-2 text-xs uppercase tracking-[0.4em] text-cyan-200">
                      Design-led systems
                    </span>
                    <h3 className="mt-8 text-3xl font-semibold text-white">Strategic product engineering</h3>
                    <p className="mt-4 text-slate-300 leading-8">
                      Building interfaces, APIs, and AI workflows with clarity, reliability, and polished execution.
                    </p>
                  </div>
                  <div className="grid gap-4">
                    {['Fast delivery', 'Scalable architecture', 'AI-aware UX'].map(item => (
                      <div key={item} className="rounded-[2rem] border border-cyan-500/20 bg-[#020617]/80 px-5 py-4 text-sm text-slate-200 shadow-sm">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="hero-stats" className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
            {statTargets.map((item, index) => (
              <div key={item.label} className="rounded-[2rem] border border-white/10 bg-[#10121f]/80 p-6 text-center shadow-soft transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <p className="text-4xl font-semibold text-white">{formatNumber(counters[index], item.suffix)}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0d0d17]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-12">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative grid gap-12 lg:grid-cols-[1.05fr,0.95fr] items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">About</p>
              <h2 className="text-4xl font-semibold text-white sm:text-5xl">Bridging code, AI and real systems with clarity.</h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                I deliver production-ready products by combining full-stack expertise with AI workflows, strong architecture, and measurable product outcomes.
              </p>
              <div className="space-y-4 rounded-[2rem] border border-white/10 bg-[#10121f]/80 p-8 shadow-soft">
                {[
                  'Scalable web platforms',
                  'AI-enabled decision tools',
                  'Data-driven backend services',
                  'Secure integrations'
                ].map(item => (
                  <div key={item} className="flex items-start gap-4">
                    <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                    <p className="text-slate-300 leading-7">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-white/10 bg-[#11131f]/80 p-8 shadow-soft">
              <div className="rounded-[2rem] border border-sky-500/15 bg-sky-500/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Approach</p>
                <p className="mt-4 text-slate-300 leading-7">
                  I blend engineering rigor with product-led UI and AI integration to create modern and dependable digital systems.
                </p>
              </div>
              <div className="mt-6 grid gap-4">
                {['System design', 'AI-enabled automation', 'Production-grade APIs'].map(item => (
                  <div key={item} className="rounded-[1.75rem] border border-white/10 bg-[#0a0a0f]/80 p-5 text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0d0d17]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-12">
          <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-gradient-to-tr from-cyan-600/20 to-blue-500/15 blur-3xl" />
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-[auto,1fr] sm:items-end">
              <div className="rounded-[2rem] border border-white/10 bg-[#10121f]/80 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Skills</p>
                <h2 className="mt-4 text-4xl font-semibold text-white">Core engineering and AI stack.</h2>
              </div>
              <p className="text-slate-300 leading-8">
                Clean layout with equal spacing for every category, highlighting the tools and languages I use every day.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {skillGroups.map(group => (
                <div key={group.title} className="rounded-[2rem] border border-cyan-500/20 bg-gradient-to-br from-cyan-950/30 to-blue-950/30 p-6 shadow-soft transition hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{group.title}</p>
                  <div className="mt-5 grid gap-3">
                    {group.items.map(skill => (
                      <span key={skill} className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="featured" className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0d0d17]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-12">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-gradient-to-bl from-cyan-500/20 to-indigo-600/15 blur-3xl" />
          <div className="space-y-10">
            <div className="grid gap-4 sm:grid-cols-[auto,1fr] sm:items-end">
              <div className="rounded-[2rem] border border-white/10 bg-[#10121f]/80 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Featured</p>
                <h2 className="mt-4 text-4xl font-semibold text-white">Key projects with clear outcomes.</h2>
              </div>
              <p className="text-slate-300 leading-8">
                Alternating layout and polished cards show the work, technology, and the business-side outcomes.
              </p>
            </div>

            {featuredProjects.map((project, index) => (
              <div key={project.id} className={`grid gap-8 items-center rounded-[2.5rem] border border-white/10 bg-[#10121f]/80 p-8 shadow-soft transition hover:-translate-y-1 ${index % 2 === 0 ? 'lg:grid-cols-[0.9fr,1.1fr]' : 'lg:grid-cols-[1.1fr,0.9fr]'} `}>
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-cyan-500/15 via-indigo-500/12 to-blue-400/0 p-6 shadow-soft">
                    <div className="h-[360px] rounded-[2rem] bg-[#0a0a0f] bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.3),transparent_28%)]" />
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 px-4 py-2 text-xs uppercase tracking-[0.24em] text-cyan-200 border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.25)]">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
                    {project.achievement}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-3xl font-semibold text-white">{project.title}</h3>
                    <p className="text-lg text-slate-300">{project.subtitle}</p>
                  </div>
                  <div className="grid gap-3">
                    {project.bullets.map(bullet => (
                      <div key={bullet} className="rounded-[1.75rem] border border-white/10 bg-[#0a0a0f]/80 p-4 text-slate-300">
                        {bullet}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(tool => (
                      <span key={tool} className="rounded-full border border-white/10 bg-[#0a0a0f]/80 px-3 py-1 text-xs text-slate-200">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project.id)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
                  >
                    Learn more
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0d0d17]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-12">
          <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-600/18 to-cyan-500/12 blur-3xl" />
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-[auto,1fr] sm:items-end">
              <div className="rounded-[2rem] border border-white/10 bg-[#10121f]/80 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Other projects</p>
                <h2 className="mt-4 text-4xl font-semibold text-white">Additional work.</h2>
              </div>
              <p className="text-slate-300 leading-8">
                A consistent grid with equal cards and balanced spacing.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {otherProjects.map(project => (
                <div key={project.title} className="group overflow-hidden rounded-[2rem] border border-cyan-500/20 bg-gradient-to-br from-cyan-950/25 to-blue-950/20 p-6 shadow-soft transition hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]">
                  <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs text-cyan-200 border border-cyan-500/30">Project</div>
                    <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                    <p className="text-slate-300 leading-7">{project.description}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map(tool => (
                      <span key={tool} className="rounded-full border border-white/10 bg-[#0a0a0f]/80 px-3 py-1 text-xs text-slate-200">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0d0d17]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-12">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="space-y-10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Achievement</p>
            <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-cyan-500/30 bg-gradient-to-br from-cyan-950/40 to-indigo-950/30 p-10 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
              <h2 className="text-4xl font-semibold text-white">Top 25 Finalist — HackIndia Spark 4</h2>
              <p className="mt-4 text-slate-300 leading-8">
                Recognized for building a Monte Carlo decision engine that delivers early crisis detection and optimized energy outcomes.
              </p>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0d0d17]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-12">
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="space-y-10">
            <div className="grid gap-4 sm:grid-cols-[auto,1fr] sm:items-end">
              <div className="rounded-[2rem] border border-white/10 bg-[#10121f]/80 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Education</p>
                <h2 className="mt-4 text-4xl font-semibold text-white">Academic foundation.</h2>
              </div>
              <p className="text-slate-300 leading-8">
                A clean, elevated layout that keeps your credentials visible without clutter.
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="rounded-[2rem] border border-white/10 bg-[#10121f]/80 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">B.Tech CSE</p>
                <p className="mt-3 text-xl font-semibold text-white">NIET</p>
                <p className="mt-2 text-slate-300">CGPA: 9.03</p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-[#10121f]/80 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Class XII</p>
                <p className="mt-3 text-xl font-semibold text-white">87%</p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-[#10121f]/80 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Class X</p>
                <p className="mt-3 text-xl font-semibold text-white">96%</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0d0d17]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-12">
          <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Contact</p>
            <h2 className="mt-4 text-4xl font-semibold text-white">Let’s build your next product with data and AI.</h2>
            <p className="mx-auto mt-4 max-w-3xl text-slate-300 leading-8">
              Reach out for collaboration, enterprise solutions, or AI system design.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href="mailto:c4harvi02@gmail.com" className="rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 px-7 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                Email me
              </a>
              <a href="https://github.com/charvimanola" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/20 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-400 hover:text-cyan-100 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]">
                <span>🐙</span> GitHub
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/20 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-400 hover:text-cyan-100 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]">
                <span>💼</span> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <ProjectModal open={Boolean(activeProject)} onClose={() => setSelectedProject(null)} project={activeProject} />
    </div>
  );
}

export default App;
