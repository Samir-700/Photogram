"use server";

import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function toggleLike(postId: string) {
  const session = await auth();
  if (!session?.user?.email) return;

  const numericPostId = parseInt(postId, 10);

  const like = await prisma.like.findUnique({
    where: {
      userId_postId: {
        userId: session.user.id,
        postId: numericPostId,
      },
    },
  });

  if (like) {
    await prisma.like.delete({
      where: {
        userId_postId: {
          userId: session.user.id,
          postId: numericPostId,
        },
      },
    });
  } else {
    await prisma.like.create({
      data: {
        userId: session.user.id,
        postId: numericPostId,
      },
    });
  }
}
