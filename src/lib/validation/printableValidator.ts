import fs from "node:fs";
import path from "node:path";
import { printableArticleSchema, type PrintableArticle } from "../schemas/printableArticleSchema";
import { CANONICAL_CATEGORY_SLUGS } from "../schemas/categorySchema";
import { getCategorySlug } from "../utils/categoryMap";

export interface ValidationError {
  field: string;
  message: string;
  severity: "error" | "warning";
}

export interface ValidationReport {
  valid: boolean;
  slug: string;
  status: string;
  errors: ValidationError[];
  warnings: ValidationError[];
  data?: PrintableArticle;
}

export interface ValidatePrintableOptions {
  projectRoot?: string;
  checkPhysicalAssets?: boolean;
  existingSlugs?: string[];
  allowMissingAssetsForPending?: boolean;
}

/**
 * Validates a printable article object against schema, physical asset paths,
 * slug uniqueness, and SEO / Pinterest best practices.
 */
export function validatePrintableArticle(
  input: unknown,
  options: ValidatePrintableOptions = {}
): ValidationReport {
  const root = options.projectRoot || process.cwd();
  const publicDir = path.join(root, "public");
  const checkAssets = options.checkPhysicalAssets !== false;

  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  // 1. Zod Schema Validation
  const parseResult = printableArticleSchema.safeParse(input);
  if (!parseResult.success) {
    for (const issue of parseResult.error.issues) {
      errors.push({
        field: issue.path.join("."),
        message: issue.message,
        severity: "error",
      });
    }

    const fallbackSlug = (input as any)?.slug || "unknown";
    const fallbackStatus = (input as any)?.status || "draft";
    return {
      valid: false,
      slug: fallbackSlug,
      status: fallbackStatus,
      errors,
      warnings,
    };
  }

  const data = parseResult.data;
  const slug = data.slug;
  const status = data.status;

  // 2. Slug Validation
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    errors.push({
      field: "slug",
      message: `Slug "${slug}" must only contain lowercase alphanumeric characters and single hyphens.`,
      severity: "error",
    });
  }

  if (options.existingSlugs && options.existingSlugs.includes(slug)) {
    errors.push({
      field: "slug",
      message: `Slug "${slug}" already exists in the content collection. Must be unique.`,
      severity: "error",
    });
  }

  // 3. Category Verification
  const canonicalSlug = getCategorySlug(data.category);
  if (!CANONICAL_CATEGORY_SLUGS.includes(canonicalSlug as any)) {
    errors.push({
      field: "category",
      message: `Category "${data.category}" does not resolve to one of the 6 canonical hubs (${CANONICAL_CATEGORY_SLUGS.join(", ")}).`,
      severity: "error",
    });
  }

  // 4. Physical Asset Checks
  const isPendingAssets = status === "assets_pending" || status === "draft";
  const shouldRequireAssets = !isPendingAssets || !options.allowMissingAssetsForPending;

  function verifyAssetPath(assetPath: string | undefined, fieldName: string, isRequired = true) {
    if (!assetPath) {
      if (isRequired) {
        errors.push({
          field: fieldName,
          message: `${fieldName} is missing.`,
          severity: "error",
        });
      }
      return;
    }

    if (!checkAssets) return;

    // Remove leading slash for path joining
    const cleanPath = assetPath.startsWith("/") ? assetPath.slice(1) : assetPath;
    const fullDiskPath = path.join(publicDir, cleanPath);

    if (!fs.existsSync(fullDiskPath)) {
      if (shouldRequireAssets) {
        errors.push({
          field: fieldName,
          message: `Asset not found on disk at public/${cleanPath} (${assetPath}).`,
          severity: "error",
        });
      } else {
        warnings.push({
          field: fieldName,
          message: `Pending asset not yet on disk: public/${cleanPath}. Expected before publication.`,
          severity: "warning",
        });
      }
    }
  }

  // Featured Image
  verifyAssetPath(data.featuredImage?.src, "featuredImage.src", true);

  // Preview Images / Gallery
  const previews = (data.worksheetImages && data.worksheetImages.length > 0)
    ? data.worksheetImages
    : (data.previewImages && data.previewImages.length > 0)
      ? data.previewImages
      : (data.gallery || []);

  if (previews.length === 0) {
    warnings.push({
      field: "previewImages",
      message: "No worksheet preview images provided. A minimum of 1-4 preview sheets is recommended.",
      severity: "warning",
    });
  } else {
    previews.forEach((p, idx) => {
      verifyAssetPath(p.src, `previewImages[${idx}].src`, true);
    });
  }

  // PDF Asset (optional; browser Print / Save as PDF uses worksheet images directly)
  const pdfPath = data.pdf?.file || data.pdfUrl;
  if (!pdfPath && previews.length === 0 && status === "published") {
    errors.push({
      field: "previewImages",
      message: "Published printables must provide worksheet preview images or a valid PDF file path.",
      severity: "error",
    });
  } else if (pdfPath) {
    verifyAssetPath(pdfPath, "pdf.file", status === "published");
  }

  // Pinterest Pin Image
  if (data.pinterestPin?.image) {
    verifyAssetPath(data.pinterestPin.image, "pinterestPin.image", false);
  }

  // 5. SEO Length & Quality Audits
  if (data.title.length < 25) {
    warnings.push({
      field: "title",
      message: `Title is short (${data.title.length} chars). Recommend 30–65 characters for SEO.`,
      severity: "warning",
    });
  } else if (data.title.length > 75) {
    warnings.push({
      field: "title",
      message: `Title is long (${data.title.length} chars). Recommend under 70 characters to avoid SERP truncation.`,
      severity: "warning",
    });
  }

  if (data.description.length < 50) {
    warnings.push({
      field: "description",
      message: `Description is short (${data.description.length} chars). Recommend 80–160 characters for search snippets.`,
      severity: "warning",
    });
  } else if (data.description.length > 175) {
    warnings.push({
      field: "description",
      message: `Description is long (${data.description.length} chars). Recommend under 160 characters.`,
      severity: "warning",
    });
  }

  // 6. Pinterest Best Practice Audits
  if (data.pinterestPin) {
    if (data.pinterestPin.title && data.pinterestPin.title.length > 100) {
      warnings.push({
        field: "pinterestPin.title",
        message: "Pinterest pin title exceeds 100 characters.",
        severity: "warning",
      });
    }
    if (data.pinterestPin.description && data.pinterestPin.description.length > 500) {
      warnings.push({
        field: "pinterestPin.description",
        message: "Pinterest pin description exceeds 500 characters.",
        severity: "warning",
      });
    }
  }

  // 7. Status & Readiness check
  if (status === "published" && errors.length > 0) {
    errors.push({
      field: "status",
      message: 'Article has status "published" but contains fatal validation errors. It cannot be published.',
      severity: "error",
    });
  }

  return {
    valid: errors.length === 0,
    slug,
    status,
    errors,
    warnings,
    data,
  };
}
