const express = require("express");

const app = express();
const mahasiswaRouter = require("./routes/mahasiswa");

app.use(express.json());

app.use("/mahasiswa", mahasiswaRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
