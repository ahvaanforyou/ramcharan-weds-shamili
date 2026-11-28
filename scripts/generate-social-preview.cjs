/* eslint-disable @typescript-eslint/no-require-imports -- this build script loads the shared TypeScript wedding configuration. */
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");
const ts = require("typescript");

const projectRoot = path.resolve(__dirname, "..");
const publicImages = path.join(projectRoot, "public", "images");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  module._compile(outputText, filename);
};

for (const extension of [".jpeg", ".jpg", ".png"]) {
  require.extensions[extension] = (module, filename) => {
    module.exports = { src: `/images/${path.basename(filename)}` };
  };
}

const { weddingConfig } = require(path.join(projectRoot, "src", "data", "wedding-data.ts"));
const WIDTH = 1200;
const HEIGHT = 630;
const COLORS = {
  maroon: "#6D1429",
  deepMaroon: "#4A0B1A",
  gold: "#C9A45C",
  paleGold: "#E3C98A",
  ivory: "#FFF8E9",
};

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function createInvitationSvg({ groomName, brideName, weddingDate, weddingTime, venueName, venueLocation }) {
  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <style>
        text { text-anchor: middle; }
        .eyebrow { fill: ${COLORS.gold}; font: 700 18px Georgia, 'Times New Roman', serif; letter-spacing: 7px; }
        .name { fill: ${COLORS.deepMaroon}; font: 600 49px Georgia, 'Times New Roman', serif; letter-spacing: .5px; }
        .ampersand { fill: ${COLORS.gold}; font: italic 500 43px Georgia, 'Times New Roman', serif; }
        .label { fill: ${COLORS.gold}; font: 700 16px Georgia, 'Times New Roman', serif; letter-spacing: 5px; }
        .date { fill: ${COLORS.deepMaroon}; font: 600 34px Georgia, 'Times New Roman', serif; }
        .time { fill: ${COLORS.maroon}; font: italic 27px Georgia, 'Times New Roman', serif; }
        .venue { fill: ${COLORS.deepMaroon}; font: 600 28px Georgia, 'Times New Roman', serif; }
        .location { fill: ${COLORS.maroon}; font: 400 21px Georgia, 'Times New Roman', serif; letter-spacing: .4px; }
      </style>
      <rect width="${WIDTH}" height="${HEIGHT}" fill="${COLORS.ivory}"/>
      <rect x="22" y="22" width="1156" height="586" rx="12" fill="none" stroke="${COLORS.gold}" stroke-width="2"/>
      <rect x="31" y="31" width="1138" height="568" rx="9" fill="none" stroke="${COLORS.paleGold}" stroke-width="1"/>
      <path d="M48 89V48h41 M1111 48h41v41 M48 541v41h41 M1111 582h41v-41" fill="none" stroke="${COLORS.gold}" stroke-width="2"/>
      <defs>
        <g id="floral-corner" fill="none" stroke="${COLORS.gold}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <path d="M0 43V8Q0 0 8 0h43"/>
        <path d="M8 34C18 30 24 23 27 10M15 36C24 34 31 29 36 20" stroke="${COLORS.paleGold}"/>
        <path d="M20 18C12 15 12 7 18 3c7 4 8 10 2 15zM28 26c2-8 10-10 15-4-2 8-8 11-15 4zM12 32C4 29 3 22 8 18c7 3 9 8 4 14z"/>
        <circle cx="23" cy="21" r="2.5" fill="${COLORS.gold}" stroke="none"/>
        </g>
      </defs>
      <use href="#floral-corner" transform="translate(72 70)"/>
      <use href="#floral-corner" transform="translate(1128 70) scale(-1 1)"/>
      <use href="#floral-corner" transform="translate(72 560) scale(1 -1)"/>
      <use href="#floral-corner" transform="translate(1128 560) scale(-1 -1)"/>
      <path d="M520 84h160 M560 84l40-18 40 18-40 18z" fill="none" stroke="${COLORS.gold}" stroke-width="1.5"/>
      <circle cx="600" cy="84" r="4" fill="${COLORS.maroon}"/>
      <text x="600" y="139" class="eyebrow">WEDDING INVITATION</text>

      <path d="M600 168c-9-9-20 5 0 19 20-14 9-28 0-19z" fill="${COLORS.maroon}" stroke="${COLORS.gold}" stroke-width="1.25"/>
      <path d="M548 179h28M624 179h28" stroke="${COLORS.gold}" stroke-width="1.25"/>
      <circle cx="542" cy="179" r="2" fill="${COLORS.gold}"/><circle cx="658" cy="179" r="2" fill="${COLORS.gold}"/>
      <text x="600" y="253" class="name">${escapeXml(groomName.toUpperCase())} <tspan class="ampersand">&amp;</tspan> ${escapeXml(brideName.toUpperCase())}</text>

      <path d="M270 287h660 M585 287l15-7 15 7-15 7z" fill="none" stroke="${COLORS.gold}" stroke-width="1.5"/>
      <text x="600" y="333" class="label">MUHURTHAM</text>
      <text x="600" y="378" class="date">${escapeXml(weddingDate)}</text>
      <text x="600" y="416" class="time">${escapeXml(weddingTime)}</text>

      <path d="M420 451h360" fill="none" stroke="${COLORS.paleGold}" stroke-width="1.5"/>
      <text x="600" y="492" class="venue">${escapeXml(venueName)}</text>
      <text x="600" y="527" class="location">${escapeXml(venueLocation)}</text>
      <path d="M520 563h160 M560 563l40-12 40 12-40 12z" fill="none" stroke="${COLORS.gold}" stroke-width="1.3"/>
      <circle cx="600" cy="563" r="3" fill="${COLORS.maroon}"/>
    </svg>
  `);
}

async function generate() {
  const { groom, bride } = weddingConfig.couple;
  const date = new Date(weddingConfig.weddingDateTime.iso);
  const weddingDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: weddingConfig.weddingDateTime.timezone,
  }).format(date);
  const svg = createInvitationSvg({
    groomName: groom.name,
    brideName: bride.name,
    weddingDate,
    weddingTime: weddingConfig.weddingDateTime.muhurthamTime,
    venueName: weddingConfig.venue.name,
    venueLocation: `${weddingConfig.venue.address.split(",").slice(0, 2).join(",").trim()}`,
  });
  const imageBuffer = await sharp(svg).jpeg({ quality: 93, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
  const filename = "social-preview-4f46cedd32b9.jpeg";
  const outputPath = path.join(publicImages, filename);
  const manifestPath = path.join(projectRoot, "src", "data", "social-preview.generated.json");

  fs.writeFileSync(outputPath, imageBuffer);
  fs.writeFileSync(manifestPath, `${JSON.stringify({ src: `/images/${filename}`, width: WIDTH, height: HEIGHT }, null, 2)}\n`);

  for (const oldFile of fs.readdirSync(publicImages)) {
    if (/^social-preview-[a-f0-9]{12}\.jpeg$/.test(oldFile) && oldFile !== filename) {
      fs.unlinkSync(path.join(publicImages, oldFile));
    }
  }

  console.log(`Generated ${path.relative(projectRoot, outputPath)} (${WIDTH}x${HEIGHT})`);
}

generate().catch((error) => {
  console.error("Failed to generate the social preview image:", error);
  process.exitCode = 1;
});
