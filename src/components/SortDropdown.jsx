import React from 'react'

const SortDropdown = ({ sortOrder, onSortChange }) => {
  return <select value={sortOrder} onChange={onSortChange}>
    <option value="ascending">Ascending</option>
    <option value="descending">Descending</option>
  </select>
}

export default SortDropdown;