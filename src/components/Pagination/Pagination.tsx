type Props = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  pageSize: number
  onPageSizeChange: (size: number) => void
  totalItems: number
}

export const Pagination = ({
  page,
  totalPages,
  onPageChange,
  pageSize,
  onPageSizeChange,
  totalItems,
}: Props) => {
  // const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const pages = []

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i)
    }
  } else {
    pages.push(1)

    if (page > 3) {
      pages.push('...')
    }

    for (
      let i = Math.max(2, page - 1);
      i <= Math.min(totalPages - 1, page + 1);
      i++
    ) {
      pages.push(i)
    }

    if (page < totalPages - 2) {
      pages.push('...')
    }

    pages.push(totalPages)
  }
  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      {/* Кнопки страниц */}

      <div className="flex flex-wrap justify-center gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          ← Назад
        </button>

        {pages.map((p, index) =>
          p === '...' ? (
            <span key={p === '...' ? `dots-${index}` : p}>...</span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p as number)}
              className={`px-3 py-1 border rounded ${
                p === page ? 'bg-blue-500 text-white' : ''
              }`}
            >
              {p}
            </button>
          ),
        )}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Вперёд →
        </button>
      </div>

      {/* Select */}
      <select
        value={pageSize}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
          onPageSizeChange(Number(e.target.value))
        }}
        className="border p-2 rounded"
      >
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
        <option value={4}>4</option>
        <option value={5}>5</option>
      </select>

      {/* Инфо */}
      <div className="text-center text-gray-500">
        Показано {Math.min(page * pageSize, totalItems)} из {totalItems}
      </div>
    </div>
  )
}
