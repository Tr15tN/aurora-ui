import { defineConfig } from 'rollup';
import filesize from 'rollup-plugin-filesize';

export default defineConfig({
  input: 'src/index.js',
  output: {
    file: 'dist/frontend-framework.js',
    format: 'esm',
    sourcemap: true
  },
  plugins: [
    filesize()
  ]
}); 