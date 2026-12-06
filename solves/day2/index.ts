import fs from 'fs';

const part = process.env.PART ?? '1';

let instructions = 'roygbv';
const program = fs.readFileSync('input', 'utf-8');
const poolOfLetters = program.split('');
let pointer = 0;

let totalDistance = 0;

const findLetter = (letter: string): number => {
    let pos = instructions.indexOf(letter, pointer + 1);
    while (pos === -1) {
        instructions += 'roygbv';
        pos = instructions.indexOf(letter, pointer + 1);
    }

    return pos;
};

if (part === '1') {
    for (let i = 0; i < program.length; i++) {
        const currentInstruction = program[i]!;
        const newPos = findLetter(currentInstruction);
        totalDistance += newPos - pointer;
        pointer = newPos;
    }
} else {
    while (poolOfLetters.length > 0) {
        let bestJump = -1;
        let bestPos = -1;
        let bestIndex = -1;

        for (let i = 0; i < poolOfLetters.length; i++) {
            const candidateLetter = poolOfLetters[i]!;
            const candidatePos = findLetter(candidateLetter);
            const jump = candidatePos - pointer;

            if (jump > bestJump) {
                bestJump = jump;
                bestPos = candidatePos;
                bestIndex = i;
            }
        }

        totalDistance += bestJump;
        pointer = bestPos;
        poolOfLetters.splice(bestIndex, 1);
    }
}
console.log(totalDistance);
