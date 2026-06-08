"use client";

import { useState, useEffect } from "react";
import { VoteHeader } from "@/components/vote/vote-header";
import { VoteQuestionCard } from "@/components/vote/vote-question-card";
import { VoteOptionCard } from "@/components/vote/vote-option-card";
import { VotePreview } from "@/components/vote/vote-preview";
import { VoteSuccess } from "@/components/vote/vote-success";
import { Button } from "@/components/ui/button";

interface VoteOption {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  votes: number;
  percentage: number;
}

// Mock data
const mockOptions: VoteOption[] = [
  {
    id: "1",
    name: "돈까스 정식",
    description: "바삭한 수제 돈까스, 밥, 된장국, 샐러드",
    imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=400&fit=crop",
    votes: 42,
    percentage: 35,
  },
  {
    id: "2",
    name: "비빔밥 & 육개장",
    description: "전주식 비빔밥과 시원한 육개장",
    imageUrl: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=400&h=400&fit=crop",
    votes: 38,
    percentage: 32,
  },
  {
    id: "3",
    name: "짜장면 & 탕수육",
    description: "직접 만든 춘장 짜장면, 미니 탕수육",
    imageUrl: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400&h=400&fit=crop",
    votes: 28,
    percentage: 23,
  },
  {
    id: "4",
    name: "치킨 샐러드 볼",
    description: "그릴드 치킨, 퀴노아, 신선 채소, 발사믹",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop",
    votes: 12,
    percentage: 10,
  },
];

type VoteState = "voting" | "submitted" | "closed";

export default function VotePage() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [voteState, setVoteState] = useState<VoteState>("voting");
  const [options, setOptions] = useState<VoteOption[]>(mockOptions);
  const [remainingTime, setRemainingTime] = useState("5시간 32분");

  // Simulate countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      // In real app, calculate actual remaining time
      setRemainingTime((prev) => {
        const match = prev.match(/(\d+)시간 (\d+)분/);
        if (match) {
          let hours = parseInt(match[1]);
          let minutes = parseInt(match[2]);
          if (minutes > 0) {
            minutes--;
          } else if (hours > 0) {
            hours--;
            minutes = 59;
          }
          return `${hours}시간 ${minutes}분`;
        }
        return prev;
      });
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const totalVotes = options.reduce((sum, opt) => sum + opt.votes, 0);

  const handleSelect = (id: string) => {
    if (voteState !== "voting") return;
    setSelectedOption(id);
  };

  const handleSubmit = () => {
    if (!selectedOption) return;

    // Simulate vote submission and update results
    setOptions((prev) =>
      prev.map((opt) => {
        if (opt.id === selectedOption) {
          const newVotes = opt.votes + 1;
          const newTotal = totalVotes + 1;
          return {
            ...opt,
            votes: newVotes,
            percentage: Math.round((newVotes / newTotal) * 100),
          };
        }
        const newTotal = totalVotes + 1;
        return {
          ...opt,
          percentage: Math.round((opt.votes / newTotal) * 100),
        };
      })
    );

    setVoteState("submitted");
  };

  const handleChangeVote = () => {
    setVoteState("voting");
  };

  const results = options.map((opt) => ({
    id: opt.id,
    name: opt.name,
    votes: opt.votes,
    percentage: opt.percentage,
  }));

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto">
      <VoteHeader />

      <main className="p-4 pb-28 space-y-4">
        <VoteQuestionCard
          question="다음 주 화요일 중식, 어떤 게 좋아요?"
          remainingTime={remainingTime}
          isClosed={voteState === "closed"}
        />

        {voteState === "voting" && (
          <>
            <div className="space-y-3">
              {options.map((option) => (
                <VoteOptionCard
                  key={option.id}
                  id={option.id}
                  name={option.name}
                  description={option.description}
                  imageUrl={option.imageUrl}
                  isSelected={selectedOption === option.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>

            {selectedOption && (
              <VotePreview
                results={results}
                totalVotes={totalVotes}
                selectedId={selectedOption}
              />
            )}
          </>
        )}

        {voteState === "submitted" && (
          <VoteSuccess
            results={results}
            totalVotes={totalVotes + 1}
            selectedId={selectedOption || undefined}
            onChangeVote={handleChangeVote}
          />
        )}

        {voteState === "closed" && (
          <VoteSuccess
            results={results}
            totalVotes={totalVotes}
            selectedId={selectedOption || undefined}
            isClosed
          />
        )}
      </main>

      {voteState === "voting" && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border max-w-[480px] mx-auto">
          <Button
            onClick={handleSubmit}
            disabled={!selectedOption}
            className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground disabled:bg-muted disabled:text-muted-foreground"
          >
            투표 제출하기
          </Button>
        </div>
      )}
    </div>
  );
}
