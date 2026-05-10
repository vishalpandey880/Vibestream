const fallbackCover = '/covers/default-cover.svg'

function SongCard({ song, isLiked, isCurrent, isPlaying, onPlay, onToggleLike }) {
  return (
    <article className={`song-card ${isCurrent ? 'current' : ''}`}>
      <div className="cover-wrap">
        <img
          src={song.cover}
          alt={`${song.title} cover`}
          onError={(event) => {
            event.currentTarget.src = fallbackCover
          }}
        />
        <button className="play-card-button" type="button" onClick={() => onPlay(song.id)}>
          {isPlaying ? 'II' : '▶'}
        </button>
      </div>

      <div className="song-info">
        <div className="song-title-row">
          <div>
            <h3 className="song-title">{song.title}</h3>
            <p className="artist-name">{song.artist}</p>
            <p className="album-name">{song.album}</p>
          </div>
          <button
            className={`like-button ${isLiked ? 'liked' : ''}`}
            type="button"
            aria-label={isLiked ? `Unlike ${song.title}` : `Like ${song.title}`}
            onClick={() => onToggleLike(song.id)}
          >
            ♥
          </button>
        </div>

        <span className="genre-badge">{song.genre}</span>
      </div>
    </article>
  )
}

export default SongCard
