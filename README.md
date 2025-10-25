<div align="center">
  <img src="src/assets/main-logo.png" alt="SkripsiMate Logo" width="200"/>
  
  # SkripsiMate Landing Page
  
  ### 🎓 AI-Powered Thesis Planning Platform - Landing Site
  
  [![GitHub stars](https://img.shields.io/github/stars/XenchinRyu7/SkripsiMate-Landing?style=social)](https://github.com/XenchinRyu7/SkripsiMate-Landing)
  [![GitHub forks](https://img.shields.io/github/forks/XenchinRyu7/SkripsiMate-Landing?style=social)](https://github.com/XenchinRyu7/SkripsiMate-Landing/fork)
  [![GitHub issues](https://img.shields.io/github/issues/XenchinRyu7/SkripsiMate-Landing)](https://github.com/XenchinRyu7/SkripsiMate-Landing/issues)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  
  [View Demo](https://skripsimate-landing.vercel.app) · [Main App](https://console.skripsimate.wrnd.me) · [Report Bug](https://github.com/XenchinRyu7/SkripsiMate-Landing/issues) · [Request Feature](https://github.com/XenchinRyu7/SkripsiMate-Landing/issues)
</div>

---

## 📖 About The Project

SkripsiMate Landing Page is the official marketing website for SkripsiMate - an AI-powered thesis planning platform designed to help Indonesian students structure and execute their thesis projects efficiently.

This landing page showcases:
- ✨ Product features and capabilities
- 📚 Documentation and guides
- 💰 Pricing information
- 👥 Community resources
- 📰 News and updates
- 🎯 Call-to-actions to the main application

### Why SkripsiMate?

Writing a thesis can be overwhelming. SkripsiMate helps students by:
- 🤖 **AI-Powered Planning** - Generate structured roadmaps with Gemini 2.5 Pro
- 📊 **Visual Canvas Board** - Interactive roadmap visualization
- 💬 **Smart AI Agents** - Context-aware chatbot assistance
- 📈 **Progress Tracking** - Real-time completion monitoring
- 📤 **Export Options** - JSON, Markdown, and more

---

## 🚀 Built With

This landing page is built using modern web technologies:

- **[React 19](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Vite](https://vitejs.dev/)** - Build tool
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[shadcn/ui](https://ui.shadcn.com/)** - Component library
- **[Lucide React](https://lucide.dev/)** - Icons
- **[React Router](https://reactrouter.com/)** - Navigation
- **[TanStack Query](https://tanstack.com/query)** - Data fetching

---

## 🎯 Features

### Pages

- **🏠 Home** - Hero section, features overview, tech stack showcase
- **⚡ Features** - Detailed feature explanations
- **📚 Docs** - Documentation and getting started guide
- **💰 Pricing** - Pricing plans and comparisons
- **👥 Community** - Community resources and links
- **📰 News** - Blog posts, tutorials, and updates
  - **News Detail** - Full article pages with rich content

### Components

- ✅ Responsive navbar with mobile menu
- ✅ Footer with links and social media
- ✅ Glass-morphism UI effects
- ✅ Smooth animations and transitions
- ✅ SEO-friendly routing
- ✅ Dark mode ready (coming soon)

---

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18+ and npm
- Git

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/XenchinRyu7/SkripsiMate-Landing.git

# 2. Navigate to project directory
cd SkripsiMate-Landing

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev

# 5. Open browser
# Visit http://localhost:5173
```

### Build for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

### Deployment

The site can be deployed to various platforms:

**Vercel (Recommended)**
```bash
npm install -g vercel
vercel
```

**Netlify**
```bash
npm run build
# Upload dist folder to Netlify
```

**GitHub Pages**
```bash
npm run build
# Configure GitHub Pages to serve from dist folder
```

---

## 📁 Project Structure

```
skripsi-aid-canvas/
├── public/              # Static assets
│   ├── favicon.png
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── assets/          # Images and media
│   │   ├── hero-mockup.jpg
│   │   └── main-logo.png
│   ├── components/      # React components
│   │   ├── ui/          # shadcn/ui components
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── pages/           # Route pages
│   │   ├── Index.tsx
│   │   ├── Features.tsx
│   │   ├── Docs.tsx
│   │   ├── Pricing.tsx
│   │   ├── Community.tsx
│   │   ├── News.tsx
│   │   ├── NewsDetail.tsx
│   │   └── NotFound.tsx
│   ├── lib/             # Utilities
│   │   └── utils.ts
│   ├── hooks/           # Custom hooks
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

---

## 🤝 Contributing

We love contributions! Whether it's bug fixes, feature additions, or documentation improvements, all contributions are welcome.

### How to Contribute

1. **Fork the Project**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone Your Fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/SkripsiMate-Landing.git
   cd SkripsiMate-Landing
   ```

3. **Create a Feature Branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```

4. **Make Your Changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments where necessary
   - Test your changes

5. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Add: Amazing new feature"
   ```
   
   **Commit Message Convention:**
   - `Add:` for new features
   - `Fix:` for bug fixes
   - `Update:` for updates to existing features
   - `Refactor:` for code refactoring
   - `Docs:` for documentation changes

6. **Push to Your Fork**
   ```bash
   git push origin feature/AmazingFeature
   ```

7. **Open a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your fork and branch
   - Describe your changes
   - Submit!

### Contribution Guidelines

- **Code Style**: Follow the existing code style and conventions
- **Testing**: Test your changes thoroughly before submitting
- **Documentation**: Update documentation for any new features
- **Commits**: Write clear, descriptive commit messages
- **Issues**: Check existing issues before creating new ones

### Areas for Contribution

- 🎨 UI/UX improvements
- 🐛 Bug fixes
- 📝 Documentation improvements
- 🌐 Translations (internationalization)
- ♿ Accessibility enhancements
- 📱 Mobile responsiveness
- 🎭 Animation and interactions
- 🧪 Testing

---

## 💰 Funding & Support

SkripsiMate is an open-source project maintained by passionate developers. Your support helps us:

- 💻 Maintain and improve the platform
- 🚀 Add new features
- 🐛 Fix bugs faster
- 📚 Create better documentation
- ☁️ Cover hosting costs

### Ways to Support

#### ⭐ Star the Repository
The easiest way to support us is by starring this repository!

#### 💝 Sponsor
Become a sponsor and help us sustain the project:

- **[GitHub Sponsors](https://github.com/sponsors/XenchinRyu7)**
- **[Ko-fi](https://ko-fi.com/skripsimate)** (coming soon)
- **[Buy Me a Coffee](https://buymeacoffee.com/skripsimate)** (coming soon)

#### 🎁 Other Ways
- Share the project with friends
- Write blog posts or tutorials
- Report bugs and suggest features
- Contribute code or documentation

### Sponsors

Want to see your logo here? [Become a sponsor!](https://github.com/sponsors/XenchinRyu7)

<!-- Sponsor tier badges will appear here -->

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 SkripsiMate

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👥 Contributors

Thanks to all the amazing people who have contributed to this project! 🎉

<!-- ALL-CONTRIBUTORS-LIST:START -->
<table>
  <tr>
    <td align="center">
      <a href="https://github.com/XenchinRyu7">
        <img src="https://github.com/XenchinRyu7.png" width="100px;" alt="Saeful Rohman"/><br />
        <sub><b>Saeful Rohman</b></sub>
      </a><br />
      <sub>Creator & Maintainer</sub>
    </td>
    <!-- Add more contributors here -->
  </tr>
</table>
<!-- ALL-CONTRIBUTORS-LIST:END -->

Want to contribute? See the [Contributing](#-contributing) section!

---

## 🙏 Acknowledgments

Special thanks to:

- **[Lovable.dev](https://lovable.dev)** - For the initial project scaffolding
- **[shadcn/ui](https://ui.shadcn.com/)** - For the beautiful component library
- **[Tailwind CSS](https://tailwindcss.com/)** - For the amazing utility-first CSS framework
- **[Lucide](https://lucide.dev/)** - For the clean and consistent icon set
- **[Google](https://ai.google.dev/)** - For Gemini AI that powers the main application
- **Indonesian Student Community** - For feedback and support
- **All Contributors** - For making this project better

---

## 📞 Contact & Links

### Project Links

- **Landing Page**: [skripsimate-landing.vercel.app](https://skripsimate-landing.vercel.app)
- **Main Application**: [console.skripsimate.wrnd.me](https://console.skripsimate.wrnd.me)
- **GitHub Repository**: [XenchinRyu7/SkripsiMate-Landing](https://github.com/XenchinRyu7/SkripsiMate-Landing)
- **Main App Repository**: [XenchinRyu7/SkripsiMate](https://github.com/XenchinRyu7/SkripsiMate)

### Social Media

- **Discord**: [Join our community](https://discord.gg/skripsimate) (coming soon)
- **Twitter**: [@SkripsiMate](https://twitter.com/skripsimate) (coming soon)
- **LinkedIn**: [SkripsiMate](https://linkedin.com/company/skripsimate) (coming soon)

### Developer

- **GitHub**: [@XenchinRyu7](https://github.com/XenchinRyu7)
- **Email**: contact@skripsimate.com (coming soon)

---

## 📊 Project Status

- **Current Version**: 1.0.0
- **Status**: ✅ Active Development
- **Last Updated**: October 2025

### Roadmap

- [x] Initial landing page design
- [x] Feature pages
- [x] News & blog section
- [x] News detail pages
- [ ] Dark mode support
- [ ] Internationalization (i18n)
- [ ] Blog CMS integration
- [ ] Newsletter integration
- [ ] User testimonials section
- [ ] Video demos
- [ ] Interactive pricing calculator

---

<div align="center">
  
  ### ⭐ Star this repository if you find it helpful!
  
  Made with ❤️ by [Saeful Rohman](https://github.com/XenchinRyu7) and [Contributors](https://github.com/XenchinRyu7/SkripsiMate-Landing/graphs/contributors)
  
  **🇮🇩 Proudly Made in Indonesia**
  
</div>
