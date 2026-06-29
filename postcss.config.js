import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

const dir = path.dirname(fileURLToPath(import.meta.url))

// Resolve the Tailwind config by absolute path so it works whether the dev
// server is launched from this folder or from the parent workspace root.
export default {
  plugins: [
    tailwindcss({ config: path.join(dir, 'tailwind.config.js') }),
    autoprefixer(),
  ],
}
