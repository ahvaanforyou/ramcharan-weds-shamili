/* eslint-disable @typescript-eslint/no-require-imports -- load the shared wedding data for the static social card. */
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");
const ts = require("typescript");

const projectRoot = path.resolve(__dirname, "..");
const publicImages = path.join(projectRoot, "public", "images");
const teluguFontData = fs
  .readFileSync(path.join(projectRoot, "src", "app", "fonts", "NotoSerifTelugu-Variable.ttf"))
  .toString("base64");
const WIDTH = 1200;
const HEIGHT = 630;
const PHOTO_WIDTH = 166;
const PHOTO_HEIGHT = 265;
const CARD = {
  width: 184,
  height: 376,
  top: 127,
  groomLeft: 48,
  brideLeft: 246,
};
const PHOTOS = {
  groom: { file: "groom.jpeg", left: CARD.groomLeft + 9, top: CARD.top + 12 },
  bride: { file: "bride.jpeg", left: CARD.brideLeft + 9, top: CARD.top + 12 },
};

// These colors come from the invitation's shared design tokens and cover.
const COLORS = {
  maroon: "#6D1429",
  darkMaroon: "#4A0B1A",
  templeRed: "#8B1E2D",
  gold: "#C9A45C",
  paleGold: "#E3C98A",
  goldDark: "#9A7730",
  ivory: "#FFF8E9",
  cream: "#F5EBD8",
  sandalwood: "#E8D3B9",
};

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
const CONTENT_CENTER = 814;

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function separator(y, halfWidth = 246) {
  const gap = 10;
  const outer = halfWidth;
  const inner = gap;
  return `
    <path d="M${CONTENT_CENTER - outer} ${y}h${outer - inner - 5} M${CONTENT_CENTER + inner + 5} ${y}h${outer - inner - 5}"
      fill="none" stroke="${COLORS.gold}" stroke-width="1.25" stroke-linecap="round"/>
    <path d="M${CONTENT_CENTER} ${y - 6}l6 6-6 6-6-6z" fill="${COLORS.maroon}" stroke="${COLORS.paleGold}" stroke-width="1.2"/>
  `;
}

