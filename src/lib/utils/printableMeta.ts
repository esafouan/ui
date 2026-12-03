/**
 * Shared metadata helpers for printable cards, headings, and previews.
 */

export function getPrintablePageCount(data: Record<string, any> | undefined | null): number {
  if (!data) return 4;
  if (Array.isArray(data.worksheetImages) && data.worksheetImages.length > 0) {
    return data.worksheetImages.length;
  }
  if (Array.isArray(data.previewImages) && data.previewImages.length > 0) {
    return data.previewImages.length;
  }
  if (Array.isArray(data.gallery) && data.gallery.length > 0) {
    return data.gallery.length;
  }
  if (typeof data.pdf?.pageCount === "number" && data.pdf.pageCount > 0) {
    return data.pdf.pageCount;
  }
  if (typeof data.pageCount === "number" && data.pageCount > 0) {
    return data.pageCount;
  }
  return 4;
}

export function formatWorksheetsHeading(name: string): string {
  const trimmed = (name || "").trim();
  if (!trimmed) return "Worksheets";
  return /\b(worksheets|activities|pages|crafts|printables)$/i.test(trimmed)
    ? trimmed
    : `${trimmed} Worksheets`;
}
