import { Music, ExternalLink, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Song {
  title: string
  artist: string
  listenLink: string
}

interface SongCardProps {
  song: Song
  onTryAnother?: () => void
  isLoading?: boolean
}

export default function SongCard({ song, onTryAnother, isLoading = false }: SongCardProps) {
  return (
    <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-card border-2 border-accent rounded-lg p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="bg-accent rounded-lg p-3 flex-shrink-0">
            <Music className="w-6 h-6 text-accent-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-muted-foreground mb-1">Recommended for you</p>
            <h2 className="text-xl font-bold text-card-foreground break-words">{song.title}</h2>
            <p className="text-muted-foreground mt-1">{song.artist}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <a
            href={song.listenLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground py-2 px-4 rounded-lg font-medium transition-colors"
          >
            Listen on Spotify
            <ExternalLink className="w-4 h-4" />
          </a>

          {onTryAnother && (
            <Button
              onClick={onTryAnother}
              disabled={isLoading}
              variant="outline"
              className="flex-1 gap-2 border-primary/20 hover:bg-primary/5 hover:text-primary"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
              {isLoading ? "Finding..." : "Try another"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
