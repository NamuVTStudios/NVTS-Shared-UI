const RELEASE_VERSION = "8.11.1";
let runtimePromise = null;

function assertContainer(container) {
    if (!container || typeof container !== "object" || container.nodeType !== 1 ||
        typeof container.appendChild !== "function" || typeof container.getBoundingClientRect !== "function") {
        throw new TypeError("Dockview container must be a DOM Element.");
    }
}

function assertOptions(options) {
    if (options === null || typeof options !== "object" || Array.isArray(options)) {
        throw new TypeError("Dockview options must be an object.");
    }
}

export const DOCKVIEW_VERSION = RELEASE_VERSION;

export async function loadDockview() {
    if (!runtimePromise) {
        runtimePromise = import("../vendor/dockview/dist/package/main.esm.mjs")
            .then((module) => {
                if (typeof module.createDockview !== "function") {
                    throw new Error("The pinned Dockview runtime does not export createDockview().");
                }
                return Object.freeze({ ...module, version: RELEASE_VERSION });
            })
            .catch((error) => {
                runtimePromise = null;
                throw error;
            });
    }
    return runtimePromise;
}

export async function createDockview(container, options) {
    assertContainer(container);
    assertOptions(options);
    const runtime = await loadDockview();
    return runtime.createDockview(container, options);
}