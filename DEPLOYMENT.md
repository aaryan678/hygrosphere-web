# Deployment Guide

## Quick Start

Your HygroSphere website is ready to deploy! The development server is currently running at:

**http://localhost:3000/**

## What's Been Built

### ✅ Complete Website Structure

1. **Home Page** - Eye-catching hero with water droplet animation
2. **Problem Page** - 6 impactful statistics cards about water scarcity
3. **Solution Page** - Interactive 3D model with clickable components
4. **Technology Page** - Detailed technical specifications
5. **Impact Page** - Comprehensive comparison table
6. **Business Page** - Cost breakdown and distribution channels with pie chart
7. **Evidence Page** - Testing timeline with validation data
8. **Vision Page** - Three-phase roadmap to 2031
9. **Team Page** - Origin story and team member profiles

### ✅ Key Features

- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Interactive 3D Model** - Clickable HygroSphere components with details
- **Smooth Animations** - Framer Motion for professional transitions
- **Clean Theme** - Blue/yellow water theme throughout
- **Navigation** - Sticky header with mobile menu
- **Professional Footer** - Contact info and links

## Testing Locally

The server is already running. Open your browser and visit:

```
http://localhost:3000/
```

Navigate through all pages to test functionality:
- Home → Problem → Solution → Technology → Impact → Business → Evidence → Vision → Team

## Building for Production

When you're ready to deploy:

```bash
cd /Users/Aaryan/Desktop/amiee_proj/hygrosphere-website

# Build the production version
npm run build

# Preview the production build
npm run preview
```

The build output will be in the `dist/` folder.

## Deployment Options

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

### Option 2: Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. New site from Git
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`

### Option 3: GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

### Option 4: Static Hosting

Simply upload the contents of the `dist/` folder to any static hosting service:
- AWS S3
- Google Cloud Storage
- Azure Static Web Apps
- Cloudflare Pages

## Customization

### Updating Content

All content is in the page files:
- `/src/pages/*.jsx` - Edit text, stats, and data
- `/src/styles/theme.css` - Adjust colors and spacing
- `/src/components/Model3D.jsx` - Modify 3D model details

### Changing Colors

Edit `/src/styles/theme.css`:
```css
:root {
  --color-primary-blue: #0EA5E9;
  --color-accent-yellow: #FCD34D;
  /* ... more colors */
}
```

### Adding Team Photos

Replace the avatar circles in `/src/pages/Team.jsx` with actual images:
```jsx
<img src="/path/to/photo.jpg" alt="Name" className="member-avatar" />
```

## Performance Tips

The website is already optimized with:
- Code splitting via React Router
- Lazy loading of 3D components
- CSS variables for consistent styling
- Vite's fast build process

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Troubleshooting

### Port 3000 already in use?

```bash
# Kill the process or use a different port
npm run dev -- --port 3001
```

### Build errors?

```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

### 3D model not showing?

Check browser console for WebGL support. Most modern browsers support it by default.

## Next Steps

1. **Test thoroughly** - Click through every page and interaction
2. **Add real team photos** - Replace placeholder avatars
3. **Update YouTube link** - Add your actual Conrad Challenge video URL
4. **SEO optimization** - Add meta tags in `index.html`
5. **Analytics** - Add Google Analytics or similar
6. **Domain** - Point a custom domain to your deployment

## Support

If you need help:
- Check the browser console for errors
- Review the README.md for project structure
- Inspect the code comments in each file

---

**Website Created:** January 2026
**Built for:** Conrad Challenge Innovation Summit
**Technology:** React + Vite + Three.js + Framer Motion

Good luck with your Conrad Challenge submission! 🚀💧

