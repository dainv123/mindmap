# 🏗️ System Design Scenarios - Grab Interview

## Các scenario phổ biến cho Grab interview

---

## 1. 🍔 Grab Food Ordering System

### Requirements
**Functional:**
- Người dùng browse restaurants và menu
- Đặt món và theo dõi delivery
- Real-time location tracking
- Payment processing
- Rating & reviews

**Non-functional:**
- Handle 100k+ concurrent users
- Low latency (< 200ms for search)
- 99.9% availability
- Scalable to multiple countries

### Architecture

```
┌─────────────────┐
│  Mobile/Web App │
└────────┬────────┘
         │
    ┌────▼─────┐
    │   CDN    │ (Static assets)
    └────┬─────┘
         │
┌────────▼─────────────┐
│   Load Balancer      │
│  (NGINX/AWS ALB)     │
└────────┬─────────────┘
         │
    ┌────▼────┬────────┬──────────┬─────────┐
    │         │        │          │         │
┌───▼───┐ ┌──▼──┐ ┌──▼──┐  ┌────▼────┐ ┌──▼────┐
│ User  │ │Rest │ │Order│  │Delivery │ │Payment│
│Service│ │Svc  │ │Svc  │  │Service  │ │Service│
└───┬───┘ └──┬──┘ └──┬──┘  └────┬────┘ └───┬───┘
    │        │       │          │          │
    └────────┴───────┴──────────┴──────────┘
                     │
            ┌────────▼────────┐
            │  Message Queue  │
            │   (Kafka/SQS)   │
            └────────┬────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
  ┌─────▼──────┐          ┌──────▼─────┐
  │  Database  │          │   Cache    │
  │ (Sharded)  │          │  (Redis)   │
  └────────────┘          └────────────┘
```

### Database Design

```sql
-- Users table
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    address_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_phone (phone)
);

-- Restaurants table
CREATE TABLE restaurants (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    cuisine_type VARCHAR(100),
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    rating DECIMAL(3, 2),
    is_active BOOLEAN DEFAULT true,
    operating_hours JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_location (latitude, longitude),
    INDEX idx_rating (rating DESC)
);

-- Menu items
CREATE TABLE menu_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    restaurant_id BIGINT NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100),
    is_available BOOLEAN DEFAULT true,
    image_url VARCHAR(500),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
    INDEX idx_restaurant (restaurant_id, is_available)
);

-- Orders
CREATE TABLE orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    restaurant_id BIGINT NOT NULL,
    driver_id BIGINT,
    status ENUM('pending', 'confirmed', 'preparing', 'ready', 'picked_up', 'delivered', 'cancelled'),
    subtotal DECIMAL(10, 2),
    delivery_fee DECIMAL(10, 2),
    tax DECIMAL(10, 2),
    total DECIMAL(10, 2),
    delivery_address TEXT,
    delivery_latitude DECIMAL(10, 8),
    delivery_longitude DECIMAL(11, 8),
    estimated_delivery_time TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
    INDEX idx_status_created (status, created_at),
    INDEX idx_user_status (user_id, status)
);

-- Order items
CREATE TABLE order_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    menu_item_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    special_instructions TEXT,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
);

-- Drivers
CREATE TABLE drivers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    vehicle_type VARCHAR(50),
    license_plate VARCHAR(20),
    is_available BOOLEAN DEFAULT true,
    current_latitude DECIMAL(10, 8),
    current_longitude DECIMAL(11, 8),
    rating DECIMAL(3, 2),
    INDEX idx_available_location (is_available, current_latitude, current_longitude)
);
```

### Key Design Decisions

**1. Restaurant Search**
```javascript
// Use Elasticsearch for fast search with geo-location
const searchRestaurants = async (query, userLocation, filters) => {
  const searchParams = {
    index: 'restaurants',
    body: {
      query: {
        bool: {
          must: [
            {
              multi_match: {
                query: query,
                fields: ['name^2', 'cuisine_type', 'menu_items.name']
              }
            }
          ],
          filter: [
            {
              geo_distance: {
                distance: '5km',
                location: {
                  lat: userLocation.lat,
                  lon: userLocation.lon
                }
              }
            },
            {
              term: { is_active: true }
            }
          ]
        }
      },
      sort: [
        {
          _geo_distance: {
            location: {
              lat: userLocation.lat,
              lon: userLocation.lon
            },
            order: 'asc',
            unit: 'km'
          }
        },
        { rating: 'desc' }
      ],
      size: 20
    }
  };

  return await esClient.search(searchParams);
};
```

