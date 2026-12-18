import pluginTypeScript from '@babel/preset-typescript'
import { babel } from '@rollup/plugin-babel'
import { nodeResolve } from '@rollup/plugin-node-resolve'
import { join } from 'path'
import { rollup, type RollupOptions } from 'rollup'
import { root } from './root.ts'

const options: RollupOptions = {
  input: join(root, 'packages/extension-detail-view-worker/src/extensionDetailViewWorkerMain.ts'),
  preserveEntrySignatures: 'strict',
  treeshake: {
    propertyReadSideEffects: false,
  },
  output: {
    file: join(root, '.tmp/dist/dist/extensionDetailViewWorkerMain.js'),
    format: 'es',
    freeze: false,
    generatedCode: {
      constBindings: true,
      objectShorthand: true,
    },
  },
  external: ['ws', 'electron'],
  plugins: [
    babel({
      babelHelpers: 'bundled',
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
      presets: [pluginTypeScript],
    }),
    nodeResolve(),
  ],
}

/**
 * Bundles the worker and returns the ids of all modules whose code ended up in the output.
 */
export const bundleJs = async (): Promise<readonly string[]> => {
  const input = await rollup(options)
  const { output } = await input.write(options.output as any)
  await input.close()
  const moduleIds: string[] = []
  for (const item of output) {
    if (item.type === 'chunk') {
      for (const [moduleId, renderedModule] of Object.entries(item.modules)) {
        if (renderedModule.renderedLength > 0) {
          moduleIds.push(moduleId)
        }
      }
    }
  }
  return moduleIds
}
