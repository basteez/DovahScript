// Example 2: Medium - Loops, Arrays, More Logic
// Equivalent JavaScript

function calculatePower(base, multiplier) {
    let result = base * multiplier;

    if (result > 9000) {
        return "Power level over 9000!";
    } else {
        return result;
    }
}

let dragons = ["Alduin", "Paarthurnax", "Odahviing"];
let powers = [9000, 7500, 6000];

// Count total power
let totalPower = 0;
let index = 0;

while (index < powers.length) {
    totalPower = totalPower + powers[index];
    index = index + 1;
}

// Generate power levels
let powerLevels = [];
for (let i = 0; i < 3; i++) {
    powerLevels.push(i * 1000);
}

// Process each dragon
let dragonStatus = [];
for (let dragon of dragons) {
    let status = dragon + " is ready";
    dragonStatus.push(status);
}

// Transform dragon names to uppercase
let upperDragons = dragons.map(d => d.toUpperCase());

// Filter powerful dragons
let powerful = powers.filter(p => p > 7000);

// Check if any dragon is super powerful
let hasSuperPower = powers.some(p => p > 8000);
