/**
 * Terminal logger with chalk for pretty output
 */
import chalk from 'chalk';
import ora from 'ora';
export const logger = {
    info: (msg) => console.log(chalk.blue('ℹ'), msg),
    success: (msg) => console.log(chalk.green('✔'), msg),
    warn: (msg) => console.log(chalk.yellow('⚠'), msg),
    error: (msg) => console.log(chalk.red('✘'), msg),
    step: (msg) => console.log(chalk.cyan('\n◆'), chalk.bold(msg)),
    detail: (msg) => console.log(chalk.dim(`  ${msg}`)),
    raw: (msg) => console.log(msg),
    thinking: (msg) => console.log(chalk.magenta('🧠'), chalk.italic(msg)),
    code: (msg) => console.log(chalk.gray('  │'), chalk.yellow(msg)),
    header: (msg) => console.log(chalk.bold.hex('#FF6B35')(`\n╔═ ${msg} ═╗`)),
    divider: () => console.log(chalk.dim('─'.repeat(50))),
    spinner: (msg) => ora({ text: msg, color: 'cyan' }),
};
export function displayThinking(content) {
    const lines = content.split('\n');
    for (const line of lines) {
        if (line.trim()) {
            logger.thinking(line.trim());
        }
    }
}
export function displayCodeBlock(language, code) {
    console.log(chalk.cyan(`\n┌─ ${language} ──────────────────────┐`));
    const lines = code.split('\n');
    for (const line of lines) {
        console.log(chalk.gray('│'), line);
    }
    console.log(chalk.cyan('└──────────────────────────────────┘\n'));
}
//# sourceMappingURL=logger.js.map