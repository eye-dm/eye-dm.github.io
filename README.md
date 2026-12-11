# eye-dm site

Landing page for eye-dm (download manager for macOS and Windows). SvelteKit, prerendered to static
files (`build/`) with adapter-static. Every push to main is published on GitHub Pages by
`.github/workflows/deploy.yml` (repo `eye-dm/eye-dm.github.io`, site https://eye-dm.github.io).

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # platform detection, release links, demo timeline
npm run build      # static site in build/
```

- **Download buttons** detect the visitor's computer (`src/lib/platform.ts`): Apple silicon, Intel Mac
  or Windows; phones and Linux get the full list. Links point at the latest release on
  [eye-dm/releases](https://github.com/eye-dm/releases/releases/latest): fetched at build time and
  refreshed in the browser from the GitHub API (`src/lib/release.ts`).
- **Hero demo** (`src/lib/demo/`) is the app's own UI (icons and styles copied from
  `eye-dm/app/ui`) played as a recording. `timeline.ts` is a pure `frame(t)`; add `?demo=<ms>` to the
  URL to freeze it at a moment. Reduced motion shows a still; a button pauses it.
