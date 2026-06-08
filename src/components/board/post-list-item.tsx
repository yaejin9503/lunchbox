import Link from "next/link";
import { MessageCircle, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CATEGORY_LABEL,
  CATEGORY_STYLE,
  formatRelativeTime,
  type Post,
} from "@/lib/mock-board";

interface PostListItemProps {
  post: Post;
}

export function PostListItem({ post }: PostListItemProps) {
  return (
    <Link
      href={`/board/${post.id}`}
      className="block px-4 py-4 hover:bg-muted/40 transition-colors active:bg-muted/60"
    >
      <div className="flex items-center gap-2 mb-1.5">
        <span
          className={cn(
            "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium",
            CATEGORY_STYLE[post.category],
          )}
        >
          {CATEGORY_LABEL[post.category]}
        </span>
        <span className="text-xs text-muted-foreground">{post.author}</span>
        <span className="text-xs text-muted-foreground">·</span>
        <span className="text-xs text-muted-foreground">
          {formatRelativeTime(post.createdAt)}
        </span>
      </div>
      <p className="font-medium text-foreground line-clamp-1 mb-1">
        {post.title}
      </p>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
        {post.body}
      </p>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Heart className="h-3.5 w-3.5" />
          {post.likeCount}
        </span>
        <span className="inline-flex items-center gap-1">
          <MessageCircle className="h-3.5 w-3.5" />
          {post.comments.length}
        </span>
      </div>
    </Link>
  );
}
