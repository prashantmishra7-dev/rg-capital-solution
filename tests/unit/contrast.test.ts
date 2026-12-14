import assert from "node:assert/strict";
import { test } from "node:test";

/** WCAG 2.1 relative luminance and contrast ratio. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
export function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1! + 0.05) / (l2! + 0.05);
}

// Text/background pairs actually used in the CSS. [foreground, background, minimum, where]
const pairs: [string, string, number, string][] = [
  ["#172B4D", "#FFFFFF", 4.5, "body text on white"],
  // Homepage carousel: lightest point of each slide gradient, and the translucent chip over it.
  ["#FFFFFF", "#1F4669", 4.5, "carousel text on navy slide"],
  ["#C3D0DE", "#1F4669", 4.5, "carousel lead on navy slide"],
  ["#FFFFFF", "#0C5C52", 4.5, "carousel text on teal slide"],
  ["#C3D0DE", "#0C5C52", 4.5, "carousel lead on teal slide"],
  ["#FFFFFF", "#1E4FC4", 4.5, "carousel text on blue slide"],
  ["#C3D0DE", "#1E4FC4", 4.5, "carousel lead on blue slide"],
  ["#FFFFFF", "#3561CA", 4.5, "highlight chip on blue slide"],
  ["#5EEAD4", "#1E4FC4", 3, "carousel progress and icons on blue slide"],
  ["#172B4D", "#F7F9FC", 4.5, "body text on page background"],
  ["#5B6B80", "#FFFFFF", 4.5, "muted text on white"],
  ["#5B6B80", "#F7F9FC", 4.5, "muted text on page background"],
  ["#5B6B80", "#EEF3F8", 4.5, "muted text on subtle background"],
  ["#102A43", "#FFFFFF", 4.5, "headings on white"],
  ["#1D4ED8", "#FFFFFF", 4.5, "links on white"],
  ["#1D4ED8", "#EEF3F8", 4.5, "links on subtle background"],
  ["#0B7A6B", "#FFFFFF", 4.5, "eyebrow / teal text on white"],
  ["#0B7A6B", "#E6F5F2", 4.5, "teal icon/text on teal tint"],
  ["#FFFFFF", "#102A43", 4.5, "white on navy (buttons, footer)"],
  ["#C3D0DE", "#102A43", 4.5, "muted text on navy"],
  ["#7EE0D1", "#102A43", 4.5, "teal accent text on navy"],
  ["#FFFFFF", "#0B5F54", 4.5, "white on teal banner"],
  ["#DCF3EF", "#0B5F54", 4.5, "lead text on teal banner"],
  ["#B42318", "#FFFFFF", 4.5, "error text on white"],
  ["#8A4B00", "#FFF7E6", 4.5, "placeholder chip text"],
  ["#1E3A8A", "#EAF0FE", 4.5, "info status text"],
  ["#05532F", "#ECFDF3", 4.5, "success status text"],
  ["#7A1A12", "#FEF3F2", 4.5, "error status text"],
  ["#76879C", "#FFFFFF", 3, "form control borders (non-text)"],
  ["#76879C", "#EEF3F8", 3, "segmented control border on subtle background"],
  ["#0F9D8A", "#FFFFFF", 3, "teal graphics on white (non-text)"],
];

for (const [fg, bg, min, where] of pairs) {
  test(`contrast ≥ ${min}:1 for ${where}`, () => {
    const ratio = contrast(fg, bg);
    assert.ok(ratio >= min, `${where}: ${fg} on ${bg} = ${ratio.toFixed(2)}:1`);
  });
}

test("documents why the brief's #64748B was adjusted", () => {
  assert.ok(contrast("#64748B", "#EEF3F8") < 4.5, "original secondary text fails on the subtle background");
  assert.ok(contrast("#0F9D8A", "#FFFFFF") < 4.5, "original teal fails as normal text on white");
});