function createInvitationSvg({ groomName, brideName, weddingDate, weddingTime, venueName, venueAddress }) {
  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <style>
        @font-face { font-family: 'NotoSerifTelugu'; src: url(data:font/ttf;base64,${teluguFontData}) format('truetype'); }
        text { text-anchor: middle; }
        .eyebrow { fill: ${COLORS.paleGold}; font: 600 12px Georgia, 'Times New Roman', serif; letter-spacing: 3.5px; }
        .title { fill: ${COLORS.paleGold}; font: 700 19px Georgia, 'Times New Roman', serif; letter-spacing: 1.5px; }
        .name { fill: ${COLORS.ivory}; font: 700 43px Georgia, 'Times New Roman', serif; letter-spacing: .25px; }
        .weds { fill: ${COLORS.paleGold}; font: italic 500 21px Georgia, 'Times New Roman', serif; }
        .event { fill: ${COLORS.paleGold}; font: 700 13px Georgia, 'Times New Roman', serif; letter-spacing: 3px; }
        .date { fill: ${COLORS.ivory}; font: 700 21px Georgia, 'Times New Roman', serif; }
        .time { fill: ${COLORS.paleGold}; font: 500 14px 'NotoSerifTelugu', Georgia, 'Times New Roman', serif; }
        .venue { fill: ${COLORS.paleGold}; font: 700 16px Georgia, 'Times New Roman', serif; letter-spacing: .6px; }
        .address { fill: ${COLORS.ivory}; font: 400 13px Georgia, 'Times New Roman', serif; }
        .photo-name { fill: ${COLORS.darkMaroon}; font: 700 13px Georgia, 'Times New Roman', serif; letter-spacing: .35px; }
        .photo-role { fill: ${COLORS.goldDark}; font: italic 12px Georgia, 'Times New Roman', serif; }
        .button { fill: ${COLORS.darkMaroon}; font: 700 12px Georgia, 'Times New Roman', serif; letter-spacing: .8px; }
        .hashtag { fill: ${COLORS.paleGold}; font: 600 12px Georgia, 'Times New Roman', serif; letter-spacing: .8px; }
      </style>

      <rect width="${WIDTH}" height="${HEIGHT}" fill="${COLORS.darkMaroon}"/>
      <rect x="14" y="14" width="1172" height="602" rx="18" fill="${COLORS.maroon}" stroke="${COLORS.gold}" stroke-width="3"/>
      <rect x="23" y="23" width="1154" height="584" rx="13" fill="none" stroke="${COLORS.paleGold}" stroke-opacity=".7" stroke-width="1"/>

      <!-- Matched corner details use mirrored, equal-length strokes. -->
      <path d="M36 91V36H91 M1109 36h55v55 M36 539v55h55 M1109 594h55v-55"
        fill="none" stroke="${COLORS.gold}" stroke-width="2" stroke-linecap="square"/>
      <path d="M44 47h11v11H44zM1145 47h11v11h-11zM44 572h11v11H44zM1145 572h11v11h-11z"
        fill="${COLORS.paleGold}"/>

      <!-- Equal cards share one baseline, frame size, and inset. -->
      <rect x="${CARD.groomLeft}" y="${CARD.top}" width="${CARD.width}" height="${CARD.height}" rx="13" fill="${COLORS.ivory}" stroke="${COLORS.gold}" stroke-width="2"/>
      <rect x="${CARD.brideLeft}" y="${CARD.top}" width="${CARD.width}" height="${CARD.height}" rx="13" fill="${COLORS.ivory}" stroke="${COLORS.gold}" stroke-width="2"/>
      <rect x="${PHOTOS.groom.left - 3}" y="${PHOTOS.groom.top - 3}" width="${PHOTO_WIDTH + 6}" height="${PHOTO_HEIGHT + 6}" rx="8" fill="${COLORS.cream}" stroke="${COLORS.goldDark}" stroke-width="1.2"/>
      <rect x="${PHOTOS.bride.left - 3}" y="${PHOTOS.bride.top - 3}" width="${PHOTO_WIDTH + 6}" height="${PHOTO_HEIGHT + 6}" rx="8" fill="${COLORS.cream}" stroke="${COLORS.goldDark}" stroke-width="1.2"/>
      <text x="${CARD.groomLeft + CARD.width / 2}" y="431" class="photo-name">${escapeXml(groomName.toUpperCase())}</text>
      <text x="${CARD.groomLeft + CARD.width / 2}" y="455" class="photo-role">The Groom</text>
      <path d="M${CARD.groomLeft + 44} 474h96" stroke="${COLORS.gold}" stroke-opacity=".7" stroke-width="1"/>
      <text x="${CARD.brideLeft + CARD.width / 2}" y="431" class="photo-name">${escapeXml(brideName.toUpperCase())}</text>
      <text x="${CARD.brideLeft + CARD.width / 2}" y="455" class="photo-role">The Bride</text>
      <path d="M${CARD.brideLeft + 44} 474h96" stroke="${COLORS.gold}" stroke-opacity=".7" stroke-width="1"/>

      <text x="${CONTENT_CENTER}" y="59" class="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</text>
      ${separator(78, 236)}
      <text x="${CONTENT_CENTER}" y="108" class="title">WEDDING CELEBRATION INVITATION</text>
      <text x="${CONTENT_CENTER}" y="158" class="name">${escapeXml(groomName.toUpperCase())}</text>
      <text x="${CONTENT_CENTER}" y="189" class="weds">♥</text>
      <text x="${CONTENT_CENTER}" y="239" class="name">${escapeXml(brideName.toUpperCase())}</text>
      ${separator(260, 246)}
      <text x="${CONTENT_CENTER}" y="293" class="event">MUHURTHAM</text>
      <text x="${CONTENT_CENTER}" y="324" class="date">${escapeXml(weddingDate)}</text>
      <text x="${CONTENT_CENTER}" y="350" class="time">${escapeXml(weddingTime)}</text>
      ${separator(369, 220)}
      <text x="${CONTENT_CENTER}" y="402" class="venue">${escapeXml(venueName.toUpperCase())}</text>
      <text x="${CONTENT_CENTER}" y="426" class="address">${escapeXml(venueAddress)}</text>
      <rect x="${CONTENT_CENTER - 218}" y="458" width="436" height="38" rx="19" fill="${COLORS.cream}" stroke="${COLORS.gold}" stroke-width="1.8"/>
      <text x="${CONTENT_CENTER}" y="482" class="button">TAP TO OPEN INVITATION &amp; RSVP</text>
      <text x="${CONTENT_CENTER}" y="536" class="hashtag">#${escapeXml(groomName.replaceAll(" ", "") + "Weds" + brideName.replaceAll(" ", ""))}</text>
      ${separator(559, 142)}
    </svg>
  `);
}

async function createPortrait(filename) {
  const photoPath = path.join(publicImages, filename);
  const resized = await sharp(photoPath)
    .resize(PHOTO_WIDTH, PHOTO_HEIGHT, {
      fit: "contain",
      background: COLORS.cream,
      withoutEnlargement: true,
    })
    .png()
    .toBuffer();
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO_WIDTH}" height="${PHOTO_HEIGHT}"><rect width="100%" height="100%" rx="6" fill="#fff"/></svg>`,
  );
  return sharp(resized).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

async function generate() {
  const { groom, bride } = weddingConfig.couple;
  const weddingDate = weddingConfig.weddingDateTime.dateFormatted;
  const svg = createInvitationSvg({
    groomName: groom.name,
    brideName: bride.name,
    weddingDate,
    weddingTime: `${weddingConfig.weddingDateTime.muhurthamTime} (${weddingConfig.weddingDateTime.muhurthamTelugu})`,
    venueName: weddingConfig.venue.name,
    venueAddress: weddingConfig.venue.address,
  });
  const [groomPhoto, bridePhoto] = await Promise.all([
    createPortrait("groom.jpeg"),
    createPortrait("bride.jpeg"),
  ]);
  const outputPath = path.join(publicImages, "og-image.png");
  await sharp(svg)
    .composite([
      { input: groomPhoto, left: PHOTOS.groom.left, top: PHOTOS.groom.top },
      { input: bridePhoto, left: PHOTOS.bride.left, top: PHOTOS.bride.top },
    ])
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(outputPath);

  console.log(`Generated ${path.relative(projectRoot, outputPath)} (${WIDTH}x${HEIGHT})`);
}

generate().catch((error) => {
  console.error("Failed to generate the OG image:", error);
  process.exitCode = 1;
});
