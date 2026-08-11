import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const registryPath = resolve(root, "registry.json");
const registry = JSON.parse(readFileSync(registryPath, "utf8"));

if (registry.$schema !== "https://ui.shadcn.com/schema/registry.json") {
  throw new Error("registry.json has an unexpected $schema value.");
}

if (!Array.isArray(registry.items) || registry.items.length === 0) {
  throw new Error("registry.json must include at least one item.");
}

for (const item of registry.items) {
  if (!item.name || !item.type || !Array.isArray(item.files)) {
    throw new Error(`Registry item is missing required fields: ${JSON.stringify(item)}`);
  }

  for (const file of item.files) {
    if (!file.path || !file.type) {
      throw new Error(`Registry file is missing path or type in item ${item.name}.`);
    }

    const absolutePath = resolve(root, file.path);
    if (!existsSync(absolutePath)) {
      throw new Error(`Registry item ${item.name} points to a missing file: ${file.path}`);
    }
  }
}

console.log(`Validated ${registry.items.length} registry items.`);

