const express = require("express");

const router = express.Router();

router
  .route("/")
  .get((req, res) => {
    res.json({ message: "You made a get request on tour router." });
  })
  .post((req, res) => {
    res
      .status(201)
      .json({ message: "You made a post request on tour router." });
  });

router
  .route("/:id")
  .patch((req, res) => {
    res
      .status(201)
      .json({ message: "You made an update request on tour router." });
  })
  .delete((req, res) => {
    res
      .status(203)
      .json({ message: "You made a delete request on tour router." });
  });

module.exports = router;
