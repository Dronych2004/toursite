import { hotels } from '../../data/tourData'
import { HotelCard } from '../HotelCard/HotelCard'

export const HotelList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
      <div className="text-red-500 md:text-blue-500 lg:text-green-500 text-4xl">
        TEST
      </div>
    </div>
  )
}
