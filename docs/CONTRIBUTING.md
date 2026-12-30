# Contributing

Issues and pull requests are written in English. An issue comes first for anything beyond a small fix. A pull request carries one logical change.

Commits follow Conventional Commits, in lower case, with a scope. Contributions are accepted under the [MIT license](../LICENSE). Contributions to the application go to its repository: [FantasmaGlad/Bonk, CONTRIBUTING.md](https://github.com/FantasmaGlad/Bonk/blob/main/docs/CONTRIBUTING.md). Vulnerabilities: [SECURITY.md](SECURITY.md).

## Build the site

Node 24 or later. The site is in `Bonkosapp/`, in React, Vite and TypeScript. Pages are prerendered in six languages, one address per language.

```bash
cd Bonkosapp
corepack enable
pnpm install --frozen-lockfile
pnpm lint
pnpm test
pnpm build
```

`pnpm dev` serves the pages while they are edited. `pnpm build` writes `dist/` from the versioned release sample.
