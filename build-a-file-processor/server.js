const fsPromises = require("fs/promises");

async function main() {
  const data = await fsPromises.readFile("assets/poem.txt", {
    encoding: "utf8",
    
  });
  console.log(data);
  const fs =  fs.writeFileSync("assets/output.txt", "Hello, World!");
 
}


main();