import Tracklist from "./Tracklist";
function Results({list, onAdd, status}){
  const render = () => {
    switch(status){
      case 'loading' : return <p>Searching...</p>
      break;
      case 'empty' : return <p>No Results Found</p>
      break;
      case 'error': return <p>Error Retrieving Songs</p>
      break;
      case 'success': return <Tracklist list={list} onAdd={onAdd} isRemoval={false}/>
      break;
      case 'idle': return ''
    } 
  }
  return(
    <>
    <h2>Results</h2>
    {render()}
    </>
  )
}

export default Results;