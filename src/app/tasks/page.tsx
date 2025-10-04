import prisma from "@/lib/client";
import styles from "./tasks.module.css";
import { Box, Container, Heading, Separator, Text } from "@radix-ui/themes";

export default async function Tasks() {
  const tasks = await prisma.task.findMany();

  return (
    <>
      <Container size="3">
        <Heading size="6">Tasks overview</Heading>
        <Separator orientation="horizontal" size="2" />
        <Box py="3">
          <ul>
            {tasks.map((task) => {
              return (
                <li
                  key={task.id}
                  className={task.isCompleted ? styles.isCompleted : ""}
                >
                  <Text>
                    {task.title} - {new Date(task.deadline).toLocaleString()}
                  </Text>
                </li>
              );
            })}
          </ul>
        </Box>
      </Container>
    </>
  );
}
