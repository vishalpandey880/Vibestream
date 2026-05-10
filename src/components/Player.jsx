const fallbackCover = '/covers/default-cover.svg'

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

function Player({
  audioRef,
  currentSong,
  currentTime,
  duration,
  isPlaying,
  volume,
  onPlayPause,
  onNext,
  onPrevious,
  onProgressChange,
  onTimeUpdate,
  onDurationChange,
  onVolumeChange,
  onEnded,
  onAudioError,
}) {
  const displaySong = currentSong || {
    title: 'No song selected',
    artist: 'Load a preview to begin',
    cover: fallbackCover,
    audio: '',
  }

  return (
    <footer className="player">
      <div className="player-song">
        <img
          className="player-cover"
          src={displaySong.cover}
          alt={`${displaySong.title} cover`}
          onError={(event) => {
            event.currentTarget.src = fallbackCover
          }}
        />
        <div>
          <p className="player-title">{displaySong.title}</p>
          <p className="player-artist">{displaySong.artist}</p>
        </div>
      </div>

      <div className="player-controls">
        <div className="button-row">
          <button className="icon-button" type="button" onClick={onPrevious} aria-label="Previous song">
            ◀
          </button>
          <button className="icon-button primary" type="button" onClick={onPlayPause}>
            {isPlaying ? 'II' : '▶'}
          </button>
          <button className="icon-button" type="button" onClick={onNext} aria-label="Next song">
            ▶
          </button>
        </div>

        <div className="progress-row">
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={(event) => onProgressChange(Number(event.target.value))}
            aria-label="Song progress"
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <label className="volume-control">
        <span>Volume</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => onVolumeChange(Number(event.target.value))}
        />
      </label>

      <audio
        ref={audioRef}
        className="audio-element"
        src={displaySong.audio}
        onTimeUpdate={(event) => onTimeUpdate(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => onDurationChange(event.currentTarget.duration)}
        onEnded={onEnded}
        onError={onAudioError}
      />
    </footer>
  )
}

export default Player
