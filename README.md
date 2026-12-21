# SketchDeck Studio

[Open the Relay status demo](https://brajesh31-dev.github.io/sketchdeck-studio/) · [Repository](https://github.com/brajesh31-dev/sketchdeck-studio) · [Brajesh Kumar](https://github.com/brajesh31-dev)

SketchDeck Studio renders JSON page specs with Bricks components and lets you draw boards before building a page. Start with a [brief](docs/brief.md) or open the included example.

## Local viewer

Use Node 24 or later and npm. From the repository root run

```sh
npm ci
npm run build:app
npm run clay:open -- examples/pages/relay-status.page.json
```

Open the address printed by the CLI. Use the local server for board edits and screenshot comparisons. GitHub Pages serves a read-only example. The Pages workflow runs `npm run build:pages` on main and publishes `dist/clay-app/browser` under `/sketchdeck-studio/`.

## Workspace

- `projects/clay` provides the Angular library and framework-free spec validators.
- `projects/clay-app` provides the viewer and CLI.
- `projects/clay-mcp` provides the MCP server.

The Angular targets, selectors, file layout, CLI commands and MCP identifiers retain their existing names for compatibility. Bricks and Gauntlet use local package aliases backed by pinned, unmodified archives in `vendor/`.

## MCP server

Run `node projects/clay-mcp/src/server.ts <pages-folder> [boards-folder]` over stdio. Use the validated operations to change specs and boards.

## Checks

Run `npm run lint`, `npm run typecheck`, `npm run build` and `npm test`. For browser tests, build the local app, run `npx playwright install chromium`, then `npm run test:browser`. Rebuild the local app after a Pages build to restore its root base path.

[MIT license](LICENSE)
