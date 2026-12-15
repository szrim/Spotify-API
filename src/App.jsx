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
  const hasRun = useRef(false);

  
  useEffect(()=> {
    if(accessToken) console.log('Logged in')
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
      })

    }, delay).catch(e =>{
      throw new Error(e)
    })

    return () => {
      clearTimeout(timer)
    }

  }, [expiresAt, refreshToken])

  const handleSearch = async query => {
    if(!accessToken) return redirect();
    const result = await searchTrack(query, accessToken)
    setTracks(result);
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

  return(
    <>
      <SearchBar onSearch={handleSearch}/>
      <Results list={tracks} onAdd={handleAdd}/>
      <Playlist list={playlist} onRemove={handleRemove} onSave={name=> createPlaylist(name, playlist, accessToken)}/>
    </>
  )
}
export default App;