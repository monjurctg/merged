# Luxe Design Studio - Frontend

A modern, luxury interior design company website built with Next.js 16, TypeScript, and TailwindCSS.

## Tech Stack

- **Framework**: Next.js 16 (App Router + Server Components)
- **Language**: TypeScript (strict mode)
- **Styling**: TailwindCSS
- **UI Components**: ShadCN UI
- **Animations**: Framer Motion
- **Icons**: Lucide Icons
- **Forms**: React Hook Form + Zod
- **State Management**: React Context
- **Deployment**: Vercel

## Features

- Premium minimal luxury UI with black/white/gold/soft grey palette
- Fully responsive design with mobile-first approach
- Dark/Light mode toggle with system preference detection
- Smooth Framer Motion animations throughout
- SEO optimized with meta tags, Open Graph, and Twitter cards
- Accessible (WCAG 2.1 AA compliant)
- Image optimization with Next/Image
- Form validation with Zod
- Comprehensive design system with ShadCN components

## Project Structure

```
src/
├── app/                 # Next.js app router pages
│   ├── about/           # About page
│   ├── blog/            # Blog listing and posts
│   ├── contact/         # Contact page with form
│   ├── portfolio/       # Portfolio listing
│   ├── project/         # Project detail pages
│   ├── services/        # Services listing
│   ├── pricing/         # Pricing information
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # React components
│   ├── ai/              # AI components (placeholders)
│   ├── layout/          # Layout components (header, footer)
│   ├── sections/        # Page sections
│   └── ui/              # Reusable UI components
├── lib/                 # Utility functions and libraries
│   ├── ai/              # AI integration utilities
│   ├── fonts/           # Font configurations
│   └── utils/           # Helper functions
└── styles/              # Global styles
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development

### Fonts
- **Headings**: Playfair Display
- **Body**: Inter

### Color Palette
- **Primary**: Gold (#D4AF37)
- **Background**: White (#FFFFFF) / Black (#000000)
- **Text**: Black (#000000) / White (#FFFFFF)
- **Accents**: Soft Grey (#F5F5F5), Dark Grey (#333333)

### Component Development
- Use ShadCN UI components as the base
- Follow the established design system
- Ensure accessibility compliance
- Add Framer Motion animations where appropriate

## Deployment

This project is configured for deployment on Vercel. Simply connect your GitHub repository to Vercel for automatic deployments on every push to the main branch.

## Future AI Integration

The project includes placeholders for AI integration:
- AI chat widget component
- Prompt template system
- API extension points

See `AI_INTEGRATION_PLAN.md` for detailed implementation plans.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is proprietary to Luxe Design Studio.