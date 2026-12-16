import { useState, useEffect, useRef } from "react";
import Results from "./Results";
import Playlist from "./Playlist";
import SearchBar from "./SearchBar";
import { createPlaylist, searchTrack } from "./utils/Spotify";
import { getAccessToken, redirect, getAuthCode, getRefreshToken } from "./utils/spotifyAuth";

function App(){
  const [accessToken, setAccessToken] = useState(null)
  const [refreshToken, setRefreshToken] = useState(null)
  const [expiresAt, setExpiresAt] = useState(null)
  const [tracks, setTracks] = useState([]);
  const [playlist, setPlaylist] = useState([]);
  const [searchTerm, setSearchTerm] = useState('')
  const [status, setStatus] = useState('idle')
  const hasRun = useRef(false);

  
  useEffect(()=> {
    if(accessToken) console.log('Logged in')
    const savedTerm = sessionStorage.getItem('searchTerm') || '';
    setSearchTerm(savedTerm)
    if(window.location.pathname === '/callback'){
      const code = getAuthCode();
      if(hasRun.current) return;
      hasRun.current = true;
      getAccessToken(code)
      .then(response => {
        if(response.access_token){
          setAccessToken(response.access_token)
          setRefreshToken(response.refresh_token)
          setExpiresAt(Date.now() + response.expires_in * 1000)
        } 
        handleSearch(savedTerm, response.access_token)
        window.history.replaceState({}, document.title, '/');
      })
      .catch(e => {
        console.log(e)
      })
    }
  }, [])

  useEffect(()=>{
    if(!refreshToken || !expiresAt) return;
    const delay = (expiresAt - 60000) - Date.now()
    const timer = setTimeout(() => {
      getRefreshToken(refreshToken).then(res => {
        if(res.refresh_token){
          setRefreshToken(res.refresh_token)
        }
        setAccessToken(res.access_token)
        setExpiresAt(Date.now() + res.expires_in * 1000)
      }).catch(e => { throw new Error(e)})

    }, delay)

    return () => {
      clearTimeout(timer)
    }

  }, [expiresAt, refreshToken])

  const handleSearch = async (query, token = accessToken) => {
    if(!query.trim()) return;
    sessionStorage.setItem('searchTerm', query);
    if(!token) return redirect();
    sessionStorage.removeItem('searchTerm');
    setStatus('loading')
    const result = await searchTrack(query, token)
    const filteredResults = result.filter(track => !playlist.some(playlistTrack => playlistTrack.id === track.id));
    if(!result) return setStatus('error')
    if(filteredResults.length < 1) return setStatus('empty');
    setStatus('success')
    setTracks(filteredResults);
    return;
  }

  const handleAdd = id => {
    const trackToAdd = tracks.find(item => item.id === id);
    setPlaylist(prev => [
      ...prev,
      trackToAdd
    ])
  }

  const handleRemove = id => {
    setPlaylist(prev => prev.filter(item => item.id !== id))
  }

  const handlePlaylistCreation = name => {
    if(name.trim() && playlist.length > 0){
      createPlaylist(name, playlist, accessToken).then(res => {
        if(res) setPlaylist([]);
      })
    }
  }

  return(
    <>
      <SearchBar onSearch={handleSearch}/>
      <Results list={tracks} onAdd={handleAdd} status={status}/>
      <Playlist list={playlist} onRemove={handleRemove} onSave={name=> handlePlaylistCreation(name)}/>
    </>
  )
}
export default App;