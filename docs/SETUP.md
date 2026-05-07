# Setup & Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v18.x or higher ([Download](https://nodejs.org/))
- **npm** v9.x or higher (comes with Node.js)
- **Git** v2.x or higher ([Download](https://git-scm.com/))
- A code editor (VS Code recommended)

### Verify Installation

```bash
node --version    # Should be v18.x or higher
npm --version     # Should be v9.x or higher
git --version     # Should be v2.x or higher
```

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/anusha-payidiparthi/agentic-dev-portal.git
cd agentic-dev-portal
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`:
- React 18
- TypeScript
- Vite (build tool)
- ESLint (code linting)
- Lucide React (icons)

### 3. Start Development Server

```bash
npm run dev
```

You should see output like:
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### 4. Open in Browser

Navigate to `http://localhost:5173` in your web browser.

## Available Commands

### Development

```bash
# Start development server with hot module reload (HMR)
npm run dev
```

This enables fast development with real-time updates as you modify files.

### Production Build

```bash
# Build for production (creates optimized bundle)
npm run build

# Preview the production build locally
npm run preview
```

The build outputs to a `dist/` folder optimized for deployment.

### Code Quality

```bash
# Lint TypeScript and JavaScript files
npm run lint

# Type check without emitting files
npm run type-check
```

## Project Structure Overview

```
agentic-dev-portal/
├── src/
│   ├── components/          # React components
│   ├── hooks/              # Custom React hooks
│   ├── services/           # Mock data & services
│   ├── types/              # TypeScript types
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── docs/                   # Documentation
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies & scripts
```

## Configuration Files

### vite.config.ts
Vite configuration for development and production builds. Uses React plugin for JSX/TSX support.

### tsconfig.json
TypeScript compiler configuration with:
- ES2020 target
- React JSX preset
- Strict type checking enabled

### eslint.config.mjs
ESLint configuration for code quality enforcement.

## Troubleshooting

### Issue: Port 5173 already in use

**Solution:** Stop the process using port 5173 or run on a different port:
```bash
npm run dev -- --port 5174
```

### Issue: npm install fails

**Solution:** Try clearing npm cache:
```bash
npm cache clean --force
npm install
```

### Issue: Module not found errors

**Solution:** Ensure all dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript compilation errors

**Solution:** Run type check to see all issues:
```bash
npm run type-check
```

## Development Workflow

### 1. Create Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes

- Edit files in the `src/` directory
- Changes are automatically reloaded in browser (HMR)

### 3. Type Check

```bash
npm run type-check
```

### 4. Lint Code

```bash
npm run lint
```

### 5. Commit Changes

```bash
git add .
git commit -m "Add: your feature description"
git push origin feature/your-feature-name
```

### 6. Create Pull Request

Open a PR on GitHub to merge changes to main branch.

## Environment Variables

Currently, this project doesn't require environment variables. All data is mocked and client-side.

For future backend integration, create a `.env` file:
```
VITE_API_URL=http://localhost:3000
VITE_GITHUB_TOKEN=your_token_here
```

Then access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Building for Production

### 1. Build the project

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### 2. Preview locally

```bash
npm run preview
```

### 3. Deploy

Deploy the `dist/` folder contents to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting provider

### Example: Netlify Deployment

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## Debugging

### Browser DevTools

1. Open Developer Tools (F12 or Cmd+Option+I)
2. Check Console for errors
3. Use React DevTools extension (recommended)
4. Use Vite DevTools for build debugging

### VS Code Setup

Recommended extensions:
- **ES7+ React/Redux/React-Native snippets**
- **ESLint**
- **Prettier - Code formatter**
- **TypeScript Vue Plugin (Volar)**

### Enable Source Maps

Source maps are automatically generated in development for easier debugging.

## Performance Tips

1. **Use React DevTools Profiler** to identify render bottlenecks
2. **Enable Build Analyzer**: Add to package.json scripts
3. **Monitor Bundle Size**: Use `npm run build` to see bundle stats
4. **Lazy Load Components**: Future enhancement for large projects

## Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [ESLint Documentation](https://eslint.org/docs/)

## Getting Help

1. Check documentation in `/docs` folder
2. Review code comments in source files
3. Open an issue on GitHub with detailed description
4. Check similar issues for solutions

---

**Ready to develop? Start with `npm run dev`! 🚀**
