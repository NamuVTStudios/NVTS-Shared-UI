# NVTS browser ESM compatibility patch

Package: `@tanstack/virtual-core` 3.21.0
Upstream package: https://registry.npmjs.org/@tanstack/virtual-core/-/virtual-core-3.21.0.tgz
Upstream package SHA-512 SRI: `sha512-O0MrvjOIoDo3tyRhYiMlIb0h1eOlHvpf6olbS61ZsXUOJXNrujJ+1/1psQa53nDPubfohlpvZ3disn4KyR7Wjg==`

## Reason

The published ESM distribution contains direct `process.env.NODE_ENV` references in more than one module (including `utils.js`). Those references are normally replaced by a bundler, but they throw when the official ESM files are loaded directly by a browser.

## Minimal compatibility change

Every exact `process.env.NODE_ENV` token in JavaScript modules under `dist/esm` is replaced with:

`(globalThis.process?.env?.NODE_ENV ?? "production")`

This preserves a provided Node-compatible environment value and safely defaults to production when the browser has no `process` global. It does not create or modify a global `process` object.

The original npm archive was SHA-512 verified during installation. This local compatibility patch touches only affected JavaScript ESM modules; TypeScript declarations, package metadata, license and all unrelated upstream files remain unchanged. The exact upstream archive integrity is recorded above.