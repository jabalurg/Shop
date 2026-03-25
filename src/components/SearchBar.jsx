import { useState } from 'react'

function SearchBar({ defaultValue, onSearch }) {
  const [value, setValue] = useState(defaultValue)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!value.trim()) return
    onSearch(value.trim())
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        className="search__input"
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Поиск по автору, названию, теме"
      />
      <button className="search__button" type="submit">
        Найти
      </button>
    </form>
  )
}

export default SearchBar
