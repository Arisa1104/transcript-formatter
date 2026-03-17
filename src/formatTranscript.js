import { extractShortName } from "./speakerNameUtils.js";

function convertStraightApostrophesOutsideTags(html) {
  let inTag = false;
  let output = "";

  for (const char of html) {
    if (char === "<") {
      inTag = true;
      output += char;
      continue;
    }

    if (char === ">") {
      inTag = false;
      output += char;
      continue;
    }

    if (!inTag && char === "'") {
      output += "’";
      continue;
    }

    output += char;
  }

  return output;
}

export function formatTranscript(html) {
  const speakerOrder = new Map();
  const speakerCounts = new Map();

  const withSpeakerSpans = html.replace(
    /<strong>\s*([^<]+?)\s*:\s*<\/strong>/g,
    (_, fullName) => {
      const normalizedFullName = fullName.trim();

      if (!speakerOrder.has(normalizedFullName)) {
        speakerOrder.set(normalizedFullName, speakerOrder.size + 1);
      }

      const priorCount = speakerCounts.get(normalizedFullName) ?? 0;
      const currentCount = priorCount + 1;
      speakerCounts.set(normalizedFullName, currentCount);

      const speakerNumber = speakerOrder.get(normalizedFullName);
      const displayName =
        currentCount === 1
          ? normalizedFullName
          : extractShortName(normalizedFullName);

      return `<span class="speaker-${speakerNumber}"><strong>${displayName}:</strong></span>`;
    }
  );

  return convertStraightApostrophesOutsideTags(withSpeakerSpans);
}
