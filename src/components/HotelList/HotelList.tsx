import { useMemo, useState, useEffect } from 'react'
import { hotels } from '../../data/tourData'
import type { Country, Resort } from '../../types/tour'
import { HotelCard } from '../HotelCard/HotelCard'
import type { FoodType, BookingParams } from '../../types/tour'
import { Pagination } from '../Pagination/Pagination'

type Props = {
  country: Country | ''
  resort: Resort | ''
  stars: number
  food: FoodType
  booking: BookingParams
}

export const HotelList = ({ country, resort, stars, food, booking }: Props) => {
  // 1. Фильтрация (только данные)
  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const matchCountry = country ? hotel.country === country : true
      const matchResort = resort ? hotel.resort === resort : true
      const matchStars = hotel.stars >= stars
      const matchFood = hotel.foodOptions.some((f) => f.type === food)

      return matchCountry && matchResort && matchStars && matchFood
    })
  }, [country, resort, stars, food])

  // 2. Пагинация (state)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  // 3. Сколько всего страниц
  const totalPages = Math.ceil(filteredHotels.length / pageSize)

  // 4. Получаем только нужный кусок массива
  const paginatedHotels = useMemo(() => {
    const start = (page - 1) * pageSize
    return filteredHotels.slice(start, start + pageSize)
  }, [filteredHotels, page, pageSize])

  // 5. Сброс страницы при изменении фильтров
  useEffect(() => {
    setPage(1)
  }, [country, resort, stars, food])

  useEffect(() => {
    if (totalPages === 0) {
      setPage(1)
      return
    }

    if (page > totalPages) {
      setPage(totalPages)
    }
  }, [page, totalPages])

  return (
    <>
      {/* ===== СЕТКА ОТЕЛЕЙ ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHotels.length > 0 ? (
          // ❗ используем paginatedHotels, а не filteredHotels
          paginatedHotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              food={food}
              booking={booking}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">
            Ничего не найдено
          </div>
        )}
      </div>

      {/* ===== ПАГИНАЦИЯ ===== */}
      {filteredHotels.length > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size)
            setPage(1)
          }}
          totalItems={filteredHotels.length}
        />
      )}
    </>
  )
}
