// https://cassidoo.co/newsletter/2026-12-06/

// A single-digit seven-segment display counts down by one each second and stops at 0.
// Some segments may be permanently dark. Given the lit segments recorded at each tick
// as alphabetized letters, return every possible starting digit, in ascending order,
// that fits the full sequence with one consistent set of broken segments.

// Examples:
// > possibleStarts(["acdf", "bcf", "abcd"]);
// > [5] // segment g is dark
// > possibleStarts(["bc", "bc"]);
// > [1, 4, 8, 9] //several starts fit with different broken s

const idealSegments = [
    "abcdef", // 0
    "bc", // 1
    "abdeg", // 2
    "abcdg", // 3
    "bcfg", // 4
    "acdfg", // 5
    "acdefg", // 6
    "abc", // 7
    "abcdefg", // 8
    "abcdfg", // 9
];

function canStart(start, ticks) {
    let broken = "";
    for (let i = 0; i < ticks.length; i++) {
        const ideal = idealSegments[Math.max(0, start - i)];
        const observed = ticks[i];

        for (const seg of observed) {
            if (!ideal.includes(seg) || broken.includes(seg)) {
                return false;
            }
        }

        for (const seg of ideal) {
            if (!observed.includes(seg) && !broken.includes(seg)) {
                broken += seg;
            }
        }
    }
    return true;
}

function possibleStarts(ticks) {
    const allStarts = [];

    for (let i = 0; i <= 9; i++) {
        if (canStart(i, ticks)) {
            allStarts.push(i);
        }
    }

    return allStarts;
}

console.log(possibleStarts(["acdf", "bcf", "abcd"])); // [5]
