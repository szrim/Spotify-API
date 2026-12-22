import Tracklist from "./Tracklist";
import styles from './styles/Results.module.css';
function Results({list, onAdd, status}){
  const render = () => {
    switch(status){
      case 'loading' : return (
        <div className={styles.loading}>
          <div className={styles.equalizer}>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p>Finding your next favorite track...</p>
        </div>
      )
      break;
      case 'empty' : return (
        <div className={styles.noResults}>
          <div className={styles.noResultsIcon}>
            <span>😕</span>
          </div>
          <h3>No tracks found</h3>
          <p>We couldn't find anything matching your search. Try another song or artist.</p>
        </div>
      )
      break;
      case 'error': return (
        <div className={styles.searchError}>
          <div className={styles.errorIcon}>
            <span>!</span>
          </div>
          <h3>Something went wrong</h3>
          <p>
            We couldn't retrieve your tracks.
            Check your connection and try searching again.
          </p>
        </div>
      )
      break;
      case 'success': return <Tracklist list={list} onAdd={onAdd} isRemoval={false}/>
      break;
      case 'idle': return (
      <div className={styles.discovery}>
        <div className={styles.discoveryIcon}>
          <span>⌕</span>
        </div>
        <h3>Ready to discover?</h3>
        <p>
          Search for an artist, song, or album to find your next favorite track.
        </p>
      </div>
      )
    } 
  }
  return(
    <div className={styles.resultsDiv}>
    <h2>Results</h2>
    {render()}
    </div>
  )
}

export default Results;