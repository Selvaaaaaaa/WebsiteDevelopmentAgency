'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import SectionWrapper from '@/components/section-wrapper';
import { SkeletonCard } from '@/components/skeleton';
import { supabase } from '@/lib/supabase';
import type { Project } from '@/lib/database.types';

const categories = ['All', 'Web App', 'E-Commerce', 'Landing Page', 'Dashboard'] as const;

// Fallback data for when Supabase is not configured
const fallbackProjects: Project[] = [
  {
    id: '1',
    title: 'NovaPay Finance Dashboard',
    description: 'A comprehensive fintech dashboard with real-time analytics, transaction monitoring, and AI-powered fraud detection.',
    category: 'Dashboard',
    thumbnail_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    live_url: '#',
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Luxe Threads E-Commerce',
    description: 'Premium fashion e-commerce platform with AR try-on feature and personalized recommendations.',
    category: 'E-Commerce',
    thumbnail_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    live_url: '#',
    tags: ['Next.js', 'Shopify', 'Stripe'],
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'MindFlow Meditation App',
    description: 'A calming wellness web application with guided meditation sessions and progress tracking.',
    category: 'Web App',
    thumbnail_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    live_url: '#',
    tags: ['React', 'Node.js', 'Framer Motion'],
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'GreenVolt Energy Landing',
    description: 'High-converting landing page for a renewable energy startup with 340% lead gen improvement.',
    category: 'Landing Page',
    thumbnail_url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    live_url: '#',
    tags: ['Next.js', 'Tailwind CSS', 'Vercel'],
    featured: false,
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'CloudSync SaaS Platform',
    description: 'Enterprise-grade file synchronization platform with E2E encryption and team collaboration.',
    category: 'Web App',
    thumbnail_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    live_url: '#',
    tags: ['Next.js', 'AWS S3', 'PostgreSQL'],
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'HealthPulse Analytics',
    description: 'Healthcare analytics dashboard for hospital administrators with predictive modeling.',
    category: 'Dashboard',
    thumbnail_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    live_url: '#',
    tags: ['Next.js', 'D3.js', 'PostgreSQL'],
    featured: false,
    created_at: new Date().toISOString(),
  },
];

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects(data || fallbackProjects);
    } catch {
      setProjects(fallbackProjects);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <SectionWrapper id="work">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-indigo-400 uppercase tracking-wider">
            Our Portfolio
          </span>
          <h2 className="section-heading mt-3">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="section-subheading">
            A showcase of digital products we&apos;ve crafted for clients
            across industries.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-white/[0.03] text-gray-400 border border-white/5 hover:border-indigo-500/30 hover:text-indigo-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="glass-card-hover overflow-hidden group">
                    {/* Thumbnail */}
                    <div className="relative h-52 overflow-hidden">
                      {project.thumbnail_url ? (
                        <Image
                          src={project.thumbnail_url}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-indigo-500/10 to-cyan-500/5" />
                      )}
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-space-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <a
                          href={project.live_url || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-sm"
                        >
                          View Case Study
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </a>
                      </div>
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 text-xs font-medium text-indigo-300 bg-indigo-500/20 backdrop-blur-sm rounded-full border border-indigo-500/20">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="font-syne text-lg font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags?.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-xs text-gray-400 bg-white/[0.03] border border-white/5 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </SectionWrapper>
  );
}
