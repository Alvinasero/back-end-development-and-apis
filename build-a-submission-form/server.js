import express from "express";
import apiRouter from "./routes/api.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use("/api", apiRouter);


app.get("/", (req, res) => {
  res.send("Welcome to Camper");
});

router.get("/crash", (req, res, next) => {
  next(new Error("Database connection failed."));
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});