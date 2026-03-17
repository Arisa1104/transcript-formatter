#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { stdin, stdout, stderr, exit } from "node:process";
import { formatTranscript } from "./formatTranscript.js";

async function readFromStdin() {
  const chunks = [];
  for await (const chunk of stdin) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function main() {
  const inputPath = process.argv[2];
  const input = inputPath
    ? await readFile(inputPath, "utf8")
    : await readFromStdin();

  if (!input.trim()) {
    stderr.write("No input provided. Pass a file path or pipe transcript HTML via stdin.\n");
    exit(1);
  }

  const output = formatTranscript(input);
  stdout.write(output);
}

main().catch((error) => {
  stderr.write(`${error.message}\n`);
  exit(1);
});
