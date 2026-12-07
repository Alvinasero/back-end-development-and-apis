const fs = require("fs");
const fsPromises = require("fs/promises");

fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!");

async function main() {
  const data = await fsPromises.readFile("assets/poem.txt", {
    encoding: "utf8",
  });
  console.log(data);
}

main();