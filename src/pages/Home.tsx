// import { useState } from 'react'
// import { HotelList } from '../components/HotelList/HotelList'
// import { COUNTRIES, COUNTRY_RESORTS } from '../types/tour'
// import type { Country, Resort } from '../types/tour'
// import type { FoodType, BookingParams } from '../types/tour'

// function Home() {
//   const [country, setCountry] = useState<Country | ''>('')
//   const [resort, setResort] = useState<Resort | ''>('')
//   const [stars, setStars] = useState(0)

//   // ✅ Обязательное питание — по умолчанию первый вариант
//   const [food, setFood] = useState<FoodType>('Breakfast') // ← убрали | ''

//   // ✅ Обязательные параметры бронирования
//   const [nights, setNights] = useState(1)
//   const [adults, setAdults] = useState(1)
//   const [childrenUnder6, setChildrenUnder6] = useState(0)
//   const [childrenUnder18, setChildrenUnder18] = useState(0)

//   const safeNights = Math.min(Math.max(nights, 1), 60)

//   const booking: BookingParams = {
//     nights: safeNights,
//     adults: adults,
//     childrenUnder6: childrenUnder6,
//     childrenUnder18: childrenUnder18,
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       {/* Блок поиска - карточка с тенью */}
//       <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-6 mb-8">
//         <h1 className="text-2xl font-bold text-gray-800 mb-6">Поиск тура 🏖️</h1>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-end">
//           {/* Страна */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Страна
//             </label>
//             <select
//               value={country}
//               onChange={(e) => {
//                 setCountry(e.target.value as Country)
//                 setResort('')
//               }}
//               className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//             >
//               <option value="">Все страны</option>
//               <option value={COUNTRIES.EGYPT}>Египет</option>
//               <option value={COUNTRIES.TURKEY}>Турция</option>
//               <option value={COUNTRIES.CHINA}>Китай</option>
//             </select>
//           </div>

//           {/* Курорт */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Курорт
//             </label>
//             <select
//               value={resort}
//               onChange={(e) => setResort(e.target.value as Resort)}
//               className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition disabled:bg-gray-100"
//               disabled={!country}
//             >
//               <option value="">Все курорты</option>
//               {country &&
//                 COUNTRY_RESORTS[country].map((res: Resort) => (
//                   <option key={res} value={res}>
//                     {res}
//                   </option>
//                 ))}
//             </select>
//           </div>

//           {/* Звёздность */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Звёздность
//             </label>
//             <select
//               value={stars}
//               onChange={(e) => setStars(Number(e.target.value))}
//               className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//             >
//               <option value={0}>Любая</option>
//               <option value={5}>5⭐</option>
//               <option value={4}>4⭐+</option>
//               <option value={3}>3⭐+</option>
//             </select>
//           </div>

//           {/* Питание */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Питание
//             </label>
//             <select
//               value={food}
//               onChange={(e) => setFood(e.target.value as FoodType)}
//               className="w-full border border-gray-300 rounded-lg p-2 bg-blue-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//             >
//               <option value="Breakfast"> Только завтрак</option>
//               <option value="Half Board"> Полупансион</option>
//               <option value="All Inclusive"> Всё включено</option>
//             </select>
//           </div>

//           {/* Ночи */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Ночей
//             </label>
//             <input
//               type="number"
//               value={nights}
//               onChange={(e) => setNights(Number(e.target.value))}
//               min={1}
//               max={60}
//               className="w-full border border-gray-300 rounded-lg p-2 bg-blue-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//             />
//           </div>

//           {/* Взрослые */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Взрослые
//             </label>
//             <input
//               type="number"
//               value={adults}
//               onChange={(e) => setAdults(Number(e.target.value))}
//               min={1}
//               max={10}
//               className="w-full border border-gray-300 rounded-lg p-2 bg-blue-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//             />
//           </div>

//           {/* Дети до 6 */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Дети до 6 лет
//             </label>
//             <input
//               type="number"
//               value={childrenUnder6}
//               onChange={(e) => setChildrenUnder6(Number(e.target.value))}
//               min={0}
//               max={5}
//               className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//             />
//           </div>

//           {/* Дети до 18 */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Дети до 18 лет
//             </label>
//             <input
//               type="number"
//               value={childrenUnder18}
//               onChange={(e) => setChildrenUnder18(Number(e.target.value))}
//               min={0}
//               max={5}
//               className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Список отелей */}
//       <div className="max-w-7xl mx-auto">
//         <HotelList
//           country={country}
//           resort={resort}
//           stars={stars}
//           food={food}
//           booking={booking}
//         />
//       </div>
//     </div>
//   )
// }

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
