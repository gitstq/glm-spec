/**
 * Spec file parser — Parse YAML/Markdown specification files
 */
export interface SpecFile {
    /** Project metadata */
    project: {
        name: string;
        version?: string;
        description: string;
        language?: string;
        framework?: string;
    };
    /** Feature specifications */
    features: Array<{
        name: string;
        description: string;
        acceptance_criteria?: string[];
        inputs?: Record<string, string>;
        outputs?: Record<string, string>;
        dependencies?: string[];
        notes?: string[];
    }>;
    /** API endpoints (for API specs) */
    api?: {
        base_path?: string;
        endpoints: Array<{
            method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
            path: string;
            description: string;
            request_body?: Record<string, unknown>;
            response_body?: Record<string, unknown>;
            status_codes?: number[];
        }>;
    };
    /** Architecture requirements */
    architecture?: {
        pattern?: string;
        components?: string[];
        data_flow?: string;
        constraints?: string[];
    };
    /** Testing requirements */
    testing?: {
        framework?: string;
        coverage?: number;
        test_cases?: string[];
    };
}
export declare function parseSpecFile(filePath: string): SpecFile;
export declare function specToMarkdown(spec: SpecFile): string;
//# sourceMappingURL=spec-parser.d.ts.map