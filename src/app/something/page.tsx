import prisma from "@/lib/client";

export default function NewItemPage() {
  async function createItem(formData: FormData) {
    "use server";

    console.log(formData.get("description"));
    const rawFormData = {
      /* formData.get() returns een value met type File | string | null.
         Daarom moeten we de TS compiler helpen met casting of narrowing */
      description: (formData.get("description") as string) ?? "",
    };

    // do something here e.g. create an item in the database
  }

  return (
    <form action={createItem}>
      <input type="text" name="description" className="border-2" />
      <button type="submit">Submit</button>
    </form>
  );
}
