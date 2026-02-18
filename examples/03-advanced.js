// Example 3: Advanced - Classes, Async, Error Handling
// Equivalent JavaScript

class Dragon {
    constructor(name, power) {
        this.name = name;
        this.power = power;
        this.shouts = [];
    }

    learnShout(shout) {
        this.shouts.push(shout);
        return;
    }

    getAllShouts() {
        return this.shouts;
    }

    getPowerLevel() {
        if (this.power > 9000) {
            return "Legendary";
        } else if (this.power > 5000) {
            return "Ancient";
        } else {
            return "Young";
        }
    }

    static getSpecies() {
        return "Dovah";
    }
}

class FireDragon extends Dragon {
    constructor(name) {
        super(name, 6000);
        this.element = "Fire";
    }

    breathFire() {
        return this.name + " breathes fire!";
    }
}

// Async dragon data fetching
async function fetchDragonData(id) {
    try {
        let response = await fetch("/api/dragons/" + id);
        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error("Failed to fetch dragon: " + error);
    }
}

// Error handling example
function validateDragonPower(power) {
    if (power < 0) {
        throw new Error("Power cannot be negative");
    }

    if (power > 10000) {
        throw new Error("Power exceeds maximum");
    }

    return true;
}

// Using the classes
let alduin = new Dragon("Alduin", 9000);
alduin.learnShout("Yol Toor Shul");
alduin.learnShout("Fus Ro Dah");

let odahviing = new FireDragon("Odahviing");
let fireBreath = odahviing.breathFire();

let species = Dragon.getSpecies();
let powerLevel = alduin.getPowerLevel();

// Array operations
let allDragons = [alduin, odahviing];
let dragonNames = allDragons.map(d => d.name);
let powerfulDragons = allDragons.filter(d => d.power > 7000);
let totalPower = allDragons.reduce((sum, d) => sum + d.power, 0);

// Error handling
try {
    validateDragonPower(15000);
} catch (e) {
    let errorMessage = "Validation failed: " + e;
}
