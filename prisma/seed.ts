import { PrismaClient } from "../src/app/_generated/prisma";

const prisma = new PrismaClient();
async function main() {
  await prisma.task.deleteMany();
  const tasks = await prisma.task.createMany({
    data: [
      {
        title: "Do the laundry",
        priority: "MEDIUM",
        deadline: new Date("2025-10-07"),
        isCompleted: false,
      },
      {
        title: "Do the dishes",
        priority: "HIGH",
        deadline: new Date("2025-10-08"),
        isCompleted: false,
      },
      {
        title: "Mow the lawn",
        priority: "LOW",
        deadline: new Date("2025-10-09"),
        isCompleted: false,
      },
      {
        title: "Study for PGM5",
        priority: "MEDIUM",
        deadline: new Date("2025-10-10"),
        isCompleted: true,
      },
      {
        title: "Take the car to the garage",
        priority: "MEDIUM",
        deadline: new Date("2025-10-11"),
        isCompleted: false,
      },
    ],
  });
  console.log(tasks);
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
