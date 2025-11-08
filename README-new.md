# Optinetts - Lightning-Fast Fiber Internet

A modern, responsive website for Optinetts fiber internet services built with React, TypeScript, and Tailwind CSS.

## 🌐 Live Website

Visit us at: [https://optinetts.com](https://optinetts.com)

## 🚀 Features

- **Video Background Hero Section** - Dynamic video background with modern split layout
- **Responsive Design** - Optimized for all devices (mobile, tablet, desktop)
- **Modern Animations** - Smooth transitions and interactive elements
- **Custom Branding** - Professional Optinetts logo and consistent styling
- **Fast Performance** - Built with Vite and optimized for speed
- **SEO Optimized** - Proper meta tags and social media integration

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icons
- **Shadcn/ui** - High-quality UI components

## 🏗️ Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── hooks/         # Custom React hooks
├── lib/          # Utility functions
├── assets/       # Static assets (images, videos)
└── animations.css # Custom animations
```

## 📦 Installation & Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/optinetts/optinetts2.git
   cd optinetts2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🚀 Deployment

This website is automatically deployed to GitHub Pages using GitHub Actions. Any push to the `main` branch will trigger a new deployment.

### Deployment Process:
1. Push changes to the `main` branch
2. GitHub Actions automatically builds the project
3. Deploys to GitHub Pages
4. Updates the live website at optinetts.com

### Manual Deployment:
```bash
npm run build
npm run preview  # Preview production build locally
```

## 🌍 Custom Domain Setup

The website is configured to use the custom domain `optinetts.com`:

1. **DNS Configuration** (Done by domain provider):
   - Set A records to GitHub Pages IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153
   - Set CNAME record: `www.optinetts.com` → `optinetts.github.io`

2. **GitHub Pages Configuration**:
   - Repository settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages`
   - Custom domain: `optinetts.com`

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary to Optinetts. All rights reserved.

## 📞 Contact

- **Website**: [optinetts.com](https://optinetts.com)
- **Phone**: +1 (888) 338-6402
- **Email**: info@optinetts.com

---

Built with ❤️ by the Optinetts team