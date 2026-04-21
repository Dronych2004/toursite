import { useState } from 'react'
import { HotelList } from '../components/HotelList/HotelList'
import { COUNTRIES, COUNTRY_RESORTS } from '../types/tour'
import type { Country, Resort } from '../types/tour'
import type { FoodType, BookingParams } from '../types/tour'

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
    <div className="p-4">
      <div className="flex gap-4 mb-4 flex-wrap items-end">
        {/* Страна */}
        <div>
          <label className="block text-sm font-medium mb-1">Страна</label>
          <select
            value={country}
            onChange={(e) => {
              setCountry(e.target.value as Country)
              setResort('')
            }}
            className="border p-2 rounded"
          >
            <option value="">Все страны</option>
            <option value={COUNTRIES.EGYPT}>Egypt</option>
            <option value={COUNTRIES.TURKEY}>Turkey</option>
            <option value={COUNTRIES.CHINA}>China</option>
          </select>
        </div>

        {/* Курорт */}
        <div>
          <label className="block text-sm font-medium mb-1">Курорт</label>
          <select
            value={resort}
            onChange={(e) => setResort(e.target.value as Resort)}
            className="border p-2 rounded"
            disabled={!country}
          >
            <option value="">Все курорты</option>
            {country &&
              COUNTRY_RESORTS[country].map((res: Resort) => (
                <option key={res} value={res}>
                  {res}
                </option>
              ))}
          </select>
        </div>

        {/* Звёздность */}
        <div>
          <label className="block text-sm font-medium mb-1">Звёздность</label>
          <select
            value={stars}
            onChange={(e) => setStars(Number(e.target.value))}
            className="border p-2 rounded"
          >
            <option value={0}>Любая</option>
            <option value={5}>5⭐</option>
            <option value={4}>4⭐+</option>
            <option value={3}>3⭐+</option>
          </select>
        </div>

        {/* Питание */}
        <div>
          <label className="block text-sm font-medium mb-1">Питание</label>
          <select
            value={food}
            onChange={(e) => setFood(e.target.value as FoodType)}
            className="border p-2 rounded bg-blue-50"
          >
            <option value="Breakfast">Только завтрак</option>
            <option value="Half Board">Полупансион</option>
            <option value="All Inclusive">Всё включено</option>
          </select>
        </div>

        {/* Ночи */}
        <div>
          <label className="block text-sm font-medium mb-1">Ночей</label>
          <input
            type="number"
            value={nights}
            onChange={(e) => setNights(Number(e.target.value))}
            min={1}
            max={60}
            className="border p-2 rounded w-24 bg-blue-50"
          />
        </div>

        {/* Взрослые */}
        <div>
          <label className="block text-sm font-medium mb-1">Взрослые</label>
          <input
            type="number"
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            min={1}
            max={10}
            className="border p-2 rounded w-24 bg-blue-50"
          />
        </div>

        {/* Дети до 6 */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Дети до 6 лет
          </label>
          <input
            type="number"
            value={childrenUnder6}
            onChange={(e) => setChildrenUnder6(Number(e.target.value))}
            min={0}
            max={5}
            className="border p-2 rounded w-28"
          />
        </div>

        {/* Дети до 18 */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Дети до 18 лет
          </label>
          <input
            type="number"
            value={childrenUnder18}
            onChange={(e) => setChildrenUnder18(Number(e.target.value))}
            min={0}
            max={5}
            className="border p-2 rounded w-28"
          />
        </div>
      </div>

      <HotelList
        country={country}
        resort={resort}
        stars={stars}
        food={food} // ← теперь всегда FoodType, не может быть ''
        booking={booking}
      />
    </div>
  )
}

export default Home
