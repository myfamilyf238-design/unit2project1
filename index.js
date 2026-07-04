const fs = require("fs");

const inputData = fs.readFileSync("./Files/input.txt", "utf-8");

const content =
`${inputData}

Date & Time: ${new Date().toLocaleString()}`;
fs.writeFileSync("./Files/output.txt", content);

console.log("File written successfully!");