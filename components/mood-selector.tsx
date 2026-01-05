"use client"

import { recommendedMoods } from "@/lib/songs"
import { cn } from "@/lib/utils"

interface MoodSelectorProps {
    onSelect: (mood: string) => void
    selectedMood: string | null
    disabled?: boolean
}

export default function MoodSelector({ onSelect, selectedMood, disabled }: MoodSelectorProps) {
    return (
        <div className="flex flex-wrap gap-2 justify-center my-6">
            {recommendedMoods.map((mood) => (
                <button
                    key={mood.id}
                    onClick={() => onSelect(mood.id)}
                    disabled={disabled}
                    className={cn(
                        "px-4 py-2 rounded-full border transition-all duration-200 flex items-center gap-2",
                        "hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100",
                        selectedMood === mood.id
                            ? cn(mood.color, "ring-2 ring-offset-2 ring-offset-background")
                            : "bg-background border-muted hover:border-primary/50 text-muted-foreground"
                    )}
                >
                    <span>{mood.emoji}</span>
                    <span className="font-medium capitalization">{mood.label}</span>
                </button>
            ))}
        </div>
    )
}
