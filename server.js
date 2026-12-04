const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
const mongoose = require("mongoose");

const app = require("./app");
const port = process.env.PORT;
const dbUser = process.env.DATABASE_USER;
const dbPassword = process.env.DATABASE_PASSWORD;
let db = process.env.DATABASE;

db = db.replace("<db_username>", dbUser).replace("<db_password>", dbPassword);

mongoose
  .connect(db)
  .then(() => {
    console.log("Connected to database.");
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:" + err);
  });
