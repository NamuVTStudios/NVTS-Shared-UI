const RELEASE_VERSION = "1.8.0";
let runtimePromise = null;

function assertReference(value, name) {
    if (!value || typeof value.getBoundingClientRect !== "function") {
        throw new TypeError(`${name} must be an Element or virtual reference with getBoundingClientRect().`);
    }
}

function assertOptions(options) {
    if (options === null || typeof options !== "object" || Array.isArray(options)) {
        throw new TypeError("Floating UI options must be an object.");
    }
}

export const FLOATING_UI_VERSION = RELEASE_VERSION;

export async function loadFloatingUI() {
    if (!runtimePromise) {
        runtimePromise = import("../vendor/dom/dist/floating-ui.dom.mjs")
            .then((module) => {
                if (typeof module.computePosition !== "function" || typeof module.autoUpdate !== "function") {
                    throw new Error("The pinned Floating UI runtime is missing required DOM exports.");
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

export async function computeFloatingPosition(reference, floating, options = {}) {
    assertReference(reference, "reference");
    assertReference(floating, "floating");
    assertOptions(options);
    const runtime = await loadFloatingUI();
    return runtime.computePosition(reference, floating, options);
}

export async function autoUpdateFloatingPosition(reference, floating, update, options = {}) {
    assertReference(reference, "reference");
    assertReference(floating, "floating");
    if (typeof update !== "function") {
        throw new TypeError("Floating UI update callback must be a function.");
    }
    assertOptions(options);
    const runtime = await loadFloatingUI();
    return runtime.autoUpdate(reference, floating, update, options);
}