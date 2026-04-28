// export default Home
import { useState } from 'react'
import type { Country, Resort, FoodType, BookingParams } from '../types/tour'
import { FilterPanel } from '../components/FilterPanel/FilterPanel'
import { HotelList } from '../components/HotelList/HotelList'

function Home() {
  const [country, setCountry] = useState<Country | ''>('')
  const [resort, setResort] = useState<Resort | ''>('')
  const [stars, setStars] = useState(0)

  // ✅ Обязательное питание — по умолчанию первый вариант
  const [food, setFood] = useState<FoodType>('Breakfast') // ← убрали | ''

  // ✅ Обязательные параметры бронирования
  const [nights, setNights] = useState(1)
  const [adults, setAdults] = useState(1)
  const [childrenUnder6, setChildrenUnder6] = useState(0)
  const [childrenUnder18, setChildrenUnder18] = useState(0)

  const safeNights = Math.min(Math.max(nights, 1), 60)

  const booking: BookingParams = {
    nights: safeNights,
    adults: adults,
    childrenUnder6: childrenUnder6,
    childrenUnder18: childrenUnder18,
  }

  return (
    <div className="w-full px-4">
      <div className="max-w-7xl mx-auto">
        <FilterPanel
          country={country}
          setCountry={setCountry}
          resort={resort}
          setResort={setResort}
          stars={stars}
          setStars={setStars}
          food={food}
          setFood={setFood}
          nights={nights}
          setNights={setNights}
          adults={adults}
          setAdults={setAdults}
          childrenUnder6={childrenUnder6}
          setChildrenUnder6={setChildrenUnder6}
          childrenUnder18={childrenUnder18}
          setChildrenUnder18={setChildrenUnder18}
        />

        <HotelList
          country={country}
          resort={resort}
          stars={stars}
          food={food}
          booking={booking}
        />
      </div>
    </div>
  )
}

export default Home
