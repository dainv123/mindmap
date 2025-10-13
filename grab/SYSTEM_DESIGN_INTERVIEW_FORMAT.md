# 🎯 GrabFood Order Tracking - System Design Interview

## Interview Format & Approach

**Duration**: 45-60 minutes  
**Your Role**: Lead the discussion as if building this feature in your company  
**Focus**: Justify decisions, discuss trade-offs, demonstrate depth

---

## 📋 Interview Structure (Time Management)

### 1. Requirements Clarification (5 minutes)
### 2. High-Level Design (10 minutes)
### 3. Deep Dive - Core Components (15 minutes)
### 4. Data Modeling & Storage (10 minutes)
### 5. Scalability, Security, Monitoring (10 minutes)
### 6. Testing Strategy (5 minutes)
### 7. Discussion & Questions (5 minutes)

---

# PART 1: Requirements Clarification (5 min)

## Opening Statement
> "Let me start by clarifying the requirements to ensure I understand the problem correctly. I'll ask a few questions to scope this properly."

### Functional Requirements (Confirmed)
✅ Real-time driver location tracking  
✅ Order status updates  
✅ ETA calculation and display  
✅ Location history (1 month retention)  
✅ Push notifications  
✅ Multi-country support  
✅ 3 personas: Customer, Driver, Admin  

### Non-Functional Requirements (Confirmed)
✅ **Scale**: 100k concurrent users  
✅ **Update Frequency**: 3 seconds  
✅ **Accuracy**: Meter-level precision  
✅ **Platform**: Web + Mobile Web  
✅ **Availability**: 99.9% uptime  
✅ **Latency**: < 500ms for updates  

### Questions I Would Ask
```
Q1: "What's the expected growth over next 12 months?"
A: Plan for 3x growth → Design for 300k concurrent users

Q2: "What happens during network failure?"
A: Must support offline + auto-reconnect → Implement fallback strategy

Q3: "Any regulatory requirements (GDPR, data residency)?"
A: Yes, multi-region compliance → Regional data storage

Q4: "Budget constraints?"
A: Optimize costs while maintaining performance → Choose cost-effective solutions
```

---

# PART 2: High-Level Architecture (10 min)

## Opening Statement
> "Based on these requirements, I'll propose a high-level architecture. Let me start with the overall system design and then we can dive into specific components."

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ Customer Web │  │  Admin Web   │  │  Driver App  │          │
│  │  React + PWA │  │  React + TS  │  │ React Native │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
└─────────┼──────────────────┼──────────────────┼─────────────────┘
          │                  │                  │
    ┌─────▼──────────────────▼──────────────────▼─────────┐
    │              CDN (CloudFlare)                         │
    │  - Static assets                                      │
    │  - Edge caching (reduce origin load by 80%)          │
    │  - DDoS protection                                    │
    └─────────────────────┬──────────────────────────────┘
                          │
    ┌─────────────────────▼──────────────────────────────┐
    │         API Gateway (Kong / AWS ALB)                │
    │  - SSL termination                                   │
    │  - Rate limiting (1000 req/min per user)            │
    │  - Authentication (JWT validation)                   │
    │  - Regional routing (GeoDNS)                        │
    │  - Load balancing (Round-robin + health checks)     │
    └─────────┬──────────────────┬─────────────────────────┘
              │                  │
    ┌─────────▼─────┐   ┌───────▼────────┐
    │   REST API    │   │   WebSocket    │
    │   Servers     │   │    Servers     │
    │  (Node.js)    │   │   (Socket.io)  │
    │  Stateless    │   │   Stateful     │
    └─────────┬─────┘   └───────┬────────┘
              │                  │
              │   ┌──────────────▼─────────────┐
              │   │   Redis (Pub/Sub)          │
              │   │   - WS connection state    │
              │   │   - Session management     │
              │   └──────────────┬─────────────┘
              │                  │
    ┌─────────▼──────────────────▼─────────────────────────┐
    │              Message Queue (Kafka)                    │
    │  Topics:                                              │
    │  - location_updates (partitioned by region)          │
    │  - status_changes                                     │
    │  - notifications                                      │
    │  - analytics_events                                   │
    └─────────┬─────────────────────────────────────────────┘
              │
    ┌─────────▼──────────┬──────────────┬──────────────┐
    │                    │              │              │
┌───▼────────┐  ┌───────▼─────┐  ┌────▼──────┐  ┌────▼──────┐
│ Tracking   │  │  Order      │  │  Notif    │  │  ETA      │
│ Service    │  │  Service    │  │  Service  │  │  Service  │
│ (Go)       │  │  (Node.js)  │  │  (Python) │  │  (Go)     │
└───┬────────┘  └───────┬─────┘  └────┬──────┘  └────┬──────┘
    │                   │              │              │
    └───────┬───────────┴──────────────┴──────────────┘
            │
    ┌───────▼──────────────────────────────────────────────┐
    │                  DATA LAYER                           │
    │  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │
    │  │   Redis      │  │  PostgreSQL  │  │ TimescaleDB│ │
    │  │  (Cache)     │  │  (Orders)    │  │ (Location) │ │
    │  │  - Hot data  │  │  - ACID      │  │ - Time     │ │
    │  │  - Sessions  │  │  - Relational│  │   series   │ │
    │  └──────────────┘  └──────────────┘  └────────────┘ │
    │                                                       │
    │  ┌──────────────┐  ┌──────────────┐                 │
    │  │   S3         │  │ ElasticSearch│                 │
    │  │  (Archive)   │  │  (Analytics) │                 │
    │  └──────────────┘  └──────────────┘                 │
    └───────────────────────────────────────────────────────┘
