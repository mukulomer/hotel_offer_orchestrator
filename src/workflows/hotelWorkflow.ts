import { proxyActivities } from '@temporalio/workflow';
import type { HotelOffer, DeduplicatedHotelOffer } from '../types/hotel';

const { fetchSupplierA, fetchSupplierB } = proxyActivities({
  startToCloseTimeout: '30 seconds',
});

export async function hotelWorkflow(city: string): Promise<DeduplicatedHotelOffer[]> {
  // Call both suppliers in parallel
  const [supplierAResult, supplierBResult] = await Promise.allSettled([
    fetchSupplierA!(city),
    fetchSupplierB!(city),
  ]);

  const allHotels: HotelOffer[] = [];

  // Add hotels from Supplier A if successful
  if (supplierAResult.status === 'fulfilled') {
    allHotels.push(...supplierAResult.value);
  }

  // Add hotels from Supplier B if successful
  if (supplierBResult.status === 'fulfilled') {
    allHotels.push(...supplierBResult.value);
  }

  // If no hotels found, return empty array
  if (allHotels.length === 0) {
    return [];
  }

  // Deduplicate hotels by name and select the best price
  const hotelMap = new Map<string, HotelOffer>();

  for (const hotel of allHotels) {
    const existingHotel = hotelMap.get(hotel.name);
    
    if (!existingHotel || hotel.price < existingHotel.price) {
      hotelMap.set(hotel.name, hotel);
    }
  }

  // Convert to the required response format
  const deduplicatedHotels: DeduplicatedHotelOffer[] = Array.from(hotelMap.values()).map(hotel => ({
    name: hotel.name,
    price: hotel.price,
    supplier: hotel.supplier,
    commissionPct: hotel.commissionPct,
  }));

  // Sort by price (lowest first)
  return deduplicatedHotels.sort((a, b) => a.price - b.price);
}
