import { useState } from "react";
function SearchBar({onSearch}){
  const [input, setInput] = useState('')
  return (
    <>
    <input value={input} onChange={e => {setInput(e.target.value)}} placeholder="Search Song"></input>
    <button onClick={() => onSearch(input)}>Search</button>
    </>
  )
}

export default SearchBar;