# جسور العقارية | Jusoor Real Estate

A premium, production-ready website for **Jusoor Real Estate** — a Saudi real estate marketing company based in Jeddah.

## 🎨 Features

- **RTL Arabic Support** with Cairo font from Google Fonts
- **Luxury Design System** with warm beige (#ede8dd), gold (#c3a573), and dark brown (#1a1612) colors
- **Smooth Framer Motion Animations** throughout all pages
- **Fully Responsive** design for mobile, tablet, and desktop
- **4 Complete Pages**: Home, About, Services, Projects
- **SEO Optimized** with proper meta tags
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with RTL plugin

## 🏗️ Project Structure

```
jusoor-real-estate/
├── app/
│   ├── layout.tsx           # Root layout with RTL & Cairo font
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles & animations
│   ├── about/page.tsx       # About page (من نحن)
│   ├── services/page.tsx    # Services page (خدماتنا)
│   └── projects/page.tsx    # Projects page (مشاريعنا)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky navbar with scroll effects
│   │   └── Footer.tsx       # Footer with contact info
│   ├── sections/
│   │   ├── Hero.tsx         # Full-screen hero section
│   │   ├── StatsBar.tsx     # Animated statistics
│   │   ├── WhyUs.tsx        # Feature cards
│   │   ├── FeaturedProjects.tsx
│   │   └── CTABanner.tsx    # Call-to-action section
│   └── ui/
│       ├── AnimatedCounter.tsx
│       ├── SectionTitle.tsx
│       ├── ServiceCard.tsx
│       ├── ProjectCard.tsx
│       └── PageHero.tsx
├── public/
│   └── images/              # Place hero-bg.jpg here
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**

```bash
cd C:\Users\Rizk\CascadeProjects\jusoor-real-estate
```

2. **Install dependencies:**

```bash
npm install
```

3. **Run the development server:**

```bash
npm run dev
```

4. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📄 Pages

### 1. Home (`/`)
- Full-screen hero with animated text and grain texture
- Animated statistics bar (50+ projects, 200+ clients, etc.)
- "Why Choose Jusoor" feature cards
- Featured projects preview
- CTA banner

### 2. About (`/about`)
- Company foundation story
- "Why Jusoor" philosophy section with elegant typography
- Vision & Mission cards with icons

### 3. Services (`/services`)
- 6 comprehensive service cards:
  - التطوير العقاري (Real Estate Development)
  - البناء والمقاولات (Construction & Contracting)
  - التصميم المعماري (Architectural Design)
  - التسويق العقاري (Real Estate Marketing)
  - إدارة الأملاك (Property Management)
  - الوساطة العقارية (Real Estate Brokerage)

### 4. Projects (`/projects`)
- Filter tabs: All / In Progress / Completed
- 6 project cards with smooth animations
- AnimatePresence for filter transitions

## 🎨 Design System

### Colors
```css
--color-bg:      #ede8dd  /* Warm beige */
--color-gold:    #c3a573  /* Gold accent */
--color-dark:    #1a1612  /* Deep brown-black */
--color-white:   #ffffff
--color-overlay: rgba(26, 22, 18, 0.55)
```

### Typography
- **Font**: Cairo (Arabic + Latin)
- **Direction**: RTL
- **Weights**: 400, 600, 700, 800

### Animations
- Hero text: Staggered word reveal with y-axis translation
- Scroll-triggered: useInView with margin: '-80px'
- Counter animations: Count from 0 to value over 2s
- Smooth easing: [0.22, 1, 0.36, 1]
- Hover effects: Lift (y: -6px) + shadow glow

## 📞 Contact Information

- **Location**: Jeddah, Saudi Arabia
- **Phone**: 920017858

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Google Fonts (Cairo)** - Arabic typography
- **tailwindcss-rtl** - RTL support

## 📝 Notes

- All lint errors related to "Cannot find module" will resolve after running `npm install`
- Hero background image uses Unsplash placeholder - replace with actual hero-bg.jpg in `/public/images/`
- Phone number formatting is LTR within RTL context for proper display
- All animations use `once: true` to prevent re-triggering on scroll

## 🎯 Luxury Brand Identity

This website embodies premium real estate aesthetic through:
- Generous whitespace and breathing room
- Gold accent highlights on interactive elements
- Subtle grain texture overlays
- Cinematic full-screen hero
- Professional serif-adjacent Arabic typography (Cairo)
- Smooth, considered animations
- High-quality imagery with elegant overlays

---

**© 2025 جسور العقارية. جميع الحقوق محفوظة.**
