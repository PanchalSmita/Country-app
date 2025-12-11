import React from 'react'
import './SearchBar.css';

const SearchBar = ({setSearchTerm}) => {
  return (
    <div className='search-bar'>
        <input type="text" placeholder="search for a country..."
        onChange={(e) => setSearchTerm(e.target.value)}/>
    </div>
  )
}

export default SearchBar;