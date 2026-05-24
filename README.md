# PixelForge Studio — Web Development Agency

A production-ready, dark luxury tech agency website built with Next.js 14, Tailwind CSS, Framer Motion, Supabase, and Resend.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase)

---

## ✨ Features

- **Dark Gravity Aesthetic** — Deep space blacks, electric indigo, neon cyan accents
- **Anti-Gravity Animations** — Floating cards, staggered reveals, magnetic hover effects
- **Custom Cursor** — Spring-physics cursor that reacts to interactive elements
- **12 Sections** — Hero, Marquee, Services, Process, Portfolio, Testimonials, Pricing, Stats, About, Contact, Footer
- **Supabase Integration** — Dynamic portfolio, testimonials, team, contact form, newsletter
- **Contact Form** — Zod validation, Supabase storage, Resend email notifications
- **Responsive** — Fully responsive at 375px, 768px, 1024px, 1440px
- **SEO Optimized** — Metadata API, sitemap, robots.txt, OG tags
- **Performance** — next/image, loading skeletons, error boundaries

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- [Supabase](https://supabase.com) account (free tier works)
- [Resend](https://resend.com) account (optional, for emails)

### 1. Install Dependencies

```bash
cd pixelforge-studio
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the schema file:
   ```
   supabase/schema.sql
   ```
3. Optionally run the seed data:
   ```
   supabase/seed.sql
   ```
4. Copy your project URL and anon key from **Settings > API**

### 3. Configure Environment Variables

Copy `.env.local` and fill in your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=hello@yourdomain.com
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

> **Note:** The site works without Supabase configured — it uses fallback data for portfolio, testimonials, and team sections.

---

## 🏗️ Project Structure

```
pixelforge-studio/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/route.ts     # Contact form API
│   │   │   └── newsletter/route.ts  # Newsletter API
│   │   ├── globals.css              # Global styles, animations
│   │   ├── layout.tsx               # Root layout with fonts & SEO
│   │   ├── page.tsx                 # Homepage (all sections)
│   │   ├── loading.tsx              # Loading state
│   │   ├── error.tsx                # Error boundary
│   │   ├── not-found.tsx            # 404 page
│   │   ├── sitemap.ts              # Dynamic sitemap
│   │   └── robots.ts               # robots.txt
│   ├── components/
│   │   ├── sections/
│   │   │   ├── hero.tsx             # Hero with star field
│   │   │   ├── marquee.tsx          # Tech stack ticker
│   │   │   ├── services.tsx         # 6 service cards
│   │   │   ├── process.tsx          # 4-step timeline
│   │   │   ├── portfolio.tsx        # Filterable project grid
│   │   │   ├── testimonials.tsx     # Carousel with auto-play
│   │   │   ├── pricing.tsx          # 3 pricing tiers
│   │   │   ├── stats.tsx            # Count-up animation
│   │   │   ├── about.tsx            # Team + Why Choose Us
│   │   │   └── contact.tsx          # Contact form + info
│   │   ├── navbar.tsx               # Sticky nav + hamburger
│   │   ├── footer.tsx               # Newsletter + socials
│   │   ├── contact-modal.tsx        # Full-screen contact modal
│   │   ├── custom-cursor.tsx        # Spring-physics cursor
│   │   ├── section-wrapper.tsx      # Scroll reveal wrapper
│   │   ├── skeleton.tsx             # Loading skeletons
│   │   └── toast.tsx                # Toast notifications
│   └── lib/
│       ├── supabase.ts              # Supabase client
│       ├── database.types.ts        # TypeScript types
│       └── validations.ts           # Zod schemas
├── supabase/
│   ├── schema.sql                   # Database tables + RLS
│   └── seed.sql                     # Sample data
├── tailwind.config.ts               # Custom theme
├── next.config.mjs                  # Image domains
└── .env.local                       # Environment variables
```

---

## 📦 Deployment to Vercel

1. Push to GitHub
2. Import project in [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

The site will be live at `your-project.vercel.app`.

---

## 🎨 Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Space Black | `#0A0A0F` | Background |
| Electric Indigo | `#6366F1` | Primary accent |
| Neon Cyan | `#06B6D4` | Secondary accent |
| Syne | Extra Bold | Headlines |
| DM Sans | Regular/Medium | Body text |

---

## 📄 License

This project is proprietary to PixelForge Studio. All rights reserved.
