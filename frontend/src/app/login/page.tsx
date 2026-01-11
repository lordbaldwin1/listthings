import { z } from "zod";

export default function LoginPage() {
  async function createUser(formData: FormData) {
    "use server";

    const rawFormData = {
      email: formData.get("email"),
      password: formData.get("password"),
    }
  }
  return (
    <div>
      <h1>hello world</h1>
    </div>
  )
}