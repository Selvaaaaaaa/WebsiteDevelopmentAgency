'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';
import { useState } from 'react';
import { useToast } from './toast';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: string;
  preSelectedBudget?: string;
}

const services = ['Web Design', 'Web App', 'E-Commerce', 'SEO', 'Other'] as const;
const budgets = ['Under ₹25K', '₹25K–₹75K', '₹75K–₹2L', '₹2L+'] as const;

export default function ContactModal({
  isOpen,
  onClose,
  preSelectedService,
  preSelectedBudget,
}: ContactModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast, ToastComponent } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      service: (preSelectedService as ContactFormData['service']) || undefined,
      budget: (preSelectedBudget as ContactFormData['budget']) || undefined,
    },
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
      setTimeout(onClose, 1500);
    } catch {
      showToast('Something went wrong. Please try again or email us directly.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto glass-card p-8 z-10"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="mb-8">
                <h2 className="font-syne text-2xl font-bold text-white mb-2">
                  Start Your Project
                </h2>
                <p className="text-gray-400 text-sm">
                  Tell us about your vision and we&apos;ll craft a solution that exceeds expectations.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="modal-name" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Full Name <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    id="modal-name"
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
                  <label htmlFor="modal-email" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Email Address <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    placeholder="john@company.com"
                    {...register('email')}
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="modal-phone" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    {...register('phone')}
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
                  )}
                </div>

                {/* Service & Budget Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="modal-service" className="block text-sm font-medium text-gray-300 mb-1.5">
                      Service <span className="text-indigo-400">*</span>
                    </label>
                    <select
                      id="modal-service"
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
                    <label htmlFor="modal-budget" className="block text-sm font-medium text-gray-300 mb-1.5">
                      Budget <span className="text-indigo-400">*</span>
                    </label>
                    <select
                      id="modal-budget"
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
                  <label htmlFor="modal-message" className="block text-sm font-medium text-gray-300 mb-1.5">
                    Project Description <span className="text-indigo-400">*</span>
                  </label>
                  <textarea
                    id="modal-message"
                    rows={4}
                    placeholder="Tell us about your project, goals, and timeline..."
                    {...register('message')}
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit */}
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
                    'Send Message'
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <ToastComponent />
    </>
  );
}
