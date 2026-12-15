export type DockviewPackage = typeof import("../vendor/dockview/dist/cjs/index.js");
export type DockviewApi = ReturnType<DockviewPackage["createDockview"]>;
export type DockviewOptions = Parameters<DockviewPackage["createDockview"]>[1];
export declare const DOCKVIEW_VERSION: string;
export declare function loadDockview(): Promise<DockviewPackage & { version: string }>;
export declare function createDockview(container: HTMLElement, options: DockviewOptions): DockviewApi;