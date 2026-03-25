export const API_URL = 'https://openlibrary.org/search.json'

export const formatAuthors = (authors) => {
  if (!authors || authors.length === 0) return 'Автор не указан'
  return authors.join(', ')
}

export const normalizeBook = (item) => {
  return {
    id: item.key,
    title: item.title || 'Без названия',
    authors: item.author_name || [],
    description: 'Описание доступно на странице книги.',
    thumbnail: item.cover_i ? `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg` : '',
    publishedDate: item.first_publish_year ? String(item.first_publish_year) : '—',
    price: '—',
    infoLink: item.key ? `https://openlibrary.org${item.key}` : '#',
  }
}
