import { formatDistanceToNow } from "date-fns";
import { ru } from "date-fns/locale";

type PostCardProps = {
  post: {
    createdAt: Date;
    imageUrl: string;
    caption: string;
    user: {
      name: string;
      image: string;
    };
  };
};

export function PostCard({ post }: PostCardProps) {
  return (
    <div className="border rounded-xl mb-6 overflow-hidden bg-card">
      <div className="flex items-center gap-2 p-3">
        {post.user.image ? (
          <img
            src={post.user.image}
            alt={post.user.name}
            className="w-8 h-8 rounded-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700" />
        )}

        <span className="font-semibold text-sm">
          {post.user.name}
        </span>

        <span className="text-muted-foreground text-sm ml-auto">
          {formatDistanceToNow(new Date(post.createdAt), {
            addSuffix: true,
            locale: ru,
          })}
        </span>
      </div>

      <img
        src={post.imageUrl}
        alt={post.caption || "Post image"}
        className="w-full object-cover max-h-[650px]"
        loading="lazy"
      />


      <div className="p-3">
        <p className="text-sm leading-snug">
          <b className="mr-1">{post.user.name}</b>
          {post.caption}
        </p>
      </div>
    </div>
  );
}
