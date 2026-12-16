import { build } from 'esbuild'
import { parse, compileScript } from '@vue/compiler-sfc'
import { readFileSync } from 'node:fs'
import { basename } from 'node:path'

// 在构建阶段编译 Vue 模板，扩展内仅加载本地 runtime。
const components = {
  name: 'vue-sfc',
  setup(builder) {
    builder.onLoad({ filter: /\.vue$/ }, ({ path }) => {
      // Root comments turn conditional popovers into fragments, skipping Vue leave hooks.
      const { descriptor, errors } = parse(readFileSync(path, 'utf8'), {
        filename: path,
        templateParseOptions: { comments: false },
      })
      if (errors.length) throw errors[0]
      const { content } = compileScript(descriptor, {
        id: basename(path, '.vue'),
        inlineTemplate: true,
        isProd: true,
      })
      return { contents: content, loader: 'js' }
    })
  },
}

const options = {
  outdir: '.',
  plugins: [components],
  bundle: true,
  format: 'iife',
  target: 'chrome116',
  minify: true,
  legalComments: 'inline',
  define: {
    'process.env.NODE_ENV': '"production"',
    __VUE_OPTIONS_API__: 'false',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
}

await build({
  ...options,
  entryPoints: ['src/hide.js'],
})

await build({
  ...options,
  entryPoints: ['src/content.js'],
  loader: { '.css': 'text' },
  banner: {
    js: '/*! Generated from src/. Vue license:\n' + readFileSync('node_modules/vue/LICENSE', 'utf8') + '*/',
  },
})

await build({
  ...options,
  entryPoints: ['src/popup.js'],
  banner: {
    js: '/*! Generated from src/. Vue license:\n' + readFileSync('node_modules/vue/LICENSE', 'utf8') + '*/',
  },
})
