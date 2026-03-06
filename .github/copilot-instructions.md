# Dev Portfolio Website - Project Instructions

This is a professional React portfolio website built with modern web technologies.

## Project Overview

- **Technology Stack**: React 19, TypeScript, Vite, Tailwind CSS v4, React Router
- **Key Features**: Dark theme, responsive design, smooth animations, developer portfolio sections
- **Build Tool**: Vite (lightning-fast builds)
- **Package Manager**: npm

## Project Structure

```
src/
├── api/              # API integration utilities
├── components/       # Reusable React components
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── Card.tsx
│   └── Section.tsx
├── hooks/            # Custom React hooks
├── lib/              # Library utilities
├── pages/            # Page components (Home, About, Projects, Skills, Contact)
├── utils/            # Helper functions
├── App.tsx           # Main application component
├── App.css           # Application styles
├── index.css         # Global Tailwind CSS styles
└── main.tsx          # Application entry point

entities/
└── ContactMessage.ts # TypeScript interface for contact messages

tailwind.config.js    # Tailwind CSS configuration with custom animations
postcss.config.js     # PostCSS configuration for Tailwind
vite.config.ts        # Vite build configuration
```

## Getting Started

### Commands

- `npm run dev` - Start development server (hot reload enabled)
- `npm run build` - Create optimized production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

### Development

1. **Development Server**: Start with `npm run dev`
2. **Live Editing**: Changes auto-reload in browser
3. **Port**: Runs on `http://localhost:5173` by default

### Production

1. **Build**: Run `npm run build` to create `/dist` folder
2. **Preview**: Use `npm run preview` to test production build
3. **Deploy**: Upload `/dist` folder contents to your hosting

## Customization Guide

### Update Portfolio Content

**Home Page** (`src/pages/Home.tsx`)
- Update hero section text and description
- Modify feature highlights

**About Page** (`src/pages/About.tsx`)
- Replace placeholder image
- Update biographical information
- Customize stats section

**Projects Page** (`src/pages/Projects.tsx`)
- Edit `projects` array with your actual projects
- Update project titles, descriptions, technologies, links

**Skills Page** (`src/pages/Skills.tsx`)
- Modify `skillsData` array with your skills
- Update skill categories and proficiency levels

**Contact Page** (`src/pages/Contact.tsx`)
- Update contact information (email, phone, location)
- Replace social media links
- Customize form submission logic

### Styling & Theme

**Colors**: Edit `tailwind.config.js` theme colors section
**Animations**: Add custom animations in `tailwind.config.js` keyframes
**CSS**: Global styles in `src/index.css` and component styles in `src/App.css`

### Navigation

Edit `Navigation.tsx` to add/remove menu items and customize navigation links.

## Key Technologies

- **React 19** - UI library with latest hooks
- **TypeScript** - Type safety and better IDE support
- **Vite 7** - Ultra-fast build tool
- **Tailwind CSS v4** - Utility-first CSS with custom theme
- **React Router v6** - Client-side routing
- **Lucide Icons** - Beautiful SVG icons
- **ESLint** - Code quality and consistency

## Performance Features

- Optimized bundle size (~81KB gzipped)
- Fast development server with HMR
- Lazy route loading with React Router
- CSS animations for smooth transitions
- Responsive images and lazy loading ready

## Deployment Options

- **Vercel** - Zero-config deployment
- **Netlify** - Git-based deployment
- **GitHub Pages** - Static hosting
- **Any static host** - Upload `/dist` contents

## Code Quality

- TypeScript for type safety
- ESLint for code consistency
- Component-based architecture
- Modular file organization
- Custom hooks for reusable logic

## Notes

- Components are fully typed with TypeScript
- Dark theme is applied by default
- All animations use CSS for better performance
- Responsive breakpoints: mobile, tablet, desktop
- Icons from lucide-react library

## Next Steps

1. Customize content for your portfolio
2. Replace placeholder images
3. Update links to your actual projects
4. Configure contact form (backend integration if needed)
5. Deploy to your preferred hosting platform
