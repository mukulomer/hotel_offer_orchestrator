export interface HotelOffer {
  hotelId: string;
  name: string;
  price: number;
  city: string;
  commissionPct: number;
  supplier: string;
}

export interface DeduplicatedHotelOffer {
  name: string;
  price: number;
  supplier: string;
  commissionPct: number;
}

export interface HotelSearchParams {
  city: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface SupplierResponse {
  hotels: HotelOffer[];
}

export interface ApiResponse {
  success: boolean;
  data?: DeduplicatedHotelOffer[];
  error?: string;
  message?: string;
}

