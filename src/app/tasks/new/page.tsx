import {
  Button,
  Checkbox,
  Container,
  Flex,
  Select,
  Text,
  TextField,
} from "@radix-ui/themes";
import prisma from "@/lib/client";
import { TaskPriority } from "@/app/_generated/prisma";
import { redirect } from "next/navigation";

export default function NewTaskPage() {
  async function createTask(formData: FormData) {
    "use server";

    formData.keys().forEach((key: string) => {
      if (formData.get(key) === null) {
        throw new Error(`Form field with key ${key} can not be found!`);
      }
    });

    await prisma.task.create({
      data: {
        title: formData.get("title") as string,
        priority: (
          formData.get("priority") as string
        ).toUpperCase() as TaskPriority,
        deadline: new Date(formData.get("deadline") as string).toISOString(),
        isCompleted: formData.get("isCompleted") === "on" ? true : false,
      },
    });

    redirect("/tasks");
  }

  return (
    <>
      <Container size="3">
        <form action={createTask}>
          <Flex direction="column" gap="5">
            <TextField.Root
              placeholder="Nieuwe taak maken"
              name="title"
            ></TextField.Root>
            <div className="flex flex-col">
              <label htmlFor="deadline">Deadline:</label>
              <input
                type="date"
                id="deadline"
                name="deadline"
                className="max-w-fit"
              />
            </div>

            <Text as="label" size="2">
              <Flex gap="2" direction="column">
                Priority:
                <Select.Root defaultValue="low" name="priority">
                  <Select.Trigger />
                  <Select.Content>
                    <Select.Item value="low">Low</Select.Item>
                    <Select.Item value="medium">Medium</Select.Item>
                    <Select.Item value="high">High</Select.Item>
                  </Select.Content>
                </Select.Root>
              </Flex>
            </Text>

            <Text as="label" size="2">
              <Flex gap="2">
                <Checkbox name="isCompleted" defaultChecked />
                Completed?
              </Flex>
            </Text>
            <Button>Maak een nieuwe taak</Button>
          </Flex>
        </form>
      </Container>
    </>
  );
}