**2. Real-time Order Tracking**
```javascript
// WebSocket for real-time updates
io.on('connection', (socket) => {
  socket.on('subscribe_order', async (orderId) => {
    // Verify user has access to this order
    const order = await Order.findById(orderId);
    if (!order) return;

    socket.join(`order_${orderId}`);

    // Send current order status
    socket.emit('order_status', {
      orderId,
      status: order.status,
      estimatedTime: order.estimated_delivery_time,
      driverLocation: order.driver_location
    });
  });

  socket.on('unsubscribe_order', (orderId) => {
    socket.leave(`order_${orderId}`);
  });
});

// Broadcast updates when order status changes
const updateOrderStatus = async (orderId, newStatus) => {
  await Order.update({ id: orderId }, { status: newStatus });

  // Broadcast to all subscribers
  io.to(`order_${orderId}`).emit('order_status_changed', {
    orderId,
    status: newStatus,
    timestamp: new Date()
  });
};
```

**3. Driver Matching Algorithm**
```javascript
const findNearestDriver = async (orderLocation) => {
  // Use geohashing for efficient location queries
  const drivers = await db.query(`
    SELECT id, name, current_latitude, current_longitude,
           (6371 * acos(
             cos(radians(?)) * cos(radians(current_latitude)) *
             cos(radians(current_longitude) - radians(?)) +
             sin(radians(?)) * sin(radians(current_latitude))
           )) AS distance
    FROM drivers
    WHERE is_available = true
      AND current_latitude BETWEEN ? AND ?
      AND current_longitude BETWEEN ? AND ?
    HAVING distance < 5
    ORDER BY distance ASC
    LIMIT 10
  `, [
    orderLocation.lat,
    orderLocation.lon,
    orderLocation.lat,
    orderLocation.lat - 0.05,
    orderLocation.lat + 0.05,
    orderLocation.lon - 0.05,
    orderLocation.lon + 0.05
  ]);

  // Score drivers based on multiple factors
  const scoredDrivers = drivers.map(driver => ({
    ...driver,
    score: calculateDriverScore(driver)
  }));

  return scoredDrivers.sort((a, b) => b.score - a.score)[0];
};

const calculateDriverScore = (driver) => {
  const distanceScore = 1 / (driver.distance + 1); // Closer is better
  const ratingScore = driver.rating / 5; // Normalize rating
  const availabilityScore = driver.is_available ? 1 : 0;

  return (
    distanceScore * 0.5 +
    ratingScore * 0.3 +
    availabilityScore * 0.2
  );
};
```

**4. Caching Strategy**
```javascript
// Multi-level caching
class CacheManager {
  constructor() {
    this.localCache = new Map(); // In-memory for very hot data
    this.redis = new Redis();     // Distributed cache
  }

  async getRestaurantMenu(restaurantId) {
    const cacheKey = `menu:${restaurantId}`;

    // L1: Check local cache
    if (this.localCache.has(cacheKey)) {
      return this.localCache.get(cacheKey);
    }

    // L2: Check Redis
    const cached = await this.redis.get(cacheKey);
    if (cached) {
      const data = JSON.parse(cached);
      this.localCache.set(cacheKey, data);
      return data;
    }

    // L3: Get from database
    const menu = await db.query(
      'SELECT * FROM menu_items WHERE restaurant_id = ? AND is_available = true',
      [restaurantId]
    );

    // Cache for 5 minutes
    await this.redis.setex(cacheKey, 300, JSON.stringify(menu));
    this.localCache.set(cacheKey, menu);

    return menu;
  }

  async invalidateRestaurantCache(restaurantId) {
    const cacheKey = `menu:${restaurantId}`;
    this.localCache.delete(cacheKey);
    await this.redis.del(cacheKey);
  }
}
```

