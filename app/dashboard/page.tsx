import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <h1>You must be logged in</h1>;
  }

  return <h1>Welcome, {session.user?.name}!</h1>;
}
