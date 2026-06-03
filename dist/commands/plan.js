/**
 * glm-spec plan — Generate implementation plan from specification
 */
import { Command } from 'commander';
import { resolve } from 'path';
import { cwd } from 'process';
import { logger } from '../utils/logger.js';
import { parseSpecFile } from '../core/spec-parser.js';
import { generatePlan } from '../core/code-gen.js';
import { GLMClient } from '../core/glm-client.js';
export const planCommand = new Command('plan')
    .description('Generate an implementation plan from a specification')
    .argument('<spec-file>', 'Path to the spec file (.yaml, .yml, or .md)')
    .option('--no-thinking', 'Disable GLM-5.1 thinking mode')
    .action(async (specFile) => {
    const specPath = resolve(cwd(), specFile);
    // Check API key
    const glm = new GLMClient();
    if (!glm.isConfigured()) {
        logger.error('GLM-5.1 API key not configured!');
        logger.info('Run: glm-spec configure');
        process.exit(1);
    }
    // Parse spec
    logger.step('📋 Reading specification...');
    let spec;
    try {
        spec = parseSpecFile(specPath);
        logger.success(`Loaded spec: ${spec.project.name}`);
        logger.detail(`Features: ${spec.features.length}`);
    }
    catch (err) {
        logger.error(`Failed to parse spec: ${err.message}`);
        process.exit(1);
    }
    // Generate plan
    logger.header('🧠 GLM-5.1 Implementation Planning');
    try {
        const result = await generatePlan(spec);
        logger.step('📋 Implementation Plan');
        logger.raw(result.plan);
        if (result.usage) {
            logger.step('📊 Token Usage');
            logger.detail(`Total tokens: ${result.usage.total_tokens}`);
        }
    }
    catch (err) {
        logger.error(`Planning failed: ${err.message}`);
        process.exit(1);
    }
});
//# sourceMappingURL=plan.js.map