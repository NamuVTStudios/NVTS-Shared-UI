const RELEASE_VERSION = "6.1.0";
const entrypoints = Object.freeze({
    core: () => import("../vendor/echarts/core.js"),
    charts: () => import("../vendor/echarts/charts.js"),
    components: () => import("../vendor/echarts/components.js"),
    features: () => import("../vendor/echarts/features.js"),
    renderers: () => import("../vendor/echarts/renderers.js"),
});
const runtimePromises = new Map();

async function loadEntryPoint(name) {
    const loader = entrypoints[name];
    if (!loader) throw new RangeError(`Unknown ECharts entry point: ${name}`);
    if (!runtimePromises.has(name)) {
        const pending = loader().then((module) => {
            if (!module || Object.keys(module).length === 0) {
                throw new Error(`Apache ECharts ${name} entry point loaded without exports.`);
            }
            return Object.freeze({ ...module, version: RELEASE_VERSION });
        }).catch((error) => {
            runtimePromises.delete(name);
            throw error;
        });
        runtimePromises.set(name, pending);
    }
    return runtimePromises.get(name);
}

export const ECHARTS_VERSION = RELEASE_VERSION;
export function loadEChartsCore() { return loadEntryPoint("core"); }
export function loadEChartsCharts() { return loadEntryPoint("charts"); }
export function loadEChartsComponents() { return loadEntryPoint("components"); }
export function loadEChartsFeatures() { return loadEntryPoint("features"); }
export function loadEChartsRenderers() { return loadEntryPoint("renderers"); }

export async function loadEChartsModules(selection = {}) {
    if (selection === null || typeof selection !== "object" || Array.isArray(selection)) {
        throw new TypeError("ECharts module selection must be an object.");
    }
    const selected = Object.keys(entrypoints).filter((key) => selection[key] !== false);
    const modules = await Promise.all(selected.map(async (key) => [key, await loadEntryPoint(key)]));
    return Object.freeze(Object.fromEntries(modules));
}