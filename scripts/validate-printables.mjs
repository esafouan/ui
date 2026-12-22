#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const contentDir = path.join(projectRoot, "src/content/printables");
const publicDir = path.join(projectRoot, "public");

// Try to load js-yaml
let jsYaml = null;
try {
  const m = await import("../node_modules/.pnpm/js-yaml@4.3.1/node_modules/js-yaml/index.js");
  jsYaml = m.default || m;
} catch {
  try {
    const m = await import("js-yaml");
    jsYaml = m.default || m;
  } catch {
    // Will use fallback regex parser
  }
}

const CANONICAL_CATEGORIES = [
  "toilet-roll-crafts",
  "paper-crafts",
  "coloring-pages",
  "animal-printables",
  "fine-motor-activities",
  "alphabet-and-numbers",
  "preschool-worksheets",
  "coloring-and-crafts",
  "seasonal-activities",
];

const VALID_LEGACY_CATEGORIES = [
  "farm-animals",
  "cutting-practice",
  "dinosaurs",
  "farm-animal-worksheets",
  "cutting-practice-worksheets",
  "dinosaur-worksheets",
];

const ALL_VALID_CATEGORIES = [...CANONICAL_CATEGORIES, ...VALID_LEGACY_CATEGORIES];

const VALID_STATUSES = [
  "draft",
  "assets_pending",
  "ready_for_review",
  "approved",
  "published",
];

/**
 * Robust frontmatter parser using js-yaml if available, or fallback
 */
function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  const yamlBlock = match[1];
  if (jsYaml && typeof jsYaml.load === "function") {
    try {
      return jsYaml.load(yamlBlock);
    } catch {
      // fallback
    }
  }

  // Basic fallback
  const result = {};
  const lines = yamlBlock.split("\n");
  for (const line of lines) {
    const parts = line.split(":");
    if (parts.length >= 2 && !line.startsWith(" ")) {
      const k = parts[0].trim();
      const v = parts.slice(1).join(":").trim().replace(/^["']|["']$/g, "");
      result[k] = v;
    }
  }
  return result;
}

/**
 * Validates a single printable data object
 */
export function validateArticleData(data, sourceFilePath, knownSlugs = new Set()) {
  const errors = [];
  const warnings = [];

  const slug = data.slug;
  const title = data.title;
  const description = data.description;
  const category = data.category;
  const status = data.status || (data.draft ? "draft" : "published");

  // 1. Core Identification
  if (!slug || typeof slug !== "string") {
    errors.push("Missing or invalid field: 'slug' is required.");
  } else {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      errors.push(`Invalid slug '${slug}': must be lowercase alphanumeric with single hyphens.`);
    }
    if (knownSlugs.has(slug)) {
      errors.push(`Duplicate slug '${slug}' detected! Slugs must be globally unique.`);
    } else {
      knownSlugs.add(slug);
    }
  }

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    errors.push("Missing required field: 'title'.");
  } else {
    if (title.length < 25) {
      warnings.push(`Title '${title}' is short (${title.length} chars). Recommend 30-65 chars for SEO.`);
    } else if (title.length > 75) {
      warnings.push(`Title is long (${title.length} chars). Keep under 70 chars to avoid SERP cutoff.`);
    }
  }

  if (!description || typeof description !== "string") {
    errors.push("Missing required field: 'description'.");
  } else {
    if (description.length < 40) {
      warnings.push(`Description is short (${description.length} chars). Recommend 80-160 chars.`);
    } else if (description.length > 175) {
      warnings.push(`Description is long (${description.length} chars). Keep under 160 chars.`);
    }
  }

  // 2. Category
  if (!category) {
    errors.push("Missing required field: 'category'.");
  } else if (!ALL_VALID_CATEGORIES.includes(category)) {
    errors.push(`Invalid category '${category}'. Valid options are: ${CANONICAL_CATEGORIES.join(", ")}`);
  }

  // 3. Status
  if (!VALID_STATUSES.includes(status)) {
    errors.push(`Invalid status '${status}'. Allowed: ${VALID_STATUSES.join(", ")}`);
  }

  // 4. Physical Asset Verification
  const shouldRequireAssets = status === "published" || status === "approved" || status === "ready_for_review";

  function checkFile(relPath, label, required = true) {
    if (!relPath) {
      if (required && shouldRequireAssets) {
        errors.push(`Missing ${label}.`);
      }
      return;
    }
    const clean = relPath.startsWith("/") ? relPath.slice(1) : relPath;
    const full = path.join(publicDir, clean);
    if (!fs.existsSync(full)) {
      if (shouldRequireAssets) {
        errors.push(`Physical asset not found for ${label}: public/${clean}`);
      } else {
        warnings.push(`Pending asset: public/${clean} not found (acceptable for status '${status}').`);
      }
    }
  }

  // Featured Image
  const featuredSrc = data.featuredImage?.src || (typeof data.featuredImage === "string" ? data.featuredImage : null);
  if (!featuredSrc) {
    if (shouldRequireAssets) errors.push("Missing required 'featuredImage.src'.");
  } else {
    checkFile(featuredSrc, "featuredImage", true);
  }

  // Previews / Worksheet Images
  const previewImages = data.worksheetImages || data.previewImages || data.gallery || [];
  if (Array.isArray(previewImages) && previewImages.length > 0) {
    previewImages.forEach((p, idx) => {
      const src = p?.src || (typeof p === "string" ? p : null);
      if (src) checkFile(src, `previewImages[${idx}]`, true);
    });
  } else if (shouldRequireAssets) {
    warnings.push("No worksheet preview images specified.");
  }

  // PDF (optional; browser Print / Save as PDF uses worksheet images directly)
  const pdfFile = data.pdf?.file || data.pdfUrl;
  if (!pdfFile && (!Array.isArray(previewImages) || previewImages.length === 0) && shouldRequireAssets) {
    errors.push("Published printables require either worksheet preview images or a PDF file.");
  } else if (pdfFile) {
    checkFile(pdfFile, "printable PDF file", shouldRequireAssets);
  }

  // Pinterest Pin
  if (data.pinterestPin) {
    if (data.pinterestPin.image) {
      checkFile(data.pinterestPin.image, "pinterestPin.image", false);
    }
    if (data.pinterestPin.destinationUrl) {
      const dest = data.pinterestPin.destinationUrl;
      if (!dest.startsWith("https://yarnideas.com/")) {
        warnings.push(`Pinterest destinationUrl '${dest}' should target canonical https://yarnideas.com/`);
      }
      if (!dest.endsWith("/")) {
        warnings.push(`Pinterest destinationUrl should have a trailing slash for canonical consistency: ${dest}/`);
      }
    }
  }

  return {
    sourceFilePath,
    slug: slug || "unknown",
    title: title || "(no title)",
    category: category || "unknown",
    status,
    errors,
    warnings,
    valid: errors.length === 0,
  };
}

