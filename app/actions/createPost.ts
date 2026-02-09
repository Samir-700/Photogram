"use server";

import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function createPost(
  imageUrl: string,
  caption: string
) {
  const session = await auth();
  if (!session?.user?.id) return;

  await prisma.post.create({
    data: {
      imageUrl,
      caption,
      userId: session.user.id,
    },
  });
}
