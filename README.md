# Personal portfolio

A responsive React, Vite, Tailwind CSS, and shadcn/ui implementation of the supplied Figma portfolio. Matches the desktop, tablet, and mobile compositions, with a sticky header, section navigation, an experience timeline, and project previews.

## Run locally

Use Node.js 24 LTS, then:

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` before deploying. Use `npm run preview` to preview the production build.

## Personalize

Edit `src/data/portfolio.js` to change the name, introduction, experience entries, projects, and destinations. The experience and project details are based on the supplied resume and project notes.

- GitHub and LinkedIn destinations are configured in the same data file.
- MuFu includes live-site and repository links; Recipe Recommender links to its repository. Add a WAD repository URL when available.
- Replace `public/Folimonova_Resume.pdf` when your resume changes. The Resume button opens it in a new tab.
- Unconfigured destinations appear disabled rather than navigating to fake links. The GitHub link points to `https://github.com/var-foli`.
- Update the page title and description in `index.html`.

## Components and styling

Button, Card, Badge, and Separator were installed using the shadcn CLI and live in `src/components/ui/`. `components.json` is configured for JavaScript and Tailwind v4. Add components with `npx shadcn@latest add <component>`.

The Figma color, typography, and responsive layout tokens live in `src/index.css`. Assets in `src/assets/` are local exports from Figma, including separate desktop, tablet, and mobile geometry. Fonts are self-hosted in `public/fonts/` with their licenses. No temporary Figma asset URLs are used at runtime.

Navigation supports keyboard focus, a skip link, smooth scrolling with a sticky-header offset, and reduced-motion preferences.

## GitHub Pages

Push to `main`, then open repository **Settings → Pages → Build and deployment** and select **GitHub Actions**. The included workflow installs dependencies, checks lint, builds, and deploys. Future pushes to `main` redeploy automatically.

The Vite base is `./` so the site works at both a domain root and a repository subpath, such as `https://var-foli.github.io/AboutMe/`. Static resume paths are prefixed using `import.meta.env.BASE_URL`. No server routing is required.
