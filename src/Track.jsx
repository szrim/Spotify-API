import styles from './styles/Track.module.css';
function Track({data, onAdd, onRemove, isRemoval}){
  const renderButton = () =>{
    return isRemoval? <button className={styles.remove}onClick={()=> onRemove(data.listId)}>-</button> : <button className={styles.add} onClick={()=> onAdd(data.id)}>+</button>
  }
  return(
    <div key={data.listId} className={styles.trackDiv}>
      <div className={styles.info}>
      <h3>{data.name}</h3>
      <p>{data.artist}</p>
      </div>
      {renderButton()}
    </div>
  )
}

export default Track;