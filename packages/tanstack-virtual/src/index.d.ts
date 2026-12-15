import type {
    Virtualizer,
    VirtualizerOptions,
} from "../vendor/virtual-core/dist/esm/index.js";

export type { Virtualizer, VirtualizerOptions } from "../vendor/virtual-core/dist/esm/index.js";
export type ManagedVirtualizer<TScrollElement extends Element | Window, TItemElement extends Element> =
    Virtualizer<TScrollElement, TItemElement> & {
        refresh(): void;
        dispose(): void;
    };
export type TanStackVirtualRuntime = typeof import("../vendor/virtual-core/dist/esm/index.js");
type ElementRuntimeOptions<TScrollElement extends Element, TItemElement extends Element> =
    Omit<VirtualizerOptions<TScrollElement, TItemElement>, "observeElementRect" | "observeElementOffset" | "scrollToFn"> &
    Partial<Pick<VirtualizerOptions<TScrollElement, TItemElement>, "observeElementRect" | "observeElementOffset" | "scrollToFn">>;
type WindowRuntimeOptions<TItemElement extends Element> =
    Omit<VirtualizerOptions<Window, TItemElement>, "getScrollElement" | "observeElementRect" | "observeElementOffset" | "scrollToFn"> &
    Partial<Pick<VirtualizerOptions<Window, TItemElement>, "getScrollElement" | "observeElementRect" | "observeElementOffset" | "scrollToFn">>;
export declare const TANSTACK_VIRTUAL_VERSION: string;
export declare function loadTanStackVirtual(): Promise<TanStackVirtualRuntime & { version: string }>;
export declare function createElementVirtualizer<TScrollElement extends Element, TItemElement extends Element>(
    options: ElementRuntimeOptions<TScrollElement, TItemElement>
): Promise<ManagedVirtualizer<TScrollElement, TItemElement>>;
export declare function createWindowVirtualizer<TItemElement extends Element>(
    options: WindowRuntimeOptions<TItemElement>
): Promise<ManagedVirtualizer<Window, TItemElement>>;
