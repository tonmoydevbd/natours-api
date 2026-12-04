const express = require("express");
const app = express();
const tourRouter = require("./routes/tourRoutes");

app.get("/", (req, res) => {
  res.status(200).json({ message: "hello world!" });
});

app.use("/api/v1/tours", tourRouter);

module.exports = app;
