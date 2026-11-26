import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';

const entry = "Sorry I jammed on page 2 of your resignation letter. HR got 'Dear boss, I q' and thinks you're staying.";

const characterCount = Array.from(entry).length;
assert(characterCount >= 1 && characterCount <= 120, 'Entry must contain 1–120 characters');
assert(entry.trim().length > 0 && !/[\r\n\u2028\u2029]/u.test(entry), 'Entry must be one nonblank line');

mkdirSync('/output', { recursive: true });
// Write only the judged text, with no trailing newline.
writeFileSync('/output/entry.txt', entry, 'utf8');
