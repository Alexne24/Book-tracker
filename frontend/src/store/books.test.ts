import {
  addBook,
  getBook,
  removeBook,
  resetBooksForTests,
  setRating,
  updateBook,
  useBooks
} from './books'

beforeEach(() => {
  resetBooksForTests()
})

describe('books store', () => {
  it('adds a book', () => {
    const res = addBook({ title: '1984', author: 'Оруэлл', status: 'want', genre: 'classic' })

    expect(res.ok).toBe(true)

    if (res.ok) {
      expect(getBook(res.book.id)?.title).toBe('1984')
      expect(getBook(res.book.id)?.genre).toBe('classic')
    }
  })

  it('rejects duplicate (case-insensitive)', () => {
    addBook({ title: '1984', author: 'Оруэлл', status: 'want', genre: 'classic' })
    const res = addBook({ title: '  1984 ', author: 'ОРУЭЛЛ', status: 'done', genre: 'classic' })

    expect(res.ok).toBe(false)
  })

  it('returns undefined for unknown id', () => {
    expect(getBook('nope')).toBeUndefined()
  })

  it('persists to localStorage', () => {
    addBook({ title: 'X', author: 'Y', status: 'reading', genre: 'other' })

    expect(localStorage.getItem('book-tracker:books')).toContain('X')
  })

  it('sets and clamps rating', () => {
    const res = addBook({ title: 'X', author: 'Y', status: 'done', genre: 'other' })

    if (!res.ok) throw new Error('add failed')

    setRating(res.book.id, 4)
    expect(getBook(res.book.id)?.rating).toBe(4)

    setRating(res.book.id, 99)
    expect(getBook(res.book.id)?.rating).toBe(5)

    setRating(res.book.id, -3)
    expect(getBook(res.book.id)?.rating).toBe(0)
  })

  it('removes a book', () => {
    const res = addBook({ title: 'X', author: 'Y', status: 'want', genre: 'other' })

    if (!res.ok) throw new Error('add failed')

    removeBook(res.book.id)
    expect(getBook(res.book.id)).toBeUndefined()
  })

  it('updates title, author, status and genre', () => {
    const res = addBook({ title: 'X', author: 'Y', status: 'want', genre: 'other' })

    if (!res.ok) throw new Error('add failed')

    updateBook(res.book.id, { title: 'Z', author: 'W', status: 'done', genre: 'fantasy' })

    const updated = getBook(res.book.id)

    expect(updated?.title).toBe('Z')
    expect(updated?.author).toBe('W')
    expect(updated?.status).toBe('done')
    expect(updated?.genre).toBe('fantasy')
  })

  it('clamps rating in updateBook', () => {
    const res = addBook({ title: 'X', author: 'Y', status: 'want', genre: 'other' })

    if (!res.ok) throw new Error('add failed')

    updateBook(res.book.id, { rating: 99 })
    expect(getBook(res.book.id)?.rating).toBe(5)
  })

  it('useBooks is a function', () => {
    expect(typeof useBooks).toBe('function')
  })
})