**5. Handling Peak Hours**
```javascript
// Auto-scaling configuration
const autoScaling = {
  // Horizontal pod autoscaler (Kubernetes)
  minReplicas: 3,
  maxReplicas: 20,
  targetCPUUtilization: 70,
  targetMemoryUtilization: 80,

  // Database read replicas
  readReplicas: {
    min: 2,
    max: 10,
    scaleUpThreshold: 80, // CPU %
    scaleDownThreshold: 30
  },

  // Queue processing
  workers: {
    min: 5,
    max: 50,
    scaleMetric: 'queue_depth',
    scaleUpThreshold: 100,
    scaleDownThreshold: 10
  }
};

// Circuit breaker for external services
class CircuitBreaker {
  constructor(threshold = 5, timeout = 60000) {
    this.failureCount = 0;
    this.threshold = threshold;
    this.timeout = timeout;
    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.nextAttempt = Date.now();
  }

  async execute(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttempt) {
        throw new Error('Circuit breaker is OPEN');
      }
      this.state = 'HALF_OPEN';
    }

    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  onSuccess() {
    this.failureCount = 0;
    this.state = 'CLOSED';
  }

  onFailure() {
    this.failureCount++;
    if (this.failureCount >= this.threshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.timeout;
    }
  }
}

// Rate limiting
const rateLimiter = new Map();

const checkRateLimit = async (userId, limit = 100, window = 60000) => {
  const now = Date.now();
  const userRequests = rateLimiter.get(userId) || [];

  // Remove old requests
  const validRequests = userRequests.filter(
    timestamp => now - timestamp < window
  );

  if (validRequests.length >= limit) {
    throw new Error('Rate limit exceeded');
  }

  validRequests.push(now);
  rateLimiter.set(userId, validRequests);

  return true;
};
```

---

## 2. 🚗 Grab Ride Booking System

### Requirements
- Match passengers with drivers
- Real-time location tracking
- Fare calculation
- ETA estimation
- Surge pricing during peak hours

### Architecture Highlights

**Driver Matching Service**:
```javascript
const matchDriver = async (ride) => {
  const {
    pickupLocation,
    dropoffLocation,
    vehicleType,
    userId
  } = ride;

  // 1. Find available drivers within radius
  const nearbyDrivers = await findNearbyDrivers(
    pickupLocation,
    vehicleType,
    radius = 5000 // 5km
  );

  if (nearbyDrivers.length === 0) {
    // Expand search radius
    return await findNearbyDrivers(pickupLocation, vehicleType, 10000);
  }

  // 2. Calculate ETA for each driver
  const driversWithETA = await Promise.all(
    nearbyDrivers.map(async (driver) => {
      const eta = await calculateETA(
        driver.currentLocation,
        pickupLocation
      );
      return { ...driver, eta };
    })
  );

  // 3. Score and rank drivers
  const rankedDrivers = driversWithETA
    .map(driver => ({
      ...driver,
      score: calculateMatchScore(driver, ride)
    }))
    .sort((a, b) => b.score - a.score);

  // 4. Send ride request to top drivers
  const selectedDrivers = rankedDrivers.slice(0, 3);

  for (const driver of selectedDrivers) {
    const accepted = await sendRideRequest(driver.id, ride);
    if (accepted) {
      return createRide(ride, driver);
    }
  }

  throw new Error('No driver available');
};

const calculateMatchScore = (driver, ride) => {
  const etaScore = 1 / (driver.eta / 60 + 1); // Normalize ETA
  const ratingScore = driver.rating / 5;
  const acceptanceScore = driver.acceptanceRate;

  return (
    etaScore * 0.4 +
    ratingScore * 0.4 +
    acceptanceScore * 0.2
  );
};
```

**Surge Pricing**:
```javascript
const calculateSurgeMultiplier = async (location, time) => {
  // Get demand and supply data
  const [demandCount, supplyCount] = await Promise.all([
    getRideRequestsInArea(location, last15Minutes),
    getAvailableDriversInArea(location)
  ]);

  const demandSupplyRatio = demandCount / (supplyCount || 1);

  // Calculate surge multiplier
  let surgeMultiplier = 1.0;

  if (demandSupplyRatio > 3) {
    surgeMultiplier = 2.5;
  } else if (demandSupplyRatio > 2) {
    surgeMultiplier = 2.0;
  } else if (demandSupplyRatio > 1.5) {
    surgeMultiplier = 1.5;
  }

  // Additional surge for bad weather, special events
  const weatherMultiplier = await getWeatherMultiplier(location);
  const eventMultiplier = await getEventMultiplier(location, time);

  surgeMultiplier *= weatherMultiplier * eventMultiplier;

  // Cap maximum surge
  return Math.min(surgeMultiplier, 3.0);
};

const calculateFare = async (ride) => {
  const {
    distance,      // in km
    duration,      // in minutes
    pickupLocation,
    vehicleType
  } = ride;

  // Base rates
  const rates = {
    'GrabCar': { base: 15000, perKm: 5000, perMin: 1000 },
    'GrabBike': { base: 10000, perKm: 3000, perMin: 500 },
    'GrabTaxi': { base: 20000, perKm: 7000, perMin: 1500 }
  };

  const rate = rates[vehicleType];

  // Calculate base fare
  let fare = rate.base + (distance * rate.perKm) + (duration * rate.perMin);

  // Apply surge pricing
  const surgeMultiplier = await calculateSurgeMultiplier(
    pickupLocation,
    new Date()
  );

  fare *= surgeMultiplier;

  return {
    baseFare: rate.base,
    distanceFare: distance * rate.perKm,
    timeFare: duration * rate.perMin,
    surgeMultiplier,
    totalFare: Math.round(fare)
  };
};
```

