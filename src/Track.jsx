import { useState } from 'react';
import styles from './styles/Track.module.css';
function Track({data, onAdd, onRemove, isRemoval}){
  const [isRemoving, setIsRemoving] = useState(false)

  const renderButton = () => {
    return isRemoval? <button className={styles.remove} disabled={isRemoving} onClick={()=> setIsRemoving(true)}>-</button> : <button className={styles.add} onClick={()=> onAdd(data.id)}>+</button>
  }
  return(
    <div key={data.listId} className={`${styles.trackDiv} ${isRemoving ? styles.removing : ''}`} onAnimationEnd={()=> { if(isRemoving){onRemove(data.listId)}}}>
      <div className={styles.info}>
      <h3>{data.name}</h3>
      <p>{data.artist}</p>
      </div>
      {renderButton()}
    </div>
  )
}

export default Track;