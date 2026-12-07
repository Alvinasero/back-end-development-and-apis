const fs = require("fs");
const fsPromises = require("fs/promises");

fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!");
fs.appendFileSync("assets/output.txt", "\nSecond line");
const exists = fs.existsSync("assets/output.txt");
console.log(exists);
const entries = fs.readdirSync("assets");
console.log(entries);
const buf = Buffer.from("Hello");
console.log(buf);

console.log(buf.toString("hex"));
console.log(buf.toString("base64"));

const buf2 = Buffer.alloc(4, 0xab);
console.log(buf2);

const decoded = Buffer.from("SZnJlZUNvZGVDYW18=", "base64").toString("utf8");
console.log(decoded);
const crypto = require("crypto");
const hash = crypto.createHash("sha256").update("hello").digest("hex");
console.log(hash);
const random = crypto.randomBytes(16).toString("hex");
console.log(random);
const id = crypto.randomUUID();
console.log(id);
const os = require("os");
os.platform();
os.arch()
os.hostname()

async function main() {
  const data = await fsPromises.readFile("assets/poem.txt", {
    encoding: "utf8",
  });
  console.log(data);
}

main();