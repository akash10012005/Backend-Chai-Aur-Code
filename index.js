require("dotenv").config();
const express = require("express");
const app = express();
app.get("/", (req, res) => {
  res.send("HI World");
});
app.get("/tweet", (req, res) => {
  res.send("Hello World");
});

app.listen(process.env.PORT, () => {
  console.log(`App is running on port ${PORT}`);
});
