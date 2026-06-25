const { z } = require("zod");

const createBookSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters"),

  genre: z
    .string()
    .min(2, "Genre must be at least 2 characters"),

  price: z
    .number()
    .positive("Price must be greater than 0"),

  author_id: z
    .number()
    .int("Author ID must be an integer")
});

const updateBookSchema = createBookSchema.partial();

module.exports = {
  createBookSchema,
  updateBookSchema
};