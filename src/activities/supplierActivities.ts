import axios from 'axios';
import type { HotelOffer } from '../types/hotel';

export async function fetchSupplierA(city: string): Promise<HotelOffer[]> {
  try {
    // Simulate API call to Supplier A
    const response = await axios.get(`http://localhost:3000/supplierA/hotels?city=${city}`);
    return response.data.map((hotel: any) => ({
      ...hotel,
      supplier: 'Supplier A'
    }));
  } catch (error) {
    console.error('Error fetching from Supplier A:', error);
    // Return empty array if supplier is down
    return [];
  }
}

export async function fetchSupplierB(city: string): Promise<HotelOffer[]> {
  try {
    // Simulate API call to Supplier B
    const response = await axios.get(`http://localhost:3000/supplierB/hotels?city=${city}`);
    return response.data.map((hotel: any) => ({
      ...hotel,
      supplier: 'Supplier B'
    }));
  } catch (error) {
    console.error('Error fetching from Supplier B:', error);
    // Return empty array if supplier is down
    return [];
  }
}
