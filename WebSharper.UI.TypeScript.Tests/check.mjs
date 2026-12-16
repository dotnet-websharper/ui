// $begin{copyright}
//
// This file is part of WebSharper
//
// Copyright (c) 2008-2026 IntelliFactory
//
// Licensed under the Apache License, Version 2.0 (the "License"); you
// may not use this file except in compliance with the License.  You may
// obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
// implied.  See the License for the specific language governing
// permissions and limitations under the License.
//
// $end{copyright}

// TypeScript output check: type-checks the .ts modules of WebSharper.UI and its tests, unpacked by this project into
// wwwroot/Scripts/WebSharper, with the settings in tsconfig.json. Fails on any error.
//
//   node check.mjs            print the number of errors per file, fail when there are any
//   node check.mjs --list     also print every error
//
// Build this project first (it builds the tests it references) and run `npm install` here. See README.md.

import { existsSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const list = process.argv.includes("--list");

const ts = (await import("typescript")).default;

const corpora = {
  ts: { config: join(here, "tsconfig.json"), root: join(here, "wwwroot", "Scripts", "WebSharper") },
};

const slash = p => p.split("\\").join("/");
const message = d => ts.flattenDiagnosticMessageText(d.messageText, " ");

function check(name, { config, root }) {
  if (!existsSync(root)) throw new Error(`${root} not found: build the project first (see README.md)`);
  const host = { ...ts.sys, onUnRecoverableConfigFileDiagnostic: d => { throw new Error(message(d)); } };
  const parsed = ts.getParsedCommandLineOfConfigFile(config, {}, host);
  if (parsed.errors.length) throw new Error(parsed.errors.map(message).join("\n"));
  const files = parsed.fileNames;
  const program = ts.createProgram(files, parsed.options);
  const perFile = {};
  const errors = [];
  for (const d of ts.getPreEmitDiagnostics(program)) {
    const file = d.file ? slash(relative(root, d.file.fileName)) : "<global>";
    perFile[file] = (perFile[file] ?? 0) + 1;
    // the column helps on the long lines of generated code
    const pos = d.file ? d.file.getLineAndCharacterOfPosition(d.start ?? 0) : { line: -1, character: -1 };
    errors.push(`${file}(${pos.line + 1},${pos.character + 1}) TS${d.code}: ${message(d).slice(0, 300)}`);
  }
  console.log(`${name}: ${files.length} files, ${errors.length} errors in ${Object.keys(perFile).length} files (strict: ${!!parsed.options.strict})`);
  if (list) console.log("  " + errors.join("\n  "));
  return Object.fromEntries(Object.entries(perFile).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
}

let failed = false;
for (const [name, c] of Object.entries(corpora)) {
  for (const [file, n] of Object.entries(check(name, c))) {
    console.log(`  ${file}: ${n}`);
    failed = true;
  }
}
if (failed) console.log("\nThe generated TypeScript has errors, `node check.mjs --list` prints them.");
process.exit(failed ? 1 : 0);
