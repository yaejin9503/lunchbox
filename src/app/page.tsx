import { TopBar } from "@/components/home/top-bar";
import { Greeting } from "@/components/home/greeting";
import { MealCard } from "@/components/home/meal-card";
import { VoteCard } from "@/components/home/vote-card";
import { RatingCard } from "@/components/home/rating-card";
import { PostsSection } from "@/components/home/posts-section";
import { BottomTabs } from "@/components/home/bottom-tabs";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto relative">
      <TopBar unreadCount={3} userName="김예진" />
      
      <main className="pb-20">
        <Greeting userName="김예진" />
        
        <div className="px-4 space-y-4">
          <MealCard />
          <VoteCard />
          <RatingCard />
        </div>
        
        <PostsSection />
      </main>
      
      <BottomTabs />
    </div>
  );
}
