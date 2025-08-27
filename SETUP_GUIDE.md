# Hotel Offer Orchestrator - Quick Setup Guide

## 🚀 Quick Start

### Option 1: Docker (Recommended)
```bash
# Start all services
docker-compose up -d

# Check if services are running
docker-compose ps

# Test the API
curl http://localhost:3000/health
```

### Option 2: Local Development
```bash
# Install dependencies
npm install

# Start Redis and Temporal services
docker-compose up -d redis postgresql temporal

# Build and start the application
npm run build
npm run dev
```

## 🧪 Testing

### Using the test script
```bash
node test-api.js
```

### Using curl
```bash
# Health check
curl http://localhost:3000/health

# Get hotels for Delhi
curl "http://localhost:3000/api/hotels?city=delhi"

# Get hotels with price filter
curl "http://localhost:3000/api/hotels?city=delhi&minPrice=5000&maxPrice=7000"

# Test mock suppliers
curl "http://localhost:3000/supplierA/hotels?city=delhi"
curl "http://localhost:3000/supplierB/hotels?city=delhi"
```

### Using Postman
1. Import the `Hotel_Offer_Orchestrator.postman_collection.json` file
2. Set the `baseUrl` variable to `http://localhost:3000`
3. Run the collection

## 📋 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/hotels` | GET | Get hotels by city |
| `/api/hotels?city=delhi&minPrice=5000&maxPrice=7000` | GET | Get hotels with price filter |
| `/supplierA/hotels` | GET | Mock Supplier A API |
| `/supplierB/hotels` | GET | Mock Supplier B API |

## 🏗️ Architecture

- **Express.js**: REST API server
- **Temporal.io**: Workflow orchestration
- **Redis**: Caching layer
- **PostgreSQL**: Temporal persistence
- **Docker**: Containerization

## 🔧 Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 3000, 6379, 5432, 7233 are available
2. **Docker issues**: Run `docker-compose down && docker-compose up -d`
3. **Build errors**: Run `npm install --force && npm run build`

### Logs
```bash
# View application logs
docker-compose logs -f app

# View all service logs
docker-compose logs -f
```

## 📁 Project Structure

```
hotel-offer-orchestrator-backend/
├── src/
│   ├── config/          # Redis configuration
│   ├── types/           # TypeScript interfaces
│   ├── workflows/       # Temporal workflows
│   ├── activities/      # Temporal activities
│   ├── routes/          # Express routes
│   └── index.ts         # Main entry point
├── dist/                # Compiled JavaScript
├── docker-compose.yml   # Docker services
├── Dockerfile          # Application container
├── package.json        # Dependencies
└── README.md           # Full documentation
```

## 🎯 Features Implemented

✅ **Multi-Supplier Integration**: Parallel calls to Supplier A and B  
✅ **Intelligent Deduplication**: Removes duplicates by hotel name  
✅ **Best Price Selection**: Chooses lowest price for duplicates  
✅ **Price Filtering**: Filter by min/max price range  
✅ **Redis Caching**: 5-minute cache for improved performance  
✅ **Temporal Workflows**: Reliable orchestration  
✅ **Docker Support**: Full containerization  
✅ **Health Monitoring**: Built-in health checks  
✅ **Error Handling**: Graceful degradation  
✅ **TypeScript**: Full type safety  
✅ **Postman Collection**: Ready-to-use API tests  

## 🚀 Ready to Deploy!

The application is production-ready with:
- Security headers (Helmet)
- CORS support
- Input validation
- Error handling
- Health checks
- Docker containerization
- Comprehensive documentation

