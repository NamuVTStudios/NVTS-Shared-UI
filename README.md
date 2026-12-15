# NVTS-Shared-UI

Reusable, framework-neutral interface foundations and visual resources for the NVTS application ecosystem.

## Current implementation status

The repository now provides a first shared design-system layer:

- Semantic light and dark theme tokens, with a `ThemeController` that supports `light`, `dark`, and `system` preferences, persistence, and operating-system theme changes.
- Reusable DOM primitives for buttons, panels, toolbars, menus, dialogs, focus trapping, and accessible live announcements.
- Tool palettes with selected-tool state and consumer callbacks.
- A command registry and keyboard shortcut manager.
- A workspace panel-order controller and accessible panel reordering view.
- A history list component and a framework-neutral timeline model/view.
- A minimal application shell used by the web blueprints for identity, theme selection, toolbar, workspace frame, and responsive layout.
- Existing SVG interface, tool, and brand assets with manifests.

These are shared foundations and contracts, not complete product interfaces. The workspace controller currently manages panel registration/order/persistence; it does not yet provide a full drag-resize docking engine. The timeline module manages state and subscriptions; it does not yet render a finished timeline editor. Each product remains responsible for its domain-specific workflow and rendering.

## Architecture

`@nvts/shared-ui` exposes a small public API and explicit CSS subpaths. Consumers should import only the modules and styles they need. Product-specific accent colors are supplied by each application's token override, while theme surfaces, typography, borders, focus behavior, and component structure remain centralized here.

NVTS-Shared-UI is independent from NVTS-Shared-Core: UI components consume application data and callbacks but must not own domain algorithms, file codecs, renderer engines, or physics implementations. Those responsibilities remain in the appropriate application/domain package or NVTS-Shared-Core.

## Package layout

- `packages/ui-core/src/theme`: theme preference controller and system-theme observation.
- `packages/ui-core/src/components`: accessible DOM primitives.
- `packages/ui-core/src/commands`: commands and keyboard shortcuts.
- `packages/ui-core/src/workspace`: workspace panel order and persistence contract.
- `packages/ui-core/src/timeline`: timeline state model.
- `packages/ui-core/src/shell`: minimal shared application shell.
- `packages/ui-core/styles`: semantic theme tokens and reusable component styles.
- `packages/icons`: SVG interface, tool, and brand assets with manifests.

## Theme contract

The controller accepts `light`, `dark`, and `system`. The resolved theme is written to `document.documentElement.dataset.theme`; the selected preference is written to `dataset.themePreference`. `system` follows `prefers-color-scheme` and is persisted independently from the resolved light/dark value. Each application should define its own `--nvts-accent` and `--nvts-accent-hover` tokens using its official logo palette.

## Consumption

Consumers should use a compatible, pinned package version and public exports only. Do not copy the shared implementation into individual applications. Product-specific visual behavior belongs in the product; reusable behavior belongs here.

## Validation

Run `node --test tests/*.test.mjs` from this repository. Current tests cover theme preference changes, persistence, menus, tool palettes, workspace panel reordering, history selection, timeline updates, command registration, and timeline state notifications. Browser end-to-end and platform-native builds require their respective toolchains and are not implied by these unit tests.

## License and repository

Shared assets and code are distributed under the MIT License; see `LICENSE`. Third-party assets and dependencies must retain their original license notices.

## NVTS development principles

- Apply SOLID and DRY where they improve clarity and maintainability; avoid unnecessary abstractions.
- Keep functions and methods small, with clear responsibilities.
- Avoid deeply nested control flow; prefer guard clauses and focused helper functions.
- Work incrementally, with tests and regression review after each meaningful change.
- Do not describe a feature as implemented until verifiable code and tests support the claim.
## Floating UI positioning (vendored runtime)

