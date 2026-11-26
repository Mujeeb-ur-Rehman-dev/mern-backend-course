// 1. Import Node's built-in File System module
import fs from "fs";

// 2. Import our own custom module (note the ./ and .js extension)
import { add, multiply } from "./math.js";

const sum = add(10, 20);
const product = multiply(5, 6);

console.log("Sum:", sum);
console.log("Product:", product);

// 3. Use the built-in 'fs' module to create a real text file on your PC
const reportText = `Math Report:\n10 + 20 = ${sum}\n5 * 6 = ${product}\n`;
fs.writeFileSync("report.txt", reportText);

console.log("Success! Check your folder for report.txt.");