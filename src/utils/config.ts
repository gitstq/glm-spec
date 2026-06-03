/**
 * Configuration management for GLM-Spec
 */

import Conf from 'conf';

interface GLMSpecConfig {
  apiKey?: string;
  apiBaseUrl?: string;
  model?: string;
  defaultLanguage?: string;
  thinkingMode?: boolean;
}

const DEFAULT_CONFIG: GLMSpecConfig = {
  apiBaseUrl: 'https://open.bigmodel.cn/api/paas/v4',
  model: 'glm-5.1',
  defaultLanguage: 'javascript',
  thinkingMode: true,
};

const config = new Conf<GLMSpecConfig>({
  projectName: 'glm-spec',
  defaults: DEFAULT_CONFIG,
});

export function getConfig(): GLMSpecConfig {
  return {
    ...DEFAULT_CONFIG,
    ...config.store,
  };
}

export function setConfig(key: string, value: string | boolean): void {
  config.set(key as keyof GLMSpecConfig, value);
}

export function clearConfig(): void {
  config.clear();
}

export { GLMSpecConfig };