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

  it('rejects duplicate on add (case-insensitive)', () => {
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

    const upd = updateBook(res.book.id, {
      title: 'Z',
      author: 'W',
      status: 'done',
      genre: 'fantasy'
    })

    expect(upd.ok).toBe(true)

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

  it('updateBook rejects duplicate title+author', () => {
    const a = addBook({ title: '1984', author: 'Оруэлл', status: 'want', genre: 'classic' })
    const b = addBook({ title: 'Дюна', author: 'Герберт', status: 'want', genre: 'science' })

    if (!a.ok || !b.ok) throw new Error('add failed')

    const res = updateBook(b.book.id, { title: '1984', author: 'Оруэлл' })

    expect(res.ok).toBe(false)

    if (!res.ok) {
      expect(res.reason).toBe('duplicate')
    }

    expect(getBook(b.book.id)?.title).toBe('Дюна')
  })

  it('updateBook allows same title+author for the same book', () => {
    const res = addBook({ title: '1984', author: 'Оруэлл', status: 'want', genre: 'classic' })

    if (!res.ok) throw new Error('add failed')

    const upd = updateBook(res.book.id, { title: '1984', author: 'Оруэлл', status: 'done' })

    expect(upd.ok).toBe(true)
    expect(getBook(res.book.id)?.status).toBe('done')
  })

  it('updateBook rejects unknown id', () => {
    const res = updateBook('nope', { title: 'X' })

    expect(res.ok).toBe(false)

    if (!res.ok) {
      expect(res.reason).toBe('not_found')
    }
  })

  it('useBooks is a function', () => {
    expect(typeof useBooks).toBe('function')
  })
})