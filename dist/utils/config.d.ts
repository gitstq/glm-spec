/**
 * Configuration management for GLM-Spec
 */
interface GLMSpecConfig {
    apiKey?: string;
    apiBaseUrl?: string;
    model?: string;
    defaultLanguage?: string;
    thinkingMode?: boolean;
}
export declare function getConfig(): GLMSpecConfig;
export declare function setConfig(key: string, value: string | boolean): void;
export declare function clearConfig(): void;
export { GLMSpecConfig };
//# sourceMappingURL=config.d.ts.map