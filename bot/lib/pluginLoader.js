import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { pathToFileURL } from "url";
import { fileURLToPath } from "node:url";

export async function loadPlugins() {
  const plugins = new Map();
  const botRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "..",
  );

  const pluginsDir = path.join(botRoot, "lib", "plugins");

  const requirePlugin = createRequire(path.join(botRoot, "package.json"));
  if (!fs.existsSync(pluginsDir)) {
    console.log("⚠️ Plugins folder not found!");
    return plugins;
  }

  const files = fs
    .readdirSync(pluginsDir)
    .filter(
      (file) => /\.(js|cjs|mjs)$/.test(file) && !file.includes(".backup."),
    );
  for (const file of files) {
    try {
      const filePath = path.join(pluginsDir, file);
      let loaded;

      if (file.endsWith(".mjs")) {
        loaded = await import(pathToFileURL(filePath).href);
      } else {
        loaded = requirePlugin(filePath);
      }

      let plugin = loaded?.default || loaded;

      if (plugin?.default) {
        plugin = plugin.default;
      }

      if (typeof plugin === "function") {
        plugin = { execute: plugin };
      }

      const command =
        plugin?.command ||
        plugin?.name ||
        path.basename(file, path.extname(file));

      const execute = plugin?.execute || plugin?.handler || plugin?.run;

      if (!command || typeof execute !== "function") {
        console.log(`⚠️ Invalid plugin format: ${file}`);
        continue;
      }

      const mainCommand = String(command).toLowerCase();

      const registeredPlugin = {
        ...plugin,
        command: mainCommand,
        execute,
      };

      plugins.set(mainCommand, registeredPlugin);

      console.log(`✅ Plugin loaded: ${mainCommand}`);

      // Register aliases automatically
      const aliases = Array.isArray(plugin.aliases) ? plugin.aliases : [];

      for (const alias of aliases) {
        const aliasName = String(alias).toLowerCase().trim();

        if (!aliasName || aliasName === mainCommand) {
          continue;
        }

        if (plugins.has(aliasName)) {
          console.log(`⚠️ Alias already registered: ${aliasName}`);
          continue;
        }

        plugins.set(aliasName, registeredPlugin);

        console.log(`🔗 Alias registered: ${aliasName} → ${mainCommand}`);
      }
    } catch (error) {
      console.log(`❌ Plugin error (${file}): ${error.message}`);
    }
  }

  console.log(`📦 Loaded ${plugins.size} commands and aliases`);

  return plugins;
}
