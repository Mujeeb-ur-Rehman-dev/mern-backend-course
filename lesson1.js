const studentName = "Mujeeb";
const currentStack = "MERN Backend";

console.log(`Welcome ${studentName}! You are now running JavaScript outside the browser.`);
console.log(`Current focus: ${currentStack}`);

// Node.js can also access system information
console.log("Operating System Platform:", process.platform);
console.log("Node.js Version:", process.version);

// --- Mini Challenge Solutions ---

// 1. Calculate and print the sum of two numbers
const num1 = 15;
const num2 = 25;
const sum = num1 + num2;
console.log(`The sum of ${num1} and ${num2} is: ${sum}`);

// 2. Print the current folder path
console.log("Current Folder Path:", process.cwd());