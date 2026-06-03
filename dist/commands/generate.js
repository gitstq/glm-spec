/**
 * glm-spec generate — Generate code from specification using GLM-5.1
 */
import { Command } from 'commander';
import { resolve } from 'path';
import { cwd } from 'process';
import { logger, displayCodeBlock } from '../utils/logger.js';
import { parseSpecFile } from '../core/spec-parser.js';
import { generateCode } from '../core/code-gen.js';
import { GLMClient } from '../core/glm-client.js';
export const generateCommand = new Command('generate')
    .description('Generate implementation code from a specification file')
    .argument('<spec-file>', 'Path to the spec file (.yaml, .yml, or .md)')
    .option('-o, --output <dir>', 'Output directory', '.')
    .option('--no-thinking', 'Disable GLM-5.1 thinking mode')
    .action(async (specFile, options) => {
    const specPath = resolve(cwd(), specFile);
    const outputDir = resolve(cwd(), options.output || '.');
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
        if (spec.project.language)
            logger.detail(`Language: ${spec.project.language}`);
        if (spec.project.framework)
            logger.detail(`Framework: ${spec.project.framework}`);
    }
    catch (err) {
        logger.error(`Failed to parse spec: ${err.message}`);
        process.exit(1);
    }
    // Generate code
    logger.header('🚀 GLM-5.1 Code Generation');
    try {
        const result = await generateCode(spec);
        logger.success(result.summary);
        // Display generated files
        if (Object.keys(result.code).length > 0) {
            logger.step('📁 Generated Files');
            for (const [filePath, content] of Object.entries(result.code)) {
                logger.info(`📄 ${filePath} (${content.length} chars)`);
                displayCodeBlock(filePath, content.slice(0, 300) + (content.length > 300 ? '\n  ... (truncated)' : ''));
            }
        }
        if (result.usage) {
            logger.step('📊 Token Usage');
            logger.detail(`Prompt tokens: ${result.usage.prompt_tokens}`);
            logger.detail(`Completion tokens: ${result.usage.completion_tokens}`);
            logger.detail(`Total tokens: ${result.usage.total_tokens}`);
        }
    }
    catch (err) {
        logger.error(`Generation failed: ${err.message}`);
        process.exit(1);
    }
});
//# sourceMappingURL=generate.js.map