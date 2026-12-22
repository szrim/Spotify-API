import Track from "./Track";
import styles from './styles/Tracklist.module.css';
function Tracklist({list, onRemove, onAdd, isRemoval}){
  const result = list.map(item => {
    return isRemoval ? <Track key={item.listId}data={item} onRemove={onRemove} isRemoval={true}/> :  <Track key={item.listId} data={item} onAdd={onAdd} isRemoval={false}/>
  })

  return (
    <div className={styles.tracklistDiv}>
      {result}
    </div>
  )
}

export default Tracklist;