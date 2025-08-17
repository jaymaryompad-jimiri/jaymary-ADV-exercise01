// === Part A: Variables / Objects / Arrays ===
var myName = "Jay Ompad"; // 1) var variable
let myAge = "21"; // 2) let variable as a string
const PI = 3.1416; // 3) constant

let isStudent = parseInt(myAge) < 25; // 4) boolean, true if age < 25

// 5) person object with nested properties
let person = {
firstName: "Jay",
lastName: "Ompad",
age: myAge,
address: {
street: "123 Main St",
city: "Davao",
country: "Philippines"
},
hobbies: ["eating", "gaming", "reading"]
};

// 6) colors array with 5 values (1 repeated)
let colors = ["red", "blue", "green", "yellow", "red"];

console.log("=== Part A ===");
console.log("Name:", myName);
console.log("Age:", myAge);
console.log("PI:", PI);
console.log("isStudent:", isStudent);
console.log("Person:", person);
console.log("Colors:", colors);

// === Part B1: Reverse and Transform ===
let words = ["apple", "banana", "cherry"];
let transformedWords = [];

for (let word of words) {
let reversed = "";
for (let i = word.length - 1; i >= 0; i--) {
reversed += word[i];
}
transformedWords.push(reversed.toUpperCase());
}

console.log("Transformed words:", transformedWords);

// === Part B2: Filtering and Counting ===
let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let filteredNumbers = [];
let count = 0;

for (let num of numbers) {
if (num % 2 === 0 && num > 20) {
filteredNumbers.push(num);
count++;
}
}

console.log(`Found ${count} numbers: [${filteredNumbers.join(", ")}]`);