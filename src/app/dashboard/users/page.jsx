import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import UsersManager from "./UsersManager";
import { getAllUsers } from "@/actions/server/Auth";

export default async function UsersPage() {
  const session = await getServerSession(authOptions);
  const result = await getAllUsers();

  return (
    <UsersManager
      initialUsers={result.success ? result.users : []}
      currentRole={session?.role || "user"}
      error={!result.success ? result.message : ""}
    />
  );
}
