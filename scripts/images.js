// "npm run images". Makes small, fast versions of the pictures in src/assets/originals, for <Picture>.
// Each picture is saved as AVIF and WebP in several widths, so a phone never downloads a desktop-sized file.
// The size is in the file's name, such as shop-front-640x427.avif. A picture is never made larger than its original.
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const FROM = 'src/assets/originals';
const TO = 'src/assets/optimized';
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

await mkdir(TO, { recursive: true });
const files = (await readdir(FROM)).filter((file) => !file.startsWith('.'));
const names = files.filter((file) => READABLE.test(file)).map(getName);
const double = names.find((name, index) => names.indexOf(name) !== index);
if (double) throw new Error(`Two pictures are called "${double}". Rename one of them.`);

for (const file of files) {
  if (READABLE.test(file)) await optimize(file);
  else console.warn(`Skipped ${file}. Save it as a JPG or PNG first.`);
}
