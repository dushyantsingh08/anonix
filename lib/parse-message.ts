// lib/parse-message.ts
export type ParsedPart =
  | { type: "text"; value: string }
  | { type: "link"; value: string };

const urlRegex =
  /\b((https?:\/\/|www\.)[^\s<>"]+|[a-z0-9.-]+\.[a-z]{2,}(\/[^\s<>"]*)?)/gi;

export function parseMessage(text: string): ParsedPart[] {
  const parts: ParsedPart[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(urlRegex)) {
    const index = match.index!;
    const url = match[0];

    if (index > lastIndex) {
      parts.push({
        type: "text",
        value: text.slice(lastIndex, index),
      });
    }

    parts.push({
      type: "link",
      value: url,
    });

    lastIndex = index + url.length;
  }

  if (lastIndex < text.length) {
    parts.push({
      type: "text",
      value: text.slice(lastIndex),
    });
  }

  return parts;
}
