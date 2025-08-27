import { Router } from 'express';
import type { HotelOffer } from '../types/hotel';

const router = Router();

// Mock data for Supplier A
const supplierAData: { [city: string]: HotelOffer[] } = {
  delhi: [
    {
      hotelId: 'a1',
      name: 'Holtin',
      price: 6000,
      city: 'delhi',
      commissionPct: 10,
      supplier: 'Supplier A'
    },
    {
      hotelId: 'a2',
      name: 'Radison',
      price: 5900,
      city: 'delhi',
      commissionPct: 13,
      supplier: 'Supplier A'
    },
    {
      hotelId: 'a3',
      name: 'Taj Palace',
      price: 12000,
      city: 'delhi',
      commissionPct: 15,
      supplier: 'Supplier A'
    },
    {
      hotelId: 'a4',
      name: 'Oberoi',
      price: 15000,
      city: 'delhi',
      commissionPct: 12,
      supplier: 'Supplier A'
    }
  ],
  mumbai: [
    {
      hotelId: 'a5',
      name: 'Taj Mahal Palace',
      price: 18000,
      city: 'mumbai',
      commissionPct: 18,
      supplier: 'Supplier A'
    },
    {
      hotelId: 'a6',
      name: 'Marriott',
      price: 8500,
      city: 'mumbai',
      commissionPct: 11,
      supplier: 'Supplier A'
    }
  ],
  bangalore: [
    {
      hotelId: 'a7',
      name: 'ITC Gardenia',
      price: 9500,
      city: 'bangalore',
      commissionPct: 14,
      supplier: 'Supplier A'
    }
  ]
};

// Mock data for Supplier B
const supplierBData: { [city: string]: HotelOffer[] } = {
  delhi: [
    {
      hotelId: 'b1',
      name: 'Holtin',
      price: 5340,
      city: 'delhi',
      commissionPct: 20,
      supplier: 'Supplier B'
    },
    {
      hotelId: 'b2',
      name: 'Radison',
      price: 6200,
      city: 'delhi',
      commissionPct: 8,
      supplier: 'Supplier B'
    },
    {
      hotelId: 'b3',
      name: 'Leela Palace',
      price: 14000,
      city: 'delhi',
      commissionPct: 16,
      supplier: 'Supplier B'
    },
    {
      hotelId: 'b4',
      name: 'Hyatt Regency',
      price: 7800,
      city: 'delhi',
      commissionPct: 9,
      supplier: 'Supplier B'
    }
  ],
  mumbai: [
    {
      hotelId: 'b5',
      name: 'Taj Mahal Palace',
      price: 17500,
      city: 'mumbai',
      commissionPct: 17,
      supplier: 'Supplier B'
    },
    {
      hotelId: 'b6',
      name: 'Four Seasons',
      price: 22000,
      city: 'mumbai',
      commissionPct: 20,
      supplier: 'Supplier B'
    }
  ],
  chennai: [
    {
      hotelId: 'b7',
      name: 'Taj Coromandel',
      price: 11000,
      city: 'chennai',
      commissionPct: 15,
      supplier: 'Supplier B'
    }
  ]
};

// GET /supplierA/hotels
router.get('/supplierA/hotels', (req, res) => {
  const { city } = req.query;
  
  if (!city || typeof city !== 'string') {
    res.status(400).json({
      error: 'City parameter is required'
    });
    return;
  }

  const hotels = supplierAData[city.toLowerCase()] || [];
  
  // Simulate some network delay
  setTimeout(() => {
    res.json(hotels);
  }, Math.random() * 1000 + 200); // Random delay between 200-1200ms
});

// GET /supplierB/hotels
router.get('/supplierB/hotels', (req, res) => {
  const { city } = req.query;
  
  if (!city || typeof city !== 'string') {
    res.status(400).json({
      error: 'City parameter is required'
    });
    return;
  }

  const hotels = supplierBData[city.toLowerCase()] || [];
  
  // Simulate some network delay
  setTimeout(() => {
    res.json(hotels);
  }, Math.random() * 1000 + 200); // Random delay between 200-1200ms
});

export { router as supplierRoutes };
