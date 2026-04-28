import { COUNTRIES, COUNTRY_RESORTS } from '../../types/tour'
import type { Country, Resort, FoodType } from '../../types/tour'

type Props = {
  country: Country | ''
  setCountry: (value: Country | '') => void

  resort: Resort | ''
  setResort: (value: Resort | '') => void

  stars: number
  setStars: (value: number) => void

  food: FoodType
  setFood: (value: FoodType) => void

  nights: number
  setNights: (value: number) => void

  adults: number
  setAdults: (value: number) => void

  childrenUnder6: number
  setChildrenUnder6: (value: number) => void

  childrenUnder18: number
  setChildrenUnder18: (value: number) => void
}

export const FilterPanel = ({
  country,
  setCountry,
  resort,
  setResort,
  stars,
  setStars,
  food,
  setFood,
  nights,
  setNights,
  adults,
  setAdults,
  childrenUnder6,
  setChildrenUnder6,
  childrenUnder18,
  setChildrenUnder18,
}: Props) => {
  return (
    <div className="max-w-7xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-xl p-6 mb-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Поиск тура 🏖️</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-end">
        {/* Страна */}
        <div>
          <label className="block text-sm font-semibold mb-1">Страна</label>
          <select
            value={country}
            onChange={(e) => {
              setCountry(e.target.value as Country)
              setResort('')
            }}
            className="w-full border p-2 rounded"
          >
            <option value="">Все страны</option>
            <option value={COUNTRIES.EGYPT}>Египет</option>
            <option value={COUNTRIES.TURKEY}>Турция</option>
            <option value={COUNTRIES.CHINA}>Китай</option>
          </select>
        </div>

        {/* Курорт */}
        <div>
          <label className="block text-sm font-semibold mb-1">Курорт</label>
          <select
            value={resort}
            onChange={(e) => setResort(e.target.value as Resort)}
            disabled={!country}
            className="w-full border p-2 rounded"
          >
            <option value="">Все курорты</option>
            {country &&
              COUNTRY_RESORTS[country].map((res) => (
                <option key={res} value={res}>
                  {res}
                </option>
              ))}
          </select>
        </div>

        {/* Звёзды */}
        <div>
          <label className="block text-sm font-semibold mb-1">Звёздность</label>
          <select
            value={stars}
            onChange={(e) => setStars(Number(e.target.value))}
            className="w-full border p-2 rounded"
          >
            <option value={0}>Любая</option>
            <option value={5}>5⭐</option>
            <option value={4}>4⭐+</option>
            <option value={3}>3⭐+</option>
          </select>
        </div>

        {/* Питание */}
        <div>
          <label className="block text-sm font-semibold mb-1">Питание</label>
          <select
            value={food}
            onChange={(e) => setFood(e.target.value as FoodType)}
            className="w-full border p-2 rounded"
          >
            <option value="Breakfast">Завтрак</option>
            <option value="Half Board">Полупансион</option>
            <option value="All Inclusive">Всё включено</option>
          </select>
        </div>

        {/* Ночи */}
        <div>
          <label className="block text-sm font-semibold mb-1">Ночи</label>
          <input
            type="number"
            value={nights}
            onChange={(e) => setNights(Number(e.target.value))}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Взрослые */}
        <div>
          <label className="block text-sm font-semibold mb-1">Взрослые</label>
          <input
            type="number"
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Дети */}
        <div>
          <label className="block text-sm font-semibold mb-1">Дети до 6</label>
          <input
            type="number"
            value={childrenUnder6}
            onChange={(e) => setChildrenUnder6(Number(e.target.value))}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">Дети до 18</label>
          <input
            type="number"
            value={childrenUnder18}
            onChange={(e) => setChildrenUnder18(Number(e.target.value))}
            className="w-full border p-2 rounded"
          />
        </div>
      </div>
    </div>
  )
}
