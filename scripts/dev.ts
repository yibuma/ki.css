// Builds and serves the docs, and builds again after a change in src/, docs/ or examples/.
import { watch } from "node:fs";
import { serve } from "./build";

// Saving a file can report more than one change, so wait until they stop.
let timer: ReturnType<typeof setTimeout>;
for (const dir of ["src", "docs", "examples"]) {
  watch(dir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => Bun.spawnSync(["bun", "scripts/build.ts"], { stdout: "inherit", stderr: "inherit" }), 50);
  });
}

console.log(`${serve(4173).url}`);
