'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Compass, PenTool, Code, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Compass,
    title: 'Discovery & Strategy',
    description:
      'We deep-dive into your business goals, target audience, and competitive landscape to craft a tailored digital strategy.',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Design & Prototype',
    description:
      'Our designers create stunning, user-centric wireframes and high-fidelity mockups that bring your vision to life.',
  },
  {
    number: '03',
    icon: Code,
    title: 'Develop & Test',
    description:
      'Clean, scalable code meets rigorous testing. We build with modern tech stacks and ensure pixel-perfect implementation.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch & Support',
    description:
      'Seamless deployment, performance optimization, and ongoing support to ensure your digital product thrives.',
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section-padding relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-cyan-400 uppercase tracking-wider">
            How We Work
          </span>
          <h2 className="section-heading mt-3">
            Our <span className="gradient-text-reverse">Process</span>
          </h2>
          <p className="section-subheading">
            A proven four-step methodology that transforms ideas into
            high-performing digital products.
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-24 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

            <div className="grid grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative text-center group"
                >
                  {/* Number Circle */}
                  <div className="relative inline-flex items-center justify-center mb-8">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/5 border border-indigo-500/20 flex items-center justify-center group-hover:border-indigo-500/40 group-hover:shadow-lg group-hover:shadow-indigo-500/10 transition-all duration-500">
                      <step.icon className="w-8 h-8 text-indigo-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white font-syne">
                      {step.number}
                    </div>
                  </div>

                  <h3 className="font-syne text-lg font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-6"
            >
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/5 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                  <step.icon className="w-6 h-6 text-indigo-400" />
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px h-full bg-indigo-500/20 mt-3" />
                )}
              </div>
              <div className="pb-8">
                <span className="text-xs font-bold text-indigo-400 font-syne">
                  STEP {step.number}
                </span>
                <h3 className="font-syne text-lg font-bold text-white mt-1 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
