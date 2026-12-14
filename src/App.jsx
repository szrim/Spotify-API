import { useState, useEffect } from "react";
import Tracklist from "./Tracklist";
import Playlist from "./Playlist";
import SearchBar from "./SearchBar";

function App(){
  return(
    <>
      <SearchBar />
      <Tracklist />
      <Playlist />
    </>
  )
}
export default App;