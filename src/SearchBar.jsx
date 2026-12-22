import { useState } from "react";
import styles from './styles/SearchBar.module.css';

function SearchBar({onSearch}){

  const [input, setInput] = useState('')
  
  const handleSearch = val => {
    setInput(val)
    onSearch(val);
  }

  return (
    <div className={styles.searchDiv}>
    <input type='search' value={input} onChange={e => {handleSearch(e.target.value)}} placeholder="Search by Song or Artist"></input>
    </div>
  )
}

export default SearchBar;