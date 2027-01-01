import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const root = resolve(process.argv[2] || "../nexus-devtools");
const read = (file) => readFile(resolve(root, file), "utf8");
const { version } = JSON.parse(await read("package.json"));
const zip = "nexus-devtools-" + version + ".zip";
const digest = createHash("sha256")
  .update(await readFile(resolve(root, "release", zip)))
  .digest("hex");
assert.equal(
  (await read("release/" + zip + ".sha256")).trim(),
  digest + "  " + zip,
);
const policy = (await read("release/site/privacy.html")).match(
  /<main>([\s\S]+?)<\/main>/,
)?.[1];
assert(policy?.includes("Version " + version));
const destination = "public/nexus-devtools/";
await mkdir(destination, { recursive: true });
for (const file of [
  "release/" + zip,
  "release/" + zip + ".sha256",
  "release/site/demo.js",
  "release/site/NOTICE.txt",
  "public/nexus.svg",
  "scripts/inspect-local.mjs",
]) {
  await copyFile(resolve(root, file), destination + file.split("/").pop());
}
await writeFile(
  "src/devtools.json",
  JSON.stringify({ version, zip }, null, 2) + "\n",
);
const path = "nexus-devtools/privacy.html";
const html = await readFile(path, "utf8");
assert(html.includes('<article id="policy">'));
await writeFile(
  path,
  html.replace(
    /<article id="policy">[\s\S]*?<\/article>/,
    '<article id="policy">' + policy.replace("Version " + version + " · ", "") + "</article>",
  ),
);
