/**
 * Code generation logic — Transform specs into implementation plans and code
 */

import { GLMClient } from './glm-client.js';
import { SpecFile, specToMarkdown } from './spec-parser.js';
import { logger, displayThinking, displayCodeBlock } from '../utils/logger.js';

const GLM = new GLMClient();

const SYSTEM_PROMPT = `You are GLM-Spec, an expert software engineer powered by GLM-5.1.
Your role is to transform software specifications into high-quality, production-ready code.

Guidelines:
1. Follow the specification precisely
2. Write clean, well-documented code with proper error handling
3. Include comments in the target language
4. Follow language-specific best practices and conventions
5. Generate complete, runnable files (not snippets)
6. Include package.json / requirements.txt / Cargo.toml as needed
7. Add unit tests for core functionality
8. Consider edge cases and error states

Always output code in clearly marked code blocks with the language specified.`;

interface GenerationResult {
  plan: string;
  code: Record<string, string>;
  tests?: Record<string, string>;
  summary: string;
  thinking?: string;
  usage?: { prompt_tokens: number; completion_tokens: number; total_tokens: number };
}

/**
 * Generate an implementation plan from a specification
 */
export async function generatePlan(spec: SpecFile): Promise<GenerationResult> {
  logger.step('🧠 GLM-5.1 is analyzing your specification...');

  const specMd = specToMarkdown(spec);
  const userPrompt = `Please create a detailed implementation plan for the following specification.

${specMd}

Output a structured plan with:
1. **Architecture Overview** — Suggested architecture pattern and component breakdown
2. **File Structure** — Complete file tree
3. **Implementation Order** — Step-by-step implementation sequence
4. **Key Design Decisions** — Important technical choices
5. **Testing Strategy** — How to verify correctness

Focus on practical, implementable decisions.`;

  const result = await GLM.chat(
    [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
    {
      thinking: true,
      onThinking: (content) => displayThinking(content),
      temperature: 0.3,
    }
  );

  return {
    plan: result.content,
    code: {},
    summary: result.content.split('\n')[0] || 'Implementation plan generated',
    thinking: result.thinking,
    usage: result.usage,
  };
}

/**
 * Generate code from a specification
 */
export async function generateCode(spec: SpecFile): Promise<GenerationResult> {
  const planResult = await generatePlan(spec);

  logger.step('🔨 GLM-5.1 is generating code...');

  const specMd = specToMarkdown(spec);
  const language = spec.project.language || 'javascript';

  const userPrompt = `Now implement the full code based on this specification:

${specMd}

Requirements:
- Language: ${language}
- Framework: ${spec.project.framework || 'None (vanilla)'}
- Features to implement:
${spec.features.map(f => `  - ${f.name}: ${f.description}`).join('\n')}

Generate COMPLETE files with:
1. All necessary configuration files
2. Full source code for each feature
3. Unit tests
4. README with setup instructions

Output each file in a code block with its path as the language tag.`;

  const result = await GLM.chat(
    [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'assistant', content: `Here's the implementation plan:\n\n${planResult.plan}\n\nNow let me implement it.` },
      { role: 'user', content: userPrompt },
    ],
    {
      thinking: true,
      onThinking: (content) => displayThinking(content),
      temperature: 0.3,
    }
  );

  // Parse code blocks from the response
  const files = parseCodeBlocks(result.content);

  return {
    plan: planResult.plan,
    code: files,
    summary: `Generated ${Object.keys(files).length} files`,
    thinking: result.thinking,
    usage: result.usage,
  };
}

/**
 * Review code against a specification
 */
export async function reviewCode(spec: SpecFile, codeContent: string): Promise<string> {
  logger.step('🔍 GLM-5.1 is reviewing the implementation...');

  const specMd = specToMarkdown(spec);

  const userPrompt = `Review the following implementation against the specification.

SPECIFICATION:
${specMd}

IMPLEMENTATION:
${codeContent}

Please review for:
1. ✅ **Completeness** — Does it implement all specified features?
2. ✅ **Correctness** — Does it follow the spec correctly?
3. ✅ **Quality** — Code quality, error handling, edge cases
4. ✅ **Security** — Any security concerns
5. ✅ **Performance** — Performance considerations

For each finding, provide: severity (CRITICAL/MAJOR/MINOR), description, and suggestion.`;

  const result = await GLM.chat(
    [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
    {
      thinking: true,
      onThinking: (content) => displayThinking(content),
      temperature: 0.2,
    }
  );

  return result.content;
}

/**
 * Parse code blocks from LLM response into file paths and content
 */
function parseCodeBlocks(response: string): Record<string, string> {
  const files: Record<string, string> = {};
  // Match file blocks like: ```filename.ts\ncode\n```
  const blockRegex = /```(\S+)\n([\s\S]*?)```/g;
  let match;

  while ((match = blockRegex.exec(response)) !== null) {
    const filePath = match[1].trim();
    const content = match[2].trim();
    if (filePath && content) {
      files[filePath] = content;
    }
  }

  return files;
}