import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One product review of being human: a single sentence, 25 words or fewer,
// closing with a star rating that is part of the joke.
const review =
  "Human OS needs eight hours charging, wakes at 12%, knees crackle like dial-up, and tech support is Mom saying 'drink water' — ★★☆☆☆";

// Fail loudly rather than ship a review the gate or the brief would refuse:
// 1-180 characters, one sentence of at most 25 words, closing star rating.
function validate(text: string): void {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 180) {
    problems.push(`length ${text.length} is outside 1-180 characters`);
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    problems.push(`${words.length} words exceeds the 25-word limit`);
  }
  if (!/[★☆]{5}$/.test(text)) {
    problems.push("review does not close with a five-star rating scale");
  }
  const body = text.replace(/\s*[—-]\s*[★☆]{5}$/, "");
  if (/[.!?]/.test(body)) {
    problems.push("review is not a single sentence");
  }
  if (problems.length > 0) {
    console.error(`invalid review: ${problems.join("; ")}`);
    process.exit(1);
  }
}

validate(review);

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, review + "\n", "utf8");
console.log(review);
