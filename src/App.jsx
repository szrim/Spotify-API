import { useState, useEffect } from "react";
import Results from "./Results";
import Playlist from "./Playlist";
import SearchBar from "./SearchBar";
import { createPlaylist, searchTrack } from "./utils/Spotify";
import { getAccessToken, redirect } from "./utils/spotifyAuth";
import mockData from "./utils/mockData";

function App(){
  const [accessToken, setAccessToken] = useState(null)
  useEffect(() => {
  if (window.location.pathname === '/callback') {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');

    if (code) {
      getAccessToken(code)
        .then(data => {
          setAccessToken(data.access_token);
        })
        .catch(error => {
          console.error(error);
        });
    }
  }
}, []);
  const [tracks, setTracks] = useState(mockData);
  const [playlist, setPlaylist] = useState([]);

  const handleSearch = async query => {
    const result = await searchTrack(query, accessToken)
    .then(res => setTracks(res))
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
    <button onClick={redirect}>
    Login with Spotify
    </button>
      <SearchBar onSearch={handleSearch}/>
      <Results list={tracks} onAdd={handleAdd}/>
      <Playlist list={playlist} onRemove={handleRemove} onSave={name=> createPlaylist(name, playlist, accessToken)}/>
    </>
  )
}
export default App;