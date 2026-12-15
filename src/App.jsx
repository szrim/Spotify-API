import { useState, useEffect, useRef } from "react";
import Results from "./Results";
import Playlist from "./Playlist";
import SearchBar from "./SearchBar";
import { createPlaylist, searchTrack } from "./utils/Spotify";
import { getAccessToken, redirect, getAuthCode } from "./utils/spotifyAuth";

function App(){
  const [accessToken, setAccessToken] = useState(null)
  const [tracks, setTracks] = useState([]);
  const [playlist, setPlaylist] = useState([]);
  const hasRun = useRef(false);

  if(accessToken) console.log('Logged in')

  useEffect(()=> {
    if(window.location.pathname === '/callback'){
      const code = getAuthCode();
      if(hasRun.current) return;
      hasRun.current = true;
      getAccessToken(code)
      .then(response => {
        if(response.access_token) setAccessToken(response.access_token)
      })
      .catch(e => {
        console.log(e)
      })
    }
  }, [])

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