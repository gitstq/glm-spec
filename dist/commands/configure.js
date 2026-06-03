/**
 * glm-spec configure — Configure GLM-5.1 API credentials
 */
import { Command } from 'commander';
import { createInterface } from 'readline';
import { stdin as input, stdout as output } from 'process';
import { logger } from '../utils/logger.js';
import { setConfig, getConfig, clearConfig } from '../utils/config.js';
function ask(question) {
    const rl = createInterface({ input, output });
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            rl.close();
            resolve(answer);
        });
    });
}
export const configureCommand = new Command('configure')
    .description('Configure GLM-5.1 API credentials')
    .option('-k, --api-key <key>', 'Set GLM-5.1 API key directly')
    .option('-m, --model <model>', 'Set model name (default: glm-5.1)')
    .option('-s, --show', 'Show current configuration')
    .option('-c, --clear', 'Clear all configuration')
    .action(async (options) => {
    if (options?.clear) {
        clearConfig();
        logger.success('Configuration cleared!');
        return;
    }
    if (options?.show) {
        const config = getConfig();
        logger.info('Current Configuration:');
        logger.detail(`API Key: ${config.apiKey ? '✓ Set (' + config.apiKey.slice(0, 8) + '...' : '✗ Not set'}`);
        logger.detail(`Model: ${config.model}`);
        logger.detail(`Thinking Mode: ${config.thinkingMode}`);
        logger.detail(`Default Language: ${config.defaultLanguage}`);
        return;
    }
    if (options?.apiKey) {
        setConfig('apiKey', options.apiKey);
        logger.success('API key configured!');
        return;
    }
    if (options?.model) {
        setConfig('model', options.model);
        logger.success(`Model set to: ${options.model}`);
        return;
    }
    // Interactive mode
    logger.header('🔧 GLM-Spec Configuration');
    const apiKey = await ask('Enter your GLM-5.1 API key (from https://bigmodel.cn): ');
    if (apiKey.trim()) {
        setConfig('apiKey', apiKey.trim());
        logger.success('API key saved!');
    }
    const modelName = await ask('Model name (default: glm-5.1): ');
    if (modelName.trim()) {
        setConfig('model', modelName.trim());
        logger.success(`Model set to: ${modelName.trim()}`);
    }
    logger.info('\n💡 You can also set the API key via environment:');
    logger.detail('export GLM_SPEC_API_KEY=your-api-key');
});
//# sourceMappingURL=configure.js.map