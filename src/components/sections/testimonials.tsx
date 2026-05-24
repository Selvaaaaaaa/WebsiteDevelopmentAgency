'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import Image from 'next/image';
import SectionWrapper from '@/components/section-wrapper';
import { SkeletonTestimonial } from '@/components/skeleton';
import { supabase } from '@/lib/supabase';
import type { Testimonial } from '@/lib/database.types';

const fallbackTestimonials: Testimonial[] = [
  {
    id: '1',
    client_name: 'Arjun Mehta',
    company: 'NovaPay Technologies',
    photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    review: 'PixelForge Studio transformed our vision into a stunning fintech dashboard. Their attention to detail, technical expertise, and commitment to deadlines exceeded all expectations.',
    rating: 5,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    client_name: 'Priya Krishnamurthy',
    company: 'Luxe Threads Fashion',
    photo_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    review: 'Working with PixelForge was an absolute game-changer. Our conversion rate jumped 280% after their redesign. They understood our brand aesthetics perfectly.',
    rating: 5,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    client_name: 'Rahul Deshmukh',
    company: 'GreenVolt Energy',
    photo_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    review: 'The landing page PixelForge created is a work of art. It perfectly communicates our sustainability mission while driving serious lead generation. 340% increase in qualified leads.',
    rating: 5,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    client_name: 'Sneha Iyer',
    company: 'MindFlow Wellness',
    photo_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    review: 'PixelForge built our meditation app from the ground up, and the result is nothing short of magical. The smooth animations and calming UI keep users engaged for 25+ minutes per session.',
    rating: 4,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    client_name: 'Vikram Patel',
    company: 'CloudSync Solutions',
    photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    review: 'As a B2B SaaS company, we needed a partner who understood enterprise requirements. PixelForge delivered a robust, scalable platform our clients trust with sensitive data.',
    rating: 5,
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTestimonials(data?.length ? data : fallbackTestimonials);
    } catch {
      setTestimonials(fallbackTestimonials);
    } finally {
      setIsLoading(false);
    }
  };

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (isPaused || testimonials.length === 0) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isPaused, testimonials.length, next]);

  return (
    <SectionWrapper id="testimonials">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-cyan-400 uppercase tracking-wider">
            Client Love
          </span>
          <h2 className="section-heading mt-3">
            What Our Clients <span className="gradient-text-reverse">Say</span>
          </h2>
        </div>

        {isLoading ? (
          <SkeletonTestimonial />
        ) : (
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-8 sm:p-12"
              >
                <Quote className="w-10 h-10 text-indigo-500/30 mb-6" />
                <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 italic">
                  &ldquo;{testimonials[current]?.review}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                    {testimonials[current]?.photo_url ? (
                      <Image
                        src={testimonials[current].photo_url!}
                        alt={testimonials[current].client_name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                        {testimonials[current]?.client_name[0]}
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-syne font-bold text-white">
                      {testimonials[current]?.client_name}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {testimonials[current]?.company}
                    </p>
                    <div className="flex gap-0.5 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < (testimonials[current]?.rating || 0)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-indigo-500/30 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-8 bg-indigo-500'
                        : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-indigo-500/30 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
