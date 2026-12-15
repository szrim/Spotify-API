import { useState } from "react";
import Tracklist from "./Tracklist";

function Playlist({list, onRemove, onSave}){
  const [input, setInput] = useState('')
  const handleInput = e => setInput(e.target.value)

  return(
    <>
    <input value={input} onChange={e => handleInput(e)}placeholder="Playlist Name"></input>
    <Tracklist list={list} onRemove={onRemove}isRemoval={true}/>
    <button onClick={() => onSave(input)}>Save Playlist</button>
    </>
  )
}

export default Playlist;