```

## Why This Architecture?

### 1. **Microservices Architecture**
**Decision**: Separate services instead of monolith  
**Why**:
- ✅ **Independent scaling**: Tracking service handles more load than others
- ✅ **Technology diversity**: Use best tool for each job (Go for performance, Python for ML)
- ✅ **Fault isolation**: If notification service fails, tracking still works
- ✅ **Team autonomy**: Different teams can own different services

**Trade-offs**:
- ❌ More complex deployment
- ❌ Network latency between services
- ❌ Distributed transaction challenges

**Justification**: For 100k concurrent users with real-time requirements, benefits outweigh complexity.

---

### 2. **WebSocket + REST Hybrid**
**Decision**: WebSocket for real-time, REST for CRUD  
**Why**:
- ✅ **WebSocket**: Bi-directional, low latency for location updates
- ✅ **REST**: Simple, cacheable for queries
- ✅ **Fallback**: If WS fails, fall back to polling

**Alternative Considered**: Server-Sent Events (SSE)
- ✅ Simpler than WebSocket
- ❌ One-way only (server → client)
- ❌ No support for binary data

**Justification**: Need bi-directional for driver sending location + receiving orders.

---

### 3. **Kafka for Event Streaming**
**Decision**: Kafka instead of direct service-to-service calls  
**Why**:
- ✅ **Decoupling**: Services don't need to know about each other
- ✅ **Scalability**: Handles millions of events/sec
- ✅ **Replay**: Can replay events for debugging
- ✅ **Multiple consumers**: Same event to tracking, analytics, notifications

**Alternative Considered**: RabbitMQ
- ✅ Simpler setup
- ❌ Lower throughput
- ❌ No built-in replay

**Justification**: Need high throughput for 100k users × 3s updates = 33k msgs/sec.

---

### 4. **Multi-Database Strategy (Polyglot Persistence)**
**Decision**: Different databases for different use cases  
**Why**:

| Database | Use Case | Why This? |
|----------|----------|-----------|
| **PostgreSQL** | Orders, Users | ACID transactions, relational data |
| **TimescaleDB** | Location history | Optimized for time-series, compression |
| **Redis** | Cache, Sessions | In-memory, < 1ms latency |
| **ElasticSearch** | Analytics, Search | Full-text search, aggregations |
| **S3** | Archive (>30 days) | Cheap storage, $0.023/GB |

**Alternative Considered**: Single PostgreSQL for everything
- ✅ Simpler architecture
- ❌ Poor performance for time-series queries
- ❌ Expensive for 1-month location history

**Justification**: Right tool for right job → better performance + lower cost.

---

# PART 3: Deep Dive - Core Components (15 min)

## 3.1 Real-time Tracking Service

### Component Responsibilities
```
Tracking Service:
├── Receive location updates from drivers
├── Validate & sanitize location data
├── Publish to Kafka
├── Broadcast to WebSocket clients
└── Store in TimescaleDB
```

### Implementation Details

```typescript
// Tracking Service - Location Update Handler
import { Kafka } from 'kafkajs';
import { WebSocketServer } from './websocket';
import { TimescaleDB } from './database';
import { validateLocation, sanitizeLocation } from './validators';

class TrackingService {
  private kafka: Kafka;
  private wsServer: WebSocketServer;
  private db: TimescaleDB;
  
  // Store last known location in memory for fast access
  private locationCache: Map<string, Location> = new Map();

  async handleLocationUpdate(update: LocationUpdate) {
    // Step 1: Validate
    const validation = validateLocation(update);
    if (!validation.isValid) {
      throw new ValidationError(validation.errors);
    }

    // Step 2: Sanitize (prevent data injection)
    const sanitized = sanitizeLocation(update);

    // Step 3: Accuracy check (requirement: meter-level)
    if (sanitized.accuracy > 100) {
      console.warn(`Low accuracy: ${sanitized.accuracy}m for order ${update.orderId}`);
      // Still process but flag for monitoring
    }

    // Step 4: Rate limiting (prevent spam)
    const lastUpdate = this.locationCache.get(update.orderId);
    if (lastUpdate && Date.now() - lastUpdate.timestamp < 2000) {
      // Ignore updates < 2s apart (requirement is 3s)
      return;
    }

    // Step 5: Update cache
    this.locationCache.set(update.orderId, sanitized);

    // Step 6: Publish to Kafka (async, non-blocking)
    await this.kafka.publish('location_updates', {
      key: update.orderId, // Partition by orderId for ordering
      value: sanitized,
    });

    // Step 7: Broadcast to connected WebSocket clients
    await this.wsServer.broadcast(update.orderId, {
      type: 'location_update',
      data: sanitized,
    });

    // Step 8: Store in TimescaleDB (async, can be batched)
    await this.db.insertLocation(sanitized);

    // Step 9: Trigger ETA recalculation
    await this.triggerETAUpdate(update.orderId);
  }

