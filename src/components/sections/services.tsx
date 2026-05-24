'use client';

import {
  Palette,
  ShoppingCart,
  Code2,
  Plug,
  Search,
  Wrench,
  ArrowUpRight,
} from 'lucide-react';
import SectionWrapper from '@/components/section-wrapper';
import { StaggerContainer, StaggerItem } from '@/components/section-wrapper';

const services = [
  {
    icon: Palette,
    title: 'Web Design & Development',
    description:
      'Pixel-perfect, responsive websites that captivate your audience with stunning visuals and seamless user experiences. From concept to deployment.',
    delay: 0,
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description:
      'Custom Shopify stores and bespoke e-commerce platforms that maximize conversions, streamline operations, and scale with your business.',
    delay: 0.1,
  },
  {
    icon: Code2,
    title: 'Web App Development',
    description:
      'Full-stack web applications built with modern frameworks — React, Next.js, Node.js — engineered for performance, security, and scale.',
    delay: 0.2,
  },
  {
    icon: Plug,
    title: 'API Development & Integration',
    description:
      'RESTful and GraphQL APIs, third-party integrations, payment gateways, and microservices architecture that power your digital ecosystem.',
    delay: 0.3,
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description:
      'Data-driven SEO strategies including technical audits, on-page optimization, Core Web Vitals, and content strategy to dominate search rankings.',
    delay: 0.4,
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    description:
      'Ongoing website maintenance, performance monitoring, security updates, and 24/7 support to keep your digital presence running flawlessly.',
    delay: 0.5,
  },
];

export default function Services() {
  return (
    <SectionWrapper id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-indigo-400 uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="section-heading mt-3">
            Services That <span className="gradient-text">Elevate</span>
          </h2>
          <p className="section-subheading">
            From stunning designs to robust backends — we deliver end-to-end digital solutions
            that drive real business growth.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <div
                className="glass-card-hover p-8 group"
                style={{ animationDelay: `${service.delay}s` }}
              >
                <div className="animate-float" style={{ animationDelay: `${service.delay * 2}s` }}>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <service.icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="font-syne text-xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <button className="inline-flex items-center text-sm text-indigo-400 hover:text-indigo-300 transition-colors group/link">
                    Learn More
                    <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
