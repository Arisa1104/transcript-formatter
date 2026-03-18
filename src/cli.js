#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { stdin, stdout, stderr, exit } from "node:process";
import { formatTranscript } from "./formatTranscript.js";

async function readFromStdin() {
  const chunks = [];
  for await (const chunk of stdin) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export async function readInput(inputPath, converter) {
  if (!inputPath) {
    return readFromStdin();
  }

  if (extname(inputPath).toLowerCase() === ".docx") {
    const mammoth = converter ?? (await import("mammoth")).default;
    const { value } = await mammoth.convertToHtml({ path: inputPath });
    return value;
  }

  return readFile(inputPath, "utf8");
}

async function main() {
  const inputPath = process.argv[2];
  const input = await readInput(inputPath);

  if (!input.trim()) {
    stderr.write("No input provided. Pass a file path or pipe transcript HTML via stdin.\n");
    exit(1);
  }

  const output = formatTranscript(input);
  stdout.write(output);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    stderr.write(`${error.message}\n`);
    exit(1);
  });
}
