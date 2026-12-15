import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    TANSTACK_VIRTUAL_VERSION,
    createElementVirtualizer,
    createWindowVirtualizer,
    loadTanStackVirtual,
} from "../packages/tanstack-virtual/src/index.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

 test("TanStack Virtual adapter loads the pinned official framework-neutral ESM runtime", async () => {
    const runtime = await loadTanStackVirtual();
    assert.equal(TANSTACK_VIRTUAL_VERSION, "3.21.0");
    assert.equal(runtime.version, "3.21.0");
    for (const name of ["Virtualizer", "observeElementRect", "observeElementOffset", "elementScroll", "observeWindowRect", "observeWindowOffset", "windowScroll"]) {
        assert.equal(typeof runtime[name], "function", `${name} must be available`);
    }
});

test("TanStack Virtual adapter validates options before creating a virtualizer", async () => {
    await assert.rejects(() => createElementVirtualizer(null), /options/);
    await assert.rejects(() => createElementVirtualizer({ count: -1, getScrollElement: () => null, estimateSize: () => 20 }), /count/);
    await assert.rejects(() => createElementVirtualizer({ count: 10, estimateSize: () => 20 }), /getScrollElement/);
    await assert.rejects(() => createElementVirtualizer({ count: 10, getScrollElement: () => null }), /estimateSize/);
});

test("element and window factories provide their matching browser observers", async () => {
    const runtime = await loadTanStackVirtual();
    const baseOptions = { count: 100, getScrollElement: () => null, estimateSize: () => 24 };
    const elementVirtualizer = await createElementVirtualizer(baseOptions);
    const windowVirtualizer = await createWindowVirtualizer({ count: 100, estimateSize: () => 24 });

    assert.ok(elementVirtualizer instanceof runtime.Virtualizer);
    assert.ok(windowVirtualizer instanceof runtime.Virtualizer);
    assert.equal(typeof windowVirtualizer.options.getScrollElement, "function");
    assert.equal(elementVirtualizer.options.observeElementRect, runtime.observeElementRect);
    assert.equal(elementVirtualizer.options.observeElementOffset, runtime.observeElementOffset);
    assert.equal(elementVirtualizer.options.scrollToFn, runtime.elementScroll);
    assert.equal(windowVirtualizer.options.observeElementRect, runtime.observeWindowRect);
    assert.equal(windowVirtualizer.options.observeElementOffset, runtime.observeWindowOffset);
    assert.equal(windowVirtualizer.options.scrollToFn, runtime.windowScroll);
    await assert.rejects(() => createWindowVirtualizer({ count: 10, estimateSize: () => 20, getScrollElement: null }), /getScrollElement/);
});

test("official ESM distribution, declarations and MIT license are vendored", () => {
    const vendorRoot = path.join(root, "packages/tanstack-virtual/vendor/virtual-core");
    const modulePath = path.join(vendorRoot, "dist/esm/index.js");
    const typesPath = path.join(vendorRoot, "dist/esm/index.d.ts");
    const packagePath = path.join(vendorRoot, "package.json");
    const licensePath = path.join(vendorRoot, "LICENSE");
    assert.ok(fs.statSync(modulePath).size > 1000);
    assert.ok(fs.statSync(typesPath).size > 1000);
    assert.equal(JSON.parse(fs.readFileSync(packagePath, "utf8")).version, "3.21.0");
    assert.ok(fs.readFileSync(licensePath, "utf8").length > 100);
});
test("factories start the core lifecycle and expose refresh/dispose controls", async () => {
    const baseOptions = { count: 100, getScrollElement: () => null, estimateSize: () => 24 };
    const elementVirtualizer = await createElementVirtualizer(baseOptions);
    const windowVirtualizer = await createWindowVirtualizer({ count: 100, estimateSize: () => 24 });

    assert.equal(typeof elementVirtualizer.refresh, "function");
    assert.equal(typeof elementVirtualizer.dispose, "function");
    assert.equal(typeof windowVirtualizer.refresh, "function");
    assert.equal(typeof windowVirtualizer.dispose, "function");

    elementVirtualizer.setOptions({ ...elementVirtualizer.options, count: 120 });
    assert.equal(elementVirtualizer.options.count, 120);
    elementVirtualizer.refresh();
    elementVirtualizer.dispose();
    elementVirtualizer.dispose();
    assert.throws(
        () => elementVirtualizer.setOptions({ ...elementVirtualizer.options, count: 130 }),
        /disposed/,
    );
    windowVirtualizer.dispose();
});