// CLI Execution
async function main() {
  const args = process.argv.slice(2);
  const targetArg = args[0];

  console.log("\n🎨 \x1b[1m\x1b[36mWondoodle Printable Package Validator\x1b[0m");
  console.log("Checking schema, slugs, categories, physical assets, and SEO constraints...\n");

  const filesToValidate = [];

  if (targetArg) {
    const resolved = path.resolve(process.cwd(), targetArg);
    if (!fs.existsSync(resolved)) {
      console.error(`\x1b[31mError: Target file or directory does not exist: ${resolved}\x1b[0m\n`);
      process.exit(1);
    }
    const stat = fs.statSync(resolved);
    if (stat.isDirectory()) {
      const files = fs.readdirSync(resolved);
      for (const f of files) {
        if (f.endsWith(".json") || f.endsWith(".mdx") || f.endsWith(".md")) {
          filesToValidate.push(path.join(resolved, f));
        }
      }
    } else {
      filesToValidate.push(resolved);
    }
  } else {
    // Scan all in src/content/printables/
    if (fs.existsSync(contentDir)) {
      const entries = fs.readdirSync(contentDir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.isDirectory()) {
          const subDir = path.join(contentDir, entry.name);
          const subFiles = fs.readdirSync(subDir);
          for (const sf of subFiles) {
            if (sf.endsWith(".mdx") || sf.endsWith(".json") || sf.endsWith(".md")) {
              filesToValidate.push(path.join(subDir, sf));
            }
          }
        } else if (entry.isFile() && (entry.name.endsWith(".json") || entry.name.endsWith(".mdx"))) {
          filesToValidate.push(path.join(contentDir, entry.name));
        }
      }
    }
  }

  if (filesToValidate.length === 0) {
    console.log("No printable articles found to validate.\n");
    process.exit(0);
  }

  const knownSlugs = new Set();
  const reports = [];

  for (const filePath of filesToValidate) {
    try {
      const content = fs.readFileSync(filePath, "utf-8");
      let data = null;

      if (filePath.endsWith(".json")) {
        data = JSON.parse(content);
      } else {
        data = parseFrontmatter(content);
      }

      if (!data) {
        reports.push({
          sourceFilePath: filePath,
          slug: path.basename(path.dirname(filePath)),
          title: "Unknown",
          category: "Unknown",
          status: "unknown",
          errors: ["Failed to parse frontmatter or JSON."],
          warnings: [],
          valid: false,
        });
        continue;
      }

      const report = validateArticleData(data, filePath, knownSlugs);
      reports.push(report);
    } catch (err) {
      reports.push({
        sourceFilePath: filePath,
        slug: path.basename(path.dirname(filePath)),
        title: "Error",
        category: "Error",
        status: "error",
        errors: [`Read/Parse exception: ${err.message}`],
        warnings: [],
        valid: false,
      });
    }
  }

  let totalErrors = 0;
  let totalWarnings = 0;

  for (const r of reports) {
    const rel = path.relative(projectRoot, r.sourceFilePath);
    if (r.valid) {
      console.log(`  \x1b[32m✔\x1b[0m \x1b[1m${r.slug}\x1b[0m [${r.status}] (\x1b[90m${rel}\x1b[0m)`);
      if (r.warnings.length > 0) {
        r.warnings.forEach((w) => {
          console.log(`    \x1b[33m⚠ Warning:\x1b[0m ${w}`);
          totalWarnings++;
        });
      }
    } else {
      console.log(`  \x1b[31m✖\x1b[0m \x1b[1m${r.slug}\x1b[0m [${r.status}] (\x1b[90m${rel}\x1b[0m)`);
      r.errors.forEach((e) => {
        console.log(`    \x1b[31m✖ Error:\x1b[0m ${e}`);
        totalErrors++;
      });
      r.warnings.forEach((w) => {
        console.log(`    \x1b[33m⚠ Warning:\x1b[0m ${w}`);
        totalWarnings++;
      });
    }
  }

  console.log("\n------------------------------------------------");
  console.log(`Checked:  ${reports.length} articles`);
  console.log(`Passed:   ${reports.filter((r) => r.valid).length}`);
  console.log(`Warnings: ${totalWarnings}`);
  console.log(`Errors:   ${totalErrors}`);
  console.log("------------------------------------------------\n");

  if (totalErrors > 0) {
    console.error("\x1b[31mValidation failed. Fix the errors above before publishing.\x1b[0m\n");
    process.exit(1);
  } else {
    console.log("\x1b[32mAll printable articles are valid and ready!\x1b[0m\n");
    process.exit(0);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main();
}
