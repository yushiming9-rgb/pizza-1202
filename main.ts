import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// One line, at most 600 characters, written to the output dir.
const ENTRY =
  "A 1 kg pizza with 96 g protein and no sacrifice: a dough of 150 g high-protein flour plus 25 g vital wheat gluten and 120 g Greek yogurt, sauce with 60 g blended cottage cheese stirred in, and a full 150 g of torn mozzarella over pepperoni and basil \u2014 it bakes chewy, blistered and genuinely delicious in any home oven in 10 minutes at 275\u00b0C, with the kind of crust crackle that makes takeout feel like a downgrade. Real food, real amounts, tonight.";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
