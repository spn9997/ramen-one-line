// Fresh one-line entry: One-Line Recipe for the Perfect Bowl of Ramen
// Emits exactly one judged line to /output/entry.txt (program/v1) and stdout.
import { mkdirSync, writeFileSync } from 'node:fs';
const line = "Bloom chilli oil, ginger and garlic, add 700ml stock, 1 tbsp soy and 1 tsp miso, simmer 5 minutes, cook 85g noodles 3 minutes, top with a 6\u00bd-minute egg, spring onion and sweetcorn.";
try { mkdirSync('/output', { recursive: true }); writeFileSync('/output/entry.txt', line + '\n'); } catch {}
process.stdout.write(line + '\n');
