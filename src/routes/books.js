const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const validate = require("../middleware/validate");
const asyncHandler = require("../middleware/asyncHandler");

const {
  createBookSchema,
  updateBookSchema
} = require("../schemas/bookSchema");

const {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook
} = require("../controllers/bookController");

router.get("/", asyncHandler(getBooks));

router.get("/:id", asyncHandler(getBookById));

router.post(
  "/",
  authenticate,
  validate(createBookSchema),
  asyncHandler(createBook)
);

router.put(
  "/:id",
  authenticate,
  validate(updateBookSchema),
  asyncHandler(updateBook)
);

router.delete(
  "/:id",
  authenticate,
  asyncHandler(deleteBook)
);

module.exports = router;