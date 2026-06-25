const prisma = require("./config/prisma");

async function test() {
  const books = await prisma.book.findMany();
  console.log(books);
}

test()
  .catch(console.error)
  .finally(() => prisma.$disconnect());