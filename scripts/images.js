// "npm run images". Makes small, fast versions of the pictures in src/assets/originals, for <Picture>.
// Each picture is saved as AVIF and WebP in several widths, so a phone never downloads a desktop-sized file.
// The size is in the file's name, such as shop-front-640x427.avif. A picture is never made larger than its original.
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, parse } from 'node:path';
import sharp from 'sharp';
import { site } from '../src/constants/seo.js';

// It also makes the picture that chat apps and social media show with a link to the site.
const FROM = 'src/assets/originals';
const TO = 'src/assets/optimized';
const SHARE = join('public', site.image);
const SHARE_PHOTO = 'classic-haircut.jpg';
const WIDTHS = [160, 320, 640, 960, 1280, 1920];
const MAX_WIDTH = WIDTHS.at(-1);
const FORMATS = { avif: { quality: 60 }, webp: { quality: 80 } };
const READABLE = /\.(jpe?g|png|webp|avif|tiff?)$/i;

const getName = (file) => parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const toKB = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

async function optimize(file) {
  const source = join(FROM, file);
  const name = getName(file);
  // autoOrient turns phone photos the right way up. Saving also leaves out the place where a photo was taken.
  const picture = sharp(source).autoOrient();
  const { autoOrient: { width } } = await picture.metadata();
  const widths = [...new Set([...WIDTHS.filter((size) => size < width), Math.min(width, MAX_WIDTH)])];

  // A new original can have another shape, so the files of the old one have to go.
  const outdated = new RegExp(`^${name}-\\d+x\\d+\\.(avif|webp)$`);
  for (const old of (await readdir(TO)).filter((item) => outdated.test(item))) await rm(join(TO, old));

  const sizes = await Promise.all(
    widths.flatMap((size) =>
      Object.entries(FORMATS).map(async ([format, options]) => {
        const { data, info } = await picture.clone().resize(size)[format](options).toBuffer({ resolveWithObject: true });
        await writeFile(join(TO, `${name}-${info.width}x${info.height}.${format}`), data);
        return info.size;
      }),
    ),
  );
  const { size } = await stat(source);
  console.log(`${name}: ${toKB(size)} became ${toKB(Math.min(...sizes))} to ${toKB(Math.max(...sizes))}, in ${widths.length} widths`);
}

// The logo beside a photo, in the size that the pages say: see renderHead in src/constants/seo.js.
// Most photos aren't in Git. Without this one, the picture that is already there stays.
async function makeSharePicture() {
  if (!files.includes(SHARE_PHOTO)) {
    console.warn(`Kept ${SHARE}. To make it again, put ${SHARE_PHOTO} in ${FROM}.`);
    return;
  }
  const [width, height] = [1200, 630];
  const photo = await sharp(join(FROM, SHARE_PHOTO)).resize(height, height).toBuffer();
  const logo = await sharp(join(FROM, 'logo.png')).resize({ width: 500 }).toBuffer({ resolveWithObject: true });
  const share = await sharp({ create: { width, height, channels: 3, background: site.themeColor } })
    .composite([
      { input: photo, left: width - height, top: 0 },
      // "lighten" hides the edges of the logo's own black.
      { input: logo.data, left: Math.round((width - height - logo.info.width) / 2), top: Math.round((height - logo.info.height) / 2), blend: 'lighten' },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  await mkdir(dirname(SHARE), { recursive: true });
  await writeFile(SHARE, share);
  console.log(`${SHARE}: ${toKB(share.length)}`);
}

await mkdir(TO, { recursive: true });
const files = (await readdir(FROM)).filter((file) => !file.startsWith('.'));
const names = files.filter((file) => READABLE.test(file)).map(getName);
const double = names.find((name, index) => names.indexOf(name) !== index);
if (double) throw new Error(`Two pictures are called "${double}". Rename one of them.`);

for (const file of files) {
  if (READABLE.test(file)) await optimize(file);
  else console.warn(`Skipped ${file}. Save it as a JPG or PNG first.`);
}
await makeSharePicture();
