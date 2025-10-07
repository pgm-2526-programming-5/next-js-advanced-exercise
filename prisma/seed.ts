import { PrismaClient } from "../src/app/_generated/prisma";

const prisma = new PrismaClient();
async function main() {
  await prisma.comment.deleteMany();
  await prisma.task.deleteMany();
  await prisma.task.create({
    data: {
      title: "Do the laundry",
      priority: "MEDIUM",
      deadline: new Date("2025-10-07"),
      isCompleted: false,
      comments: {
        createMany: {
          data: [
            { description: "The first comment" },
            { description: "The second comment" },
          ],
        },
      },
    },
  });
  await prisma.task.create({
    data: {
      title: "Do the dishes",
      priority: "HIGH",
      deadline: new Date("2025-10-08"),
      isCompleted: false,
      comments: {
        createMany: {
          data: [
            { description: "The third comment" },
            { description: "The fourth comment" },
            { description: "The fifth comment" },
          ],
        },
      },
    },
  });
  await prisma.task.create({
    data: {
      title: "Mow the lawn",
      priority: "LOW",
      deadline: new Date("2025-10-09"),
      isCompleted: false,
      comments: {
        createMany: {
          data: [
            { description: "The sixth comment" },
            { description: "The seventh comment" },
            { description: "The eigth comment" },
          ],
        },
      },
    },
  });
  await prisma.task.create({
    data: {
      title: "Take the car to the garage",
      priority: "MEDIUM",
      deadline: new Date("2025-10-11"),
      isCompleted: false,
      comments: {
        createMany: {
          data: [
            { description: "The sixth comment" },
            { description: "The seventh comment" },
            { description: "The eigth comment" },
          ],
        },
      },
    },
  });
  const taskCount = await prisma.task.count();
  const commentCount = await prisma.comment.count();
  console.log({ taskCount, commentCount });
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
