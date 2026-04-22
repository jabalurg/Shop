export const API_URL = 'https://openlibrary.org/search.json'

export const formatAuthors = (authors) => {
  if (!authors || authors.length === 0) return 'Author not specified'
  return authors.join(', ')
}

const buildPriceLabel = (year) => {
  const basePrice = year ? 12 + (Number(year) % 17) : 19
  return `$${basePrice}`
}

export const normalizeBook = (item) => ({
  id: item.key,
  title: item.title || 'Untitled',
  authors: item.author_name || [],
  description: item.first_sentence?.[0] || 'Preview this title on Open Library for more details.',
  thumbnail: item.cover_i ? `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg` : '',
  publishedDate: item.first_publish_year ? String(item.first_publish_year) : 'Unknown year',
  price: buildPriceLabel(item.first_publish_year),
  infoLink: item.key ? `https://openlibrary.org${item.key}` : '#',
})

export async function fetchBooks(searchTerm) {
  const params = new URLSearchParams({
    q: searchTerm,
    limit: '24',
  })
  const response = await fetch(`${API_URL}?${params.toString()}`)

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }

  const data = await response.json()
  return (data.docs || []).map(normalizeBook)
}
