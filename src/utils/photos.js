// The files that "npm run images" made. Their names hold their size, such as shop-front-640x427.avif.
const FILES = import.meta.glob('../assets/optimized/*.{avif,webp}', { eager: true, query: '?no-inline', import: 'default' });
const FILE_NAME = /([^/]+)-(\d+)x(\d+)\.(avif|webp)$/;

const photos = {};
for (const [path, url] of Object.entries(FILES)) {
  const [, name, width, height, format] = path.match(FILE_NAME) ?? [];
  if (name) (photos[name] ??= []).push({ url, width: Number(width), height: Number(height), format });
}

const getSrcSet = (files) => files.map(({ url, width }) => `${url} ${width}w`).join(', ');

// Everything <Picture> needs for one photo. name: the original's file name, in lowercase and without .jpg or .png.
export function getPhoto(name) {
  const files = photos[name]?.toSorted((a, b) => a.width - b.width);
  if (!files) throw new Error(`No picture is called "${name}". Put it in src/assets/originals and run "npm run images".`);

  const webp = files.filter(({ format }) => format === 'webp');
  const { url, width, height } = webp.at(-1);
  return { src: url, width, height, webp: getSrcSet(webp), avif: getSrcSet(files.filter(({ format }) => format === 'avif')) };
}
