import test from "node:test";
import assert from "node:assert/strict";
import { formatTranscript } from "../src/formatTranscript.js";

test("single speaker repeated keeps first full name then short name", () => {
  const input = [
    "<p><strong>Carmen Twillie Ambar:</strong> Welcome.</p>",
    "<p><strong>Carmen Twillie Ambar:</strong> Let's begin.</p>"
  ].join("\n");

  const output = formatTranscript(input);

  assert.match(
    output,
    /<span class="speaker-1"><strong>Carmen Twillie Ambar:<\/strong><\/span> Welcome\./
  );
  assert.match(
    output,
    /<span class="speaker-1"><strong>Carmen:<\/strong><\/span> Let’s begin\./
  );
});

test("multiple speakers receive numbering by first appearance", () => {
  const input = [
    "<p><strong>Carmen Twillie Ambar:</strong> Hi.</p>",
    "<p><strong>Jane Doe:</strong> Hello.</p>",
    "<p><strong>Carmen Twillie Ambar:</strong> Welcome back.</p>"
  ].join("\n");

  const output = formatTranscript(input);

  assert.match(
    output,
    /<span class="speaker-1"><strong>Carmen Twillie Ambar:<\/strong><\/span> Hi\./
  );
  assert.match(output, /<span class="speaker-2"><strong>Jane Doe:<\/strong><\/span> Hello\./);
  assert.match(
    output,
    /<span class="speaker-1"><strong>Carmen:<\/strong><\/span> Welcome back\./
  );
});

test("converts straight apostrophes in text but not inside tag attributes", () => {
  const input = "<p data-note='keep-attr'><strong>Host Name:</strong> It's a show's opener.</p>";

  const output = formatTranscript(input);

  assert.match(output, /data-note='keep-attr'/);
  assert.match(output, /<strong>Host Name:<\/strong><\/span> It’s a show’s opener\./);
});

test("handles names with regex punctuation characters", () => {
  const input = [
    "<p><strong>Dr. A+B (Guest) [PhD]:</strong> Thanks.</p>",
    "<p><strong>Dr. A+B (Guest) [PhD]:</strong> Glad to be here.</p>"
  ].join("\n");

  const output = formatTranscript(input);

  assert.match(
    output,
    /<span class="speaker-1"><strong>Dr\. A\+B \(Guest\) \[PhD\]:<\/strong><\/span> Thanks\./
  );
  assert.match(
    output,
    /<span class="speaker-1"><strong>Dr\.:<\/strong><\/span> Glad to be here\./
  );
});
