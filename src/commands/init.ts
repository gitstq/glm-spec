/**
 * glm-spec init — Initialize a new project with spec template
 */

import { Command } from 'commander';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { resolve } from 'path';
import { cwd } from 'process';
import { logger } from '../utils/logger.js';
import { getConfig } from '../utils/config.js';

const SPEC_TEMPLATE = `# GLM-Spec Specification

# Project Information
# Project: your-project-name
# Description: A brief description of your project
## Language: javascript
## Framework: 

## Features

### Core Feature
- Description of the core feature

**Acceptance Criteria:**
- It should work correctly
- It should handle errors gracefully
- It should be well-documented
`;

export const initCommand = new Command('init')
  .description('Initialize a new project with spec template')
  .argument('[project-name]', 'Name of the project')
  .option('-l, --language <lang>', 'Programming language (javascript, python, typescript, rust, go)', 'javascript')
  .option('-f, --framework <framework>', 'Framework to use')
  .action(async (projectName?: string, options?: { language?: string; framework?: string }) => {
    const config = getConfig();
    const name = projectName || 'my-glm-spec-project';
    const lang = options?.language || config.defaultLanguage || 'javascript';
    const framework = options?.framework;

    const projectDir = resolve(cwd(), name);

    if (existsSync(projectDir)) {
      logger.warn(`Directory "${name}" already exists. Creating in current location...`);
    } else {
      mkdirSync(projectDir, { recursive: true });
    }

    // Create spec file
    const specContent = SPEC_TEMPLATE
      .replace('your-project-name', name)
      .replace('## Language: javascript', `## Language: ${lang}`)
      .replace('## Framework: ', framework ? `## Framework: ${framework}` : '## Framework: ');

    const specPath = resolve(projectDir, 'spec.yaml');
    writeFileSync(specPath, specContent, 'utf-8');

    // Create .gitignore
    const gitignore = `node_modules/
dist/
build/
.env
*.log
.DS_Store
coverage/
`;
    writeFileSync(resolve(projectDir, '.gitignore'), gitignore, 'utf-8');

    logger.success(`✨ Project "${name}" initialized!`);
    logger.info(`📄 Spec file: ${specPath}`);
    logger.info('');
    logger.step('Next steps:');
    logger.detail('1. Edit spec.yaml with your feature specifications');
    logger.detail(`2. Run: glm-spec plan ${name}/spec.yaml`);
    logger.detail(`3. Run: glm-spec generate ${name}/spec.yaml`);
    logger.detail(`4. Run: glm-spec review ${name}/spec.yaml`);
  });