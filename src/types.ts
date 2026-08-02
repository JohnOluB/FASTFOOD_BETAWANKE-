export type MenuCategory =
  | 'Swallows & Soups'
  | 'Rice Specialties'
  | 'Grills, Asun & Meat'
  | 'Sides & Small Chops'
  | 'Refreshing Beverages'
  | 'Value Combos & Boxes';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceNgn: number;
  popular?: boolean;
  spicy?: boolean;
  description: string;
  ingredients?: string[];
  image: string;
  swallowOptions?: string[];
  unitInfo?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  selectedSwallow?: string;
  customNote?: string;
}

export interface ReservationForm {
  fullName: string;
  phoneNumber: string;
  email?: string;
  date: string;
  time: string;
  guestCount: number;
  seatingArea: 'Indoor Bukka AC' | 'VIP Dining' | 'Outdoor Terrace';
  specialOccasion?: string;
  additionalRequests?: string;
}

export interface DeliveryZone {
  name: string;
  estTime: string;
  feeNgn: number;
}

export interface BrandColor {
  id: string;
  name: string;
  role: string;
  hex: string;
  rgb: string;
  hsl: string;
  usage: string;
}
