"use client"

import { useState } from "react"
import MoodInput from "@/components/mood-input"
import SongCard from "@/components/song-card"
import MoodSelector from "@/components/mood-selector"
import { songs, type Song } from "@/lib/songs"

export default function Home() {
  const [song, setSong] = useState<Song | null>(null)
  const [loading, setLoading] = useState(false)
  const [currentMood, setCurrentMood] = useState<string | null>(null)
  const [history, setHistory] = useState<string[]>([]) // Store IDs or titles of played songs

  const getRecommendedSong = (mood: string): Song | null => {
    const normalizedMood = mood.toLowerCase().trim()

    // Filter songs that match the mood (partial match or exact match)
    const matchingSongs = songs.filter(s =>
      s.moods.some(m => normalizedMood.includes(m) || m.includes(normalizedMood))
    )

    if (matchingSongs.length === 0) return null

    // Filter out songs that have been played recently
    // We try to find a song that isn't in history
    let validSongs = matchingSongs.filter(s => !history.includes(s.title))

    // If all matching songs have been played, reset history for this mood subset (or just pick random)
    if (validSongs.length === 0) {
      // Optional: clear history if we run out, or just just pick from all matching
      // Let's pick from all matching but try not to pick the *immediate* last one if possible
      validSongs = matchingSongs
    }

    // Pick a random song from validSongs
    const randomIndex = Math.floor(Math.random() * validSongs.length)
    return validSongs[randomIndex]
  }

  const handleMoodSubmit = async (mood: string) => {
    setLoading(true)
    setCurrentMood(mood)

    // Simulate brief "thinking" delay
    await new Promise((resolve) => setTimeout(resolve, 600))

    const recommended = getRecommendedSong(mood)

    if (recommended) {
      setSong(recommended)
      // Add to history
      setHistory(prev => [...prev, recommended.title])
    } else {
      // Fallback if no specific mood found - maybe show a generic "happy" song or error?
      // For now let's just default to a random song from the library
      const randomFallback = songs[Math.floor(Math.random() * songs.length)]
      setSong(randomFallback)
    }

    setLoading(false)
  }

  const handleTryAnother = () => {
    if (currentMood) {
      handleMoodSubmit(currentMood)
    }
  }

  const getBackgroundGradient = () => {
    switch (currentMood) {
      case 'happy': return 'from-yellow-100 to-orange-100 dark:from-yellow-950 dark:to-orange-950'
      case 'sad': return 'from-blue-100 to-slate-200 dark:from-blue-950 dark:to-slate-900'
      case 'energetic': return 'from-orange-100 to-red-100 dark:from-orange-950 dark:to-red-950'
      case 'calm': return 'from-teal-100 to-emerald-100 dark:from-teal-950 dark:to-emerald-950'
      case 'motivated': return 'from-red-100 to-rose-100 dark:from-red-950 dark:to-rose-950'
      case 'romantic': return 'from-pink-100 to-rose-100 dark:from-pink-950 dark:to-rose-950'
      case 'chill': return 'from-purple-100 to-indigo-100 dark:from-purple-950 dark:to-indigo-950'
      case 'angry': return 'from-rose-100 to-red-200 dark:from-rose-950 dark:to-red-950'
      default: return 'from-background to-muted'
    }
  }

  return (
    <main className={`min-h-screen bg-gradient-to-br ${getBackgroundGradient()} flex flex-col items-center justify-center p-4 transition-colors duration-1000`}>
      <div className="w-full max-w-lg space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-4">Mood Tuner</h1>
          <p className="text-muted-foreground text-lg">
            How are you feeling right now?
          </p>
        </div>

        <MoodSelector
          selectedMood={currentMood}
          onSelect={handleMoodSubmit}
          disabled={loading}
        />

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or type it out</span>
          </div>
        </div>

        <MoodInput onSubmit={handleMoodSubmit} loading={loading} />

        {song && (
          <SongCard
            song={song}
            onTryAnother={handleTryAnother}
            isLoading={loading}
          />
        )}
      </div>
    </main>
  )
}
