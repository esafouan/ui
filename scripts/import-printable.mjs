#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { validateArticleData } from "./validate-printables.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const contentDir = path.join(projectRoot, "src/content/printables");
const publicDir = path.join(projectRoot, "public");

const CATEGORY_MAP = {
  "farm-animals": "animal-printables",
  "dinosaurs": "animal-printables",
  "farm-animal-worksheets": "animal-printables",
  "dinosaur-worksheets": "animal-printables",
  "cutting-practice": "fine-motor-activities",
  "cutting-practice-worksheets": "fine-motor-activities",
};

function getCanonicalCategorySlug(category) {
  return CATEGORY_MAP[category] || category;
}

function parseCliArgs() {
  const args = process.argv.slice(2);
  const options = {
    packagePath: null,
    status: null,
    publish: false,
    overwrite: false,
    assetsDir: null,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--publish") {
      options.publish = true;
    } else if (arg === "--overwrite") {
      options.overwrite = true;
    } else if (arg === "--status" && i + 1 < args.length) {
      options.status = args[++i];
    } else if (arg === "--assets-dir" && i + 1 < args.length) {
      options.assetsDir = args[++i];
    } else if (!arg.startsWith("--") && !options.packagePath) {
      options.packagePath = arg;
    }
  }

  return options;
}

async function main() {
  const options = parseCliArgs();

  console.log("\n📦 \x1b[1m\x1b[36mWondoodle Automated Content Importer\x1b[0m\n");

  if (!options.packagePath) {
    console.error("Usage: node scripts/import-printable.mjs <path-to-json-package> [options]");
    console.error("Options:");
    console.error("  --publish             Set article status to 'published' (requires valid assets)");
    console.error("  --status <status>     Set status: draft | assets_pending | ready_for_review | approved | published");
    console.error("  --assets-dir <dir>    Copy assets from directory to public/assets/printables/<slug>/");
    console.error("  --overwrite           Overwrite existing article directory if present\n");
    process.exit(1);
  }

  const resolvedPackagePath = path.resolve(process.cwd(), options.packagePath);
  if (!fs.existsSync(resolvedPackagePath)) {
    console.error(`\x1b[31mError: Package file not found: ${resolvedPackagePath}\x1b[0m\n`);
    process.exit(1);
  }

  let packageData;
  try {
    const raw = fs.readFileSync(resolvedPackagePath, "utf-8");
    packageData = JSON.parse(raw);
  } catch (err) {
    console.error(`\x1b[31mError: Failed to parse JSON package: ${err.message}\x1b[0m\n`);
    process.exit(1);
  }

  // Determine status
  if (options.publish) {
    packageData.status = "published";
    packageData.draft = false;
  } else if (options.status) {
    packageData.status = options.status;
    packageData.draft = options.status !== "published";
  } else if (!packageData.status) {
    packageData.status = packageData.draft ? "draft" : "ready_for_review";
  }

  const slug = packageData.slug;
  if (!slug) {
    console.error("\x1b[31mError: Package JSON is missing required 'slug' property.\x1b[0m\n");
    process.exit(1);
  }

  const categorySlug = getCanonicalCategorySlug(packageData.category);

  // Auto-enrich Pinterest pin metadata if not fully specified
  const canonicalUrl = `https://yarnideas.com/${categorySlug}/${slug}/`;
  if (!packageData.pinterestPin) {
    packageData.pinterestPin = {
      title: packageData.title?.slice(0, 100) || "Preschool Printable",
      description: packageData.description?.slice(0, 500) || "Free educational printable.",
      destinationUrl: canonicalUrl,
      image: packageData.featuredImage?.src,
    };
  } else {
    if (!packageData.pinterestPin.destinationUrl) {
      packageData.pinterestPin.destinationUrl = canonicalUrl;
    }
  }

  // Handle optional local asset importing from --assets-dir
  if (options.assetsDir) {
    const srcAssetsDir = path.resolve(process.cwd(), options.assetsDir);
    if (!fs.existsSync(srcAssetsDir)) {
      console.error(`\x1b[31mError: Assets directory not found: ${srcAssetsDir}\x1b[0m\n`);
      process.exit(1);
    }

    const targetAssetsDir = path.join(publicDir, "assets/printables", slug);
    fs.mkdirSync(targetAssetsDir, { recursive: true });

    console.log(`Copying source assets from \x1b[90m${srcAssetsDir}\x1b[0m to \x1b[90mpublic/assets/printables/${slug}/\x1b[0m...`);
    fs.cpSync(srcAssetsDir, targetAssetsDir, { recursive: true });
    console.log(`\x1b[32m✔\x1b[0m Assets successfully copied.`);
  }

  // Validate the package before writing to content directory
  const existingSlugs = new Set();
  if (fs.existsSync(contentDir)) {
    for (const d of fs.readdirSync(contentDir)) {
      if (d !== slug) existingSlugs.add(d);
    }
  }

  const report = validateArticleData(packageData, resolvedPackagePath, existingSlugs);

  if (!report.valid) {
    console.error(`\n\x1b[31m✖ Import aborted: Package contains ${report.errors.length} fatal error(s):\x1b[0m`);
    report.errors.forEach((e) => console.error(`  - ${e}`));
    console.error("\nResolve these issues or use --status draft/assets_pending before importing.\n");
    process.exit(1);
  }

  if (report.warnings.length > 0) {
    console.log(`\x1b[33mPackage Warnings (${report.warnings.length}):\x1b[0m`);
    report.warnings.forEach((w) => console.log(`  ⚠ ${w}`));
  }

  // Target directory inside Astro content collection
  const targetDir = path.join(contentDir, slug);
  if (fs.existsSync(targetDir) && !options.overwrite) {
    console.error(`\x1b[31mError: Destination directory already exists: ${targetDir}\x1b[0m`);
    console.error("Pass --overwrite to replace existing article content.\n");
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });

  const targetJsonFile = path.join(targetDir, "article.json");
  fs.writeFileSync(targetJsonFile, JSON.stringify(packageData, null, 2), "utf-8");

  console.log(`\n\x1b[32m✔ Successfully imported article!\x1b[0m`);
  console.log(`  Slug:            \x1b[1m${slug}\x1b[0m`);
  console.log(`  Category:        ${categorySlug}`);
  console.log(`  Status:          \x1b[1m${packageData.status}\x1b[0m`);
  console.log(`  Canonical URL:   ${canonicalUrl}`);
  console.log(`  Content File:    \x1b[90msrc/content/printables/${slug}/article.json\x1b[0m`);
  console.log(`  Pinterest Pin:   ${packageData.pinterestPin.destinationUrl}\n`);
}

main();
