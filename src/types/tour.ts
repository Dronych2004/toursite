// ==========================
// COUNTRIES
// ==========================
export const COUNTRIES = {
  EGYPT: 'egypt',
  TURKEY: 'turkey',
  CHINA: 'china',
} as const

export type Country = (typeof COUNTRIES)[keyof typeof COUNTRIES]

// ==========================
// RESORTS
// ==========================
export const RESORTS = {
  HURGADA: 'hurgada',
  SHARM: 'sharm-el-sheikh',
  KEMER: 'kemer',
  BELEK: 'belek',
  ANTALYA: 'antalya',
  HAINAN: 'hainan',
  SANYA: 'sanya',
} as const

export type Resort = (typeof RESORTS)[keyof typeof RESORTS]

// ==========================
// FOOD TYPES
// ==========================
export const FOOD_TYPES = {
  BREAKFAST: 'Breakfast',
  HALF_BOARD: 'Half Board',
  ALL_INCLUSIVE: 'All Inclusive',
} as const

export type FoodType = (typeof FOOD_TYPES)[keyof typeof FOOD_TYPES]

// ==========================
// FOOD OPTION
// ==========================
export type FoodOption = {
  type: FoodType
  pricePerNight: number
}

// ==========================
// HOTEL (Card)
// ==========================
export type Hotel = {
  id: string
  country: Country
  resort: Resort
  hotel: string
  stars: number
  foodOptions: FoodOption[]
}

export const COUNTRY_RESORTS = {
  [COUNTRIES.EGYPT]: [RESORTS.HURGADA, RESORTS.SHARM],
  [COUNTRIES.TURKEY]: [RESORTS.KEMER, RESORTS.BELEK, RESORTS.ANTALYA],
  [COUNTRIES.CHINA]: [RESORTS.HAINAN, RESORTS.SANYA],
} as const

export type BookingParams = {
  nights: number
  adults: number
  childrenUnder6: number
  childrenUnder18: number
}
