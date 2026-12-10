import express from "express";
app.use(express.urlencoded({ extended: true }));


const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Welcome to Camper");
});

app.listen(3000, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});