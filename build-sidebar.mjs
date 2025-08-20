// build-sidebar.mjs
import fs from "fs";
import path from "path";

const WIKI_ROOT = process.cwd(); // run from the .wiki repo root
const SIDEBAR_PATH = path.join(WIKI_ROOT, "_Sidebar.md");

// Months map (normalize to a number and display label)
const MONTHS = {
  jan: { n: 1, label: "Jan" },
  january: { n: 1, label: "Jan" },
  feb: { n: 2, label: "Feb" },
  february: { n: 2, label: "Feb" },
  mar: { n: 3, label: "Mar" },
  march: { n: 3, label: "Mar" },
  apr: { n: 4, label: "Apr" },
  april: { n: 4, label: "Apr" },
  may: { n: 5, label: "May" },
  jun: { n: 6, label: "Jun" },
  june: { n: 6, label: "Jun" },
  jul: { n: 7, label: "Jul" },
  july: { n: 7, label: "Jul" },
  aug: { n: 8, label: "Aug" },
  august: { n: 8, label: "Aug" },
  sep: { n: 9, label: "Sep" },
  sept: { n: 9, label: "Sep" },
  september: { n: 9, label: "Sep" },
  oct: { n: 10, label: "Oct" },
  october: { n: 10, label: "Oct" },
  nov: { n: 11, label: "Nov" },
  november: { n: 11, label: "Nov" },
  dec: { n: 12, label: "Dec" },
  december: { n: 12, label: "Dec" }
};

// A forgiving separator class (hyphen, underscore, space, and common Unicode dashes)
const SEP = String.raw`[\s_\-–—-‐]`;

// Regex to find things like "Aug-29-2024", "September_12_2024", "Oct 8 2024", etc.
const DATE_RE = new RegExp(
  String.raw`(?<month>Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t|tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)${SEP}*(?<day>\d{1,2})${SEP}+?(?<year>\d{4})`,
  "i"
);

// Ignore these special wiki pages at root
const IGNORE_ROOT_FILES = new Set([
  "_Sidebar.md",
  "_Footer.md",
  "Home.md",
  "_Home.md",
]);

// Utility: title-case-ish for phrases built from slugs
function softTitleCase(s) {
  return s
    .split(/\s+/)
    .map(word => {
      if (word.toUpperCase() === "KFMCA" || word.toUpperCase() === "KFAM") return word.toUpperCase();
      if (["&", "—", "-", "of", "and", "the", "a", "an"].includes(word.toLowerCase())) return word.toLowerCase();
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

// Clean “subject” text around the date
function cleanSubject(pre, post) {
  // Remove leading "Copy-of-" from pre; note copy marker separately
  let copy = false;
  pre = pre.replace(/(^|\/)Copy${SEP}*of${SEP}*/i, (_m, p1) => {
    copy = true;
    return p1 || "";
  });

  const glue = (pre + " " + post).trim();

  // Replace separators with spaces
  let s = glue.replace(new RegExp(`${SEP}+`, "g"), " ").trim();

  // De-duplicate spaces & tidy punctuation
  s = s.replace(/\s*--?\s*/g, " — "); // convert hyphen ranges to an em dash spacing
  s = s.replace(/\s{2,}/g, " ").trim();

  // Keep some symbols as-is (&, —). Title-case the words
  s = softTitleCase(s);

  // If nothing left, return copy marker only
  if (!s) return copy ? "(copy)" : "";

  return copy ? `${s} (copy)` : s;
}

// Create a nice link label
function makeLabel({ year, monthLabel, day, subject }) {
  if (subject) {
    return `${monthLabel} ${day}, ${year} – ${subject}`;
  }
  // Fallback: just date (rare)
  return `${monthLabel} ${day}, ${year}`;
}

// Build one year's list items from files
function buildYearItems(yearDir) {
  const dirPath = path.join(WIKI_ROOT, yearDir);
  const entries = fs.existsSync(dirPath) ? fs.readdirSync(dirPath, { withFileTypes: true }) : [];
  const mdFiles = entries.filter(e => e.isFile() && e.name.toLowerCase().endsWith(".md"));

  const items = [];

  for (const f of mdFiles) {
    const full = path.join(dirPath, f.name);
    const slug = f.name.replace(/\.md$/i, "");
    const base = f.name.replace(/\.md$/i, "");

    // Try to parse a date from filename
    const m = base.match(DATE_RE);

    if (m) {
      const monthKey = m.groups.month.toLowerCase();
      const month = MONTHS[monthKey]?.n;
      const monthLabel = MONTHS[monthKey]?.label || m.groups.month;
      const day = String(parseInt(m.groups.day, 10));
      const year = parseInt(m.groups.year, 10);

      // Split subject around the matched date
      const idx = m.index;
      const pre = base.slice(0, idx);
      const post = base.slice(idx + m[0].length);

      const subject = cleanSubject(pre, post);

      // Sort key: YYYY-MM-DD; if month unknown, push to end
      const sortKey = month ? new Date(year, month - 1, parseInt(day, 10)).getTime() : Number.MAX_SAFE_INTEGER;

      const label = makeLabel({ year, monthLabel, day, subject });

      items.push({
        sortKey,
        label,
        link: `${yearDir}/${encodeURI(slug)}`
      });
    } else {
      // No date found (e.g., intro.md) → put at top
      const display = base.replace(new RegExp(`${SEP}+`, "g"), " ").trim();
      const label = display.toLowerCase() === "intro" ? `Intro (${yearDir})` : `${softTitleCase(display)} (${yearDir})`;

      items.push({
        sortKey: -1, // before dated entries
        label,
        link: `${yearDir}/${encodeURI(slug)}`
      });
    }
  }

  // Sort: undated first (sortKey -1), then ascending by date
  items.sort((a, b) => a.sortKey - b.sortKey || a.label.localeCompare(b.label));
  return items;
}

// Discover year directories (4-digit folder names)
function findYearDirs(root) {
  const entries = fs.readdirSync(root, { withFileTypes: true });
  const years = entries
    .filter(e => e.isDirectory() && /^\d{4}$/.test(e.name))
    .map(e => e.name)
    .sort((a, b) => Number(b) - Number(a)); // newest first
  return years;
}

function buildSidebarMarkdown(years, yearToItems) {
  const newestYear = years[0];
  const lines = [];
  lines.push("## Archive", "");

  for (const y of years) {
    const openAttr = y === newestYear ? " open" : "";
    lines.push(`<details${openAttr}>`);
    lines.push(`  <summary><strong>${y}</strong></summary>`, "");

    const items = yearToItems.get(y) || [];
    for (const it of items) {
      lines.push(`- [${it.label}](${it.link})`);
    }

    lines.push("", "</details>", "");
  }

  return lines.join("\n");
}

function main() {
  // Safety: ensure we are in a wiki repo (has .wiki files or special pages)
  const rootFiles = new Set(fs.readdirSync(WIKI_ROOT));
  if (!rootFiles.size) {
    console.error("No files found. Run this from your <repo>.wiki directory.");
    process.exit(1);
  }

  // Build year blocks
  const years = findYearDirs(WIKI_ROOT);
  if (!years.length) {
    console.error("No year directories (e.g., 2024, 2025) found.");
    process.exit(2);
  }

  const yearToItems = new Map();
  for (const y of years) {
    yearToItems.set(y, buildYearItems(y));
  }

  const markdown = buildSidebarMarkdown(years, yearToItems);

  fs.writeFileSync(SIDEBAR_PATH, markdown, "utf8");
  console.log(`Wrote ${SIDEBAR_PATH}`);
}

main();