  async triggerETAUpdate(orderId: string) {
    // Publish event for ETA service to consume
    await this.kafka.publish('eta_calculation_requests', {
      key: orderId,
      value: { orderId, timestamp: Date.now() },
    });
  }
}
```

### Why This Flow?

1. **Validation First**: Prevent bad data from entering system
2. **Cache in Memory**: Fast lookups for current location
3. **Kafka for Persistence**: Even if WS broadcast fails, event is saved
4. **Async Operations**: Don't block on DB writes
5. **Separate ETA Calculation**: CPU-intensive, offload to dedicated service

---

## 3.2 WebSocket Connection Management

### Challenge: 100k Concurrent Connections

**Problem**: Single server can handle ~10k WebSocket connections  
**Solution**: Horizontal scaling + Redis Pub/Sub

```typescript
// WebSocket Server with Redis Pub/Sub
class WebSocketServer {
  private io: SocketIOServer;
  private redis: Redis;
  private redisSub: Redis;

  constructor() {
    this.io = new SocketIOServer({
      cors: { origin: '*' },
      transports: ['websocket', 'polling'],
    });

    // Redis for pub/sub between WS servers
    this.redis = new Redis(process.env.REDIS_URL);
    this.redisSub = new Redis(process.env.REDIS_URL);

    this.setupPubSub();
  }

  setupPubSub() {
    // Subscribe to all order channels
    this.redisSub.psubscribe('order:*', (err, count) => {
      console.log(`Subscribed to ${count} channels`);
    });

    // When message arrives from Redis, broadcast to local clients
    this.redisSub.on('pmessage', (pattern, channel, message) => {
      const orderId = channel.split(':')[1];
      const data = JSON.parse(message);
      
      // Only broadcast to clients connected to THIS server
      this.io.to(orderId).emit('location_update', data);
    });
  }

  async broadcast(orderId: string, data: any) {
    // Publish to Redis (all WS servers will receive)
    await this.redis.publish(
      `order:${orderId}`,
      JSON.stringify(data)
    );
  }

  handleConnection(socket: Socket) {
    const { orderId, userId } = socket.handshake.auth;

    // Join room for this order
    socket.join(orderId);

    // Track connection in Redis (for monitoring)
    this.redis.sadd(`connections:${orderId}`, socket.id);

    socket.on('disconnect', () => {
      this.redis.srem(`connections:${orderId}`, socket.id);
    });
  }
}
```

### Scaling Strategy

```
100k users ÷ 2k connections per pod = 50 pods minimum

With auto-scaling:
- Min: 10 pods (20k connections)
- Max: 100 pods (200k connections)
- Scale based on CPU (70%) + memory (80%)
```

**Why 2k per pod?**
- Each connection: ~10KB memory
- 2k connections = 20MB just for connections
- Add application logic: ~500MB per pod
- Safe limit to prevent OOM

---

## 3.3 ETA Calculation Service

### Algorithm

```typescript
class ETAService {
  async calculateETA(orderId: string): Promise<number> {
    const order = await this.getOrder(orderId);
    const driverLocation = await this.getDriverLocation(order.driverId);
    const destination = order.deliveryAddress.coordinates;

    // Step 1: Get route from mapping service
    const route = await this.getRoute(
      driverLocation,
      destination
    );

    // Step 2: Calculate base ETA
    const baseETA = route.duration; // seconds

    // Step 3: Apply ML model for adjustment
    const adjustment = await this.getMLAdjustment({
      timeOfDay: new Date().getHours(),
      dayOfWeek: new Date().getDay(),
      weather: await this.getWeather(driverLocation),
      trafficLevel: route.trafficLevel,
      driverHistory: await this.getDriverHistory(order.driverId),
    });

    // Step 4: Final ETA
    const finalETA = Math.round(baseETA * adjustment);

    // Step 5: Store & broadcast
    await this.storeETA(orderId, finalETA);
    await this.broadcastETA(orderId, finalETA);

    return finalETA;
  }

  async getMLAdjustment(features: ETAFeatures): Promise<number> {
    // ML model trained on historical data
    // Returns multiplier (0.8 - 1.5)
    
    // Example: Rush hour = 1.3x (30% longer)
    // Example: Rain = 1.2x (20% longer)
    // Example: Experienced driver = 0.9x (10% faster)
    
    return this.mlModel.predict(features);
  }
}
```

### Why ML Model?

**Alternative**: Simple distance/speed calculation  
**Why ML is Better**:
- ✅ Learns from historical data (rain slows drivers by 23% on average)
- ✅ Accounts for driver behavior (some drive faster)
- ✅ Improves accuracy over time
- ✅ Handles edge cases automatically

**Trade-off**:
- ❌ More complex to maintain
- ❌ Needs training data
- ✅ **Worth it**: Better ETA = better UX = higher retention

---

# PART 4: Data Modeling & Storage (10 min)

## 4.1 Database Schema Design

### PostgreSQL (Orders & Users)

```sql
-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    country_code VARCHAR(2) NOT NULL, -- For multi-country
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Indexes
    INDEX idx_users_email (email),
    INDEX idx_users_phone (phone),
    INDEX idx_users_country (country_code)
);

-- Orders table (partitioned by country for multi-region)
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    restaurant_id UUID NOT NULL,
    driver_id UUID,
    
    status order_status NOT NULL DEFAULT 'confirmed',
    
    -- Delivery details
    delivery_address JSONB NOT NULL,
    delivery_lat DECIMAL(10, 8) NOT NULL,
    delivery_lng DECIMAL(11, 8) NOT NULL,
    
    -- Pricing
    subtotal DECIMAL(10, 2) NOT NULL,
    delivery_fee DECIMAL(10, 2) NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    
    -- Timing
    estimated_delivery_time TIMESTAMPTZ,
    actual_delivery_time TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Multi-country support
    country_code VARCHAR(2) NOT NULL,
    
    -- Indexes
    INDEX idx_orders_user (user_id, created_at DESC),
    INDEX idx_orders_driver (driver_id, status),
    INDEX idx_orders_status_created (status, created_at DESC),
    INDEX idx_orders_country (country_code, created_at DESC),
    
    -- Geospatial index for location-based queries
    INDEX idx_orders_location USING GIST (
        ST_SetSRID(ST_MakePoint(delivery_lng, delivery_lat), 4326)
    )
) PARTITION BY LIST (country_code);

