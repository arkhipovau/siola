import { fileURLToPath } from 'node:url';

const config = {
  ...(process.env.SIOLA_STATIC_EXPORT === '1' && { output: 'export' }),
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
};

export default config;
