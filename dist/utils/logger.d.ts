/**
 * Terminal logger with chalk for pretty output
 */
export declare const logger: {
    info: (msg: string) => void;
    success: (msg: string) => void;
    warn: (msg: string) => void;
    error: (msg: string) => void;
    step: (msg: string) => void;
    detail: (msg: string) => void;
    raw: (msg: string) => void;
    thinking: (msg: string) => void;
    code: (msg: string) => void;
    header: (msg: string) => void;
    divider: () => void;
    spinner: (msg: string) => import("ora").Ora;
};
export declare function displayThinking(content: string): void;
export declare function displayCodeBlock(language: string, code: string): void;
//# sourceMappingURL=logger.d.ts.map