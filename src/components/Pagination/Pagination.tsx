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
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      
      {/* Кнопки страниц */}
      <div className="flex flex-wrap justify-center gap-2">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`px-3 py-1 border rounded ${
              p === page ? 'bg-blue-500 text-white' : ''
            }`}
          >
            {p}
          </button>
        ))}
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