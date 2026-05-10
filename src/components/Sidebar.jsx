function Sidebar({ likedCount }) {
  return (
    <aside className="sidebar">
      <div className="logo">VibeStream</div>

      <nav className="nav-list" aria-label="Main navigation">
        <button className="nav-item active" type="button">
          <span>Home</span>
        </button>
        <button className="nav-item" type="button">
          <span>Search</span>
        </button>
        <button className="nav-item" type="button">
          <span>Liked Songs</span>
          <span className="count-pill">{likedCount}</span>
        </button>
        <button className="nav-item" type="button">
          <span>My Playlist</span>
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar
