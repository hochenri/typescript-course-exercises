import { ApiClient } from "./apiClient";

const api = new ApiClient("https://example.com");

type User = { id: number; name: string };
type NewUser = { name: string };

async function main() {
  const user = await api.get<User>("/user/1");
  console.log(user.id, user.name);

  const created = await api.post<User, NewUser>("/user", { name: "Alice" });
  console.log(created.id);
}

main();
