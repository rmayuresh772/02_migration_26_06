const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Delete child records first
  await prisma.review.deleteMany();
  await prisma.book_tags.deleteMany();
  await prisma.refresh_tokens.deleteMany();

  await prisma.book.deleteMany();
  await prisma.tags.deleteMany();
  await prisma.author.deleteMany();
  await prisma.users.deleteMany();

  // =========================
  // USERS
  // =========================

  const admin = await prisma.users.create({
    data: {
      name: "Admin User",
      email: "admin@example.com",
      password_hash: "admin123",
      role: "admin",
    },
  });

  const regularUser = await prisma.users.create({
    data: {
      name: "Regular User",
      email: "user@example.com",
      password_hash: "user123",
      role: "user",
    },
  });

  console.log("✅ Users created");

  // =========================
  // AUTHORS
  // =========================

  const authors = [];

  for (let i = 1; i <= 5; i++) {
    const author = await prisma.author.create({
      data: {
        name: `Author ${i}`,
        bio: `Bio for Author ${i}`,
      },
    });

    authors.push(author);
  }

  console.log("✅ Authors created");

  // =========================
  // TAGS
  // =========================

  const tags = [];

  const tagNames = [
    "Fantasy",
    "Programming",
    "Science",
    "History",
    "Business",
  ];

  for (const tagName of tagNames) {
    const tag = await prisma.tags.create({
      data: {
        name: tagName,
      },
    });

    tags.push(tag);
  }

  console.log("✅ Tags created");

  // =========================
  // BOOKS
  // =========================

  const books = [];

  for (let i = 1; i <= 15; i++) {
    const book = await prisma.book.create({
      data: {
        title: `Book ${i}`,
        genre: ["Fantasy", "Science", "Business"][i % 3],
        price: (100 + i * 25).toFixed(2),
        author_id: authors[i % authors.length].id,
      },
    });

    books.push(book);
  }

  console.log("✅ Books created");

  // =========================
  // BOOK TAGS
  // =========================

  for (let i = 0; i < books.length; i++) {
    await prisma.book_tags.create({
      data: {
        book_id: books[i].id,
        tag_id: tags[i % tags.length].id,
      },
    });
  }

  console.log("✅ Book Tags created");

  // =========================
  // REVIEWS
  // =========================

  for (let i = 1; i <= 30; i++) {
    await prisma.review.create({
      data: {
        book_id: books[i % books.length].id,
        rating: (i % 5) + 1,
        body: `Review ${i} for Book ${books[i % books.length].id}`,
      },
    });
  }

  console.log("✅ Reviews created");

  console.log("🎉 Seed completed successfully");
  console.log({
    users: 2,
    authors: 5,
    books: 15,
    reviews: 30,
    tags: 5,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });