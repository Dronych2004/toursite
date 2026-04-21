import type { Hotel, FoodType, BookingParams } from '../../types/tour'

type Props = {
  hotel: Hotel
  booking: BookingParams
  food: FoodType
}

export const HotelCard = ({ hotel, booking, food }: Props) => {
  const selectedFood = hotel.foodOptions.find((f) => f.type === food)

  const pricePerNight =
    selectedFood?.pricePerNight ?? hotel.foodOptions[0].pricePerNight

  const totalPrice =
    pricePerNight *
    booking.nights *
    (booking.adults * 1 +
      booking.childrenUnder6 * 0.2 +
      booking.childrenUnder18 * 0.5)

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

      {/* Итоговая цена */}
      <p className="font-bold mt-2">Total: {totalPrice}$</p>
    </div>
  )
}
