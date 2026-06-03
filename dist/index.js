#!/usr/bin/env node
/**
 * GLM-Spec — GLM-5.1 Spec-Driven Development CLI Toolkit
 * Main entry point
 */
import { Command } from 'commander';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { initCommand } from './commands/init.js';
import { generateCommand } from './commands/generate.js';
import { planCommand } from './commands/plan.js';
import { reviewCommand } from './commands/review.js';
import { configureCommand } from './commands/configure.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// Read package.json for version info
const pkgPath = resolve(__dirname, '../package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
const program = new Command();
program
    .name('glm-spec')
    .description('🚀 GLM-5.1 Spec-Driven Development CLI Toolkit')
    .version(pkg.version);
program.addCommand(initCommand);
program.addCommand(generateCommand);
program.addCommand(planCommand);
program.addCommand(reviewCommand);
program.addCommand(configureCommand);
program.parse(process.argv);
//# sourceMappingURL=index.js.map