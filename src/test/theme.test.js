import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const SRC = join(process.cwd(), 'src');
const FILES = ['components', 'app'].flatMap((folder) =>
  readdirSync(join(SRC, folder), { recursive: true }).filter((file) => file.endsWith('.jsx')).map((file) => join(SRC, folder, file)));

// A color from the palette, such as premier-red-700, stays the same in every theme.
// Only the named colors, such as brand-primary, change along. The shade behind an open window is black in all of them.
const FIXED_COLOR = /#[\da-f]{3,8}\b(?=['";\s\]])|\b(?:rgb|hsl|oklch)a?\(|\b(?:premier|route66)-(?:red|black|grey|white|blue|green|orange)-\d+|(?<!backdrop:)\b(?:bg|text|border|outline|fill)-(?:white|black|(?:gray|red|blue|green|orange)-\d+)\b/gi;

test.each(FILES)('%s only uses colors that follow the theme', (file) => {
  expect(readFileSync(file, 'utf8').match(FIXED_COLOR)).toBeNull();
});
