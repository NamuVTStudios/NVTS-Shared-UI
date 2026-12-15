import test from "node:test";
import assert from "node:assert/strict";
import {
    FLOATING_UI_VERSION,
    autoUpdateFloatingPosition,
    computeFloatingPosition,
    loadFloatingUI,
} from "../packages/floating-ui/src/index.mjs";

test("Floating UI adapter loads the pinned official DOM ESM runtime", async () => {
    const runtime = await loadFloatingUI();
    assert.equal(FLOATING_UI_VERSION, "1.8.0");
    assert.equal(runtime.version, "1.8.0");
    assert.equal(typeof runtime.computePosition, "function");
    assert.equal(typeof runtime.autoUpdate, "function");
});

test("Floating UI exposes positioning middleware required by Shared UI", async () => {
    const runtime = await loadFloatingUI();
    for (const name of ["offset", "flip", "shift", "size", "arrow", "hide", "inline", "autoPlacement", "detectOverflow"]) {
        assert.equal(typeof runtime[name], "function", `${name} must be exported`);
    }
    assert.equal(runtime.offset(8).name, "offset");
    assert.equal(runtime.flip().name, "flip");
    assert.equal(runtime.shift().name, "shift");
});

test("Floating UI adapter validates references and options before runtime use", async () => {
    await assert.rejects(() => computeFloatingPosition(null, null), /reference/);
    const reference = { getBoundingClientRect: () => ({ x: 0, y: 0, width: 10, height: 10 }) };
    await assert.rejects(() => computeFloatingPosition(reference, reference, null), /options/);
    await assert.rejects(() => autoUpdateFloatingPosition(reference, reference, null), /callback/);
});