const prisma = require("../config/prisma");
// const AppError = require("../errors/AppError");
const AppError = require('../utils/AppError');
const asyncHandler = require("../middleware/asyncHandler");

const getBooks = asyncHandler(async (req, res) => {
  const books = await prisma.book.findMany();

  res.json(books);
});

const getBookById = asyncHandler(async (req, res) => {
  const book = await prisma.book.findUnique({
    where: {
      id: Number(req.params.id)
    }
  });

  if (!book) {
      throw new AppError("Book not found", 404);

  }

  res.json(book);
});

const createBook = asyncHandler(async (req, res) => {
  const book = await prisma.book.create({
    data: req.body
  });

  res.status(201).json(book);
});

const updateBook = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  const existingBook = await prisma.book.findUnique({
    where: { id }
  });

  if (!existingBook) {
    throw new AppError("Book not found", 404);
  }

  const book = await prisma.book.update({
    where: { id },
    data: req.body
  });

  res.json(book);
});

const deleteBook = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  const existingBook = await prisma.book.findUnique({
    where: { id }
  });

  if (!existingBook) {
    throw new AppError("Book not found", 404);
  }

  await prisma.book.delete({
    where: { id }
  });

  res.json({
    message: "Book deleted successfully"
  });
});

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};