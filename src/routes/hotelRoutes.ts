import { Router } from 'express';
import { Client } from '@temporalio/client';
import { redisClient } from '../config/redis';
import type { HotelSearchParams, DeduplicatedHotelOffer, ApiResponse } from '../types/hotel';

const router = Router();

// Initialize Temporal client
const temporalClient = new Client();

// Helper function to filter hotels by price range
function filterHotelsByPrice(hotels: DeduplicatedHotelOffer[], minPrice?: number, maxPrice?: number): DeduplicatedHotelOffer[] {
  return hotels.filter(hotel => {
    if (minPrice !== undefined && hotel.price < minPrice) return false;
    if (maxPrice !== undefined && hotel.price > maxPrice) return false;
    return true;
  });
}

// Helper function to generate cache key
function generateCacheKey(city: string, minPrice?: number, maxPrice?: number): string {
  const priceFilter = minPrice || maxPrice ? `:${minPrice || 0}:${maxPrice || 999999}` : '';
  return `hotels:${city.toLowerCase()}${priceFilter}`;
}

// GET /api/hotels
router.get('/hotels', async (req, res) => {
  try {
    const { city, minPrice, maxPrice } = req.query;
    
    // Validate required parameters
    if (!city || typeof city !== 'string') {
      res.status(400).json({
        success: false,
        error: 'City parameter is required'
      } as ApiResponse);
      return;
    }

    // Parse price filters
    const minPriceNum = minPrice ? parseInt(minPrice as string) : undefined;
    const maxPriceNum = maxPrice ? parseInt(maxPrice as string) : undefined;

    // Validate price filters
    if (minPriceNum !== undefined && isNaN(minPriceNum)) {
      res.status(400).json({
        success: false,
        error: 'minPrice must be a valid number'
      } as ApiResponse);
      return;
    }

    if (maxPriceNum !== undefined && isNaN(maxPriceNum)) {
      res.status(400).json({
        success: false,
        error: 'maxPrice must be a valid number'
      } as ApiResponse);
      return;
    }

    if (minPriceNum !== undefined && maxPriceNum !== undefined && minPriceNum > maxPriceNum) {
      res.status(400).json({
        success: false,
        error: 'minPrice cannot be greater than maxPrice'
      } as ApiResponse);
      return;
    }

    // Generate cache key
    const cacheKey = generateCacheKey(city, minPriceNum, maxPriceNum);

    // Try to get from cache first
    const cachedResult = await redisClient.get(cacheKey);
    if (cachedResult) {
      const hotels = JSON.parse(cachedResult);
      res.json({
        success: true,
        data: hotels
      } as ApiResponse);
      return;
    }

    // If not in cache, execute Temporal workflow
    const handle = await temporalClient.workflow.start('hotelWorkflow', {
      taskQueue: 'hotel-orchestrator',
      args: [city],
      workflowId: `hotel-search-${city}-${Date.now()}`,
    });

    // Wait for workflow completion
    const hotels = await handle.result();

    // Filter by price if specified
    const filteredHotels = filterHotelsByPrice(hotels, minPriceNum, maxPriceNum);

    // Cache the result (with price filtering applied)
    await redisClient.setEx(cacheKey, 300, JSON.stringify(filteredHotels)); // Cache for 5 minutes

    // Also cache the unfiltered result for future use
    const unfilteredCacheKey = generateCacheKey(city);
    await redisClient.setEx(unfilteredCacheKey, 300, JSON.stringify(hotels));

    res.json({
      success: true,
      data: filteredHotels
    } as ApiResponse);

  } catch (error) {
    console.error('Error in hotel search:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse);
  }
});

export { router as hotelRoutes };