-- Create partitions per country
CREATE TABLE orders_sg PARTITION OF orders FOR VALUES IN ('SG');
CREATE TABLE orders_vn PARTITION OF orders FOR VALUES IN ('VN');
CREATE TABLE orders_th PARTITION OF orders FOR VALUES IN ('TH');
-- ... other countries

-- Order status enum
CREATE TYPE order_status AS ENUM (
    'confirmed',
    'preparing',
    'ready',
    'picked_up',
    'in_transit',
    'delivered',
    'cancelled'
);
```

### Why This Schema?

1. **UUID for IDs**: Distributed system, prevent ID collisions across regions
2. **Partitioning by Country**: 
   - Faster queries (scan only relevant partition)
   - Data residency compliance (EU data stays in EU)
   - Independent backups per country
3. **JSONB for Address**: Flexible schema, different countries have different address formats
4. **Geospatial Index (GIST)**: Fast "orders near me" queries for admin dashboard
5. **Compound Indexes**: Optimized for common queries

---

### TimescaleDB (Location History)

```sql
-- Location tracking (time-series optimized)
CREATE TABLE driver_locations (
    time TIMESTAMPTZ NOT NULL,
    driver_id UUID NOT NULL,
    order_id UUID NOT NULL,
    
    -- Location data
    lat DECIMAL(10, 8) NOT NULL,
    lng DECIMAL(11, 8) NOT NULL,
    accuracy DECIMAL(6, 2) NOT NULL, -- meters
    heading DECIMAL(5, 2), -- degrees (0-360)
    speed DECIMAL(5, 2), -- m/s
    
    -- Metadata
    country_code VARCHAR(2) NOT NULL,
    device_id VARCHAR(100),
    
    PRIMARY KEY (time, driver_id)
);

-- Convert to TimescaleDB hypertable
SELECT create_hypertable(
    'driver_locations',
    'time',
    chunk_time_interval => INTERVAL '1 day'
);

-- Partitioning by country + time
SELECT add_dimension(
    'driver_locations',
    'country_code',
    number_partitions => 6
);

-- Compression (reduce storage by 95%)
ALTER TABLE driver_locations SET (
    timescaledb.compress,
    timescaledb.compress_segmentby = 'driver_id,country_code',
    timescaledb.compress_orderby = 'time DESC'
);

-- Auto-compress data older than 7 days
SELECT add_compression_policy(
    'driver_locations',
    INTERVAL '7 days'
);

-- Retention policy (delete after 1 month)
SELECT add_retention_policy(
    'driver_locations',
    INTERVAL '1 month'
);

-- Archive to S3 before deletion
SELECT add_archival_policy(
    'driver_locations',
    INTERVAL '1 month',
    's3://grab-location-archive/'
);
```

### Why TimescaleDB?

**Comparison**:

| Feature | PostgreSQL | TimescaleDB | MongoDB |
|---------|-----------|-------------|---------|
| Insert throughput | 50k/s | 300k/s ✅ | 200k/s |
| Query speed (time range) | Slow | Fast ✅ | Medium |
| Compression | None | 95% ✅ | 60% |
| SQL support | ✅ | ✅ | ❌ |
| Storage cost | High | Low ✅ | Medium |

**Calculation**:
```
100k drivers × 1 update/3s × 60s × 60min × 24h = 2.88B records/day
Without compression: 2.88B × 100 bytes = 288 GB/day
With compression: 288 GB × 5% = 14.4 GB/day ✅

Cost: $0.10/GB/month → $43.2/month vs $864/month
```

**Justification**: Save $820/month just on storage!

---

## 4.2 Caching Strategy

### Redis Cache Layers

```typescript
// Multi-level caching
class CacheManager {
  // L1: In-memory (fastest, but single server)
  private memoryCache: Map<string, any> = new Map();
  
  // L2: Redis (fast, distributed)
  private redis: Redis;
  
  async get(key: string): Promise<any> {
    // L1: Check memory first
    if (this.memoryCache.has(key)) {
      return this.memoryCache.get(key);
    }
    
    // L2: Check Redis
    const cached = await this.redis.get(key);
    if (cached) {
      // Populate L1
      const data = JSON.parse(cached);
      this.memoryCache.set(key, data);
      return data;
    }
    
    // Cache miss
    return null;
  }
  
  async set(key: string, value: any, ttl: number) {
    // Set in both layers
    this.memoryCache.set(key, value);
    await this.redis.setex(key, ttl, JSON.stringify(value));
    
    // Auto-cleanup L1 after TTL
    setTimeout(() => {
      this.memoryCache.delete(key);
    }, ttl * 1000);
  }
}

// Cache usage examples
class OrderService {
  async getOrder(orderId: string): Promise<Order> {
    // Try cache first
    const cached = await cache.get(`order:${orderId}`);
    if (cached) return cached;
    
    // Cache miss - get from DB
    const order = await db.query(
      'SELECT * FROM orders WHERE id = $1',
      [orderId]
    );
    
    // Cache for 5 minutes
    await cache.set(`order:${orderId}`, order, 300);
    
    return order;
  }
  
