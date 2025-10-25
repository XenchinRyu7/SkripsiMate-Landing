# Contributing to SkripsiMate Landing Page

First off, thank you for considering contributing to SkripsiMate! 🎉

It's people like you that make SkripsiMate such a great tool for students. We welcome contributions from everyone, whether you're fixing a typo, adding a feature, or improving documentation.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Coding Guidelines](#coding-guidelines)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Style Guide](#style-guide)
- [Community](#community)

## 📜 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of:
- Age, body size, disability
- Ethnicity, gender identity and expression
- Level of experience, education
- Nationality, personal appearance
- Race, religion, or sexual identity and orientation

### Our Standards

**Positive behavior includes:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Unacceptable behavior includes:**
- Trolling, insulting/derogatory comments, and personal attacks
- Public or private harassment
- Publishing others' private information without permission
- Other conduct which could reasonably be considered inappropriate

## 🤔 How Can I Contribute?

### Reporting Bugs 🐛

Before creating bug reports, please check the existing issues to avoid duplicates.

When you create a bug report, please include as many details as possible:

**Bug Report Template:**
```markdown
**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
- OS: [e.g. Windows, macOS, Linux]
- Browser: [e.g. Chrome, Firefox, Safari]
- Version: [e.g. 22]

**Additional context**
Add any other context about the problem here.
```

### Suggesting Features ✨

We love feature suggestions! Before creating a suggestion:

1. Check if the feature has already been suggested
2. Make sure it aligns with the project's goals
3. Provide as much detail as possible

**Feature Request Template:**
```markdown
**Is your feature request related to a problem?**
A clear description of the problem. Ex. I'm always frustrated when [...]

**Describe the solution you'd like**
A clear and concise description of what you want to happen.

**Describe alternatives you've considered**
A clear description of any alternative solutions or features you've considered.

**Additional context**
Add any other context or screenshots about the feature request here.
```

### Contributing Code 💻

#### Types of Contributions

- **Bug Fixes**: Fix issues in the codebase
- **Features**: Add new functionality
- **UI/UX**: Improve user interface and experience
- **Documentation**: Improve or add documentation
- **Tests**: Add or improve test coverage
- **Refactoring**: Improve code quality without changing functionality
- **Performance**: Optimize code performance

## 🛠️ Development Setup

### Prerequisites

- Node.js 18+ and npm
- Git
- Code editor (VS Code recommended)

### Setup Steps

```bash
# 1. Fork the repository on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/SkripsiMate-Landing.git
cd SkripsiMate-Landing

# 3. Add upstream remote
git remote add upstream https://github.com/XenchinRyu7/SkripsiMate-Landing.git

# 4. Install dependencies
npm install

# 5. Create a new branch
git checkout -b feature/your-feature-name

# 6. Start development server
npm run dev

# 7. Open http://localhost:5173 in your browser
```

### Keeping Your Fork Updated

```bash
# Fetch upstream changes
git fetch upstream

# Merge upstream changes into your main branch
git checkout main
git merge upstream/main

# Push to your fork
git push origin main
```

## 📝 Coding Guidelines

### General Rules

1. **Write clean, readable code**
   - Use meaningful variable and function names
   - Keep functions small and focused
   - Add comments for complex logic

2. **Follow existing code style**
   - Use the same indentation (2 spaces)
   - Follow the same naming conventions
   - Match the file structure

3. **Test your changes**
   - Test in multiple browsers
   - Test responsive design
   - Check for console errors

### TypeScript Guidelines

```typescript
// ✅ Good: Use meaningful names
const getUserData = async (userId: string): Promise<User> => {
  // Implementation
};

// ❌ Bad: Vague names
const getData = async (id: string): Promise<any> => {
  // Implementation
};

// ✅ Good: Proper typing
interface User {
  id: string;
  name: string;
  email: string;
}

// ❌ Bad: Using any
interface User {
  id: any;
  name: any;
  email: any;
}
```

### React Guidelines

```tsx
// ✅ Good: Functional components with proper typing
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, disabled = false }) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
};

// ✅ Good: Use hooks properly
const useCounter = (initialValue: number = 0) => {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  
  return { count, increment, decrement };
};
```

### CSS/Tailwind Guidelines

```tsx
// ✅ Good: Organized Tailwind classes
<div className="
  flex items-center justify-between
  px-4 py-2
  bg-white rounded-lg
  shadow-md hover:shadow-lg
  transition-shadow duration-300
">
  {/* Content */}
</div>

// ❌ Bad: Unorganized classes
<div className="flex bg-white px-4 shadow-md items-center rounded-lg py-2 hover:shadow-lg justify-between transition-shadow duration-300">
  {/* Content */}
</div>

// ✅ Good: Use custom classes for repeated patterns
// In index.css:
.glass-card {
  @apply bg-white/70 backdrop-blur-lg rounded-2xl border border-white/20 shadow-lg;
}
```

## 📌 Commit Guidelines

We follow the **Conventional Commits** specification.

### Commit Message Format

```
<type>: <subject>

[optional body]

[optional footer]
```

### Types

- **Add:** New feature or functionality
- **Fix:** Bug fix
- **Update:** Update existing feature
- **Refactor:** Code refactoring without feature changes
- **Style:** Code style changes (formatting, missing semi-colons, etc.)
- **Docs:** Documentation changes
- **Test:** Adding or updating tests
- **Chore:** Maintenance tasks, dependency updates

### Examples

```bash
# Good commit messages
git commit -m "Add: Newsletter subscription component"
git commit -m "Fix: Mobile menu not closing on navigation"
git commit -m "Update: Hero section with new mockup image"
git commit -m "Refactor: Simplify navbar component logic"
git commit -m "Docs: Add contributing guidelines"
git commit -m "Style: Format code with prettier"

# Bad commit messages
git commit -m "fix bug"
git commit -m "changes"
git commit -m "update"
git commit -m "wip"
```

### Detailed Commit Example

```bash
git commit -m "Add: Dark mode toggle functionality

- Add dark mode context provider
- Implement theme switcher component
- Update all pages to support dark mode
- Add theme persistence to localStorage

Closes #123"
```

## 🔄 Pull Request Process

### Before Submitting

1. **Update from main**
   ```bash
   git checkout main
   git pull upstream main
   git checkout your-feature-branch
   git rebase main
   ```

2. **Test thoroughly**
   - Run the app locally
   - Check responsive design
   - Test in different browsers
   - Look for console errors

3. **Update documentation**
   - Update README if needed
   - Add JSDoc comments
   - Update CHANGELOG if applicable

4. **Clean commit history**
   ```bash
   # Squash commits if needed
   git rebase -i HEAD~n
   ```

### Submitting Pull Request

1. **Push to your fork**
   ```bash
   git push origin your-feature-branch
   ```

2. **Create Pull Request on GitHub**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your fork and branch
   - Fill in the template

### Pull Request Template

```markdown
## Description
Brief description of what this PR does.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Changes Made
- Change 1
- Change 2
- Change 3

## Screenshots (if applicable)
Add screenshots to show visual changes.

## Testing
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested in Safari
- [ ] Tested on mobile
- [ ] No console errors
- [ ] Responsive design works

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code where needed
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have tested my changes

## Related Issues
Closes #(issue number)
```

### After Submitting

- Respond to review comments
- Make requested changes
- Push updates to the same branch
- Be patient and professional

## 🎨 Style Guide

### File Naming

```
// ✅ Good
components/NewsCard.tsx
pages/NewsDetail.tsx
hooks/useTheme.ts
utils/formatDate.ts

// ❌ Bad
components/news-card.tsx
pages/news_detail.tsx
hooks/use_theme.ts
utils/format-date.ts
```

### Component Structure

```tsx
// 1. Imports
import React from 'react';
import { SomeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

// 2. Types/Interfaces
interface ComponentProps {
  title: string;
  description?: string;
}

// 3. Component
const Component: React.FC<ComponentProps> = ({ title, description }) => {
  // 3.1. Hooks
  const [state, setState] = useState(false);
  
  // 3.2. Functions
  const handleClick = () => {
    setState(!state);
  };
  
  // 3.3. Render
  return (
    <div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      <Button onClick={handleClick}>Click</Button>
    </div>
  );
};

// 4. Export
export default Component;
```

### Code Organization

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   ├── features/        # Feature-specific components
│   └── layout/          # Layout components (Navbar, Footer)
├── pages/               # Page components
├── hooks/               # Custom hooks
├── lib/                 # Utilities and helpers
├── types/               # TypeScript types
└── constants/           # Constants and config
```

## 🌍 Community

### Getting Help

- **Discord**: Join our community (coming soon)
- **GitHub Discussions**: Ask questions and share ideas
- **Issues**: Report bugs and request features

### Recognition

Contributors will be:
- Added to the Contributors section in README
- Mentioned in release notes
- Given credit in relevant documentation

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

## 🙏 Thank You!

Your contributions make SkripsiMate better for everyone. We appreciate your time and effort!

If you have questions, don't hesitate to ask. We're here to help! 💚

**Happy Contributing! 🚀**

