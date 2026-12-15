import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    DOCKVIEW_VERSION,
    createDockview,
    loadDockview,
} from "../packages/dockview/src/index.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("Dockview adapter loads the pinned official framework-neutral ESM runtime", async () => {
    const runtime = await loadDockview();
    assert.equal(DOCKVIEW_VERSION, "8.11.1");
    assert.equal(runtime.version, "8.11.1");
    assert.equal(typeof runtime.createDockview, "function");
    assert.ok(runtime.themeAbyss, "themeAbyss should be exported by Dockview");
});

test("Dockview adapter validates the container and options before runtime use", async () => {
    await assert.rejects(() => createDockview(null, {}), /container/);
    const fakeElement = {
        nodeType: 1,
        appendChild() {},
        getBoundingClientRect() { return { x: 0, y: 0, width: 100, height: 100 }; },
    };
    await assert.rejects(() => createDockview(fakeElement, null), /options/);
});

test("Dockview official stylesheet and both MIT licenses are vendored", () => {
    const cssPath = path.join(root, "packages/dockview/vendor/dockview/dist/styles/dockview.css");
    const dockviewLicense = path.join(root, "packages/dockview/vendor/dockview/LICENCE.md");
    const coreLicense = path.join(root, "packages/dockview/vendor/dockview-core/LICENCE.md");
    assert.ok(fs.statSync(cssPath).size > 1000);
    assert.ok(fs.readFileSync(dockviewLicense, "utf8").length > 100);
    assert.ok(fs.readFileSync(coreLicense, "utf8").length > 100);
});