  async updateOrderStatus(orderId: string, status: string) {
    // Update DB
    await db.query(
      'UPDATE orders SET status = $1 WHERE id = $2',
      [status, orderId]
    );
    
    // Invalidate cache
    await cache.del(`order:${orderId}`);
    
    // Broadcast update
    await kafka.publish('status_changes', { orderId, status });
  }
}
```

### Cache Invalidation Strategy

**Problem**: Keeping cache in sync with DB  
**Solutions**:

1. **Write-Through**: Update DB + cache simultaneously
   - ✅ Always consistent
   - ❌ Slower writes

2. **Write-Behind**: Update cache first, DB async
   - ✅ Faster writes
   - ❌ Risk of data loss

3. **Cache Invalidation** (Our choice): Delete cache on update
   - ✅ Simple
   - ✅ Eventually consistent
   - ❌ Cache miss on next read

**Why Cache Invalidation**:
- Order data changes rarely (maybe 5-10 status updates per order)
- Acceptable to have cache miss on status change
- Simpler to implement and reason about

---

# PART 5: Scalability, Security, Monitoring (10 min)

## 5.1 Scalability Analysis

### Capacity Planning

```
Current Requirements:
- 100k concurrent users
- 3-second location updates

Calculations:
- Location updates/sec: 100k ÷ 3 = 33,333 updates/sec
- Peak (5x average): 166,665 updates/sec
- Data size per update: ~200 bytes (compressed)
- Bandwidth: 166k × 200 bytes = 33.3 MB/sec = 266 Mbps

Database writes/sec:
- Locations: 33k writes/sec
- Status updates: ~1k writes/sec
- Total: 34k writes/sec

Database reads/sec (assuming 10 reads per write):
- 340k reads/sec
```

### Scaling Strategy

| Component | Current Capacity | Scaling Strategy |
|-----------|-----------------|------------------|
| **API Servers** | 10k req/s each | Horizontal (auto-scale) |
| **WebSocket Servers** | 2k conn each | Horizontal (50+ pods) |
| **Kafka** | 1M msg/s cluster | Add brokers, increase partitions |
| **PostgreSQL** | 40k writes/s | Read replicas (5x), write sharding |
| **TimescaleDB** | 300k writes/s | Vertical scaling sufficient |
| **Redis** | 100k ops/s | Redis Cluster (6 nodes) |

### Bottleneck Identification

```typescript
// Performance monitoring
class PerformanceMonitor {
  async identifyBottlenecks() {
    const metrics = {
      // Measure end-to-end latency
      e2eLatency: await this.measureE2ELatency(),
      
      // Measure each component
      kafkaLatency: await this.measureKafkaLatency(),
      dbWriteLatency: await this.measureDBLatency(),
      wsLatency: await this.measureWSLatency(),
      
      // Resource utilization
      cpuUsage: await this.getCPUUsage(),
      memoryUsage: await this.getMemoryUsage(),
      networkUsage: await this.getNetworkUsage(),
    };
    
    // Alert if any component > threshold
    if (metrics.kafkaLatency > 100) {
      this.alert('Kafka latency high', metrics.kafkaLatency);
    }
    
    return metrics;
  }
}
```

---

## 5.2 Security Considerations

### 1. Authentication & Authorization

```typescript
// JWT-based authentication
interface JWTPayload {
  userId: string;
  role: 'customer' | 'driver' | 'admin';
  permissions: string[];
  exp: number; // Expiry
}

class AuthService {
  async authenticate(req: Request): Promise<JWTPayload> {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      throw new UnauthorizedError('No token provided');
    }
    
    try {
      // Verify JWT
      const payload = jwt.verify(token, process.env.JWT_SECRET) as JWTPayload;
      
      // Check expiry
      if (Date.now() > payload.exp * 1000) {
        throw new UnauthorizedError('Token expired');
      }
      
      // Check if token is blacklisted (logout)
      const isBlacklisted = await this.redis.exists(`blacklist:${token}`);
      if (isBlacklisted) {
        throw new UnauthorizedError('Token invalidated');
      }
      
      return payload;
    } catch (error) {
      throw new UnauthorizedError('Invalid token');
    }
  }
  
  async authorize(user: JWTPayload, resource: string, action: string): Promise<boolean> {
    // Role-based access control
    const permissions = {
      customer: ['view:own_order', 'update:own_profile'],
      driver: ['view:assigned_orders', 'update:location', 'update:order_status'],
      admin: ['view:all_orders', 'view:analytics', 'manage:users'],
    };
    
    const requiredPermission = `${action}:${resource}`;
    const userPermissions = permissions[user.role];
    
    return userPermissions.includes(requiredPermission);
  }
}
```

### 2. Rate Limiting (Prevent DDoS)

```typescript
// Redis-based rate limiter
class RateLimiter {
  async checkLimit(userId: string, limit: number = 100, window: number = 60): Promise<boolean> {
    const key = `ratelimit:${userId}:${Math.floor(Date.now() / 1000 / window)}`;
    
    const current = await this.redis.incr(key);
    
    if (current === 1) {
      // First request in window, set expiry
      await this.redis.expire(key, window);
    }
    
    if (current > limit) {
      throw new RateLimitError(`Too many requests. Max ${limit} per ${window}s`);
    }
    
    return true;
  }
}

