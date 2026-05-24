'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Mail,
  Phone,
  MapPin,
  Loader2,
  Send,
} from 'lucide-react';
import { InstagramIcon, LinkedinIcon, TwitterIcon, GithubIcon } from '@/components/social-icons';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';
import SectionWrapper from '@/components/section-wrapper';
import { useToast } from '@/components/toast';

const services = ['Web Design', 'Web App', 'E-Commerce', 'SEO', 'Other'] as const;
const budgets = ['Under ₹25K', '₹25K–₹75K', '₹75K–₹2L', '₹2L+'] as const;

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@pixelforgestudio.com', href: 'mailto:hello@pixelforgestudio.com' },
  { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: MapPin, label: 'Location', value: 'Coimbatore, Tamil Nadu, India', href: '#' },
];

const socialLinks = [
  { icon: InstagramIcon, href: 'https://instagram.com/pixelforgestudio', label: 'Instagram' },
  { icon: LinkedinIcon, href: 'https://linkedin.com/company/pixelforgestudio', label: 'LinkedIn' },
  { icon: TwitterIcon, href: 'https://twitter.com/pixelforgestudio', label: 'Twitter' },
  { icon: GithubIcon, href: 'https://github.com/pixelforgestudio', label: 'GitHub' },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast, ToastComponent } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Failed to submit');

      showToast('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
      reset();
    } catch {
      showToast('Something went wrong. Please try again or email us directly.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionWrapper id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-indigo-400 uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="section-heading mt-3">
            Let&apos;s Build Something{' '}
            <span className="gradient-text">Amazing</span>
          </h2>
          <p className="section-subheading">
            Have a project in mind? Let&apos;s discuss how we can bring your
            vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass-card p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Full Name <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="John Doe"
                    {...register('name')}
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Email Address <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="john@company.com"
                    {...register('email')}
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  {...register('phone')}
                  className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
                )}
              </div>

              {/* Service & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-service" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Service Interested In <span className="text-indigo-400">*</span>
                  </label>
                  <select
                    id="contact-service"
                    {...register('service')}
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm appearance-none"
                  >
                    <option value="" className="bg-space-900">Select service</option>
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-space-900">{s}</option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-xs text-red-400">{errors.service.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-budget" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Budget Range <span className="text-indigo-400">*</span>
                  </label>
                  <select
                    id="contact-budget"
                    {...register('budget')}
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm appearance-none"
                  >
                    <option value="" className="bg-space-900">Select budget</option>
                    {budgets.map((b) => (
                      <option key={b} value={b} className="bg-space-900">{b}</option>
                    ))}
                  </select>
                  {errors.budget && (
                    <p className="mt-1 text-xs text-red-400">{errors.budget.message}</p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Project Description <span className="text-indigo-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                  {...register('message')}
                  className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm resize-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info) => (
              <a
                key={info.label}
                href={info.href}
                className="glass-card-hover p-6 flex items-start gap-4 group block"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <info.icon className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">{info.label}</p>
                  <p className="text-white font-medium mt-1">{info.value}</p>
                </div>
              </a>
            ))}

            {/* Social Links Card */}
            <div className="glass-card p-6">
              <h4 className="font-syne font-bold text-white mb-4">
                Follow Us
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-400 hover:text-indigo-400 hover:border-indigo-500/30 hover:bg-indigo-500/10 transition-all duration-300"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <div className="glass-card p-6 border-indigo-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-emerald-400 font-medium">
                  Quick Response
                </span>
              </div>
              <p className="text-sm text-gray-400">
                We typically respond within 2-4 hours during business hours.
                Your project is important to us.
              </p>
            </div>
          </div>
        </div>
      </div>
      <ToastComponent />
    </SectionWrapper>
  );
}
