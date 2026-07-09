import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentPath = path.join(rootDir, "content", "pages", "home.json");
const outputPath = path.join(rootDir, "index.html");
const distDir = path.join(rootDir, "dist");
const distOutputPath = path.join(distDir, "index.html");

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const page = JSON.parse(await readFile(contentPath, "utf8"));
const title = escapeHtml(page.metaTitle || page.title);
const description = escapeHtml(page.description || "");
const whatsappUrl = `https://api.whatsapp.com/send?phone=${encodeURIComponent(page.whatsappPhone || "")}`;

const images = (page.images || [])
  .map((image, index) => {
    const src = escapeHtml(image.src || "");
    const alt = escapeHtml(image.alt || "");
    return `<img src="${src}" alt="${alt}" data-sb-field-path="images.${index}.src">`;
  })
  .join("\n              ");

const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="light">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <meta name="description" content="${description}">
    <link rel="icon" type="image/jpeg" href="${escapeHtml(page.favicon || "")}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${escapeHtml(page.shareImage || "")}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${escapeHtml(page.shareImage || "")}">
    <style>
      :root {
        color-scheme: light;
        font-family: Mulish, Arial, sans-serif;
        background: #f7f2e8;
        color: #201915;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        background: #f7f2e8;
      }

      a {
        color: inherit;
      }

      .site-header,
      .site-footer {
        width: min(1120px, calc(100% - 32px));
        margin: 0 auto;
      }

      .site-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        padding: 18px 0;
      }

      .brand {
        font-size: clamp(1.25rem, 2vw, 1.75rem);
        font-weight: 800;
        text-decoration: none;
      }

      .nav-actions {
        display: flex;
        gap: 10px;
      }

      .button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 42px;
        padding: 10px 18px;
        border-radius: 8px;
        font-weight: 700;
        text-decoration: none;
      }

      .button.secondary {
        background: #fff;
        border: 1px solid #d6c8b4;
      }

      .button.primary {
        background: #1d1a17;
        color: #fff;
      }

      main {
        padding: 0 16px;
      }

      .hero {
        position: relative;
        width: min(1120px, 100%);
        margin: 0 auto;
        overflow: hidden;
        border-radius: 12px;
        background: #fff;
      }

      .hero::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image: linear-gradient(rgba(255,255,255,.72), rgba(255,255,255,.84)), var(--hero-image);
        background-size: cover;
        background-position: center;
      }

      .content {
        position: relative;
        display: grid;
        justify-items: center;
        gap: 10px;
        padding: clamp(32px, 6vw, 72px) 12px;
      }

      .content a {
        display: grid;
        justify-items: center;
        gap: 8px;
        width: min(760px, 100%);
        text-decoration: none;
      }

      .content img {
        display: block;
        max-width: min(100%, 760px);
        height: auto;
        border-radius: 6px;
      }

      .site-footer {
        padding: 48px 0 64px;
        text-align: center;
        font-weight: 700;
      }

      @media (max-width: 640px) {
        .site-header {
          align-items: stretch;
          flex-direction: column;
        }

        .nav-actions {
          width: 100%;
        }

        .button {
          flex: 1;
        }
      }
    </style>
  </head>
  <body data-sb-object-id="content/pages/home.json">
    <header class="site-header">
      <a class="brand" href="/" data-sb-field-path="brandTitle">${escapeHtml(page.brandTitle || page.title)}</a>
      <nav class="nav-actions" aria-label="روابط الحساب">
        <a class="button secondary" href="/" data-sb-field-path="loginLabel">${escapeHtml(page.loginLabel || "")}</a>
        <a class="button primary" href="/" data-sb-field-path="signupLabel">${escapeHtml(page.signupLabel || "")}</a>
      </nav>
    </header>

    <main>
      <section class="hero" style="--hero-image: url('${escapeHtml(page.backgroundImage || "")}')" data-sb-field-path="backgroundImage">
        <div class="content">
          <a href="${whatsappUrl}" data-sb-field-path="whatsappPhone">
              ${images}
          </a>
        </div>
      </section>
    </main>

    <footer class="site-footer" data-sb-field-path="footerText">${escapeHtml(page.footerText || "")}</footer>
  </body>
</html>
`;

await writeFile(outputPath, html);
await mkdir(distDir, { recursive: true });
await writeFile(distOutputPath, html);
