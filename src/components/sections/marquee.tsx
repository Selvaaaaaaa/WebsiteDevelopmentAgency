'use client';

const techStack = [
  'React',
  'Next.js',
  'Node.js',
  'Supabase',
  'TypeScript',
  'Tailwind CSS',
  'AWS',
  'PostgreSQL',
  'GraphQL',
  'Figma',
  'Docker',
  'Vercel',
];

export default function Marquee() {
  return (
    <section id="marquee" className="relative z-10 py-12 border-y border-white/5 overflow-hidden">
      <div className="marquee-container">
        <div className="marquee-track">
          {/* Duplicate the items for seamless loop */}
          {[...techStack, ...techStack].map((tech, i) => (
            <span key={i} className="inline-flex items-center mx-8">
              <span className="font-syne text-xl sm:text-2xl font-bold text-white/20 hover:text-indigo-400 transition-colors duration-300 whitespace-nowrap">
                {tech}
              </span>
              <span className="ml-8 text-indigo-500/40">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
