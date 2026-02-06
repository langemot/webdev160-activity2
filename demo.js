// Part A: Arithmetic Operators
console.log("=== Part A: Arithmetic Operators ===");
let a = 10;
let b = 3;

console.log("a =", a);
console.log("b =", b);
console.log("Addition: a + b =", a + b);
console.log("Subtraction: a - b =", a - b);
console.log("Multiplication: a * b =", a * b);
console.log("Division: a / b =", a / b);
console.log("Modulus: a % b =", a % b);

// Operator precedence
console.log("\nOperator Precedence:");
console.log("10 + 5 * 2 =", 10 + 5 * 2); // 20
console.log("(10 + 5) * 2 =", (10 + 5) * 2); // 30

// Part B: Comparison Operators
console.log("\n=== Part B: Comparison Operators ===");
let num = 5;
let str = "5";
let ten = 10;

console.log("num =", num, "(number)");
console.log("str =", str, "(string)");
console.log("ten =", ten, "(number)");

console.log("\nLoose Equality (==):");
console.log("num == str:", num == str); // true
console.log("\nStrict Equality (===):");
console.log("num === str:", num === str); // false

console.log("\nOther Comparisons:");
console.log("num > 3:", num > 3);
console.log("num < ten:", num < ten);
console.log("num >= 5:", num >= 5);
console.log("num <= 10:", num <= 10);

// Part C: Logical Operators
console.log("\n=== Part C: Logical Operators ===");
let isAdult = true;
let hasLicense = false;

console.log("isAdult =", isAdult);
console.log("hasLicense =", hasLicense);

console.log("\nAND (&&):");
console.log("isAdult && hasLicense:", isAdult && hasLicense); // false

console.log("\nOR (||):");
console.log("isAdult || hasLicense:", isAdult || hasLicense); // true

console.log("\nNOT (!):");
console.log("!isAdult:", !isAdult); // false
console.log("!hasLicense:", !hasLicense); // true

console.log("\nCompound Condition:");
let age = 20;
let hasPermission = true;
console.log("age >= 18 && hasPermission:", age >= 18 && hasPermission); // true

// Part D: Conditional Statements (if/else)
console.log("\n=== Part D: Conditional Statements ===");
let score = 85;

console.log("Score:", score);

let grade;
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else if (score >= 70) {
    grade = "C";
} else if (score >= 60) {
    grade = "D";
} else {
    grade = "F";
}

console.log("Letter Grade:", grade);

// Part E: Switch Statement
console.log("\n=== Part E: Switch Statement ===");
let dayOfWeek = 3; // 0-6 representing Sunday-Saturday

console.log("Day number:", dayOfWeek);

let dayName;
switch (dayOfWeek) {
    case 0:
        dayName = "Sunday";
        break;
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
        dayName = "Saturday";
        break;
    default:
        dayName = "Invalid day";
}

console.log("Day name:", dayName);

// Part F: Display a Message
console.log("\n=== Part F: Display Message on Webpage ===");
document.getElementById("output").textContent = "Welcome! This message is displayed using JavaScript from demo.js. Check the console above to see all the operator demonstrations.";