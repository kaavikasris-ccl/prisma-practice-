const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {

 // insert records 
  await prisma.student.create({
    data: {
      name: "Kaavi",
      email: "kaavi@mail.com"
    }
  });

// To insert many records at a time
await prisma.student.createMany({
  data: [
    { name: "Alice", email: "alice@mail.com" },
    { name: "Bob", email: "bob@mail.com" },
    { name: "Ken",email:"ken@gmail.com"}
  ]
});

// Update records
await prisma.student.update({
  where: { id: 1 },
  data: { name: "Kaavika" }
});

// To delete a specific record
await prisma.student.delete({
  where: { id: 1 }
});

// select specific data from table 
    const students = await prisma.student.findMany({
    where: {
    name: "Ken"
    }
    });

    console.log(students);

// display all the records
  const students = await prisma.student.findMany();
  console.log(students);

}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());