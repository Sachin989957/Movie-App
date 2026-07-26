import React from 'react'

const Search = ({seachItem,setSearchItem}) => {
  return (
    <div className='search '>
    <div>
        <img src="./public/search.svg" alt="search" />
        <input type="text" 
        placeholder='Search Through 1000 of movies'
        onChange={(e) => setSearchItem(e.target.value)}
         />
    </div>
    </div>
  )
}

export default Search
