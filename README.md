# HygroSphere Website

A modern, interactive website for HygroSphere - a passive atmospheric water and solar disinfection system designed for low-income, off-grid communities.

## Features

- 🎨 Clean, professional design with blue/yellow water theme
- 📱 Fully responsive across all devices
- 🌐 Multi-page navigation with smooth transitions
- 🎯 Interactive 3D model using Three.js
- ⚡ Built with React + Vite for fast performance
- 🎭 Smooth animations with Framer Motion

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **React Three Fiber** - 3D graphics
- **Framer Motion** - Animations
- **CSS3** - Styling with custom properties

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd hygrosphere-website

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will start at `http://localhost:3000`

## Project Structure

```
hygrosphere-website/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navigation.jsx
│   │   ├── Footer.jsx
│   │   ├── StatCard.jsx
│   │   ├── FeatureCard.jsx
│   │   ├── ComparisonTable.jsx
│   │   ├── Timeline.jsx
│   │   └── Model3D.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Problem.jsx
│   │   ├── Solution.jsx
│   │   ├── Technology.jsx
│   │   ├── Impact.jsx
│   │   ├── Business.jsx
│   │   ├── Evidence.jsx
│   │   ├── Vision.jsx
│   │   └── Team.jsx
│   ├── styles/             # Global styles
│   │   ├── theme.css
│   │   └── global.css
│   ├── App.jsx             # Main app component
│   └── main.jsx            # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Pages

1. **Home** - Hero section with project overview
2. **Problem** - Water scarcity statistics and challenges
3. **Solution** - Interactive 3D model and key features
4. **Technology** - Technical specifications and how it works
5. **Impact** - Comparison table and target users
6. **Business** - Cost structure and distribution model
7. **Evidence** - Testing timeline and validation
8. **Vision** - Roadmap and future plans
9. **Team** - Origin story and team members

## Color Theme

- Primary Blue: `#0EA5E9`
- Primary Blue Dark: `#0284C7`
- Accent Yellow: `#FCD34D`
- White: `#FFFFFF`
- Gray scale for text and backgrounds

## Contact

Email: Hygrosphere67@gmail.com
Instagram: @hygrosphere

## License

Created for the Conrad Challenge Innovation Summit 2026

---

© 2026 HygroSphere. All rights reserved.

