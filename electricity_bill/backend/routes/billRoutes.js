const express = require("express");

const router = express.Router();

const controller = require("../controllers/billController");

router.post("/", controller.addBill);

router.get("/", controller.getBills);

module.exports = router;