import { readFileSync, writeFileSync } from "node:fs";
import { PDFDocument, PDFName, PDFString } from "pdf-lib";

const root = new URL("../", import.meta.url);
const file = (id) => new URL(`public/farhan-nur-hakim-${id}.pdf`, root);

// Assemble the published PDFs in reading order without rendering their pages again.
const combined = await PDFDocument.create();
const files = {};
for (const id of ["resume", "portfolio"]) {
  const bytes = readFileSync(file(id));
  const source = await PDFDocument.load(bytes, { updateMetadata: false });
  const pages = await combined.copyPages(source, source.getPageIndices());
  for (const page of pages) combined.addPage(page);
  files[id] = { pages: pages.length, bytes: bytes.length };
}

// Two top-level bookmarks let readers jump straight to the portfolio.
const { context, catalog } = combined;
const outlines = context.nextRef();
const first = context.nextRef();
const last = context.nextRef();
context.assign(outlines, context.obj({ Type: "Outlines", First: first, Last: last, Count: 2 }));
context.assign(first, context.obj({
  Title: PDFString.of("Resume"),
  Parent: outlines,
  Next: last,
  Dest: [combined.getPage(0).ref, "Fit"],
}));
context.assign(last, context.obj({
  Title: PDFString.of("Portfolio"),
  Parent: outlines,
  Prev: first,
  Dest: [combined.getPage(files.resume.pages).ref, "Fit"],
}));
catalog.set(PDFName.of("Outlines"), outlines);
combined.setTitle("Farhan Nur Hakim — Resume and Portfolio");
combined.setAuthor("Farhan Nur Hakim");
combined.setLanguage("en");

const bytes = await combined.save();
writeFileSync(file("resume-and-portfolio"), bytes);
files.combined = { pages: combined.getPageCount(), bytes: bytes.length };
writeFileSync(new URL("src/data/pdf-info.json", root), JSON.stringify(files, null, 2) + "\n");
console.log(`[documents] Combined PDF: ${files.combined.pages} pages, ${bytes.length} bytes`);
