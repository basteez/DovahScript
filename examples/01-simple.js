// Example 1: Simple - Variables, Functions, Conditionals
// Equivalent JavaScript

function greet(name) {
    return "Lok, " + name + "!";
}

function isElderDragon(age) {
    if (age > 1000) {
        return true;
    } else {
        return false;
    }
}

let dragonName = "Paarthurnax";
let greeting = greet(dragonName);
let isElder = isElderDragon(5000);

if (isElder) {
    let status = "ancient";
} else {
    let status = "young";
}
