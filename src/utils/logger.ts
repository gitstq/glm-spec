/**
 * Terminal logger with chalk for pretty output
 */

import chalk from 'chalk';
import ora from 'ora';

export const logger = {
  info: (msg: string) => console.log(chalk.blue('ℹ'), msg),
  success: (msg: string) => console.log(chalk.green('✔'), msg),
  warn: (msg: string) => console.log(chalk.yellow('⚠'), msg),
  error: (msg: string) => console.log(chalk.red('✘'), msg),
  step: (msg: string) => console.log(chalk.cyan('\n◆'), chalk.bold(msg)),
  detail: (msg: string) => console.log(chalk.dim(`  ${msg}`)),
  raw: (msg: string) => console.log(msg),
  thinking: (msg: string) => console.log(chalk.magenta('🧠'), chalk.italic(msg)),
  code: (msg: string) => console.log(chalk.gray('  │'), chalk.yellow(msg)),
  header: (msg: string) => console.log(chalk.bold.hex('#FF6B35')(`\n╔═ ${msg} ═╗`)),
  divider: () => console.log(chalk.dim('─'.repeat(50))),
  spinner: (msg: string) => ora({ text: msg, color: 'cyan' }),
};

export function displayThinking(content: string): void {
  const lines = content.split('\n');
  for (const line of lines) {
    if (line.trim()) {
      logger.thinking(line.trim());
    }
  }
}

export function displayCodeBlock(language: string, code: string): void {
  console.log(chalk.cyan(`\n┌─ ${language} ──────────────────────┐`));
  const lines = code.split('\n');
  for (const line of lines) {
    console.log(chalk.gray('│'), line);
  }
  console.log(chalk.cyan('└──────────────────────────────────┘\n'));
}