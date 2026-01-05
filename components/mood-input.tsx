"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface MoodInputProps {
  onSubmit: (mood: string) => void
  loading?: boolean
}

export default function MoodInput({ onSubmit, loading = false }: MoodInputProps) {
  const [mood, setMood] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (mood.trim()) {
      onSubmit(mood)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <textarea
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          placeholder="Describe your mood... (e.g., happy, sad, energetic, calm)"
          disabled={loading}
          className="w-full min-h-32 p-4 bg-card text-card-foreground placeholder:text-muted-foreground rounded-lg border-2 border-border focus:border-primary focus:outline-none transition-colors resize-none disabled:opacity-50"
        />
      </div>

      <Button
        type="submit"
        disabled={loading || !mood.trim()}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg font-semibold transition-all disabled:opacity-50"
      >
        {loading ? "Finding your song..." : "Get Recommendation"}
      </Button>
    </form>
  )
}
