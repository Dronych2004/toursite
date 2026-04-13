import type { Hotel } from '../../types/tour'

type Props = {
  hotel: Hotel
}

export const HotelCard = ({ hotel }: Props) => {
  return (
    <div className="border rounded-xl p-4 shadow flex flex-col gap-2">
      {/* Название отеля */}
      <h2 className="text-lg font-bold">{hotel.hotel}</h2>

      {/* Страна и курорт */}
      <p className="text-sm text-gray-500">
        {hotel.country} / {hotel.resort}
      </p>

      {/* Звёздность */}
      <p>⭐ {hotel.stars}</p>

      {/* Варианты питания */}
      <div className="text-sm">
        <p className="font-semibold mb-1">Питание:</p>

        {hotel.foodOptions.map((food) => (
          <div key={food.type} className="flex justify-between">
            <span>{food.type}</span>
            <span>{food.pricePerNight}$</span>
          </div>
        ))}
      </div>
    </div>
  )
}
