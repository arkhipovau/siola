import { fileURLToPath } from 'node:url';

const config = {
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
};

export default config;
