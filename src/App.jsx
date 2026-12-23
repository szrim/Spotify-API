import { useState, useEffect, useRef } from "react";
import Results from "./Results";
import Playlist from "./Playlist";
import SearchBar from "./SearchBar";
import { createPlaylist, searchTrack } from "./utils/Spotify";
import { getAccessToken, redirect, getAuthCode, getRefreshToken } from "./utils/spotifyAuth";
import styles from './styles/App.module.css'

function App(){
  const [accessToken, setAccessToken] = useState(null)
  const [refreshToken, setRefreshToken] = useState(null)
  const [expiresAt, setExpiresAt] = useState(null)
  const [tracks, setTracks] = useState([]);
  const [playlist, setPlaylist] = useState([]);
  const [status, setStatus] = useState('idle')
  const [playlistStat, setPlaylistStat] = useState('empty')
  const hasRun = useRef(false);
  const controllerRef = useRef(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(()=>{
    if(refreshToken) return;
    if(!sessionStorage.getItem('refresh_token')) return;
    getRefreshToken(sessionStorage.getItem('refresh_token')).then(res => {
      if(res.access_token){
        setAccessToken(res.access_token)
        setExpiresAt(Date.now() + res.expires_in * 1000)
        if(res.refresh_token){
          setRefreshToken(res.refresh_token)
          return
        }
        return;
      }
    }).catch(e => {throw new Error(err)})
  }, [])

  useEffect(()=>{
    if(!refreshToken) return;
    sessionStorage.setItem('refresh_token', refreshToken)
    sessionStorage.setItem('expires_at', expiresAt)
  }, [refreshToken, accessToken, expiresAt])

  useEffect(() => {
    if(playlistStat !== 'success' && playlistStat !== 'error' && playlistStat !== 'emptyName') return;
    const timer = setTimeout(() => {
      setPlaylistStat(playlistStat==='success' ? 'empty' : 'idle')
    }, 2000);
    return () => clearTimeout(timer)
  }, [playlistStat])
  
  useEffect(()=> {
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
          sessionStorage.removeItem('code_verifier');
        } 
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
    controllerRef.current?.abort()
    if(!query.trim()) return setStatus('idle');
    if(!token) return redirect();

    const controller = new AbortController()
    controllerRef.current = controller;
    try{
      setStatus('loading')
      const result = await searchTrack(query, token, controller.signal)
      if(controllerRef.current !== controller) return
      if(!result) return setStatus('error')
      const filteredResults = result.filter(track => !playlist.some(playlistTrack => playlistTrack.id === track.id));
      
      if(filteredResults.length < 1) return setStatus('empty');
      setStatus('success')
      setTracks(filteredResults);
      return;
    } catch(e){
      if(controllerRef.current !== controller) return
      if(e.name === 'AbortError') return;
      return setStatus('error')
    } 
  }

  const handleAdd = id => {
    const trackToAdd = tracks.find(item => item.id === id);
    setPlaylistStat('idle')
    setPlaylist(prev => [
      ...prev,
      {
        ...trackToAdd,
        listId: crypto.randomUUID()
      }
    ])
  }

  const handleRemove = id => {
    setPlaylist(prev => {
      const newArr = prev.filter(item => item.listId !== id)
      if(newArr.length < 1) setPlaylistStat('empty')
      return newArr;
    })
  }

  const handlePlaylistCreation = name => {
    if(name.trim() && playlist.length > 0){
      setPlaylistStat('loading')
      createPlaylist(name, playlist, accessToken).then(res => {
        if(res){
          setPlaylist([])
          return setPlaylistStat('success')
        }
        return setPlaylistStat('error')
      }).catch(e => {
        return setPlaylistStat('error')
      })
    } else if(!name.trim() && playlist.length > 0) return setPlaylistStat('emptyName')
  }

  const handleLogout = () => {
    setLoggingOut(true)
    setTimeout(() => {
      sessionStorage.clear();
      window.location.reload()
      return;
    }, 500);
  }

  return(
    <>
    <header className={styles.header}>
      <h1>Jammming</h1>
      <h3>Discover tracks, and build your next playlist.</h3>
      <p className={styles.credit}>A Spotify API Project by <a href="https://szrim.github.io" target="_blank">SZRim</a></p>
    </header>
    {(playlistStat === 'success' || playlistStat === 'error' || playlistStat === 'emptyName') && (
      <div className={`${styles.toast} ${
        playlistStat === 'error' ? styles.errorToast : playlistStat === 'emptyName' ? styles.emptyToast : ''}`}>
        <span>{playlistStat === 'success' ? '✓' : playlistStat==='error' ? '!' : '⚠'}</span>
        {playlistStat === 'success'
          ? 'Playlist created successfully!'
          : playlistStat==='error'? "Couldn't create playlist. Please try again." :'Playlist name required — Give your playlist a name before saving.'}
      </div>
    )}
    <div className={styles.app}>
      <SearchBar onSearch={handleSearch}/>
      <Results list={tracks} onAdd={handleAdd} status={status}/>
      <Playlist list={playlist} onRemove={handleRemove} onSave={name=> handlePlaylistCreation(name)} status={playlistStat}/>
    {accessToken && <div className={`${styles.logout} ${loggingOut ? styles.loggingOut : ''}`}><button disabled={loggingOut}onClick={handleLogout}>Logout</button></div>}
    </div>
    <div className={styles.spotifyImg}>
      <a href='https://developer.spotify.com/' target="_blank"> <img src='./images/spotify.png'></img></a>
    </div>
    </>
  )
}
export default App;