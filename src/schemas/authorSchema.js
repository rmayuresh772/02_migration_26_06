const { z } = require("zod");

const createAuthorSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters"),

  bio: z
    .string()
    .optional()
});

const updateAuthorSchema = createAuthorSchema.partial();

module.exports = {
  createAuthorSchema,
  updateAuthorSchema
};