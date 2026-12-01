import pkg from "../wondoodle-automation/backend/node_modules/playwright/index.js";
const { chromium } = pkg;
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "../dist");
const outputDir = path.resolve(__dirname, "../header-screenshots");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Simple static server for dist
const mimeTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".json": "application/json",
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split("?")[0];
  if (reqPath.endsWith("/")) reqPath += "index.html";
  else if (!path.extname(reqPath)) reqPath += "/index.html";

  const filePath = path.join(distDir, reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end("Not found");
  }
});

const PORT = 4329;

server.listen(PORT, async () => {
  console.log(`Server serving dist on http://localhost:${PORT}`);

  const browser = await chromium.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  const viewports = [
    { name: "2048px-ultrawide", width: 2048, height: 1000 },
    { name: "1920px-fhd", width: 1920, height: 1000 },
    { name: "1440px-desktop", width: 1440, height: 900 },
    { name: "1280px-laptop", width: 1280, height: 800 },
    { name: "1024px-small-desktop", width: 1024, height: 768 },
    { name: "768px-tablet", width: 768, height: 1024 },
    { name: "390px-mobile", width: 390, height: 844 },
  ];

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: "networkidle" });

    // Header element
    const header = await page.locator("header");
    const headerBox = await header.boundingBox();

    // Check horizontal overflow
    const overflowInfo = await page.evaluate(() => {
      const header = document.querySelector("header");
      return {
        bodyScrollWidth: document.body.scrollWidth,
        headerScrollWidth: header ? header.scrollWidth : 0,
        windowWidth: window.innerWidth,
        headerClientWidth: header ? header.clientWidth : 0,
      };
    });

    const hasHeaderOverflow = overflowInfo.headerScrollWidth > overflowInfo.windowWidth;
    const hasBodyOverflow = overflowInfo.bodyScrollWidth > overflowInfo.windowWidth;

    console.log(`\n--- Viewport: ${vp.name} (${vp.width}x${vp.height}) ---`);
    console.log(`  Header height: ${headerBox?.height}px`);
    console.log(`  Header scrollWidth: ${overflowInfo.headerScrollWidth}px / window: ${overflowInfo.windowWidth}px`);
    console.log(`  Header overflow: ${hasHeaderOverflow ? "YES (FAIL)" : "NO (PASS)"}`);
    console.log(`  Body overflow: ${hasBodyOverflow ? "YES" : "NO"}`);

    if (vp.width >= 1280) {
      // Check nav labels wrapping
      const navLinks = await page.locator("#desktop-nav a").all();
      let anyWrapped = false;
      for (const link of navLinks) {
        const text = await link.innerText();
        const box = await link.boundingBox();
        // If height > 36px, it probably wrapped
        if (box && box.height > 38) {
          anyWrapped = true;
          console.log(`  [WARN] Nav item '${text.trim()}' wrapped! Height: ${box.height}px`);
        }
      }
      if (!anyWrapped) {
        console.log(`  All ${navLinks.length} desktop nav labels are on a SINGLE LINE.`);
      }

      // Test hover dropdown on "Animal Printables"
      const dropdownTrigger = page.locator("#desktop-nav .group").first();
      await dropdownTrigger.hover();
      await page.waitForTimeout(150);

      // Take screenshot with dropdown open
      await page.screenshot({
        path: path.join(outputDir, `header-${vp.name}-dropdown.png`),
        clip: {
          x: 0,
          y: 0,
          width: vp.width,
          height: Math.min(vp.height, 400),
        },
      });
    } else {
      // Mobile / tablet: test drawer toggle
      const menuToggle = page.locator("#mobile-menu-toggle");
      const isVisible = await menuToggle.isVisible();
      console.log(`  Mobile toggle visible: ${isVisible}`);

      // Normal state screenshot
      await page.screenshot({
        path: path.join(outputDir, `header-${vp.name}.png`),
        clip: {
          x: 0,
          y: 0,
          width: vp.width,
          height: 250,
        },
      });

      // Click toggle
      await menuToggle.click();
      await page.waitForTimeout(200);

      const mobileNav = page.locator("#mobile-nav");
      const isDrawerOpen = await mobileNav.isVisible();
      console.log(`  Mobile drawer open after click: ${isDrawerOpen}`);

      // Drawer open screenshot
      await page.screenshot({
        path: path.join(outputDir, `header-${vp.name}-drawer-open.png`),
        clip: {
          x: 0,
          y: 0,
          width: vp.width,
          height: Math.min(vp.height, 650),
        },
      });
    }

    // Capture standard header screenshot
    await page.screenshot({
      path: path.join(outputDir, `header-${vp.name}.png`),
      clip: {
        x: 0,
        y: 0,
        width: vp.width,
        height: Math.min(vp.height, 350),
      },
    });

    await context.close();
  }

  await browser.close();
  server.close(() => {
    console.log(`\nAll header viewport validations completed! Screenshots saved to header-screenshots/\n`);
    process.exit(0);
  });
});
