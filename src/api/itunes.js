const ITUNES_SEARCH_URL = 'https://itunes.apple.com/search?term=lofi&media=music&limit=25'
const FALLBACK_COVER = '/covers/default-cover.svg'

function mapItunesTrack(track) {
  return {
    id: track.trackId,
    title: track.trackName || 'Untitled track',
    artist: track.artistName || 'Unknown artist',
    album: track.collectionName || 'Unknown album',
    cover: track.artworkUrl100 || FALLBACK_COVER,
    audio: track.previewUrl,
    genre: track.primaryGenreName || 'Music',
    duration: track.trackTimeMillis || 0,
  }
}

export async function fetchSongs() {
  const response = await fetch(ITUNES_SEARCH_URL)

  if (!response.ok) {
    throw new Error('Could not load preview songs from iTunes. Please try again later.')
  }

  const data = await response.json()

  return (data.results || []).filter((track) => track.previewUrl).map(mapItunesTrack)
}
