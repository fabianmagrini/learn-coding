import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const markdownFiles = [
  path.join(projectRoot, "README.md"),
  path.join(projectRoot, "AGENTS.md"),
  ...(await findMarkdown(path.join(projectRoot, "docs"))),
  ...(await findMarkdown(path.join(projectRoot, "fixtures"))),
];
const failures = [];

for (const file of markdownFiles) {
  const source = await readFile(file, "utf8");
  for (const match of source.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim().replace(/^<|>$/g, "");
    if (!target || target.startsWith("#") || /^[a-z][a-z\d+.-]*:/i.test(target))
      continue;

    const decodedTarget = decodeURIComponent(target.split("#", 1)[0]);
    if (!decodedTarget) continue;

    const resolved = path.resolve(path.dirname(file), decodedTarget);
    if (!isInsideProject(resolved)) {
      failures.push(`${relative(file)}: link escapes the project: ${target}`);
      continue;
    }

    try {
      await access(resolved);
    } catch {
      failures.push(`${relative(file)}: missing link target: ${target}`);
    }
  }
}

if (failures.length > 0) {
  console.error(
    `Documentation link check failed:\n${failures.map((failure) => `- ${failure}`).join("\n")}`,
  );
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${markdownFiles.length} Markdown files; all local links resolve.`,
  );
}

async function findMarkdown(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const location = path.join(directory, entry.name);
      if (entry.isDirectory()) return findMarkdown(location);
      return entry.isFile() && entry.name.endsWith(".md") ? [location] : [];
    }),
  );
  return files.flat();
}

function isInsideProject(location) {
  const relativeLocation = path.relative(projectRoot, location);
  return (
    relativeLocation !== ".." &&
    !relativeLocation.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relativeLocation)
  );
}

function relative(location) {
  return path.relative(projectRoot, location);
}
