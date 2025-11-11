import { mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'


export default mergeConfig(viteConfig, {
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/tests/setup.ts',
    css: true,
  },
})
