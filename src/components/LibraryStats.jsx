function LibraryStats({ totalSongs, likedCount, currentSong }) {
  return (
    <section className="stats-grid" aria-label="Library statistics">
      <div className="stat-card">
        <p className="stat-label">Total songs</p>
        <p className="stat-value">{totalSongs}</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">Liked songs</p>
        <p className="stat-value">{likedCount}</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">Now playing</p>
        <p className="stat-value">{currentSong?.title || 'Nothing yet'}</p>
      </div>
    </section>
  )
}

export default LibraryStats
