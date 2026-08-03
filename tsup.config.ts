import { defineConfig } from "tsup"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"

const require = createRequire(import.meta.url)

function resolvePackageDir(pkg: string): string {
  let dir = path.dirname(require.resolve(pkg))

  for (let i = 0; i < 5; i += 1) {
    if (existsSync(path.join(dir, "package.json"))) {
      return dir
    }
    dir = path.dirname(dir)
  }

  throw new Error(`Build ApnaTable: cannot resolve package directory for ${pkg}`)
}

function readDependencyCss(pkg: string): string {
  const pkgDir = resolvePackageDir(pkg)
  const distCssPath = path.join(pkgDir, "dist", "styles.css")

  if (existsSync(distCssPath)) {
    return readFileSync(distCssPath, "utf8")
  }

  const srcCssByPackage: Record<string, string> = {
    "@alsocoder/apna-input": "apna-input.css",
    "@alsocoder/apna-select": "apna-select.css",
    "@alsocoder/apna-date-picker": "apna-date-picker.css",
  }

  const srcFile = srcCssByPackage[pkg]
  if (srcFile) {
    const srcCssPath = path.join(pkgDir, "src", "styles", srcFile)
    if (existsSync(srcCssPath)) {
      return readFileSync(srcCssPath, "utf8")
    }
  }

  throw new Error(
    `Build ApnaTable: missing ${pkg}/dist/styles.css — run npm run build in ${pkg} first`
  )
}

function bundleStylesCss() {
  mkdirSync("dist", { recursive: true })

  const bundled = [
    "/* @alsocoder/apna-input */",
    readDependencyCss("@alsocoder/apna-input"),
    "/* @alsocoder/apna-select */",
    readDependencyCss("@alsocoder/apna-select"),
    "/* @alsocoder/apna-date-picker */",
    readDependencyCss("@alsocoder/apna-date-picker"),
    "/* @alsocoder/apna-table */",
    readFileSync("src/styles/apna-table.css", "utf8"),
  ].join("\n\n")

  writeFileSync("dist/styles.css", bundled)
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"],
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    }
  },
  onSuccess() {
    bundleStylesCss()
  },
})