---

## 3. 💳 Payment Processing System

### Requirements
- Multiple payment methods (credit card, e-wallet, cash)
- PCI compliance
- Fraud detection
- Refund processing
- Transaction history

### Architecture

```javascript
class PaymentService {
  constructor() {
    this.paymentGateways = {
      stripe: new StripeGateway(),
      paypal: new PayPalGateway(),
      grabpay: new GrabPayGateway()
    };
    this.fraudDetector = new FraudDetector();
  }

  async processPayment(paymentRequest) {
    const {
      orderId,
      userId,
      amount,
      currency,
      paymentMethod,
      paymentDetails
    } = paymentRequest;

    // 1. Validate request
    this.validatePaymentRequest(paymentRequest);

    // 2. Check for fraud
    const fraudScore = await this.fraudDetector.analyze({
      userId,
      amount,
      paymentMethod,
      userHistory: await this.getUserHistory(userId)
    });

    if (fraudScore > 0.8) {
      await this.flagForReview(paymentRequest, fraudScore);
      throw new Error('Payment flagged for review');
    }

    // 3. Process payment with idempotency
    const idempotencyKey = `payment_${orderId}_${Date.now()}`;

    try {
      const gateway = this.paymentGateways[paymentMethod.gateway];

      const result = await gateway.charge({
        amount,
        currency,
        paymentDetails,
        idempotencyKey,
        metadata: {
          orderId,
          userId
        }
      });

      // 4. Save transaction
      await this.saveTransaction({
        orderId,
        userId,
        amount,
        currency,
        status: 'success',
        gatewayTransactionId: result.transactionId,
        gatewayResponse: result
      });

      // 5. Emit event
      await this.eventBus.publish('PaymentSucceeded', {
        orderId,
        userId,
        amount,
        transactionId: result.transactionId
      });

      return result;

    } catch (error) {
      // 6. Handle failure
      await this.saveTransaction({
        orderId,
        userId,
        amount,
        currency,
        status: 'failed',
        errorMessage: error.message
      });

      await this.eventBus.publish('PaymentFailed', {
        orderId,
        userId,
        amount,
        error: error.message
      });

      throw error;
    }
  }

  async refundPayment(transactionId, amount, reason) {
    const transaction = await this.getTransaction(transactionId);

    if (!transaction) {
      throw new Error('Transaction not found');
    }

    if (transaction.status !== 'success') {
      throw new Error('Cannot refund unsuccessful transaction');
    }

    const gateway = this.paymentGateways[transaction.gateway];

    try {
      const result = await gateway.refund({
        transactionId: transaction.gatewayTransactionId,
        amount: amount || transaction.amount,
        reason
      });

      await this.saveRefund({
        originalTransactionId: transactionId,
        amount: amount || transaction.amount,
        reason,
        status: 'completed',
        gatewayRefundId: result.refundId
      });

      return result;

    } catch (error) {
      await this.saveRefund({
        originalTransactionId: transactionId,
        amount: amount || transaction.amount,
        reason,
        status: 'failed',
        errorMessage: error.message
      });

      throw error;
    }
  }
}

// Fraud detection
class FraudDetector {
  async analyze(data) {
    const {
      userId,
      amount,
      paymentMethod,
      userHistory
    } = data;

    let score = 0;

    // Check 1: Unusually large amount
    const avgAmount = this.calculateAverageAmount(userHistory);
    if (amount > avgAmount * 5) {
      score += 0.3;
    }

    // Check 2: Too many transactions in short time
    const recentTransactions = userHistory.filter(
      t => Date.now() - t.timestamp < 3600000 // Last hour
    );
    if (recentTransactions.length > 5) {
      score += 0.3;
    }

    // Check 3: New payment method
    const hasUsedBefore = userHistory.some(
      t => t.paymentMethodId === paymentMethod.id
    );
    if (!hasUsedBefore) {
      score += 0.2;
    }

    // Check 4: Velocity check (multiple cards)
    const uniquePaymentMethods = new Set(
      recentTransactions.map(t => t.paymentMethodId)
    );
    if (uniquePaymentMethods.size > 3) {
      score += 0.4;
    }

    return Math.min(score, 1.0);
  }

  calculateAverageAmount(history) {
    if (history.length === 0) return 0;
    const sum = history.reduce((acc, t) => acc + t.amount, 0);
    return sum / history.length;
  }
}
```

