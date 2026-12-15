import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    ECHARTS_VERSION,
    loadEChartsCore,
    loadEChartsCharts,
    loadEChartsComponents,
    loadEChartsFeatures,
    loadEChartsRenderers,
    loadEChartsModules,
} from "../packages/echarts/src/index.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

 test("Apache ECharts adapter loads the pinned modular ESM entry points", async () => {
    const [core, charts, components, features, renderers] = await Promise.all([
        loadEChartsCore(), loadEChartsCharts(), loadEChartsComponents(), loadEChartsFeatures(), loadEChartsRenderers(),
    ]);
    assert.equal(ECHARTS_VERSION, "6.1.0");
    for (const module of [core, charts, components, features, renderers]) assert.equal(module.version, "6.1.0");
    assert.equal(typeof core.init, "function");
    assert.equal(typeof core.use, "function");
    assert.ok(charts.BarChart, "BarChart should be exported");
    assert.ok(charts.LineChart, "LineChart should be exported");
    assert.ok(components.TitleComponent, "TitleComponent should be exported");
    assert.ok(components.TooltipComponent, "TooltipComponent should be exported");
    assert.ok(features.LabelLayout, "LabelLayout should be exported");
    assert.ok(renderers.CanvasRenderer, "CanvasRenderer should be exported");
    assert.ok(renderers.SVGRenderer, "SVGRenderer should be exported");
});

test("Apache ECharts category loaders are cached and selection can omit unused modules", async () => {
    const first = await loadEChartsCore();
    const second = await loadEChartsCore();
    assert.equal(first, second);
    const modules = await loadEChartsModules({ charts: false, features: false, renderers: false });
    assert.ok(modules.core);
    assert.ok(modules.components);
    assert.equal(Object.prototype.hasOwnProperty.call(modules, "charts"), false);
    assert.equal(Object.prototype.hasOwnProperty.call(modules, "features"), false);
    assert.equal(Object.prototype.hasOwnProperty.call(modules, "renderers"), false);
    await assert.rejects(() => loadEChartsModules(null), /selection/);
});

test("Apache ECharts package export is registered without replacing previous Shared UI exports", () => {
    const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
    assert.equal(packageJson.exports["./echarts"].import, "./packages/echarts/src/index.mjs");
    assert.equal(packageJson.exports["./echarts"].types, "./packages/echarts/src/index.d.ts");
    for (const key of ["./floating-ui", "./dockview", "./dockview/styles.css", "./tanstack-virtual"]) {
        assert.ok(packageJson.exports[key], `${key} must remain exported`);
    }
});

test("Official ECharts, ZRender and tslib distributions and license texts are vendored", () => {
    const vendor = path.join(root, "packages/echarts/vendor");
    const packages = [
        ["echarts", "6.1.0"], ["zrender", "6.1.0"], ["tslib", "2.3.0"],
    ];
    for (const [name, version] of packages) {
        const packageRoot = path.join(vendor, name);
        const metadata = JSON.parse(fs.readFileSync(path.join(packageRoot, "package.json"), "utf8"));
        assert.equal(metadata.version, version);
        assert.ok(fs.readFileSync(path.join(packageRoot, "LICENSE"), "utf8").length > 100);
    }
    for (const entry of ["core.js", "charts.js", "components.js", "features.js", "renderers.js"]) {
        assert.ok(fs.statSync(path.join(vendor, "echarts", entry)).size > 100);
    }
    for (const declaration of ["core.d.ts", "charts.d.ts", "components.d.ts", "features.d.ts", "renderers.d.ts"]) {
        const declarationPath = path.join(vendor, "echarts", "types", "dist", declaration);
        assert.ok(fs.existsSync(declarationPath), `Missing official ECharts type declaration: ${declaration}`);
        const declarationSource = fs.readFileSync(declarationPath, "utf8").trim();
        assert.ok(declarationSource.length > 0, `ECharts type declaration is empty: ${declaration}`);
        assert.match(declarationSource, /\b(?:export|import|declare)\b/, `ECharts type declaration has no TypeScript declarations: ${declaration}`);
    }
});