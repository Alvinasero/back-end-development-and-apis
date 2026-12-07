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
os.arch();
os.hostname();



console.log(os.totalmem());
console.log(os.freemem());
console.log(os.uptime());

console.log(os.cpus().length);

const path = require("path");
const filePath = path.join(__dirname, "assets", "poem.txt");
console.log(filePath);

console.log(path.basename(filePath));
console.log(path.dirname(filePath));
console.log(path.extname(filePath));

console.log(path.join("assets", "..", "server.js")); 
console.log(path.resolve("assets", "..", "server.js")); 

const parts = path.parse(filePath);
console.log(parts)

console.log(process.version);
console.log(process.platform);
console.log(process.env.NODE_ENV);

console.log(process.argv); 
console.log(process.argv[2]); 


process.stdout.write("Hello ");
process.stdout.write("World\n"); // newline only when you add \n
process.stderr.write("Something went wrong\n");

//const fs = require("fs");
const readable = fs.createReadStream("assets/poem.txt", { encoding: "utf8" });

readable.on("data", (chunk) => {
  console.log(chunk);
});

readable.on("end", () => {
  console.log("Done reading");
});

//const readable = fs.createReadStream("assets/poem.txt")
const writable = fs.createWriteStream("assets/stream-output.txt");
writable.end();
readable.pipe(writable);


async function main() {
  const data = await fsPromises.readFile("assets/poem.txt", {
    encoding: "utf8",
  });
  console.log(data);
}

main();