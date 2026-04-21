import { hotels } from '../../data/tourData'
import type { Country, Resort } from '../../types/tour'
import { HotelCard } from '../HotelCard/HotelCard'
import type { FoodType, BookingParams } from '../../types/tour'

type Props = {
  country: Country | ''
  resort: Resort | ''
  stars: number
  food: FoodType
  booking: BookingParams
}

export const HotelList = ({ country, resort, stars, food, booking }: Props) => {
  const filteredHotels = hotels.filter((hotel) => {
    const matchCountry = country ? hotel.country === country : true
    const matchResort = resort ? hotel.resort === resort : true
    const matchStars = hotel.stars >= stars
    const matchFood = food
      ? hotel.foodOptions.some((f) => f.type === food)
      : true

    return matchCountry && matchResort && matchStars && matchFood
  })

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {filteredHotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} food={food} booking={booking} />
      ))}
    </div>
  )
}
