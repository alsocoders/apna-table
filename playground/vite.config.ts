import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const dir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      clsx: path.resolve(dir, "node_modules/clsx"),
      "input-otp": path.resolve(dir, "node_modules/input-otp"),
      "date-fns": path.resolve(dir, "node_modules/date-fns"),
      "@radix-ui/react-checkbox": path.resolve(
        dir,
        "node_modules/@radix-ui/react-checkbox"
      ),
      "@radix-ui/react-popover": path.resolve(
        dir,
        "node_modules/@radix-ui/react-popover"
      ),
      "@radix-ui/react-dismissable-layer": path.resolve(
        dir,
        "node_modules/@radix-ui/react-dismissable-layer"
      ),
      "@radix-ui/react-dropdown-menu": path.resolve(
        dir,
        "node_modules/@radix-ui/react-dropdown-menu"
      ),
    },
  },
  server: {
    port: 5175,
  },
})