`@nvts/shared-ui/floating-ui` exposes the pinned Floating UI DOM runtime `1.8.0` through a lazy, framework-neutral adapter. The official MIT-licensed ESM distributions for `@floating-ui/dom` and its required `@floating-ui/core` and `@floating-ui/utils` dependencies are vendored locally; their package licenses and metadata are retained under `packages/floating-ui/vendor/`.

The adapter provides `loadFloatingUI()`, `computeFloatingPosition()` and `autoUpdateFloatingPosition()`. It is intended for DOM-based tooltips, popovers, dropdowns and anchored UI. It does not implement interaction state, focus management, keyboard navigation or accessibility patterns by itself; those remain responsibilities of the consuming UI components.

The runtime is registered in Shared UI only. No consumer assignments are made during this integration. Browser layout and collision behavior must be verified in a real browser before consumers adopt it.
## Dockview layout engine (vendored runtime)

`@nvts/shared-ui/dockview` exposes the framework-neutral JavaScript Dockview runtime `8.11.1` through a lazy adapter. The official `dockview` package and its exact `dockview-core` runtime dependency are vendored locally under `packages/dockview/vendor/`; the React, Vue, Angular and Enterprise packages are not included. Both packages are MIT-licensed and retain their authoritative per-package `LICENCE.md` files and package metadata.

The adapter exposes `loadDockview()` and `createDockview()`. Import the official stylesheet through `@nvts/shared-ui/dockview/styles.css` or the `@nvts/shared-ui/dockview/styles/*` subpath. Dockview provides panel groups, tabs, split views, drag-and-drop docking, floating groups and layout serialization. It is a layout engine, not an application shell or domain-specific workspace implementation.

No consumer assignments are made during this integration. Browser-level docking, drag-and-drop, resize, serialization and restore behavior must be validated before consumers adopt it.
## TanStack Virtual core (vendored runtime)

`@nvts/shared-ui/tanstack-virtual` exposes the framework-neutral `@tanstack/virtual-core` runtime `3.21.0` through a lazy adapter. The official ESM distribution, TypeScript declarations, package metadata and MIT license are vendored locally under `packages/tanstack-virtual/vendor/virtual-core/`. No React, Vue, Svelte, Solid, Lit or Angular adapters are included, and the runtime has no declared package dependencies.

Use `loadTanStackVirtual()` to access the complete core API, `createElementVirtualizer()` for element-scrolling containers, or `createWindowVirtualizer()` for window-scrolling layouts. The factories provide the matching official observers and scroll functions by default while allowing explicit overrides. The adapter mounts the core lifecycle and wires the official scroll/resize observers. Each returned instance exposes `refresh()` for a scroll host that becomes available or changes, and `dispose()` for unmount cleanup; `setOptions()` re-runs the core update lifecycle. The adapter does not render UI; consumers own markup, styling and accessibility.

No consumer assignments are made during this integration. Validate large lists, variable item measurements, horizontal/vertical layouts, resize behavior and cleanup in a real browser before assigning consumers.
## Apache ECharts 6.1.0 (vendored modular runtime)

`@nvts/shared-ui/echarts` exposes the framework-neutral Apache ECharts `6.1.0` ESM API through lazy category loaders. The official ECharts, ZRender `6.1.0`, and tslib `2.3.0` packages are vendored locally under `packages/echarts/vendor/`; their original package metadata and license files are retained. ECharts is Apache-2.0 licensed, ZRender is BSD-3-Clause, and tslib is 0BSD.

The adapter exposes `loadEChartsCore()`, `loadEChartsCharts()`, `loadEChartsComponents()`, `loadEChartsFeatures()`, `loadEChartsRenderers()`, and `loadEChartsModules(selection)`. Consumers must explicitly register the chart types, components, features and renderers they need with the ECharts core API. Loading is lazy by category; the adapter does not automatically register every chart or create a chart instance.

The integration is framework-neutral and does not include React, Vue, Angular or other framework adapters. No consumer assignments are made during this integration. Browser rendering, resize handling, accessibility, data updates and export behavior must be validated by consumers before adoption.
