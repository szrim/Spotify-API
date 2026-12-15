import { useState } from "react";

function SearchBar({onSearch, term, setTerm}){
  
  const handleClick = () => {
    onSearch(term);
    setTerm('')
  }

  return (
    <>
    <input value={term} onChange={e => {setTerm(e.target.value)}} placeholder="Search by Song or Artist"></input>
    <button onClick={handleClick}>Search</button>
    </>
  )
}

export default SearchBar;