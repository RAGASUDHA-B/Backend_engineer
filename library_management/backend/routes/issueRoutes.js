const express = require("express");
const router = express.Router();

const controller = require("../controllers/issueController");

router.post("/", controller.issueBook);
router.get("/", controller.getIssues);

router.patch("/:issueId/renew", controller.renewBook);
router.patch("/:issueId/return", controller.returnBook);

module.exports = router;