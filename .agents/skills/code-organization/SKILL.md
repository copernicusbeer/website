---
name: code-organization
description: Use when adding routes, moving files, designing a flow or separating shared code from a single feature.
---

# Code ownership

List the current callers. Choose the closest folder that contains all of them.
For example, a control that only the landing page uses belongs in the landing feature.

| Path under apps/web         | Responsibility                                   |
| --------------------------- | ------------------------------------------------ |
| src/app                     | Route files, layouts, metadata and global styles |
| src/app/_landing/components | Reusable parts of the landing page               |
| src/app/_content/data       | Shared facts, links and QR content               |
| src/app/_landing/animation  | Input, scroll and scene transitions              |
| src/app/_product/graphics   | Three.js objects, shaders and rendering          |
| messages                    | Dutch and English text                           |
| src/app/_ui/components      | Shared site controls and layout                  |
| src/app/_mail               | Form fields, submission hook and SMTP delivery   |
| public                      | Static files that need stable URLs               |

Create a package only when multiple workspaces need the same contract.
An app can import a package. A package must stay independent of app routes.

Let the route select the locale. Keep copy out of animation calculations.
Make resource ownership explicit. The code that starts a renderer must arrange cleanup.
Extract separate helpers for reusable rules, independent calculations or external boundaries.
Keep single-use constants with their owner. Avoid chains of forwarding functions.
