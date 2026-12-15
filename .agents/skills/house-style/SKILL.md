---
name: house-style
description: Use before editing TypeScript, React components or Vitest tests in Copernicus Beer.
---

# TypeScript and React

- Read a nearby implementation first. Use strict types. Avoid explicit `any`.
- Name a component and its file in PascalCase. Name a helper and its file in camelCase.
- Use one primary implementation per file. Use a constant arrow function and a default export. Keep the required Next.js exports in route files.
- Infer return types. Use an interface for component props and a union for alternatives.
- Import types with `import type`. Prefer the `@/` app alias across feature folders.
- Run Oxfmt for import order, single quotes, two spaces and line wrapping.
- Keep the main path easy to read. Return early for invalid input. Await promises and handle failures where recovery is possible.
- Use server components by default. Keep browser APIs inside the client boundary.
- Document exported helper functions with TSDoc. Include each parameter and the return value. Use block comments to explain constraints.
- Colocate deterministic logic tests in `*.test.ts`. Check rendered UI in a browser. Keep tests independent of particular GPU pixels.
