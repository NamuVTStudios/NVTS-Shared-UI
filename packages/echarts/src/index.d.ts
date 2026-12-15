export type EChartsCoreModule = typeof import("../vendor/echarts/types/dist/core");
export type EChartsChartsModule = typeof import("../vendor/echarts/types/dist/charts");
export type EChartsComponentsModule = typeof import("../vendor/echarts/types/dist/components");
export type EChartsFeaturesModule = typeof import("../vendor/echarts/types/dist/features");
export type EChartsRenderersModule = typeof import("../vendor/echarts/types/dist/renderers");
export type EChartsModuleSet = Partial<{
    core: EChartsCoreModule;
    charts: EChartsChartsModule;
    components: EChartsComponentsModule;
    features: EChartsFeaturesModule;
    renderers: EChartsRenderersModule;
}>;
export declare const ECHARTS_VERSION: string;
export declare function loadEChartsCore(): Promise<EChartsCoreModule & { version: string }>;
export declare function loadEChartsCharts(): Promise<EChartsChartsModule & { version: string }>;
export declare function loadEChartsComponents(): Promise<EChartsComponentsModule & { version: string }>;
export declare function loadEChartsFeatures(): Promise<EChartsFeaturesModule & { version: string }>;
export declare function loadEChartsRenderers(): Promise<EChartsRenderersModule & { version: string }>;
export declare function loadEChartsModules(selection?: Partial<Record<keyof EChartsModuleSet, boolean>>): Promise<EChartsModuleSet>;