import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readInput } from "../src/cli.js";

test("reads docx input through mammoth conversion", async () => {
  const converter = {
    convertToHtml: async (options) => ({ value: "<p><strong>Test Speaker:</strong> Hello.</p>" })
  };

  const input = await readInput("/tmp/transcript.docx", converter);

  assert.equal(input, "<p><strong>Test Speaker:</strong> Hello.</p>");
});

test("reads non-docx input as utf8 text", async () => {
  const dir = await mkdtemp(join(tmpdir(), "transcript-formatter-"));
  const filePath = join(dir, "transcript.html");
  await writeFile(filePath, "<p>Plain text</p>");

  const input = await readInput(filePath);

  assert.equal(input, "<p>Plain text</p>");
});
