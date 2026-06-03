/**
 * glm-spec review — Review code against specification
 */
import { Command } from 'commander';
import { resolve } from 'path';
import { cwd } from 'process';
import { logger } from '../utils/logger.js';
import { parseSpecFile } from '../core/spec-parser.js';
import { reviewCode } from '../core/code-gen.js';
import { GLMClient } from '../core/glm-client.js';
async function collectFiles(dir) {
    const { glob } = await import('fs/promises');
    const { readFile } = await import('fs/promises');
    const extensions = ['.ts', '.js', '.py', '.rs', '.go', '.java', '.tsx', '.jsx', '.css', '.html'];
    let allCode = '';
    for await (const file of glob(`${dir}/**/*`)) {
        const ext = file.split('.').pop();
        if (ext && extensions.includes(`.${ext}`)) {
            const relativePath = file.replace(dir, '').replace(/^\//, '');
            try {
                const content = await readFile(file, 'utf-8');
                allCode += `\n// === ${relativePath} ===\n${content}\n`;
            }
            catch {
                // Skip unreadable files
            }
        }
    }
    return allCode;
}
export const reviewCommand = new Command('review')
    .description('Review implementation against specification')
    .argument('<spec-file>', 'Path to the spec file (.yaml, .yml, or .md)')
    .option('-s, --source <dir>', 'Source code directory', '.')
    .option('--no-thinking', 'Disable GLM-5.1 thinking mode')
    .action(async (specFile, options) => {
    const specPath = resolve(cwd(), specFile);
    const sourceDir = resolve(cwd(), options.source || '.');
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
    }
    catch (err) {
        logger.error(`Failed to parse spec: ${err.message}`);
        process.exit(1);
    }
    // Collect source code
    logger.step('📁 Collecting source code...');
    let codeContent;
    try {
        codeContent = await collectFiles(sourceDir);
        const fileCount = codeContent.split('// ===').length - 1;
        logger.success(`Found ${fileCount} source files`);
    }
    catch (err) {
        logger.error(`Failed to read source: ${err.message}`);
        process.exit(1);
    }
    // Review
    logger.header('🔍 GLM-5.1 Code Review');
    try {
        const review = await reviewCode(spec, codeContent);
        logger.step('📋 Review Results');
        logger.raw(review);
    }
    catch (err) {
        logger.error(`Review failed: ${err.message}`);
        process.exit(1);
    }
});
//# sourceMappingURL=review.js.map