// Usage in API endpoint
app.post('/api/orders/:id/location', async (req, res) => {
  const { userId } = req.auth;
  
  // Check rate limit (100 requests per minute)
  await rateLimiter.checkLimit(userId, 100, 60);
  
  // Process request
  await trackingService.updateLocation(req.body);
  
  res.json({ success: true });
});
```

### 3. Data Privacy & Compliance

```typescript
// GDPR compliance - data anonymization
class PrivacyService {
  async anonymizeUserData(userId: string) {
    // Hash or remove PII
    await db.query(`
      UPDATE users
      SET
        email = md5(email),
        phone = md5(phone),
        name = 'Anonymous User'
      WHERE id = $1
    `, [userId]);
    
    // Keep delivery locations but remove user link
    await db.query(`
      UPDATE orders
      SET user_id = NULL
      WHERE user_id = $1
    `, [userId]);
  }
  
  async exportUserData(userId: string): Promise<UserDataExport> {
    // GDPR: Right to data portability
    const [user, orders, locations] = await Promise.all([
      db.query('SELECT * FROM users WHERE id = $1', [userId]),
      db.query('SELECT * FROM orders WHERE user_id = $1', [userId]),
      db.query('SELECT * FROM driver_locations WHERE order_id IN (SELECT id FROM orders WHERE user_id = $1)', [userId]),
    ]);
    
    return {
      user,
      orders,
      locations,
      exportedAt: new Date(),
    };
  }
}

// Regional data storage (data residency)
class RegionalRouter {
  getDatabaseForCountry(countryCode: string): Database {
    const dbMap = {
      SG: 'postgres://sg-db.grab.com',
      VN: 'postgres://vn-db.grab.com',
      EU: 'postgres://eu-db.grab.com', // GDPR compliance
    };
    
    return new Database(dbMap[countryCode]);
  }
}
```

### 4. Input Validation

```typescript
// Prevent injection attacks
import { z } from 'zod';

const LocationUpdateSchema = z.object({
  orderId: z.string().uuid(),
  driverId: z.string().uuid(),
  location: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
    accuracy: z.number().min(0).max(10000), // Max 10km accuracy
    heading: z.number().min(0).max(360).optional(),
    speed: z.number().min(0).max(50).optional(), // Max 50 m/s = 180 km/h
  }),
});

async function handleLocationUpdate(req: Request) {
  // Validate input
  const validated = LocationUpdateSchema.parse(req.body);
  
  // SQL injection protection (using parameterized queries)
  await db.query(
    'INSERT INTO driver_locations (order_id, driver_id, lat, lng) VALUES ($1, $2, $3, $4)',
    [validated.orderId, validated.driverId, validated.location.lat, validated.location.lng]
  );
}
```

---

## 5.3 Monitoring & Observability

### 1. Key Metrics to Track

```typescript
// Monitoring dashboards
const Metrics = {
  // Business Metrics
  activeOrders: 'gauge',
  ordersPerMinute: 'counter',
  avgDeliveryTime: 'histogram',
  
  // Performance Metrics
  locationUpdateLatency: 'histogram', // P50, P95, P99
  apiResponseTime: 'histogram',
  wsConnectionCount: 'gauge',
  
  // System Metrics
  cpuUsage: 'gauge',
  memoryUsage: 'gauge',
  kafkaLag: 'gauge',
  dbConnections: 'gauge',
  
  // Error Metrics
  errorRate: 'counter',
  wsDisconnects: 'counter',
  dbTimeouts: 'counter',
};

// Prometheus metrics
import { Registry, Histogram, Counter, Gauge } from 'prom-client';

const register = new Registry();

const locationUpdateLatency = new Histogram({
  name: 'location_update_latency_seconds',
  help: 'Latency of location updates',
  buckets: [0.1, 0.5, 1, 2, 5], // seconds
  registers: [register],
});

const wsConnectionCount = new Gauge({
  name: 'websocket_connections_total',
  help: 'Number of active WebSocket connections',
  registers: [register],
});

// Track metrics
class MetricsCollector {
  async trackLocationUpdate(startTime: number) {
    const duration = (Date.now() - startTime) / 1000;
    locationUpdateLatency.observe(duration);
    
    // Alert if P99 > 3 seconds (our requirement)
    if (duration > 3) {
      this.sendAlert('Location update slow', duration);
    }
  }
  
  trackWSConnection(action: 'connect' | 'disconnect') {
    if (action === 'connect') {
      wsConnectionCount.inc();
    } else {
      wsConnectionCount.dec();
    }
  }
}
```

### 2. Distributed Tracing

```typescript
// OpenTelemetry for distributed tracing
import { trace } from '@opentelemetry/api';

const tracer = trace.getTracer('grab-tracking-service');

async function handleLocationUpdate(req: Request) {
  // Start span
  const span = tracer.startSpan('handle_location_update');
  
  try {
    // Add metadata
    span.setAttribute('order_id', req.body.orderId);
    span.setAttribute('driver_id', req.body.driverId);
    
    // Child spans for each operation
    const kafkaSpan = tracer.startSpan('publish_to_kafka', { parent: span });
    await kafka.publish('location_updates', req.body);
    kafkaSpan.end();
    
    const dbSpan = tracer.startSpan('insert_to_db', { parent: span });
    await db.insertLocation(req.body);
    dbSpan.end();
    
    const wsSpan = tracer.startSpan('broadcast_to_ws', { parent: span });
    await wsServer.broadcast(req.body.orderId, req.body);
    wsSpan.end();
    
    span.setStatus({ code: SpanStatusCode.OK });
  } catch (error) {
    span.recordException(error);
    span.setStatus({ code: SpanStatusCode.ERROR });
    throw error;
  } finally {
    span.end();
  }
}

