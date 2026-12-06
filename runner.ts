import { parseArgs } from 'util';

const { values, positionals } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
        part: { type: 'string', short: 'p' },
    },
    allowPositionals: true,
});

const dayNum = positionals[0];

if (!dayNum) {
    console.error('Usage: bun run day <number> [--part <1|2>]');
    process.exit(1);
}

if (values.part) {
    process.env.PART = values.part;
}

const folder = `./solves/day${dayNum}`;

process.chdir(folder);

await import(`${folder}/index.ts`);
