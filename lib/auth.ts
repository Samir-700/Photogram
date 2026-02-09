import { authOptions } from "@/app/api/auth/[...nextauth]/auth";
import { getServerSession } from "next-auth";

export const auth = () => getServerSession(authOptions);

export async function signOut(options?: { callbackUrl: string }) {
  const { signOut: nextAuthSignOut } = await import("next-auth/react");
  return nextAuthSignOut(options);
}
