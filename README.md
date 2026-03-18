# Transcript Formatter

Automate Drupal transcript formatting for speaker labels and apostrophes.

You can provide either transcript HTML or a Word `.docx` file.

## What it does

Given transcript HTML like:

```html
<p><strong>Carmen Twillie Ambar:</strong> Welcome to today's episode.</p>
<p><strong>Carmen Twillie Ambar:</strong> It's great to be here.</p>
<p><strong>Jane Doe:</strong> Thanks for having me.</p>
```

It outputs HTML where:

- Speaker labels become `<span class="speaker-N"><strong>...</strong></span>`
- `speaker-N` numbers are assigned by **first appearance order**
- First appearance of each speaker keeps the **full name**
- Later appearances use a **short name** (first token)
- Straight apostrophes (`'`) become curly apostrophes (`’`) in text content

---

## Quick start

### 1) Requirements

- Node.js 18+
- A `.docx` transcript is supported when running from a file path

### 2) Run with an input file

```bash
node src/cli.js transcript.html > transcript.formatted.html
```

You can also pass a Word document directly:

```bash
node src/cli.js transcript.docx > transcript.formatted.html
```

### 3) Or run from stdin

```bash
cat transcript.html | node src/cli.js > transcript.formatted.html
```

### 4) Copy into Drupal

Open `transcript.formatted.html`, then copy/paste the formatted HTML into Drupal.

---

## Example

### Input

```html
<p><strong>Carmen Twillie Ambar:</strong> It's great to be here.</p>
<p><strong>Carmen Twillie Ambar:</strong> Let's begin.</p>
<p><strong>Jane Doe:</strong> I'm excited.</p>
```

### Output

```html
<p><span class="speaker-1"><strong>Carmen Twillie Ambar:</strong></span> It’s great to be here.</p>
<p><span class="speaker-1"><strong>Carmen:</strong></span> Let’s begin.</p>
<p><span class="speaker-2"><strong>Jane Doe:</strong></span> I’m excited.</p>
```

---

## Notes

- Speaker detection matches this pattern exactly:

  ```html
  <strong>Full Speaker Name:</strong>
  ```

- Non-speaker `<strong>` tags without a trailing colon are left unchanged.
- Apostrophe conversion runs only outside HTML tags, so tag/attribute syntax is preserved.
