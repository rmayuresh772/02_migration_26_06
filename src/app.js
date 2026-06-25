const express = require("express");

const booksRouter = require("./routes/books");

const app = express();

app.use(express.json());

app.use("/api/v1/books", booksRouter);

module.exports = app;