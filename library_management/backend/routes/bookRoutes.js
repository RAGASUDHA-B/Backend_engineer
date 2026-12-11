
const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");

// Add book
router.post("/", bookController.addBook);

// Get all books
router.get("/", bookController.getBooks);

// Get book by ID
router.get("/:bookId", bookController.getBookById);

module.exports = router;
