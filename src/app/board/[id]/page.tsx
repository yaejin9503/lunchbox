"use client";

import { useMemo, useState, use } from "react";
import { notFound } from "next/navigation";
import { Heart, MessageCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CATEGORY_LABEL,
  CATEGORY_STYLE,
  formatRelativeTime,
  mockPosts,
  type PostComment,
} from "@/lib/mock-board";
import { Card, CardContent } from "@/components/ui/card";
import { MobilePageHeader } from "@/components/shared/mobile-page-header";

interface BoardDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function BoardDetailPage({ params }: BoardDetailPageProps) {
  const { id } = use(params);

  const initialPost = useMemo(() => mockPosts.find((p) => p.id === id), [id]);
  if (!initialPost) return notFound();

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialPost.likeCount);
  const [comments, setComments] = useState<PostComment[]>(initialPost.comments);
  const [draft, setDraft] = useState("");

  const handleToggleLike = () => {
    setLiked((v) => !v);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const handleSubmitComment = () => {
    const value = draft.trim();
    if (!value) return;
    setComments((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        author: "나",
        body: value,
        createdAt: new Date().toISOString(),
      },
    ]);
    setDraft("");
  };

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto flex flex-col">
      <MobilePageHeader title="게시글" />

      <main className="flex-1 pb-24">
        {/* Post body */}
        <article className="px-4 py-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <span
              className={cn(
                "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium",
                CATEGORY_STYLE[initialPost.category],
              )}
            >
              {CATEGORY_LABEL[initialPost.category]}
            </span>
            <span className="text-xs text-muted-foreground">
              {initialPost.author}
            </span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs text-muted-foreground">
              {formatRelativeTime(initialPost.createdAt)}
            </span>
          </div>

          <h2 className="text-lg font-semibold text-foreground mb-3">
            {initialPost.title}
          </h2>

          {initialPost.meal && (
            <Card className="rounded-xl border border-border mb-3 bg-muted/30">
              <CardContent className="px-3 py-2.5">
                <p className="text-xs text-muted-foreground mb-0.5">
                  {initialPost.meal.date} ·{" "}
                  {initialPost.meal.mealType === "lunch" ? "중식" : "석식"}
                </p>
                <p className="text-sm text-foreground line-clamp-1">
                  {initialPost.meal.menuPreview}
                </p>
              </CardContent>
            </Card>
          )}

          <p className="text-[15px] leading-relaxed text-foreground whitespace-pre-line">
            {initialPost.body}
          </p>

          <button
            type="button"
            onClick={handleToggleLike}
            className={cn(
              "mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border transition-colors",
              liked
                ? "border-red-200 bg-red-50 text-red-500"
                : "border-border bg-background text-muted-foreground hover:bg-muted",
            )}
          >
            <Heart className={cn("h-4 w-4", liked && "fill-current")} />
            <span className="text-sm font-medium">{likeCount}</span>
          </button>
        </article>

        {/* Comments */}
        <section className="px-4 py-4">
          <h3 className="flex items-center gap-1.5 text-sm font-semibold text-foreground mb-3">
            <MessageCircle className="h-4 w-4" />
            댓글 {comments.length}
          </h3>

          {comments.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              첫 댓글을 남겨보세요
            </p>
          ) : (
            <ul className="space-y-3">
              {comments.map((c) => (
                <li key={c.id} className="flex gap-3">
                  <div className="h-8 w-8 flex-shrink-0 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                    {c.author.slice(0, 1)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-medium text-foreground">
                        {c.author}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {formatRelativeTime(c.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-foreground whitespace-pre-line">
                      {c.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {/* Sticky comment input */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border max-w-[480px] mx-auto">
        <div className="flex items-center gap-2 px-3 py-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmitComment();
              }
            }}
            placeholder="댓글을 입력하세요"
            className="flex-1 h-10 px-4 text-sm bg-muted/50 border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
          />
          <button
            type="button"
            onClick={handleSubmitComment}
            disabled={!draft.trim()}
            className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
            aria-label="댓글 전송"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
