import type { Hotel, FoodType, BookingParams } from '../../types/tour'

type Props = {
  hotel: Hotel
  booking: BookingParams
  food: FoodType
}

export const HotelCard = ({ hotel, booking, food }: Props) => {
  const selectedFood = hotel.foodOptions.find((f) => f.type === food)!

  const totalPrice =
    selectedFood.pricePerNight *
    booking.nights *
    (booking.adults * 1 +
      booking.childrenUnder6 * 0.2 +
      booking.childrenUnder18 * 0.5)

  // Генерация звёзд
  const renderStars = () => {
    return '⭐'.repeat(hotel.stars)
  }

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col h-full">
      {/* Блок для фото (placeholder) <img src={hotel.imageUrl} alt={hotel.hotel} className="w-full h-full object-cover" /> */}
      <div className="relative h-48 bg-linear-to-br from-blue-400 to-purple-500 flex items-center justify-center overflow-hidden">
        {/* Плейсхолдер иконка */}
        <div className="text-center text-white">
          <svg
            className="w-16 h-16 mx-auto opacity-80"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <p className="text-sm mt-2 font-medium">Фото отеля</p>
        </div>

        {/* Бейдж со звёздами поверх фото */}
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="text-white text-sm font-semibold">
            {renderStars()}
          </span>
        </div>

        {/* Бейдж с ценой за ночь */}
        <div className="absolute top-3 right-3 bg-blue-600 rounded-lg px-3 py-1 shadow-lg">
          <span className="text-white text-sm font-bold">
            ${selectedFood.pricePerNight}/ночь
          </span>
        </div>
      </div>

      {/* Контент карточки */}
      <div className="p-5 flex flex-col grow">
        {/* Название отеля */}
        <h2 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
          {hotel.hotel}
        </h2>

        {/* Страна и курорт */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span>
            {hotel.country} / {hotel.resort}
          </span>
        </div>

        {/* Разделитель */}
        <div className="border-t border-gray-100 my-3"></div>

        {/* Варианты питания */}
        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">
            🍽️ Варианты питания:
          </p>
          <div className="space-y-1">
            {hotel.foodOptions.map((option) => (
              <div
                key={option.type}
                className={`flex justify-between text-sm p-1 rounded ${
                  food === option.type
                    ? 'bg-blue-100 text-blue-800 font-semibold'
                    : 'text-gray-600'
                }`}
              >
                <span>{option.type}</span>
                <span className="font-medium">${option.pricePerNight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Итоговая цена */}
        <div className="mt-auto pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500">
                Итого за {booking.nights} ночей
              </p>
              <p className="text-2xl font-bold text-blue-600">
                ${Math.round(totalPrice)}
              </p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl transition-colors shadow-md hover:shadow-lg">
              Выбрать →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
