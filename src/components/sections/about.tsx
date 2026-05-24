'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Zap,
  Shield,
  Gauge,
  Users,
  Code2,
  HeartHandshake,
} from 'lucide-react';
import { LinkedinIcon } from '@/components/social-icons';
import SectionWrapper from '@/components/section-wrapper';
import { StaggerContainer, StaggerItem } from '@/components/section-wrapper';
import { SkeletonTeamCard } from '@/components/skeleton';
import { supabase } from '@/lib/supabase';
import type { TeamMember } from '@/lib/database.types';

const fallbackTeam: TeamMember[] = [
  {
    id: '1',
    name: 'Karthik Selvam',
    role: 'Founder & Lead Developer',
    photo_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    linkedin_url: 'https://linkedin.com/in/karthikselvam',
    display_order: 1,
  },
  {
    id: '2',
    name: 'Divya Raghavan',
    role: 'Creative Director & UI/UX',
    photo_url: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
    linkedin_url: 'https://linkedin.com/in/divyaraghavan',
    display_order: 2,
  },
  {
    id: '3',
    name: 'Arun Prakash',
    role: 'Senior Full-Stack Developer',
    photo_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    linkedin_url: 'https://linkedin.com/in/arunprakash',
    display_order: 3,
  },
  {
    id: '4',
    name: 'Meera Nair',
    role: 'Project Manager & SEO',
    photo_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    linkedin_url: 'https://linkedin.com/in/meeranair',
    display_order: 4,
  },
];

const whyChooseUs = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized for Core Web Vitals with sub-2s load times.',
  },
  {
    icon: Shield,
    title: 'Security First',
    description: 'Enterprise-grade security practices baked into every project.',
  },
  {
    icon: Gauge,
    title: 'Performance Obsessed',
    description: '99+ Lighthouse scores across performance, SEO, and accessibility.',
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    description: 'A dedicated project manager and development team for every client.',
  },
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Maintainable, well-documented code with full source ownership.',
  },
  {
    icon: HeartHandshake,
    title: 'Long-term Partnership',
    description: 'We don\'t disappear after launch — ongoing support and growth strategy.',
  },
];

export default function About() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const { data, error } = await supabase
        .from('team')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setTeam(data?.length ? data : fallbackTeam);
    } catch {
      setTeam(fallbackTeam);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SectionWrapper id="about">
      <div className="max-w-7xl mx-auto">
        {/* Agency Story */}
        <div className="text-center mb-20">
          <span className="text-sm font-medium text-cyan-400 uppercase tracking-wider">
            About Us
          </span>
          <h2 className="section-heading mt-3">
            The Studio Behind <span className="gradient-text-reverse">The Pixels</span>
          </h2>
          <div className="max-w-3xl mx-auto mt-8">
            <p className="text-gray-400 leading-relaxed text-lg">
              PixelForge Studio was born from a simple belief: every business deserves
              a digital presence that&apos;s not just functional, but extraordinary.
              Founded in Coimbatore, we&apos;ve grown into a tight-knit team of designers,
              developers, and strategists who are obsessed with crafting web experiences
              that defy conventions.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg mt-4">
              With over 150 projects delivered across fintech, e-commerce, SaaS, and
              healthcare, we bring a rare blend of creative vision and technical mastery
              to every engagement. Our anti-gravity approach means we challenge the
              status quo — lifting your brand above the competition.
            </p>
          </div>
        </div>

        {/* Team Grid */}
        <div className="mb-24">
          <h3 className="font-syne text-2xl font-bold text-white text-center mb-12">
            Meet the <span className="gradient-text">Team</span>
          </h3>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <SkeletonTeamCard key={i} />
              ))}
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {team.map((member) => (
                <StaggerItem key={member.id}>
                  <div className="glass-card-hover p-6 text-center group">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 ring-2 ring-transparent group-hover:ring-indigo-500/40 transition-all duration-500">
                      {member.photo_url ? (
                        <Image
                          src={member.photo_url}
                          alt={member.name}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-2xl">
                          {member.name[0]}
                        </div>
                      )}
                    </div>
                    <h4 className="font-syne font-bold text-white text-sm">
                      {member.name}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">{member.role}</p>
                    {member.linkedin_url && (
                      <a
                        href={member.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.03] border border-white/5 text-gray-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-all mt-3"
                      >
                        <LinkedinIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>

        {/* Why Choose Us */}
        <div>
          <h3 className="font-syne text-2xl font-bold text-white text-center mb-12">
            Why Choose <span className="gradient-text">PixelForge?</span>
          </h3>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((reason) => (
              <StaggerItem key={reason.title}>
                <div className="glass-card-hover p-6 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/5 border border-indigo-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <reason.icon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <h4 className="font-syne font-bold text-white mb-2">
                    {reason.title}
                  </h4>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </SectionWrapper>
  );
}
