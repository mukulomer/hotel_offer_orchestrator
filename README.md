# Hotel Offer Orchestrator

A Node.js application that aggregates and deduplicates hotel offers from multiple suppliers using Temporal.io for workflow orchestration and Redis for caching.

## Features

- **Multi-Supplier Integration**: Fetches hotel offers from two mock suppliers in parallel
- **Intelligent Deduplication**: Removes duplicate hotels by name and selects the best price
- **Price Filtering**: Filter hotels by price range with Redis-based caching
- **Temporal Workflow Orchestration**: Uses Temporal.io for reliable workflow execution
- **Redis Caching**: Implements intelligent caching for improved performance
- **Docker Support**: Full containerization with Docker Compose
- **Health Monitoring**: Built-in health checks and monitoring

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Express API   │    │  Temporal       │    │     Redis       │
│   (Port 3000)   │◄──►│  Workflow       │◄──►│    Cache        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │
         ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│  Supplier A     │    │  Supplier B     │
│  Mock API       │    │  Mock API       │
└─────────────────┘    └─────────────────┘
```

## Tech Stack

- **Backend**: Node.js with TypeScript
- **Framework**: Express.js
- **Workflow Engine**: Temporal.io
- **Cache**: Redis
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL (for Temporal)

## Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- npm or yarn

## Quick Start with Docker

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hotel-offer-orchestrator-backend
   ```

2. **Start all services**
   ```bash
   docker-compose up -d
   ```

3. **Verify services are running**
   ```bash
   docker-compose ps
   ```

4. **Test the API**
   ```bash
   curl http://localhost:3000/health
   ```

## Local Development Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start Redis and Temporal services**
   ```bash
   docker-compose up -d redis postgresql temporal
   ```

3. **Build and start the application**
   ```bash
   npm run build
   npm run dev
   ```

## API Endpoints

### 1. Get Hotels by City
```
GET /api/hotels?city={city}
```

**Parameters:**
- `city` (required): City name (e.g., "delhi", "mumbai")

**Example:**
```bash
curl "http://localhost:3000/api/hotels?city=delhi"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "name": "Holtin",
      "price": 5340,
      "supplier": "Supplier B",
      "commissionPct": 20
    },
    {
      "name": "Radison",
      "price": 5900,
      "supplier": "Supplier A",
      "commissionPct": 13
    }
  ]
}
```

### 2. Get Hotels with Price Filtering
```
GET /api/hotels?city={city}&minPrice={min}&maxPrice={max}
```

**Parameters:**
- `city` (required): City name
- `minPrice` (optional): Minimum price filter
- `maxPrice` (optional): Maximum price filter

**Example:**
```bash
curl "http://localhost:3000/api/hotels?city=delhi&minPrice=5000&maxPrice=7000"
```

### 3. Health Check
```
GET /health
```

**Example:**
```bash
curl http://localhost:3000/health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Mock Supplier APIs

The application includes mock supplier APIs for testing:

### Supplier A
```
GET /supplierA/hotels?city={city}
```

### Supplier B
```
GET /supplierB/hotels?city={city}
```

## Workflow Process

1. **Parallel Supplier Calls**: Both suppliers are called simultaneously
2. **Data Aggregation**: All hotel offers are collected
3. **Deduplication**: Hotels with the same name are deduplicated
4. **Best Price Selection**: For duplicates, the lower price is selected
5. **Price Filtering**: Optional filtering by price range
6. **Caching**: Results are cached in Redis for 5 minutes

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Application port | `3000` |
| `REDIS_URL` | Redis connection URL | `redis://localhost:6379` |
| `TEMPORAL_HOST` | Temporal server host | `localhost:7233` |
| `NODE_ENV` | Environment mode | `development` |

## Docker Commands

### Start all services
```bash
docker-compose up -d
```

### View logs
```bash
docker-compose logs -f app
```

### Stop all services
```bash
docker-compose down
```

### Rebuild and restart
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

## Testing

### Test Cases

1. **Valid city with overlaps** (e.g., `city=delhi`)
   - Should return deduplicated hotels with best prices

2. **City with no results** (e.g., `city=unknown`)
   - Should return empty array

3. **Price filtering**
   - Should filter results by price range

4. **Supplier failure simulation**
   - System should continue working with available suppliers

### Manual Testing

```bash
# Test basic hotel search
curl "http://localhost:3000/api/hotels?city=delhi"

# Test price filtering
curl "http://localhost:3000/api/hotels?city=delhi&minPrice=5000&maxPrice=7000"

# Test health endpoint
curl http://localhost:3000/health

# Test mock suppliers directly
curl "http://localhost:3000/supplierA/hotels?city=delhi"
curl "http://localhost:3000/supplierB/hotels?city=delhi"
```

## Monitoring

### Health Checks
- Application: `http://localhost:3000/health`
- Redis: Built into Docker Compose
- PostgreSQL: Built into Docker Compose

### Logs
```bash
# Application logs
docker-compose logs -f app

# All services logs
docker-compose logs -f
```

## Troubleshooting

### Common Issues

1. **Port conflicts**
   - Ensure ports 3000, 6379, 5432, and 7233 are available

2. **Temporal connection issues**
   - Wait for PostgreSQL to be ready before Temporal starts

3. **Redis connection issues**
   - Check if Redis container is running: `docker-compose ps redis`

4. **Build issues**
   - Clear Docker cache: `docker system prune -a`

### Debug Mode

For debugging, run the application in development mode:
```bash
NODE_ENV=development npm run dev
```

## Performance Considerations

- **Caching**: Results are cached for 5 minutes to reduce supplier API calls
- **Parallel Processing**: Supplier calls are made in parallel using Temporal
- **Connection Pooling**: Redis and PostgreSQL connections are optimized
- **Error Handling**: Graceful degradation when suppliers are unavailable

## Security

- **Input Validation**: All API parameters are validated
- **CORS**: Configured for cross-origin requests
- **Helmet**: Security headers are applied
- **Non-root User**: Docker container runs as non-root user

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License

