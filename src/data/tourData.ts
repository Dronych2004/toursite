import { COUNTRIES, RESORTS, FOOD_TYPES } from '../types/tour'
import type { Hotel } from '../types/tour'

export const hotels: Hotel[] = [
  {
    id: 'super-beach',
    country: COUNTRIES.EGYPT,
    resort: RESORTS.HURGADA,
    stars: 5,
    hotel: 'Super Beach',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 100 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 130 },
      { type: FOOD_TYPES.ALL_INCLUSIVE, pricePerNight: 180 },
    ],
  },

  {
    id: 'blue-sky',
    country: COUNTRIES.EGYPT,
    resort: RESORTS.HURGADA,
    stars: 5,
    hotel: 'Blue Sky',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 110 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 140 },
      { type: FOOD_TYPES.ALL_INCLUSIVE, pricePerNight: 190 },
    ],
  },
  {
    id: 'king-palace',
    country: COUNTRIES.EGYPT,
    resort: RESORTS.SHARM,
    stars: 4,
    hotel: 'King palace',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 70 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 80 },
      { type: FOOD_TYPES.ALL_INCLUSIVE, pricePerNight: 90 },
    ],
  },
  {
    id: 'palace-of-egypt',
    country: COUNTRIES.EGYPT,
    resort: RESORTS.SHARM,
    stars: 3,
    hotel: 'Palace of Egypt',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 50 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 60 },
      { type: FOOD_TYPES.ALL_INCLUSIVE, pricePerNight: 70 },
    ],
  },
  {
    id: 'super-hotel',
    country: COUNTRIES.TURKEY,
    resort: RESORTS.KEMER,
    stars: 5,
    hotel: 'Super Hotel',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 130 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 145 },
      { type: FOOD_TYPES.ALL_INCLUSIVE, pricePerNight: 150 },
    ],
  },

  {
    id: 'blue-sea',
    country: COUNTRIES.TURKEY,
    resort: RESORTS.BELEK,
    stars: 4,
    hotel: 'Blue-sea',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 100 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 105 },
      { type: FOOD_TYPES.ALL_INCLUSIVE, pricePerNight: 110 },
    ],
  },
  {
    id: 'king-holiday',
    country: COUNTRIES.TURKEY,
    resort: RESORTS.ANTALYA,
    stars: 3,
    hotel: 'King holiday',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 45 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 50 },
      { type: FOOD_TYPES.ALL_INCLUSIVE, pricePerNight: 55 },
    ],
  },
  {
    id: 'river-spa',
    country: COUNTRIES.CHINA,
    resort: RESORTS.HAINAN,
    stars: 5,
    hotel: 'River & SPA',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 170 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 190 },
      { type: FOOD_TYPES.ALL_INCLUSIVE, pricePerNight: 210 },
    ],
  },

  {
    id: 'gold-beach',
    country: COUNTRIES.CHINA,
    resort: RESORTS.SANYA,
    stars: 4,
    hotel: 'Gold beach',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 170 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 175 },
      { type: FOOD_TYPES.ALL_INCLUSIVE, pricePerNight: 180 },
    ],
  },
  {
    id: 'king-resort',
    country: COUNTRIES.CHINA,
    resort: RESORTS.SANYA,
    stars: 3,
    hotel: 'King resort',
    foodOptions: [
      { type: FOOD_TYPES.BREAKFAST, pricePerNight: 115 },
      { type: FOOD_TYPES.HALF_BOARD, pricePerNight: 120 },
    ],
  },
]
