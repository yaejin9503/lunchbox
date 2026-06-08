"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Pencil } from "lucide-react";
import { mockPosts, type PostCategory } from "@/lib/mock-board";
import { PostListItem } from "@/components/board/post-list-item";
import { BottomTabs } from "@/components/home/bottom-tabs";
import { EmptyState } from "@/components/shared/empty-state";
import { MobilePageHeader } from "@/components/shared/mobile-page-header";
import { TabBar } from "@/components/shared/tab-bar";

type FilterKey = "all" | PostCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "meal-review", label: "식단 후기" },
  { key: "notice", label: "공지" },
];

export default function BoardPage() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const posts = useMemo(() => {
    if (filter === "all") return mockPosts;
    return mockPosts.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto pb-20">
      <MobilePageHeader title="게시판" showBack={false}>
        <div className="px-4 pb-3 overflow-x-auto">
          <TabBar tabs={FILTERS} value={filter} onChange={setFilter} />
        </div>
      </MobilePageHeader>

      <main>
        {posts.length === 0 ? (
          <EmptyState emoji="📝" title="해당 카테고리의 글이 없어요" />
        ) : (
          <ul className="divide-y divide-border">
            {posts.map((post) => (
              <li key={post.id}>
                <PostListItem post={post} />
              </li>
            ))}
          </ul>
        )}
      </main>

      {/* Floating write button */}
      <div className="fixed bottom-24 left-0 right-0 z-20 pointer-events-none">
        <div className="relative max-w-[480px] mx-auto">
          <Link
            href="/board/write"
            className="pointer-events-auto absolute right-4 h-14 px-5 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90 active:scale-95 transition-all font-semibold"
            aria-label="글쓰기"
          >
            <Pencil className="h-5 w-5" />
            글쓰기
          </Link>
        </div>
      </div>

      <BottomTabs />
    </div>
  );
}
