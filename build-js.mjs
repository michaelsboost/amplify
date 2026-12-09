import { rollup } from 'rollup';
import { minify } from 'terser';
import { mkdir, writeFile } from 'node:fs/promises';
import config from './rollup.config.js';

const bundle = await rollup({ input: config.input });
try {
  const { output } = await bundle.generate(config.output);
  const chunk = output.find(item => item.type === 'chunk');
  if (!chunk?.code.includes('amplify')) throw new Error('Missing Amplify application code');
  const result = await minify(chunk.code, { compress: true, mangle: true });
  if (!result.code?.includes('amplify')) throw new Error('Invalid minified Amplify bundle');
  await mkdir('dist', { recursive: true });
  await writeFile(config.output.file, result.code + '\n');
  console.log(`Created ${config.output.file} (${Buffer.byteLength(result.code)} bytes)`);
} finally {
  await bundle.close();
}
