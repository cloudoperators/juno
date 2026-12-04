# @cloudoperators/create-greenhouse-plugin

## 0.3.3

### Patch Changes

- fc0fbc8: Fix `process is not defined` in the `build:remote` bundle: define `process.env.NODE_ENV` so bundled deps take their production branch, and shim a `process` global for the browser.

## 0.3.2

### Patch Changes

- a362146: fix(dockerfile): serve index.js at root path with CORS headers so the Greenhouse exposed service URL loads the plugin bundle cross-origin

## 0.3.1

### Patch Changes

- b6764e7: fix(dockerfile): redirect root path to /index.js so the Greenhouse exposed service URL opens the plugin bundle directly

## 0.3.0

### Minor Changes

- b552bb4: Scaffold plugins with a `build:remote` command and an error-boundary fallback, and document deploying a plugin as a remote module.

## 0.2.1

### Patch Changes

- ca24745: chore: update template dependencies to latest versions

## 0.2.0

### Minor Changes

- ad7d348: feat(create-greenhouse-plugin): scaffolder for standalone Greenhouse plugins

  Add `@cloudoperators/create-greenhouse-plugin`, a public scaffolder that bootstraps a standalone
  Greenhouse plugin app with no Juno monorepo dependencies.

  Scaffolds a fresh `create-vite` react-ts app and overlays the Greenhouse-specific source from
  `apps/template`: `createPlugin()` wiring, `vite.config.ts` (library + static build, rollup
  externals), `appProps.json`, `AGENTS.md`, and pinned `@cloudoperators/greenhouse-core` +
  `@cloudoperators/juno-ui-components` deps.

  Run with `npx @cloudoperators/create-greenhouse-plugin <dir>`.
