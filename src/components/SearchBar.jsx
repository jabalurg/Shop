import { useEffect, useState } from 'react'

function SearchBar({ defaultValue, onSearch }) {
  const [value, setValue] = useState(defaultValue)

  useEffect(() => {
    setValue(defaultValue)
  }, [defaultValue])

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
        placeholder="Search by author, title or topic"
      />
      <button className="button button--dark" type="submit">
        Search
      </button>
    </form>
  )
}

export default SearchBar
