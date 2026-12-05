import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const sourceFiles = [
  ...(await findSource(path.join(projectRoot, "src"))),
  ...(await findSource(path.join(projectRoot, "server"))),
];
const failures = [];

for (const file of sourceFiles.filter(
  (candidate) =>
    !candidate.endsWith(".test.ts") && !candidate.endsWith(".test.tsx"),
)) {
  const imports = await readImports(file);
  const projectPath = relative(file);

  if (projectPath.startsWith("src/domain/")) {
    checkImports(
      projectPath,
      imports,
      (specifier) => specifier.startsWith("./"),
      "domain modules may import only sibling domain modules",
    );
  }

  if (projectPath.startsWith("src/learning/")) {
    checkImports(
      projectPath,
      imports,
      (specifier) => specifier === "zod" || specifier.startsWith("./"),
      "learning contracts may import only Zod or sibling learning modules",
    );
  }

  if (projectPath.startsWith("src/components/")) {
    checkImports(
      projectPath,
      imports,
      (specifier) =>
        !specifier.includes("features/") && !specifier.includes("server/"),
      "shared components must not depend on features or the server",
    );
  }

  if (projectPath.startsWith("src/features/")) {
    checkImports(
      projectPath,
      imports,
      (specifier) => !specifier.includes("server/"),
      "browser features must not depend on server implementation",
    );
  }

  if (projectPath.startsWith("server/")) {
    checkImports(
      projectPath,
      imports,
      (specifier) => !specifier.includes("src/"),
      "server modules must not depend on browser implementation",
    );
  }

  if (projectPath === "src/App.tsx") {
    checkImports(
      projectPath,
      imports,
      (specifier) => !specifier.startsWith("./features/"),
      "application composition must use the feature public surface",
    );
  }
}

if (failures.length > 0) {
  console.error(
    `Architecture check failed:\n${failures.map((failure) => `- ${failure}`).join("\n")}`,
  );
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${sourceFiles.length} source files; dependency boundaries are valid.`,
  );
}

async function findSource(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const location = path.join(directory, entry.name);
      if (entry.isDirectory()) return findSource(location);
      return entry.isFile() && /\.tsx?$/.test(entry.name) ? [location] : [];
    }),
  );
  return nested.flat();
}

async function readImports(file) {
  const source = await readFile(file, "utf8");
  return [
    ...source.matchAll(
      /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']/g,
    ),
  ].map((match) => match[1]);
}

function checkImports(file, imports, allowed, rule) {
  for (const specifier of imports)
    if (!allowed(specifier))
      failures.push(`${file}: ${rule}; found '${specifier}'`);
}

function relative(location) {
  return path.relative(projectRoot, location).split(path.sep).join("/");
}
