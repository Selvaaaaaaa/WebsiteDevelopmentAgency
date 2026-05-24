import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z
    .string()
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^[+]?[\d\s()-]{7,20}$/.test(val),
      'Please enter a valid phone number'
    ),
  service: z.enum([
    'Web Design',
    'Web App',
    'E-Commerce',
    'SEO',
    'Other',
  ], {
    errorMap: () => ({ message: 'Please select a service' }),
  }),
  budget: z.enum([
    'Under ₹25K',
    '₹25K–₹75K',
    '₹75K–₹2L',
    '₹2L+',
  ], {
    errorMap: () => ({ message: 'Please select a budget range' }),
  }),
  message: z
    .string()
    .min(10, 'Project description must be at least 10 characters')
    .max(2000, 'Project description must be less than 2000 characters'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export type NewsletterFormData = z.infer<typeof newsletterSchema>;
