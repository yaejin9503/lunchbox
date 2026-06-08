"use client";

import { MessageCircle, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Comment {
  id: string;
  author: string;
  avatar?: string;
  content: string;
}

interface CommentsPreviewProps {
  commentCount: number;
  comments: Comment[];
  onViewAll?: () => void;
}

export function CommentsPreview({
  commentCount,
  comments,
  onViewAll,
}: CommentsPreviewProps) {
  return (
    <div className="mx-4 mt-4 mb-6">
      <button
        onClick={onViewAll}
        className="flex items-center justify-between w-full mb-3 group"
      >
        <div className="flex items-center gap-2 text-foreground">
          <MessageCircle className="h-5 w-5" />
          <span className="font-medium">이 식단에 댓글 ({commentCount})</span>
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
      </button>
      
      {comments.length > 0 && (
        <Card className="rounded-xl border border-border">
          <CardContent className="p-3 space-y-3">
            {comments.slice(0, 2).map((comment) => (
              <div key={comment.id} className="flex items-start gap-2">
                <Avatar className="h-7 w-7">
                  <AvatarImage src={comment.avatar} alt={comment.author} />
                  <AvatarFallback className="text-xs bg-muted">
                    {comment.author.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-medium text-foreground">
                    {comment.author}
                  </span>
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {comment.content}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
