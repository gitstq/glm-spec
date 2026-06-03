/**
 * Code generation logic — Transform specs into implementation plans and code
 */
import { SpecFile } from './spec-parser.js';
interface GenerationResult {
    plan: string;
    code: Record<string, string>;
    tests?: Record<string, string>;
    summary: string;
    thinking?: string;
    usage?: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
}
/**
 * Generate an implementation plan from a specification
 */
export declare function generatePlan(spec: SpecFile): Promise<GenerationResult>;
/**
 * Generate code from a specification
 */
export declare function generateCode(spec: SpecFile): Promise<GenerationResult>;
/**
 * Review code against a specification
 */
export declare function reviewCode(spec: SpecFile, codeContent: string): Promise<string>;
export {};
//# sourceMappingURL=code-gen.d.ts.map