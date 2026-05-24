-- =============================================
-- PixelForge Studio — Sample Seed Data
-- =============================================
-- Run this after schema.sql to populate test data
-- =============================================

-- Projects
INSERT INTO projects (title, description, category, thumbnail_url, live_url, tags, featured) VALUES
(
  'NovaPay Finance Dashboard',
  'A comprehensive fintech dashboard with real-time analytics, transaction monitoring, and AI-powered fraud detection. Built with Next.js and integrated with multiple payment gateways.',
  'Dashboard',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  'https://novapay.example.com',
  ARRAY['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Chart.js'],
  true
),
(
  'Luxe Threads E-Commerce',
  'Premium fashion e-commerce platform with AR try-on feature, personalized recommendations, and seamless checkout. Handles 10K+ daily transactions.',
  'E-Commerce',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
  'https://luxethreads.example.com',
  ARRAY['Next.js', 'Shopify', 'Stripe', 'Tailwind CSS', 'PostgreSQL'],
  true
),
(
  'MindFlow Meditation App',
  'A calming wellness web application with guided meditation sessions, progress tracking, and community features. Serves 50K+ active users monthly.',
  'Web App',
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
  'https://mindflow.example.com',
  ARRAY['React', 'Node.js', 'MongoDB', 'WebRTC', 'Framer Motion'],
  true
),
(
  'GreenVolt Energy Landing Page',
  'High-converting landing page for a renewable energy startup. Achieved 340% improvement in lead generation through A/B tested design and micro-animations.',
  'Landing Page',
  'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
  'https://greenvolt.example.com',
  ARRAY['Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
  false
),
(
  'CloudSync SaaS Platform',
  'Enterprise-grade file synchronization platform with end-to-end encryption, team collaboration, and granular access controls. Trusted by 200+ companies.',
  'Web App',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
  'https://cloudsync.example.com',
  ARRAY['Next.js', 'TypeScript', 'AWS S3', 'PostgreSQL', 'Redis'],
  true
),
(
  'FoodieMap Restaurant Finder',
  'Location-based restaurant discovery app with real-time reviews, AI-curated recommendations, and instant table booking integration.',
  'Web App',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  'https://foodiemap.example.com',
  ARRAY['React', 'Node.js', 'Google Maps API', 'Supabase', 'Tailwind CSS'],
  false
),
(
  'HealthPulse Analytics Dashboard',
  'Healthcare analytics dashboard for hospital administrators with patient flow optimization, resource allocation, and predictive modeling.',
  'Dashboard',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
  'https://healthpulse.example.com',
  ARRAY['Next.js', 'D3.js', 'PostgreSQL', 'Python', 'Docker'],
  false
),
(
  'Artisan Coffee E-Commerce',
  'Boutique coffee subscription platform with curated taste profiles, brew guides, and a loyalty rewards system. 95% customer retention rate.',
  'E-Commerce',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
  'https://artisancoffee.example.com',
  ARRAY['Next.js', 'Stripe', 'Supabase', 'Tailwind CSS', 'SendGrid'],
  false
);

-- Testimonials
INSERT INTO testimonials (client_name, company, photo_url, review, rating, is_active) VALUES
(
  'Arjun Mehta',
  'NovaPay Technologies',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  'PixelForge Studio transformed our vision into a stunning fintech dashboard. Their attention to detail, technical expertise, and commitment to deadlines exceeded all expectations. The real-time analytics they built handle millions of data points without breaking a sweat.',
  5,
  true
),
(
  'Priya Krishnamurthy',
  'Luxe Threads Fashion',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  'Working with PixelForge was an absolute game-changer for our e-commerce business. Our conversion rate jumped 280% after their redesign. They understood our brand aesthetics perfectly and delivered a premium shopping experience our customers love.',
  5,
  true
),
(
  'Rahul Deshmukh',
  'GreenVolt Energy',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  'The landing page PixelForge created for us is a work of art. It perfectly communicates our sustainability mission while driving serious lead generation. Their strategic approach to UX design resulted in a 340% increase in qualified leads.',
  5,
  true
),
(
  'Sneha Iyer',
  'MindFlow Wellness',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
  'PixelForge built our meditation app from the ground up, and the result is nothing short of magical. The smooth animations and calming UI they designed keeps our users engaged for an average of 25 minutes per session. Truly world-class development.',
  4,
  true
),
(
  'Vikram Patel',
  'CloudSync Solutions',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  'As a B2B SaaS company, we needed a development partner who understood enterprise requirements. PixelForge delivered a robust, scalable platform that our clients trust with sensitive data. Their security-first approach and clean code are impressive.',
  5,
  true
);

-- Team Members
INSERT INTO team (name, role, photo_url, linkedin_url, display_order) VALUES
(
  'Karthik Selvam',
  'Founder & Lead Developer',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
  'https://linkedin.com/in/karthikselvam',
  1
),
(
  'Divya Raghavan',
  'Creative Director & UI/UX Designer',
  'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
  'https://linkedin.com/in/divyaraghavan',
  2
),
(
  'Arun Prakash',
  'Senior Full-Stack Developer',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
  'https://linkedin.com/in/arunprakash',
  3
),
(
  'Meera Nair',
  'Project Manager & SEO Strategist',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  'https://linkedin.com/in/meeranair',
  4
);
