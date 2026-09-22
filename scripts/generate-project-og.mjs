import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const output = join(process.cwd(), "public", "project-og");
await mkdir(output, { recursive: true });

const projects = [
  ["the-universe-by-venus-nehrunagar", "The Universe", "Nehru Nagar · Ahmedabad", "NEW LAUNCH"],
  ["the-planet-by-venus-shela", "The Planet", "Shela · Ahmedabad", "NEW LAUNCH"],
  ["venus-deshna-naranpura", "Venus Deshna", "Naranpura · Ahmedabad", "UNDER CONSTRUCTION"],
  ["venus-pashmina-bodakdev", "Venus Pashmina", "Bodakdev · Ahmedabad", "READY TO MOVE"],
  ["stratum-venus-grounds-nehrunagar", "Stratum", "Nehru Nagar · Ahmedabad", "COMMERCIAL"],
];

const escapeXml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

for (const [slug, name, location, status] of projects) {
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#20211e"/><stop offset="1" stop-color="#0b0c0b"/></linearGradient><linearGradient id="gold" x2="1" y2="0"><stop stop-color="#b69155"/><stop offset=".5" stop-color="#eed5a0"/><stop offset="1" stop-color="#9a7540"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#bg)"/><path d="M730 0 L1200 0 1200 630 1050 630Z" fill="#b69155" opacity=".055"/><path d="M0 510 H1200 M0 515 H1200" stroke="#c5a772" opacity=".22"/>
  <rect x="70" y="74" width="49" height="3" fill="url(#gold)"/><text x="138" y="81" fill="#c6ad7c" font-size="22" font-family="Arial,sans-serif" letter-spacing="5">VENUS PROJECTS</text>
  <text x="70" y="237" fill="#c6ad7c" font-size="22" font-family="Arial,sans-serif" letter-spacing="4">${escapeXml(status)}</text>
  <text x="70" y="348" fill="#f6f0e6" font-size="72" font-family="Georgia,serif">${escapeXml(name)}</text>
  <text x="72" y="407" fill="#c6c4bc" font-size="28" font-family="Arial,sans-serif">${escapeXml(location)}</text>
  <text x="70" y="569" fill="#d1b782" font-size="19" font-family="Arial,sans-serif" letter-spacing="2">VENUSUNIVERSE.IN</text>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(join(output, `${slug}.png`));
}
