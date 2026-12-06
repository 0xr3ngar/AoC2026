import fs from 'fs';

const part = process.env.PART ?? '1';

type Arr = [string, number];

const part_1 = (a: Arr, b: Arr) => {
    return b[1] - a[1];
};

const part_2 = (a: Arr, b: Arr) => {
    return a[1] - b[1];
};

const result = Number(
    Object.entries(
        fs
            .readFileSync('input', 'utf-8')
            .split('\n')
            .map((val) => +val)
            .reduce<Record<number, number>>((acc, val) => {
                const num = +val;
                acc[num] = (acc[num] || 0) + 1;
                return acc;
            }, {}),
    )
        .sort((a, b) => {
            if (part === '1') return part_1(a, b);

            return part_2(a, b);
        })
        .slice(0, 3)
        .reduce((total, [num, _]) => {
            return total * Number(num);
        }, 1),
);

console.log(result);
