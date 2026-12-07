import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  externals: [],
  entries: [
    { input: './src/index.ts' },
    {
      dts: './src/types.ts',
      output: './dist/index.d.ts',
    },
    {
      input: './src/index.ts',
      output: './dist/index.min.js',
      minify: true,
    },
  ],
})

export { config as default }
