import { useState } from "react";

function SearchBar({onSearch}){

  const [input, setInput] = useState('')
  
  const handleClick = () => {
    onSearch(input);
    setInput('')
  }

  return (
    <>
    <input value={input} onChange={e => {setInput(e.target.value)}} placeholder="Search by Song or Artist"></input>
    <button onClick={handleClick}>Search</button>
    </>
  )
}

export default SearchBar;