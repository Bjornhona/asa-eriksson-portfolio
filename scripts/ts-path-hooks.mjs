/**
 * Module resolution hooks so `node --test` can import the app's TypeScript
 * modules directly, with no bundler and no extra dependencies.
 *
 * Two gaps between Node's ESM resolver and this project's TS source:
 *
 *  1. The `@/*` path alias from tsconfig.json, which Node knows nothing about.
 *  2. Extensionless relative imports (`./metadata`), which TypeScript allows
 *     and Node's ESM resolver does not.
 *
 * Node's own `--experimental-strip-types` handles the type annotations; this
 * only maps specifiers to real files.
 */
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcRoot = path.join(projectRoot, "src");

/** Try the candidate file paths TypeScript would accept for a specifier. */
function firstExisting(basePath) {
  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    path.join(basePath, "index.ts"),
    path.join(basePath, "index.tsx"),
  ];
  return candidates.find((candidate) => {
    try {
      return existsSync(candidate) && !candidate.endsWith(path.sep);
    } catch {
      return false;
    }
  });
}

export async function resolve(specifier, context, nextResolve) {
  // 1. "@/foo/bar" -> "<root>/src/foo/bar"
  if (specifier.startsWith("@/")) {
    const resolved = firstExisting(path.join(srcRoot, specifier.slice(2)));
    if (resolved) return { url: pathToFileURL(resolved).href, shortCircuit: true };
  }

  // 2. Extensionless relative imports, resolved against the importing file.
  if (specifier.startsWith(".") && !path.extname(specifier) && context.parentURL) {
    const parentDir = path.dirname(fileURLToPath(context.parentURL));
    const resolved = firstExisting(path.resolve(parentDir, specifier));
    if (resolved) return { url: pathToFileURL(resolved).href, shortCircuit: true };
  }

  return nextResolve(specifier, context);
}
