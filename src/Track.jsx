function Track({data, onAdd, onRemove, isRemoval}){
  const renderButton = () =>{
    return isRemoval? <button onClick={()=> onRemove(data.id)}>-</button> : <button onClick={()=> onAdd(data.id)}>+</button>
  }
  return(
    <div key={data.id}>
      <h3>{data.name}</h3>
      <p>{data.artist}</p>
      {renderButton()}
    </div>
  )
}

export default Track;