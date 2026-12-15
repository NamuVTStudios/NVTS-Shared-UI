import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = path.join(root, "packages/tanstack-virtual/vendor/virtual-core");
const esmRoot = path.join(packageRoot, "dist/esm");
const runtimePath = path.join(esmRoot, "index.js");

function collectJavaScriptFiles(directory) {
    const entries = fs.readdirSync(directory, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
        const entryPath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
            files.push(...collectJavaScriptFiles(entryPath));
            continue;
        }
        if (entry.isFile() && (entry.name.endsWith(".js") || entry.name.endsWith(".mjs"))) {
            files.push(entryPath);
        }
    }
    return files;
}

test("TanStack Virtual 3.21.0 patches every ESM process.env.NODE_ENV reference", () => {
    const files = collectJavaScriptFiles(esmRoot);
    assert.ok(files.length > 0, "ESM distribution should contain JavaScript modules");
    const unresolvedFiles = files.filter((file) => /process\.env\.NODE_ENV/.test(fs.readFileSync(file, "utf8")));
    assert.deepEqual(unresolvedFiles, [], "all ESM modules must be browser-safe");
    const patchedFiles = files.filter((file) => /globalThis\.process\?\.env\?\.NODE_ENV \?\? "production"/.test(fs.readFileSync(file, "utf8")));
    assert.ok(patchedFiles.length > 0, "at least one ESM module should contain the guarded environment expression");
    assert.ok(fs.existsSync(runtimePath), "the official ESM entrypoint should exist");
});

test("TanStack Virtual 3.21.0 runs as native ESM without a process global", async () => {
    const originalProcess = globalThis.process;
    const runtimeUrl = `${pathToFileURL(runtimePath).href}?nvts-no-process=${Date.now()}`;
    try {
        globalThis.process = undefined;
        const runtime = await import(runtimeUrl);
        assert.equal(typeof runtime.Virtualizer, "function");

        const virtualizer = new runtime.Virtualizer({
            count: 100,
            getScrollElement: () => null,
            estimateSize: () => 24,
            initialRect: { width: 320, height: 180 },
            observeElementRect: () => () => {},
            observeElementOffset: () => () => {},
            scrollToFn: () => {},
        });

        assert.equal(typeof virtualizer.getVirtualItems, "function");
        assert.ok(Array.isArray(virtualizer.getVirtualItems()));
        assert.equal(virtualizer.options.count, 100);
    } finally {
        globalThis.process = originalProcess;
    }
});