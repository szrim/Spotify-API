import { useState, useEffect } from "react";
import Results from "./Results";
import Playlist from "./Playlist";
import SearchBar from "./SearchBar";
import { createPlaylist, getAccessToken, searchTrack } from "./utils/Spotify";
import mockData from "./utils/mockData";

function App(){
  const [tracks, setTracks] = useState(mockData);
  const [playlist, setPlaylist] = useState([]);

  const handleSearch = async query => {
    const result = await searchTrack(query)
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
      <SearchBar onSearch={handleSearch}/>
      <Results list={tracks} onAdd={handleAdd}/>
      <Playlist list={playlist} onRemove={handleRemove} onSave={()=> createPlaylist(playlist)}/>
    </>
  )
}
export default App;