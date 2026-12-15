import Track from "./Track";
function Tracklist({list, onRemove, onAdd, isRemoval}){
  const result = list.map(item => {
    return isRemoval ? <Track key={item.id}data={item} onRemove={onRemove} isRemoval={true}/> :  <Track key={item.id} data={item} onAdd={onAdd} isRemoval={false}/>
  })

  return (
    <div>
      {result.length > 0 ? result : ''}
    </div>
  )
}

export default Tracklist;