import fs from 'fs';

const part = process.env.PART ?? '1';

if (part === '2') throw new Error('didnt solve it');

const mapInput = fs.readFileSync('input', 'utf-8');

const grid = mapInput.split('\n').map((line) => line.trim());
const rows = grid.length;
const cols = grid[0]?.length ?? 0;

let count = 0;

for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        if (grid[r]![c] !== '#') {
            continue;
        }

        const maxSize = Math.min(rows - 1 - r, cols - 1 - c);

        for (let s = 1; s <= maxSize; s++) {
            if (
                grid[r]![c + s] === '#' &&
                grid[r + s]![c] === '#' &&
                grid[r + s]![c + s] === '#'
            ) {
                count++;
            }
        }
    }
}

console.log(count);
