# Dev Portfolio Website

A modern, responsive personal portfolio website built with React, Vite, Tailwind CSS, and TypeScript.

## Features

- 🎨 **Dark Theme** - Beautiful dark theme with smooth transitions
- 📱 **Responsive Design** - Fully responsive layout that works on all devices
- ⚡ **Smooth Animations** - Engaging animations and transitions throughout
- 🚀 **Fast Performance** - Built with Vite for lightning-fast development and builds
- 🎯 **Developer Portfolio Sections** - Home, About, Projects, Skills, and Contact pages
- 🧩 **Reusable Components** - Well-structured, reusable React components
- 🌐 **Modern Stack** - React 19, TypeScript, Tailwind CSS, React Router

## Project Structure

```
portfolio/
├── src/
│   ├── api/           # API utilities
│   ├── components/    # Reusable components
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   ├── Card.tsx
│   │   └── Section.tsx
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Library utilities
│   ├── pages/         # Page components
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   ├── utils/         # Helper functions
│   ├── App.tsx        # Main App component
│   ├── App.css        # App styles
│   ├── index.css      # Global styles
│   └── main.tsx       # Entry point
├── entities/          # TypeScript interfaces
│   └── ContactMessage.ts
├── public/            # Static assets
├── index.html         # HTML template
├── tailwind.config.js # Tailwind CSS configuration
├── vite.config.ts     # Vite configuration
├── tsconfig.json      # TypeScript configuration
└── package.json       # Project dependencies

```

## Getting Started

### Prerequisites

- Node.js (14+)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

### Colors and Theme

Edit `tailwind.config.js` to customize colors, animations, and theme settings.

### Content

Update the component files in `src/pages/` to add your own content:
- Update personal information in `Home.tsx` and `About.tsx`
- Add your projects to `Projects.tsx`
- Customize your skills in `Skills.tsx`
- Update contact information in `Contact.tsx`

### Navigation

Edit the `pagesConfig.js` or `Navigation.tsx` component to customize navigation links.

## Technologies Used

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide Icons** - Beautiful icon library
- **ESLint** - Code linting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

The portfolio is optimized for performance:
- Fast build times with Vite
- Optimized bundle size
- Lazy loading of routes
- Smooth CSS animations
- Efficient component rendering

## Contributing

Feel free to fork this project and customize it for your own portfolio!

## License

This project is open source and available under the MIT License.

## Author

Your Name - [Your Portfolio URL]

---

Made with ❤️ using React + Vite + Tailwind CSS
