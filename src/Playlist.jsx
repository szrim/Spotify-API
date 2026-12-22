import { useState } from "react";
import Tracklist from "./Tracklist";
import styles from './styles/Playlist.module.css';

function Playlist({list, onRemove, onSave, status}){
  const [input, setInput] = useState('')
  const handleInput = e => setInput(e.target.value)
  const click = () => {
    onSave(input)
    setInput('')
  }

  const render = () => {
    switch(status){
      case 'loading': return(
        <div className={styles.playlistLoading}>
          <div className={styles.spinner}></div>
          <h3>Saving your playlist...</h3>
          <p>Hang tight. We're sending your tracks to Spotify.</p>
        </div>
      )
      break;
      case 'empty':
      case 'success': return (
        <div className={styles.playlist}>
          <input value={input} onChange={e => handleInput(e)} placeholder="Name your playlist"/>
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <span>♫</span>
            </div>
            <h3>Your playlist is waiting</h3>
            <p>Search for tracks and add them here to start building your playlist.</p>
          </div>
        </div>
        )
       break;
       default: return ( 
        <div className={styles.playlist}>
          <input value={input} onChange={e => handleInput(e)}placeholder="Name your playlist"></input>
          <Tracklist list={list} onRemove={onRemove}isRemoval={true}/>
          <button className={styles.button} onClick={click}>Save Playlist</button>
        </div>)
    }
  }

  return(
      render()
  )
}

export default Playlist;