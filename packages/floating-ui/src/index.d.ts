export type FloatingPlacement =
    | "top" | "top-start" | "top-end"
    | "right" | "right-start" | "right-end"
    | "bottom" | "bottom-start" | "bottom-end"
    | "left" | "left-start" | "left-end";
export type FloatingStrategy = "absolute" | "fixed";
export interface FloatingReference {
    getBoundingClientRect(): DOMRect | ClientRect;
    contextElement?: Element;
}
export interface FloatingPositionOptions {
    placement?: FloatingPlacement;
    strategy?: FloatingStrategy;
    middleware?: readonly unknown[];
    [key: string]: unknown;
}
export interface FloatingPositionResult {
    x: number;
    y: number;
    placement: FloatingPlacement;
    strategy: FloatingStrategy;
    middlewareData: Record<string, unknown>;
}
export declare const FLOATING_UI_VERSION: string;
export declare function loadFloatingUI(): Promise<Record<string, unknown> & { version: string; computePosition: Function; autoUpdate: Function }>;
export declare function computeFloatingPosition(reference: FloatingReference, floating: FloatingReference, options?: FloatingPositionOptions): Promise<FloatingPositionResult>;
export declare function autoUpdateFloatingPosition(reference: FloatingReference, floating: FloatingReference, update: () => void, options?: Record<string, unknown>): Promise<() => void>;