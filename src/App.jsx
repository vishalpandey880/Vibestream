import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { fetchSongs } from './api/itunes'
import LibraryStats from './components/LibraryStats'
import Player from './components/Player'
import SearchBar from './components/SearchBar'
import Sidebar from './components/Sidebar'
import SongCard from './components/SongCard'

const LIKED_STORAGE_KEY = 'vibestream-liked-songs'

function getSavedLikedSongs() {
  try {
    const savedLikes = localStorage.getItem(LIKED_STORAGE_KEY)
    return savedLikes ? JSON.parse(savedLikes) : []
  } catch {
    return []
  }
}

function App() {
  const audioRef = useRef(null)
  const [songs, setSongs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [currentSongIndex, setCurrentSongIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [showLikedOnly, setShowLikedOnly] = useState(false)
  const [likedSongIds, setLikedSongIds] = useState(getSavedLikedSongs)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [message, setMessage] = useState('')

  const currentSong = songs[currentSongIndex] || null

  const filteredSongs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    return songs.filter((song) => {
      const matchesSearch =
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query) ||
        song.album.toLowerCase().includes(query) ||
        song.genre.toLowerCase().includes(query)

      const matchesLiked = !showLikedOnly || likedSongIds.includes(song.id)
      return matchesSearch && matchesLiked
    })
  }, [likedSongIds, searchTerm, showLikedOnly, songs])

  useEffect(() => {
    let isMounted = true

    async function loadSongs() {
      try {
        setIsLoading(true)
        setApiError('')
        const apiSongs = await fetchSongs()

        if (!isMounted) return

        if (apiSongs.length === 0) {
          setApiError('No songs were returned by the music API.')
          setSongs([])
          return
        }

        setSongs(apiSongs)
      } catch (error) {
        if (!isMounted) return
        setApiError(error.message || 'Could not load songs from the music API.')
        setSongs([])
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadSongs()

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify(likedSongIds))
  }, [likedSongIds])

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    if (!audioRef.current || !currentSong) return

    if (isPlaying) {
      audioRef.current.play().catch(() => {
        setIsPlaying(false)
        setMessage('This preview could not be played. Try another track.')
      })
    } else {
      audioRef.current.pause()
    }
  }, [currentSong, isPlaying])

  function playSong(songId) {
    const nextIndex = songs.findIndex((song) => song.id === songId)
    if (nextIndex === -1) return

    const selectedSong = songs[nextIndex]
    if (!selectedSong.audio) {
      setMessage('This song does not include an audio preview. Try another track.')
      return
    }

    setCurrentSongIndex(nextIndex)
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(true)
    setMessage('')
  }

  function togglePlay() {
    if (!currentSong?.audio) {
      setMessage('No audio preview is available for this song.')
      return
    }

    setIsPlaying((playing) => !playing)
    setMessage('')
  }

  function playNextSong() {
    if (songs.length === 0) return

    setCurrentSongIndex((index) => (index + 1) % songs.length)
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(true)
    setMessage('')
  }

  function playPreviousSong() {
    if (songs.length === 0) return

    setCurrentSongIndex((index) => (index - 1 + songs.length) % songs.length)
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(true)
    setMessage('')
  }

  function toggleLike(songId) {
    setLikedSongIds((currentLikes) =>
      currentLikes.includes(songId)
        ? currentLikes.filter((id) => id !== songId)
        : [...currentLikes, songId],
    )
  }

  function handleProgressChange(nextTime) {
    if (!audioRef.current) return
    audioRef.current.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  function handleAudioError() {
    setIsPlaying(false)
    setMessage('This preview could not be loaded. Try another track from the API results.')
  }

  return (
    <div className="app-shell">
      <Sidebar likedCount={likedSongIds.length} />

      <main className="main-content">
        <div className="top-row">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <button
            className={`filter-button ${showLikedOnly ? 'active' : ''}`}
            type="button"
            onClick={() => setShowLikedOnly((visible) => !visible)}
          >
            {showLikedOnly ? 'Show all songs' : 'Liked only'}
          </button>
        </div>

        <section className="hero-section" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">Free API previews</p>
            <h1 id="page-title">VibeStream</h1>
            <p className="hero-copy">Music previews loaded from the iTunes Search API and played with HTML audio.</p>
          </div>
        </section>

        <LibraryStats
          totalSongs={songs.length}
          likedCount={likedSongIds.length}
          currentSong={currentSong}
        />

        {isLoading && <div className="message-banner">Loading songs from the music API...</div>}
        {apiError && <div className="message-banner error">{apiError}</div>}
        {message && <div className="message-banner">{message}</div>}

        <section className="song-section" aria-labelledby="songs-title">
          <div className="section-heading">
            <h2 id="songs-title">{showLikedOnly ? 'Liked Songs' : 'Songs'}</h2>
            <span>{filteredSongs.length} shown</span>
          </div>

          {!isLoading && (
            <div className="song-grid">
              {filteredSongs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  isLiked={likedSongIds.includes(song.id)}
                  isCurrent={currentSong?.id === song.id}
                  isPlaying={isPlaying && currentSong?.id === song.id}
                  onPlay={playSong}
                  onToggleLike={toggleLike}
                />
              ))}
            </div>
          )}

          {!isLoading && filteredSongs.length === 0 && (
            <p className="empty-state">No songs match your current search or filter.</p>
          )}
        </section>
      </main>

      <Player
        audioRef={audioRef}
        currentSong={currentSong}
        currentTime={currentTime}
        duration={duration}
        isPlaying={isPlaying}
        volume={volume}
        onPlayPause={togglePlay}
        onNext={playNextSong}
        onPrevious={playPreviousSong}
        onProgressChange={handleProgressChange}
        onTimeUpdate={setCurrentTime}
        onDurationChange={setDuration}
        onVolumeChange={setVolume}
        onEnded={playNextSong}
        onAudioError={handleAudioError}
      />
    </div>
  )
}

export default App
