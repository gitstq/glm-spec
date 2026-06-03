/**
 * Configuration management for GLM-Spec
 */
import Conf from 'conf';
const DEFAULT_CONFIG = {
    apiBaseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    model: 'glm-5.1',
    defaultLanguage: 'javascript',
    thinkingMode: true,
};
const config = new Conf({
    projectName: 'glm-spec',
    defaults: DEFAULT_CONFIG,
});
export function getConfig() {
    return {
        ...DEFAULT_CONFIG,
        ...config.store,
    };
}
export function setConfig(key, value) {
    config.set(key, value);
}
export function clearConfig() {
    config.clear();
}
//# sourceMappingURL=config.js.map