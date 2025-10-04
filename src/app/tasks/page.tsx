import prisma from "@/lib/client";
import styles from "./tasks.module.css";

export default async function Tasks() {
  const tasks = await prisma.task.findMany();

  return (
    <ul>
      {tasks.map((task) => {
        return (
          <li
            key={task.id}
            className={task.isCompleted ? styles.isCompleted : ""}
          >
            {task.title} - {new Date(task.deadline).toLocaleString()}
          </li>
        );
      })}
    </ul>
  );
}