---

## 4. 📊 Analytics & Reporting System

### Requirements
- Real-time dashboards
- Historical trend analysis
- Custom reports
- Data export
- Handle billions of events

### Architecture

```javascript
// Event streaming with Kafka
class AnalyticsService {
  constructor() {
    this.kafka = new Kafka({ brokers: ['localhost:9092'] });
    this.producer = this.kafka.producer();
    this.clickhouse = new ClickHouse();
  }

  async trackEvent(event) {
    const {
      eventType,
      userId,
      sessionId,
      properties,
      timestamp = Date.now()
    } = event;

    // Send to Kafka for real-time processing
    await this.producer.send({
      topic: 'analytics_events',
      messages: [{
        key: userId,
        value: JSON.stringify({
          eventType,
          userId,
          sessionId,
          properties,
          timestamp
        })
      }]
    });
  }

  async getMetrics(metricType, filters, timeRange) {
    const { startDate, endDate } = timeRange;

    switch (metricType) {
      case 'daily_active_users':
        return await this.getDailyActiveUsers(filters, timeRange);

      case 'order_volume':
        return await this.getOrderVolume(filters, timeRange);

      case 'revenue':
        return await this.getRevenue(filters, timeRange);

      case 'conversion_rate':
        return await this.getConversionRate(filters, timeRange);

      default:
        throw new Error('Unknown metric type');
    }
  }

  async getDailyActiveUsers(filters, timeRange) {
    const query = `
      SELECT
        toDate(timestamp) as date,
        uniq(userId) as dau
      FROM analytics_events
      WHERE
        timestamp >= ?
        AND timestamp < ?
        AND eventType = 'app_open'
      GROUP BY date
      ORDER BY date
    `;

    return await this.clickhouse.query(query, [
      timeRange.startDate,
      timeRange.endDate
    ]);
  }

  async getOrderVolume(filters, timeRange) {
    const query = `
      SELECT
        toStartOfHour(created_at) as hour,
        count() as order_count,
        sum(total) as total_revenue
      FROM orders
      WHERE
        created_at >= ?
        AND created_at < ?
        ${filters.city ? 'AND city = ?' : ''}
      GROUP BY hour
      ORDER BY hour
    `;

    const params = [timeRange.startDate, timeRange.endDate];
    if (filters.city) params.push(filters.city);

    return await this.clickhouse.query(query, params);
  }

  async getConversionRate(filters, timeRange) {
    // Funnel analysis
    const query = `
      SELECT
        countIf(eventType = 'page_view') as views,
        countIf(eventType = 'add_to_cart') as adds_to_cart,
        countIf(eventType = 'checkout') as checkouts,
        countIf(eventType = 'order_placed') as orders,
        (orders / views * 100) as conversion_rate
      FROM analytics_events
      WHERE
        timestamp >= ?
        AND timestamp < ?
      GROUP BY sessionId
    `;

    return await this.clickhouse.query(query, [
      timeRange.startDate,
      timeRange.endDate
    ]);
  }
}
```

---

## ✅ System Design Interview Checklist

Khi thiết kế hệ thống, hãy đảm bảo cover các điểm sau:

### 1. Requirements Clarification
- [ ] Functional requirements
- [ ] Non-functional requirements (scale, performance, availability)
- [ ] Constraints and assumptions

### 2. Capacity Estimation
- [ ] Traffic estimates (QPS, daily active users)
- [ ] Storage estimates
- [ ] Bandwidth estimates

### 3. High-Level Design
- [ ] Draw architecture diagram
- [ ] Identify major components
- [ ] Define APIs

### 4. Database Design
- [ ] Schema design
- [ ] Indexing strategy
- [ ] Sharding/partitioning

### 5. Scalability
- [ ] Load balancing
- [ ] Caching strategy
- [ ] Database replication
- [ ] Horizontal vs vertical scaling

### 6. Performance
- [ ] Latency optimization
- [ ] Throughput optimization
- [ ] CDN for static content

### 7. Reliability
- [ ] Fault tolerance
- [ ] Data backup
- [ ] Disaster recovery

### 8. Security
- [ ] Authentication
- [ ] Authorization
- [ ] Data encryption
- [ ] Rate limiting

---

**Mẹo**: Luôn bắt đầu đơn giản rồi mới thêm complexity. Hỏi clarifying questions trước khi code!

