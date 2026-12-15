const RELEASE_VERSION = "3.21.0";
let runtimePromise = null;

function assertOptions(options) {
    if (options === null || typeof options !== "object" || Array.isArray(options)) {
        throw new TypeError("TanStack Virtual options must be an object.");
    }
    if (!Number.isInteger(options.count) || options.count < 0) {
        throw new TypeError("TanStack Virtual count must be a non-negative integer.");
    }
    if (typeof options.estimateSize !== "function") {
        throw new TypeError("TanStack Virtual estimateSize must be a function.");
    }
}

function assertElementScrollGetter(options) {
    if (typeof options.getScrollElement !== "function") {
        throw new TypeError("Element virtualizer getScrollElement must be a function.");
    }
}

function assertRuntime(module) {
    const required = [
        "Virtualizer",
        "observeElementRect",
        "observeElementOffset",
        "elementScroll",
        "observeWindowRect",
        "observeWindowOffset",
        "windowScroll",
    ];
    for (const name of required) {
        if (typeof module[name] !== "function") {
            throw new Error(`The pinned TanStack Virtual runtime is missing ${name}().`);
        }
    }
}

export const TANSTACK_VIRTUAL_VERSION = RELEASE_VERSION;

export async function loadTanStackVirtual() {
    if (!runtimePromise) {
        runtimePromise = import("../vendor/virtual-core/dist/esm/index.js")
            .then((module) => {
                assertRuntime(module);
                return Object.freeze({ ...module, version: RELEASE_VERSION });
            })
            .catch((error) => {
                runtimePromise = null;
                throw error;
            });
    }
    return runtimePromise;
}

// NVTS_TANSTACK_VIRTUAL_MANAGED_LIFECYCLE_V1
function mountVirtualizer(virtualizer) {
    if (typeof virtualizer._didMount !== "function" || typeof virtualizer._willUpdate !== "function") {
        throw new Error("The pinned TanStack Virtual runtime does not expose the lifecycle hooks required by its framework adapters.");
    }
    if (typeof virtualizer.setOptions !== "function") {
        throw new Error("The pinned TanStack Virtual runtime does not expose setOptions().");
    }

    const unmount = virtualizer._didMount();
    if (typeof unmount !== "function") {
        throw new Error("TanStack Virtual did not provide a lifecycle cleanup function.");
    }

    let disposed = false;
    const originalSetOptions = virtualizer.setOptions.bind(virtualizer);

    function refresh() {
        if (disposed) return;
        virtualizer._willUpdate();
    }

    function setOptions(nextOptions) {
        if (disposed) {
            throw new Error("Cannot update a disposed TanStack Virtual instance.");
        }
        const result = originalSetOptions(nextOptions);
        refresh();
        return result;
    }

    function dispose() {
        if (disposed) return;
        disposed = true;
        unmount();
    }

    virtualizer.setOptions = setOptions;
    Object.defineProperties(virtualizer, {
        refresh: { configurable: false, enumerable: false, value: refresh },
        dispose: { configurable: false, enumerable: false, value: dispose },
    });

    try {
        refresh();
    } catch (error) {
        dispose();
        throw error;
    }

    return virtualizer;
}

export async function createElementVirtualizer(options) {
    assertOptions(options);
    assertElementScrollGetter(options);
    const runtime = await loadTanStackVirtual();
    const virtualizer = new runtime.Virtualizer({
        ...options,
        observeElementRect: options.observeElementRect ?? runtime.observeElementRect,
        observeElementOffset: options.observeElementOffset ?? runtime.observeElementOffset,
        scrollToFn: options.scrollToFn ?? runtime.elementScroll,
    });
    return mountVirtualizer(virtualizer);
}

export async function createWindowVirtualizer(options) {
    assertOptions(options);
    if (options.getScrollElement !== undefined && typeof options.getScrollElement !== "function") {
        throw new TypeError("Window virtualizer getScrollElement must be a function when provided.");
    }
    const runtime = await loadTanStackVirtual();
    const virtualizer = new runtime.Virtualizer({
        ...options,
        getScrollElement: options.getScrollElement ?? (() => (typeof window === "undefined" ? null : window)),
        observeElementRect: options.observeElementRect ?? runtime.observeWindowRect,
        observeElementOffset: options.observeElementOffset ?? runtime.observeWindowOffset,
        scrollToFn: options.scrollToFn ?? runtime.windowScroll,
    });
    return mountVirtualizer(virtualizer);
}
