import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) =>
  mode === 'offline'
    ? {
        plugins: [viteSingleFile({ outputFileName: 'Rumble.html' })],
        build: { outDir: 'output/oyun', emptyOutDir: false },
      }
    : {
        base: './',
        build: {
          rolldownOptions: {
            output: {
              codeSplitting: {
                groups: [{ name: 'three-core', test: /three\.core\.js$/ }],
              },
            },
          },
        },
      },
)
