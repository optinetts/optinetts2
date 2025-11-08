# Optinetts - High-Speed Fiber Internet

Professional website for Optinetts fiber internet services with automatic GitHub Pages deployment.

## 🚀 Features

- **Modern Design**: Clean, professional interface with video backgrounds
- **Responsive**: Optimized for all devices and screen sizes
- **Animations**: Smooth CSS animations and transitions
- **Video Background**: Engaging hero section with video content
- **Custom Domain**: Configured for optinetts.com
- **Automatic Deployment**: GitHub Actions workflow for seamless updates

## 🛠️ Technologies

- **React 18** + TypeScript for robust development
- **Vite** for fast build tooling
- **Tailwind CSS** for utility-first styling
- **Shadcn/ui** for high-quality components
- **Lucide Icons** for consistent iconography
- **GitHub Pages** for reliable hosting

## 📦 Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment

This project is configured for automatic deployment to GitHub Pages. Every push to the main branch triggers a new deployment.

### Live URLs:
- **GitHub Pages**: https://optinetts.github.io/optinetts2
- **Custom Domain**: https://optinetts.com (after DNS setup)

### DNS Configuration:
Add these A records to your domain provider:
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

Add CNAME record: `www.optinetts.com` → `optinetts.github.io`

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Page components
├── assets/          # Images, videos, and static files
├── hooks/           # Custom React hooks
└── lib/             # Utility functions
```

## 🎯 Company Branding

- **Company**: Optinetts
- **Focus**: High-speed fiber internet services
- **Design**: Modern, tech-forward aesthetic
- **Colors**: Blue gradient theme with professional styling