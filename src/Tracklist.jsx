import Track from "./Track";
function Tracklist({list, onRemove, onAdd, isRemoval}){
  const result = list.map(item => {
    return isRemoval ? <Track data={item} onRemove={onRemove} isRemoval={true}/> :  <Track data={item} onAdd={onAdd} isRemoval={false}/>
  })

  return (
    <div>
      {result.length > 0 ? result : ''}
    </div>
  )
}

export default Tracklist;