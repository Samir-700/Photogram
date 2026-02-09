"use client";

import { useState } from "react";
import { toggleLike } from "@/app/actions/toggleLike";

export function LikeButton({
  postId,
  isLiked,
  likesCount,
}: {
  postId: string;
  isLiked: boolean;
  likesCount: number;
}) {
  const [liked, setLiked] = useState(isLiked);
  const [count, setCount] = useState(likesCount);

  async function onLike() {
    setLiked(!liked);
    setCount(liked ? count - 1 : count + 1);

    await toggleLike(postId);
  }

  return (
    <button onClick={onLike} className="mt-2">
      {liked ? "❤️" : "🤍"} {count}
    </button>
  );
}
