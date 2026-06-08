"use client";

import { ChevronRight, MessageCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Post {
  id: string;
  author: string;
  authorAvatar?: string;
  title: string;
  commentCount: number;
}

interface PostsSectionProps {
  posts?: Post[];
}

export function PostsSection({
  posts = [
    { id: "1", author: "박지훈", title: "오늘 특식 너무 맛있었어요 👍", commentCount: 12 },
    { id: "2", author: "이수진", title: "식당 좌석 배치 관련 건의사항", commentCount: 8 },
    { id: "3", author: "최민수", title: "다음 달 메뉴 추천 받습니다!", commentCount: 23 },
  ],
}: PostsSectionProps) {
  return (
    <section className="px-4 py-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-foreground">게시판 최신글</h2>
        <button className="flex items-center gap-0.5 text-sm text-primary hover:underline">
          더보기 <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className="space-y-2">
        {posts.map((post) => (
          <button
            key={post.id}
            className="flex items-center gap-3 w-full p-3 rounded-xl bg-card border border-border hover:bg-muted/50 transition-colors text-left"
          >
            <Avatar className="h-9 w-9 flex-shrink-0">
              <AvatarImage src={post.authorAvatar} alt={post.author} />
              <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                {post.author.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {post.title}
              </p>
              <p className="text-xs text-muted-foreground">{post.author}</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MessageCircle className="h-3.5 w-3.5" />
              {post.commentCount}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
