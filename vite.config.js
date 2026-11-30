import { createHash } from 'node:crypto';
import { createReadStream, statSync } from 'node:fs';
import { defineConfig } from 'vite';
import { modelConfig } from './src/model-delivery.js';

export default defineConfig(({ command, mode }) => {
  if (mode === 'origin' || mode === 'hybrid') return { publicDir: false };
  if (command !== 'build') return {};
  return {
    plugins: [{
      name: 'require-verified-local-model',
      async buildStart() {
        const path = new URL('./public/models/restoreformer-pp-int8-v1.onnx', import.meta.url);
        const stat = statSync(path, { throwIfNoEntry: false });
        if (!stat?.isFile() || stat.size !== modelConfig.bytes) {
          this.error('Missing or incomplete model: prepare public/models/restoreformer-pp-int8-v1.onnx first, or build with --mode origin.');
        }
        const digest = createHash('sha256');
        for await (const chunk of createReadStream(path)) digest.update(chunk);
        if (digest.digest('hex') !== modelConfig.sha256) this.error('Local model SHA-256 does not match the pinned preview artifact.');
      },
    }],
  };
});