// Visualize in Jaeger UI:
// handleLocationUpdate (50ms)
//   ├─ publish_to_kafka (10ms)
//   ├─ insert_to_db (30ms) ← Bottleneck!
//   └─ broadcast_to_ws (5ms)
```

### 3. Logging Strategy

```typescript
// Structured logging
import winston from 'winston';

const logger = winston.createLogger({
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    // CloudWatch / ELK Stack
    new winston.transports.File({ filename: 'app.log' }),
  ],
});

// Log with context
logger.info('Location updated', {
  orderId: 'abc-123',
  driverId: 'drv-456',
  latency: 150, // ms
  accuracy: 5, // meters
  region: 'sg',
});

// Error logging with stack trace
try {
  await updateLocation(data);
} catch (error) {
  logger.error('Location update failed', {
    orderId: data.orderId,
    error: error.message,
    stack: error.stack,
  });
}
```

### 4. Alerting

```yaml
# AlertManager rules
groups:
  - name: tracking_alerts
    rules:
      # High latency
      - alert: HighLocationUpdateLatency
        expr: histogram_quantile(0.99, location_update_latency_seconds) > 3
        for: 5m
        annotations:
          summary: "P99 latency > 3s for {{ $labels.region }}"
        
      # Low accuracy
      - alert: LowLocationAccuracy
        expr: avg(location_accuracy_meters) > 100
        for: 10m
        annotations:
          summary: "Average accuracy > 100m"
      
      # High error rate
      - alert: HighErrorRate
        expr: rate(errors_total[5m]) > 0.05
        for: 5m
        annotations:
          summary: "Error rate > 5%"
      
      # WebSocket disconnects
      - alert: HighWSDisconnectRate
        expr: rate(ws_disconnects_total[1m]) > 100
        for: 2m
        annotations:
          summary: "Too many WS disconnects"
```

---

# PART 6: Testing Strategy (5 min)

## 6.1 Testing Pyramid

```
        /\
       /E2E\         10% - End-to-end tests
      /______\
     /        \
    /Integration\ 30% - Integration tests
   /____________\
  /              \
 /  Unit Tests    \  60% - Unit tests
