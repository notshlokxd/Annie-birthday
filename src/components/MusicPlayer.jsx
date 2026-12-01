import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react'

/**
 * Minimal luxury floating music player.
 * Never autoplays before user interaction; controlled via parent audio state.
 */
export default function MusicPlayer({
  isPlaying,
  volume,
  muted,
  onTogglePlay,
  onVolumeChange,
  onToggleMute,
}) {
  const effectiveVolume = muted ? 0 : volume

  return (
    <aside
      aria-label="Music player"
      className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
    >
      <div className="glass-dark flex items-center gap-3 rounded-full px-3.5 py-2 shadow-luxury transition-all duration-300 hover:border-[#D6B77B]/45 sm:px-4 sm:py-2.5">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D6B77B] text-[#111111] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EBDD]"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
          )}
        </button>

        {/* Animated visualizer bars */}
        <div className="flex items-center gap-2">
          <div className="flex h-4 items-end gap-[3px]" aria-hidden="true">
            {[0.65, 1, 0.5, 0.85, 0.6].map((h, idx) => (
              <span
                key={idx}
                className="w-[2.5px] rounded-full bg-[#D6B77B] transition-all duration-300"
                style={{
                  height: isPlaying && !muted ? `${Math.round(h * 14) + 2}px` : '4px',
                  animation:
                    isPlaying && !muted
                      ? `musicBar ${0.65 + idx * 0.14}s ease-in-out infinite alternate`
                      : 'none',
                }}
              />
            ))}
          </div>
          <div className="hidden pr-1 sm:block">
            <p className="flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#D6B77B]">
              <Music className="h-2.5 w-2.5" />
              <span>Annie&apos;s Theme</span>
            </p>
          </div>
        </div>

        {/* Mute / Unmute */}
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#D9CBB8] transition-colors hover:bg-white/10 hover:text-[#D6B77B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B]"
        >
          {muted || volume === 0 ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>

        {/* Volume Slider */}
        <label className="hidden items-center sm:flex" aria-label="Music volume">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={effectiveVolume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Volume slider"
            className="h-1 w-16 cursor-pointer appearance-none rounded-full bg-[#D6B77B]/25 accent-[#D6B77B]"
          />
        </label>
      </div>

      <style>{`
        @keyframes musicBar {
          0% { transform: scaleY(0.35); opacity: 0.6; }
          100% { transform: scaleY(1.1); opacity: 1; }
        }
      `}</style>
    </aside>
  )
}
