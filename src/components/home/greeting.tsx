"use client";

interface GreetingProps {
  userName?: string;
}

export function Greeting({ userName = "김예진" }: GreetingProps) {
  const today = new Date();
  const days = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
  const dayName = days[today.getDay()];
  const formattedDate = `${today.getMonth() + 1}월 ${today.getDate()}일 ${dayName}`;

  return (
    <div className="px-4 py-4">
      <h1 className="text-xl font-semibold text-foreground">
        안녕하세요, {userName}님 👋
      </h1>
      <p className="text-sm text-muted-foreground mt-0.5">
        오늘은 {formattedDate}
      </p>
    </div>
  );
}