/__________________\
```

## 6.2 Unit Tests

```typescript
// Unit test example - Location validation
describe('LocationValidator', () => {
  describe('validateLocation', () => {
    it('should accept valid location', () => {
      const location = {
        lat: 1.3521,
        lng: 103.8198,
        accuracy: 10,
      };
      
      const result = validateLocation(location);
      
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
    
    it('should reject invalid latitude', () => {
      const location = {
        lat: 91, // Invalid: > 90
        lng: 103.8198,
        accuracy: 10,
      };
      
      const result = validateLocation(location);
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Invalid latitude');
    });
    
    it('should reject low accuracy', () => {
      const location = {
        lat: 1.3521,
        lng: 103.8198,
        accuracy: 200, // > 100m threshold
      };
      
      const result = validateLocation(location);
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Accuracy too low');
    });
  });
});
```

## 6.3 Integration Tests

```typescript
// Integration test - Kafka → DB flow
describe('Location Update Integration', () => {
  let kafka: Kafka;
  let db: Database;
  
  beforeAll(async () => {
    // Setup test instances
    kafka = await setupTestKafka();
    db = await setupTestDatabase();
  });
  
  afterAll(async () => {
    await kafka.disconnect();
    await db.close();
  });
  
  it('should process location update end-to-end', async () => {
    const location = {
      orderId: 'test-order-123',
      driverId: 'test-driver-456',
      location: { lat: 1.3521, lng: 103.8198, accuracy: 5 },
    };
    
    // Publish to Kafka
    await kafka.publish('location_updates', location);
    
    // Wait for processing
    await sleep(1000);
    
    // Verify in database
    const stored = await db.query(
      'SELECT * FROM driver_locations WHERE order_id = $1',
      [location.orderId]
    );
    
    expect(stored).toHaveLength(1);
    expect(stored[0].lat).toBe(location.location.lat);
    expect(stored[0].lng).toBe(location.location.lng);
  });
});
```

## 6.4 Load Tests

```typescript
// Load test with k6
import http from 'k6/http';
import { check } from 'k6';
import { Rate } from 'k6/metrics';

const errorRate = new Rate('errors');

export const options = {
  stages: [
    { duration: '5m', target: 10000 },   // Ramp up to 10k users
    { duration: '10m', target: 100000 }, // Ramp to 100k users
    { duration: '5m', target: 100000 },  // Stay at 100k
    { duration: '5m', target: 0 },       // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(99)<500'], // 99% of requests < 500ms
    errors: ['rate<0.01'], // Error rate < 1%
  },
};

export default function () {
  const location = {
    orderId: `order-${__VU}`,
    driverId: `driver-${__VU}`,
    location: {
      lat: 1.3521 + Math.random() * 0.01,
      lng: 103.8198 + Math.random() * 0.01,
      accuracy: 5,
    },
  };
  
  const res = http.post(
    'https://api.grab.com/v1/tracking/location',
    JSON.stringify(location),
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  
  const success = check(res, {
    'status is 200': (r) => r.status === 200,
    'latency < 500ms': (r) => r.timings.duration < 500,
  });
  
  errorRate.add(!success);
}
```

## 6.5 Chaos Engineering

```typescript
// Chaos testing - simulate failures
describe('Resilience Tests', () => {
  it('should handle Kafka failure gracefully', async () => {
    // Stop Kafka
    await kafka.stop();
    
    // Try to send location update
    const result = await trackingService.updateLocation(testLocation);
    
    // Should fall back to direct DB write
    expect(result.fallbackUsed).toBe(true);
    
    // Verify data still saved
    const stored = await db.getLocation(testLocation.orderId);
    expect(stored).toBeDefined();
    
    // Restart Kafka
    await kafka.start();
  });
  
  it('should handle high latency', async () => {
    // Inject 2s delay
    await network.setLatency(2000);
    
    const start = Date.now();
    await trackingService.updateLocation(testLocation);
    const duration = Date.now() - start;
    
    // Should timeout and retry
    expect(duration).toBeLessThan(5000);
    
    await network.resetLatency();
  });
});
```

---

# PART 7: Discussion & Questions (5 min)

## Common Follow-up Questions

### Q1: "How would you handle a sudden spike (10x traffic)?"

**Answer**:
```
Short-term (immediate):
1. Auto-scaling kicks in (HPA scales pods)
2. Rate limiting protects backend
3. CDN handles static assets
4. Database read replicas absorb read load

Medium-term (minutes):
1. Add more WebSocket servers
2. Increase Kafka partitions for parallelism
3. Add more database connections

Long-term (hours):
1. Analyze bottlenecks from metrics
2. Optimize slow queries
3. Add more database shards if needed
```

---

### Q2: "What if WebSocket connection keeps dropping?"

**Answer**:
```
Client-side:
1. Exponential backoff retry (1s, 2s, 4s, 8s, max 30s)
2. Fallback to HTTP polling after 5 failures
3. Show "reconnecting" UI to user

Server-side:
1. Check WebSocket server health
2. Monitor error logs for patterns
3. Increase connection timeout if needed
4. Add more WebSocket servers if at capacity

Network issues:
1. Use WebSocket over WSS (TLS)
2. Implement heartbeat/ping-pong
3. Consider using long-polling as fallback
```

---

### Q3: "How do you ensure data consistency across regions?"

**Answer**:
```
Strategy: Eventual consistency with conflict resolution

1. Write to regional database first
2. Async replication to other regions
3. Conflict resolution:
   - Last-write-wins (timestamp-based)
   - CRDT for concurrent updates

Example:
- Order created in Singapore → SG database
- User in Vietnam views order → VN replica (may be slightly stale)
- Driver updates in Singapore → propagates to VN in <1s

Trade-off: Consistency vs Latency
- Strong consistency = slower (cross-region writes)
- Eventual consistency = faster (local writes)

For critical data (payments): Use strong consistency
For tracking data: Eventual consistency is acceptable
```

---

### Q4: "How would you optimize costs?"

**Answer**:
```
Current cost breakdown (estimated):
- WebSocket servers (50 pods): $2000/month
- Databases (PostgreSQL + TimescaleDB): $1500/month
- Kafka cluster: $1000/month
- Redis: $300/month
- S3 storage: $100/month
- Total: ~$5000/month for 100k users

Optimization strategies:
1. Compression: Save 95% on storage (already implemented)
2. Archival: Move old data to S3 ($0.023/GB vs $0.10/GB)
3. Spot instances: 60% cheaper for stateless services
4. Reserved instances: 40% cheaper for databases
5. CDN caching: Reduce origin requests by 80%
6. Auto-scaling: Scale down during off-peak hours

Potential savings: ~40% → $3000/month
```

---

## Your Experience Discussion

**Be prepared to discuss**:

1. **Past projects**:
   - "In my previous role at [Company], I built a similar real-time tracking system..."
   - Technical challenges faced
   - How you overcame them
   - Lessons learned

2. **Design decisions you made**:
   - "We chose WebSocket over polling because..."
   - "We partitioned the database by country to..."
   - Trade-offs you considered

3. **Failures and learnings**:
   - "We initially used MongoDB but switched to TimescaleDB because..."
   - What you would do differently now

4. **Metrics and impact**:
   - "Reduced latency from 2s to 300ms"
   - "Scaled from 10k to 100k users"
   - "Saved $10k/month in costs"

---

## Key Takeaways for Interview

### ✅ DO:
1. **Ask clarifying questions** - Show you think deeply
2. **Justify every decision** - "I chose X because..."
3. **Discuss trade-offs** - "X is better for Y but worse for Z"
4. **Think aloud** - Let interviewer follow your thought process
5. **Draw diagrams** - Visual helps communicate better
6. **Admit unknowns** - "I don't know but I would learn by..."

### ❌ DON'T:
1. Jump straight to solution without understanding requirements
2. Choose technology just because it's trendy
3. Ignore edge cases and failures
4. Over-engineer for requirements you don't have
5. Forget about monitoring and testing
6. Be afraid to ask questions

---

## Final Checklist

Before ending interview:

- [ ] Did I cover all functional requirements?
- [ ] Did I address all non-functional requirements?
- [ ] Did I justify major design decisions?
- [ ] Did I discuss scalability?
- [ ] Did I mention security?
- [ ] Did I include monitoring?
- [ ] Did I discuss testing?
- [ ] Did I consider costs?
- [ ] Did I mention trade-offs?
- [ ] Did I leave time for questions?

---

**Good luck! Remember: It's not about having the "perfect" solution, it's about demonstrating your thought process and ability to make informed decisions.** 🚀

