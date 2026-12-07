interface BookCardProps {
  title: string
  author: string
  rating: number
}

export function BookCard({ title, author, rating }: BookCardProps) {
  return (
    <div
      style={{
        border: '1px solid #e2d3c1',
        background: '#fffaf3',
        borderRadius: 10,
        padding: 14,
        margin: '0 0 8px',
        boxShadow: '0 1px 3px rgba(91, 58, 41, 0.06)',
        transition: 'box-shadow 0.15s ease'
      }}
    >
      <h3 style={{ margin: '0 0 4px', color: '#5b3a29', fontFamily: 'Georgia, serif' }}>{title}</h3>
      <p style={{ margin: '0 0 6px', color: '#2b2621' }}>{author}</p>
      <p style={{ margin: 0, color: '#000000', fontWeight: 500 }}>Рейтинг: {rating}/5</p>
    </div>
  )
}