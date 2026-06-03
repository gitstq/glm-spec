/**
 * Spec file parser — Parse YAML/Markdown specification files
 */
import { readFileSync, existsSync } from 'fs';
import parseYaml from 'js-yaml';
export function parseSpecFile(filePath) {
    if (!existsSync(filePath)) {
        throw new Error(`Spec file not found: ${filePath}`);
    }
    const content = readFileSync(filePath, 'utf-8');
    if (filePath.endsWith('.yaml') || filePath.endsWith('.yml')) {
        return parseYamlSpec(content);
    }
    else if (filePath.endsWith('.md')) {
        return parseMarkdownSpec(content);
    }
    // Try YAML first, then markdown
    try {
        return parseYamlSpec(content);
    }
    catch {
        return parseMarkdownSpec(content);
    }
}
function parseYamlSpec(content) {
    const data = parseYaml.load(content);
    return data;
}
function parseMarkdownSpec(content) {
    // Basic Markdown spec parser
    const lines = content.split('\n');
    const spec = {
        project: { name: '', description: '' },
        features: [],
    };
    let currentSection = '';
    let currentFeature = null;
    for (const line of lines) {
        if (line.startsWith('# Project:')) {
            spec.project.name = line.replace('# Project:', '').trim();
        }
        else if (line.startsWith('# Description:')) {
            spec.project.description = line.replace('# Description:', '').trim();
        }
        else if (line.startsWith('## Language:')) {
            spec.project.language = line.replace('## Language:', '').trim();
        }
        else if (line.startsWith('## Framework:')) {
            spec.project.framework = line.replace('## Framework:', '').trim();
        }
        else if (line.startsWith('## Feature: ')) {
            if (currentFeature)
                spec.features.push(currentFeature);
            currentFeature = {
                name: line.replace('## Feature: ', '').trim(),
                description: '',
                acceptance_criteria: [],
            };
        }
        else if (line.startsWith('- ') && currentFeature) {
            if (!currentFeature.description) {
                currentFeature.description = line.replace('- ', '').trim();
            }
            else if (currentFeature.acceptance_criteria) {
                currentFeature.acceptance_criteria.push(line.replace('- ', '').trim());
            }
        }
    }
    if (currentFeature)
        spec.features.push(currentFeature);
    return spec;
}
export function specToMarkdown(spec) {
    let md = `# Project: ${spec.project.name}\n`;
    md += `# Description: ${spec.project.description}\n\n`;
    if (spec.project.language)
        md += `## Language: ${spec.project.language}\n`;
    if (spec.project.framework)
        md += `## Framework: ${spec.project.framework}\n`;
    md += '\n## Features\n\n';
    for (const feature of spec.features) {
        md += `### ${feature.name}\n`;
        md += `${feature.description}\n\n`;
        if (feature.acceptance_criteria?.length) {
            md += '**Acceptance Criteria:**\n';
            for (const ac of feature.acceptance_criteria) {
                md += `- ${ac}\n`;
            }
            md += '\n';
        }
    }
    return md;
}
//# sourceMappingURL=spec-parser.js.map