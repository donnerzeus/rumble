import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Rooms need the worker: `npx wrangler dev` in server/
const proxy = { '/api': 'http://localhost:8787', '/ws': { target: 'ws://localhost:8787', ws: true } }

export default defineConfig(({ mode }) =>
  mode === 'offline'
    ? {
        plugins: [viteSingleFile({ outputFileName: 'Rumble.html' })],
        build: { outDir: 'output/oyun', emptyOutDir: false },
      }
    : {
        base: './',
        server: { proxy },
        preview: { proxy },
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
