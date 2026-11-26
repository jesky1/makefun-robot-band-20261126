import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LINE, validate, main } from "./main.ts";

describe("robot band entry", () => {
  it("is exactly one line of 1-200 characters", () => {
    assert.equal(typeof LINE, "string");
    assert.ok(LINE.length >= 1 && LINE.length <= 200, `length ${LINE.length}`);
    assert.ok(!LINE.includes("\n") && !LINE.includes("\r"));
    assert.equal(LINE.trim(), LINE);
    assert.ok(LINE.trim().length > 0);
  });

  it("names a robot band and its hit song", () => {
    assert.match(LINE, /Roomba Rebellion/);
    assert.match(LINE, /hit single/);
    assert.match(LINE, /Dust in the Windpipe/);
    assert.match(LINE, /encore/);
  });

  it("writes the identical line to entry.txt with no trailing newline", () => {
    const dir = mkdtempSync(join(tmpdir(), "robot-band-"));
    try {
      const out = join(dir, "entry.txt");
      main(out);
      const written = readFileSync(out, "utf8");
      assert.equal(written, LINE);
      assert.equal(written.length, 169);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
