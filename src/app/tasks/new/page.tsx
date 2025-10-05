import {
  Button,
  Checkbox,
  Container,
  Flex,
  Select,
  Text,
  TextField,
} from "@radix-ui/themes";

export default function NewTaskPage() {
  async function createTask(formData: FormData) {
    "use server";

    console.log({
      title: formData.get("title"),
      deadline: formData.get("deadline"),
      priority: formData.get("priority"),
      isCompleted: formData.get("isCompleted"),
    });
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
                Agree to Terms and Conditions
              </Flex>
            </Text>
            <Button>Maak een nieuwe taak</Button>
          </Flex>
        </form>
      </Container>
    </>
  );
}
