# psicologa-web

Plain JavaScript React app (no TypeScript).

## Commands

| Action | Command | Notes |
|--------|---------|-------|
| Dev server | `npm start` | http://localhost:3000 |
| Build | `npm run build` | Outputs to `build/` |
| Test | `npm test` | Jest via react-scripts (watch mode) |

## Key facts

- **Entry**: `src/index.js` → `src/App.js`. No framework routing — `App.js` switches on `window.location.pathname` (brittle, no query string support).
- **API**: Hardcoded URL `https://pickmeapi.somee.com/api/Chatbot` in `src/hooks/useChatbot.js` and `useChatbotAdmin.js`. Not configurable via env vars.
- **CSS**: Bootstrap loaded from CDN in `public/index.html` (not npm). Custom properties in `src/index.css`. Some dead CRA boilerplate styles in `src/App.css`.
- **Lint**: ESLint config is inline in `package.json` (baked into react-scripts). No Prettier, stylelint, husky, lint-staged, or CI.
- **Images**: Gallery images are placeholders (`prueba.jpeg` repeated). About section uses `via.placeholder.com` (dead service).
- **Tests**: Only `@testing-library/react` + Jest. No e2e framework. `setupTests.js` imports `@testing-library/jest-dom`.
- **Package manager**: npm (lockfileVersion 3).
- **Dead deps**: `postcss` and `autoprefixer` in devDependencies are unused (CRA handles autoprefixing).
