"use client";

interface MealToggleProps {
  selected: "lunch" | "dinner";
  onSelect: (meal: "lunch" | "dinner") => void;
}

export function MealToggle({ selected, onSelect }: MealToggleProps) {
  return (
    <div className="flex items-center justify-center px-4 py-3">
      <div className="flex items-center gap-1 rounded-full bg-muted p-1">
        <button
          onClick={() => onSelect("lunch")}
          className={`px-6 py-2 text-sm font-medium rounded-full transition-colors ${
            selected === "lunch"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          중식
        </button>
        <button
          onClick={() => onSelect("dinner")}
          className={`px-6 py-2 text-sm font-medium rounded-full transition-colors ${
            selected === "dinner"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          석식
        </button>
      </div>
    </div>
  );
}
