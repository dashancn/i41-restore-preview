import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import * as ort from 'onnxruntime-web-codeformer/wasm';
import {
  assertCodeformerProbe,
  makeCodeformerProbeInput,
  summarizeCodeformerTensor,
} from '../codeformer-lab/src/runtime-diagnostics.js';

const model = process.env.CODEFORMER_ONNX || '';
if (!model || !existsSync(model)) throw new Error('请通过 CODEFORMER_ONNX 指向固定的 codeformer-w16.onnx。');

ort.env.logLevel = 'warning';
ort.env.wasm.numThreads = 1;
ort.env.wasm.simd = true;

const started = performance.now();
const modelBytes = await readFile(model);
const session = await ort.InferenceSession.create(modelBytes, {
  executionProviders: ['wasm'],
  graphOptimizationLevel: 'all',
});
const input = new ort.Tensor('float32', makeCodeformerProbeInput(), [1, 3, 512, 512]);
let outputs = null;
try {
  outputs = await session.run({ input });
  const tensor = outputs.output ?? outputs[session.outputNames[0]];
  assert.ok(tensor, 'CodeFormer WASM 输出缺失');
  const summary = summarizeCodeformerTensor(tensor);
  assertCodeformerProbe(summary);
  console.log(JSON.stringify({
    provider: 'wasm',
    package: 'onnxruntime-web@1.29.0',
    model,
    elapsedSeconds: (performance.now() - started) / 1000,
    summary,
  }));
} finally {
  input.dispose?.();
  if (outputs) for (const tensor of Object.values(outputs)) tensor?.dispose?.();
  await session.release();
}
