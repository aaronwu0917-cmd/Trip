export type ItineraryType = 'spot' | 'food' | 'trans' | 'optional';

export interface MenuItem {
  tw: string;
  local: string;
}

export interface ScheduleItem {
  type: string;
  name: string;
  time: string;
  duration?: string;
  price?: string;
  desc?: string;
}

export interface CardInfo {
  title: string;
  local: string;
  lang: string;
}

export interface DetailContent {
  intro?: string;
  tips?: string;
}

export interface ItineraryItem {
  id?: string;
  type: ItineraryType;
  transType?: 'bus' | 'train' | 'mixed';
  time?: string;
  stayTime?: string;
  title: string;
  localTitle?: string;
  desc: string;
  mapQuery?: string;
  coordinates?: [number, number]; // [lat, lng]
  scheduleId?: string;
  schedule?: ScheduleItem[];
  menu?: MenuItem[];
  card?: CardInfo;
  detail?: DetailContent;
}

export interface WeatherInfo {
  temp?: string;
  icon: 'sun' | 'cloud' | 'rain' | 'snow';
}

export interface DaySchedule {
  date: string;
  day: string;
  week: string;
  city: string;
  localCity?: string;
  title: string;
  stay: string; 
  weather: WeatherInfo;
  items: ItineraryItem[];
}

export interface Expense {
  id: number;
  date: string;
  item: string;
  cost: number;
  cat: 'food' | 'trans' | 'shop' | 'stay' | 'other';
}

export interface ChecklistCategory {
  title: string;
  icon: string;
  items: string[];
}

export interface ChecklistCategories {
  [key: string]: ChecklistCategory;
}

export interface CurrencyRates {
  [key: string]: number;
}

export interface HotelBooking {
  id: string;
  city: string;
  name: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
}