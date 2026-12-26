// One-Line Recipe for the Perfect Bowl of Ramen (make.fun, program/v1)
// Writes exactly one judged line (195 chars) to /output/entry.txt and stdout.
import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'Sizzle garlic, ginger and chilli in sesame oil, add 700ml chicken stock, 1 tbsp soy and 1 tsp miso, simmer 5 minutes, cook 85g noodles in it 3 minutes, top with a 6.5-minute egg and spring onion.';

try {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', line + '\n');
} catch {
  // stdout below still carries the entry if /output is unavailable.
}
process.stdout.write(line + '\n');
