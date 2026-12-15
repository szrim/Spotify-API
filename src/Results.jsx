import Tracklist from "./Tracklist";
function Results({list, onAdd}){
  return(
    <>
    <h2>Results</h2>
    <Tracklist list={list} onAdd={onAdd} isRemoval={false}/>
    </>
  )
}

export default Results;