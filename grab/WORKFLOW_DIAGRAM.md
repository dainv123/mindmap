# 🔄 Complete Workflow - Single View Diagram

## Interview Preparation + System Architecture in One Picture

---

## 📅 PART 1: Interview Prep Timeline (5 Days)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        GRAB INTERVIEW TIMELINE                          │
│                         13 Oct → 17 Oct                                 │
└─────────────────────────────────────────────────────────────────────────┘

DAY 1: 13 OCT (HÔM NAY) - 4-5 GIỜ
┌────────────────────────────────────────────────────────────────────────┐
│ Morning                           Afternoon                            │
│ ┌──────────────────────┐         ┌──────────────────────┐            │
│ │ 08:00 - 09:00        │         │ 14:00 - 15:30        │            │
│ │ ☕ ACTUAL_INTERVIEW_ │         │ 🏗️ SYSTEM_DESIGN_    │            │
│ │    QUESTIONS.md      │         │    INTERVIEW_FORMAT  │            │
│ │ - Bar Chart          │         │ - Requirements (5')  │            │
│ │ - Valid Parentheses  │         │ - Architecture (10') │            │
│ └──────────────────────┘         │ - Deep dive (15')    │            │
│                                   └──────────────────────┘            │
│ ┌──────────────────────┐         ┌──────────────────────┐            │
│ │ 09:00 - 10:00        │         │ 16:00 - 17:00        │            │
│ │ 💻 CODE Bar Chart    │         │ ✍️ VẼ Diagram        │            │
│ │ - Từ đầu             │         │ - Không nhìn tài liệu│            │
│ │ - Test cases         │         │ - Explain cho mình   │            │
│ └──────────────────────┘         └──────────────────────┘            │
└────────────────────────────────────────────────────────────────────────┘
                               ↓

DAY 2: 14 OCT - 4 GIỜ
┌────────────────────────────────────────────────────────────────────────┐
│ ┌──────────────────────┐         ┌──────────────────────┐            │
│ │ 08:00 - 10:00        │         │ 14:00 - 16:00        │            │
│ │ 🔄 Re-practice       │         │ 🗣️ PRESENT          │            │
│ │ - Bar Chart: 20'     │         │ - Record video       │            │
│ │ - Valid Paren: 10'   │         │ - Time sections      │            │
│ │ - System Design      │         │ - Review & improve   │            │
│ └──────────────────────┘         └──────────────────────┘            │
└────────────────────────────────────────────────────────────────────────┘
                               ↓

DAY 3: 15 OCT - MOCK INTERVIEW (3 GIỜ)
┌────────────────────────────────────────────────────────────────────────┐
│ ┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────┐ │
│ │ 09:00 - 10:00        │  │ 10:15 - 11:15        │  │ 11:15-12:00  │ │
│ │ 🤝 Coding (30')      │→ │ 🏗️ System Design    │→ │ 📝 Feedback  │ │
│ │ - Bar Chart          │  │ - Full presentation  │  │ - Fix weak   │ │
│ │ - Valid Parentheses  │  │ - Q&A               │  │   points     │ │
│ └──────────────────────┘  └──────────────────────┘  └──────────────┘ │
└────────────────────────────────────────────────────────────────────────┘
                               ↓

DAY 4: 16 OCT - FINAL REVIEW (3 GIỜ)
┌────────────────────────────────────────────────────────────────────────┐
│ ┌──────────────────────┐         ┌──────────────────────┐            │
│ │ 08:00 - 10:00        │         │ 18:00 - 19:00        │            │
│ │ 📖 Final Review      │         │ 🧘 RELAX             │            │
│ │ - System Design      │         │ - No study           │            │
│ │ - Quick Checklist    │         │ - Early sleep        │            │
│ │ - Quick Solutions    │         │ - Ready!             │            │
│ └──────────────────────┘         └──────────────────────┘            │
└────────────────────────────────────────────────────────────────────────┘
                               ↓

DAY 5: 17 OCT - INTERVIEW DAY 🚀
┌────────────────────────────────────────────────────────────────────────┐
│ Morning Review          Pre-Interview         INTERVIEW TIME            │
│ ┌────────────────┐     ┌────────────────┐   ┌────────────────┐        │
│ │ 08:00 - 10:00  │     │ 15:30 - 16:00  │   │ 16:00 - 17:00  │        │
│ │ Light review   │  →  │ Quick review   │ → │ 🎯 SHOW TIME! │        │
│ │ System Design  │     │ Setup check    │   │ - Coding       │        │
│ │                │     │ Deep breath    │   │ - Sys Design   │        │
│ └────────────────┘     └────────────────┘   └────────────────┘        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🏗️ PART 2: System Architecture - Complete Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   GRABFOOD ORDER TRACKING SYSTEM                        │
│                    Real-time Location Tracking                          │
│                      100k Concurrent Users                              │
└─────────────────────────────────────────────────────────────────────────┘

FLOW 1: ORDER PLACEMENT (t=0)
┌─────────────┐
│  Customer   │ Places order
│  Web/Mobile │
└──────┬──────┘
       │ POST /api/orders
       ▼
┌──────────────────────────────────────┐
│ API Gateway (Kong)                   │
│ - Rate limiting (1000/min)           │
│ - JWT validation                     │
│ - Regional routing                   │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Order Service (Node.js)              │
│ - Validate order                     │
│ - Calculate total                    │
│ - Save to PostgreSQL                 │
└──────┬───────────────────────────────┘
       │
       ├────────────┬─────────────┬─────────────┐
       ▼            ▼             ▼             ▼
   ┌────────┐  ┌────────┐   ┌────────┐   ┌────────┐
   │ Kafka  │  │Payment │   │Restaurant  │Notif   │
   │ Event  │  │Service │   │ Service │   │Service │
   └────────┘  └────────┘   └────────┘   └────────┘
       │
       │ Event: OrderCreated
       ▼
┌──────────────────────────────────────┐
│ PostgreSQL (Partitioned by country) │
│ - orders_sg                          │
│ - orders_vn                          │
│ - orders_th                          │
└──────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

FLOW 2: DRIVER ASSIGNMENT (t=30s)
┌──────────────────────────────────────┐
│ Driver Matching Service (Go)         │
│                                      │
│ 1. Query nearby drivers (5km)       │
│    SELECT * FROM drivers             │
│    WHERE is_available = true         │
│    AND distance < 5km                │
│    LIMIT 10                          │
│                                      │
│ 2. Calculate ETA for each            │
│                                      │
│ 3. Score drivers:                    │
│    - Distance: 50%                   │
│    - Rating: 30%                     │
│    - Acceptance: 20%                 │
│                                      │
│ 4. Send request to top 3             │
└──────┬───────────────────────────────┘
       │
       ▼ Driver accepts
┌──────────────────────────────────────┐
│ Update:                              │
│ - order.driver_id = "drv-123"       │
│ - driver.is_available = false       │
│ - Publish "DriverAssigned" event    │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ WebSocket Server (Socket.io)        │
│ - Customer connects                  │
│ - Subscribe to order updates         │
│ ws.emit('subscribe', {orderId})      │
└──────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

FLOW 3: REAL-TIME TRACKING (Every 3 seconds)
┌─────────────┐
│ Driver App  │ GPS location update
└──────┬──────┘
       │ Every 3 seconds
       ▼
┌──────────────────────────────────────┐
│ POST /api/tracking/location          │
│ {                                    │
│   orderId: "order-123",             │
│   location: {                        │
│     lat: 1.3521,                    │
│     lng: 103.8198,                  │
│     accuracy: 5,    // meters       │
│     heading: 45,    // degrees      │
│     speed: 10       // m/s          │
│   }                                  │
│ }                                    │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Tracking Service (Go)                │
│ ┌──────────────────────────────────┐ │
│ │ 1. VALIDATE                      │ │
│ │    - Lat/lng bounds              │ │
│ │    - Accuracy < 100m ✓           │ │
│ │    - Rate limit check            │ │
│ └──────────────────────────────────┘ │
│ ┌──────────────────────────────────┐ │
│ │ 2. PROCESS                       │ │
│ │    - Update memory cache         │ │
│ │    - Publish to Kafka            │ │
│ │    - Broadcast WebSocket         │ │
│ │    - Insert TimescaleDB          │ │
│ │    - Trigger ETA update          │ │
│ └──────────────────────────────────┘ │
└──────┬───────────────────────────────┘
       │
       ├─────────┬──────────┬──────────┬───────────┐
       │         │          │          │           │
       ▼         ▼          ▼          ▼           ▼
   ┌───────┐ ┌──────┐ ┌────────┐ ┌────────┐ ┌────────┐
   │ Kafka │ │Redis │ │WebSocket│ │Timescale│ │  ETA  │
   │ Topic │ │Cache │ │ Pub/Sub │ │   DB   │ │Service │
   └───────┘ └──────┘ └────┬───┘ └────────┘ └────────┘
                           │
                           │ Redis Pub/Sub broadcasts
                           ▼
                    ┌────────────────┐
                    │ All WS Servers │ (50+ pods)
                    │ receive event  │
                    └────────┬───────┘
                            │
                            ▼
                    ┌────────────────┐
                    │ Customer App   │
                    │ receives update│
                    └────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│ 3. UPDATE UI (Client-side)                                  │
│ ┌──────────────────────────────────────────────────────────┐│
│ │ ws.on('location_update', (data) => {                    ││
│ │   // Smooth animation (interpolate over 3s)            ││
│ │   animateMarkerTo(currentPos, data.location, 3000)     ││
│ │                                                         ││
│ │   // Update route polyline                             ││
│ │   updateRoute(data.location, deliveryAddress)          ││
│ │                                                         ││
│ │   // Update ETA display                                ││
│ │   updateETA(data.eta)                                  ││
│ │ })                                                      ││
│ └──────────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

FLOW 4: ETA CALCULATION (Triggered on location update)
┌──────────────────────────────────────┐
│ ETA Service (Go)                     │
│                                      │
│ 1. Get Route from Maps API           │
│    ↓                                 │
│    Mapbox Directions API             │
│    - Distance: 2500m                 │
│    - Duration: 420s (7 min)         │
│    - Traffic: heavy                  │
│                                      │
│ 2. Apply ML Model                    │
│    ↓                                 │
│    Features:                         │
│    - timeOfDay: 18 (6 PM)           │
│    - dayOfWeek: 5 (Fri)             │
│    - weather: rain                   │
│    - traffic: heavy                  │
│    - driver exp: 4.8                 │
│    ↓                                 │
│    Multiplier: 1.35 (35% longer)    │
│                                      │
│ 3. Calculate Final ETA               │
│    ↓                                 │
│    420s × 1.35 = 567s ≈ 10 min      │
│                                      │
│ 4. Store & Broadcast                 │
│    - Update PostgreSQL               │
│    - Publish to Kafka                │
│    - Broadcast WebSocket             │
└──────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

FLOW 5: ORDER STATUS UPDATES
┌─────────────┐
│Restaurant/  │ Status change
│   Driver    │
└──────┬──────┘
       │ PATCH /api/orders/:id/status
       ▼
┌──────────────────────────────────────┐
│ Order Service                        │
│ - Validate transition               │
│   (confirmed → preparing ✓)         │
│ - Update PostgreSQL                  │
│ - Invalidate cache                   │
│ - Publish event                      │
└──────┬───────────────────────────────┘
       │
       ├─────────┬──────────┬──────────┬──────────┐
       ▼         ▼          ▼          ▼          ▼
   ┌───────┐ ┌──────┐ ┌────────┐ ┌────────┐ ┌────────┐
   │ Kafka │ │WebSocket│Analytics│ │ Notif  │ │Timeline│
   │ Event │ │Broadcast││ Track  │ │Service │ │ Update │
   └───────┘ └────┬───┘ └────────┘ └────┬───┘ └────────┘
                  │                     │
                  ▼                     ▼
           ┌──────────┐         ┌──────────────┐
           │Customer  │         │ Push Notif   │
           │Updates UI│         │ "Preparing!" │
           └──────────┘         └──────────────┘

═══════════════════════════════════════════════════════════════════════

FLOW 6: ERROR HANDLING & FALLBACKS

WebSocket Disconnect:
┌──────────────────────────────────────┐
│ ws.on('disconnect')                  │
│   ↓                                  │
│ Exponential Backoff:                 │
│ - Attempt 1: Wait 1s  → Reconnect    │
│ - Attempt 2: Wait 2s  → Reconnect    │
│ - Attempt 3: Wait 4s  → Reconnect    │
│ - Attempt 4: Wait 8s  → Reconnect    │
│ - Attempt 5: Wait 16s → Reconnect    │
│   ↓ All failed                       │
│ FALLBACK: HTTP Polling (5s interval) │
│   ↓                                  │
│ GET /api/orders/:id/tracking         │
│ Show "Reconnecting..." banner        │
└──────────────────────────────────────┘

Database Timeout:
┌──────────────────────────────────────┐
│ Query timeout (> 5s)                 │
│   ↓                                  │
│ Retry with backoff (3 attempts)     │
│   ↓ Still failing                    │
│ Serve from Redis cache               │
│ Show "stale data" indicator          │
│ Alert monitoring team                │
└──────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

FLOW 7: COMPLETE ORDER LIFECYCLE

t=0      │ Customer places order       │ Status: confirmed
         ↓
t=30s    │ Restaurant accepts          │ Status: preparing
         ↓
t=2min   │ Driver assigned             │ WS connection established
         ↓
t=10min  │ Driver at restaurant        │ Status: ready
         ↓
t=12min  │ Driver picks up food        │ Status: picked_up
         │                             │ Location tracking starts
         ↓
t=12-25  │ Driver en route             │ Status: in_transit
         │                             │ - Location: every 3s
         │                             │ - ETA: updated continuously
         │                             │ - Route: displayed on map
         ↓
t=25min  │ Driver arrives & delivers   │ Status: delivered
         │                             │ - Upload proof photo
         │                             │ - Payment processed
         │                             │ - Rating request sent
         │                             │ - Driver available again
         ↓
t=25min+ │ Post-delivery               │ - Analytics processing
         │                             │ - Archive after 30 days
         │                             │ - ML model training

═══════════════════════════════════════════════════════════════════════
```

---

## 📊 DATA FLOW SUMMARY

```
┌────────────────────────────────────────────────────────────────────────┐
│                          WRITE PATH                                    │
│                     (Location Update - Every 3s)                       │
└────────────────────────────────────────────────────────────────────────┘

Driver App (GPS)
    ↓ (3s interval)
API Gateway
    ↓ (rate limit 1000/min, JWT auth)
Tracking Service
    ↓ (validate: lat/lng, accuracy<100m)
    ├→ Kafka Topic (event stream, partitioned by region)
    ├→ Redis Cache (hot data, <1ms latency)
    ├→ TimescaleDB (persist, compressed 95%)
    └→ WebSocket Pub/Sub (broadcast to all servers)
         ↓ (Redis pub/sub)
    All WS Servers (50+ pods)
         ↓ (emit to clients)
    Customer App
         ↓
    Update UI (animate marker, update ETA, redraw route)

Throughput: 100k users ÷ 3s = 33,333 updates/sec
Latency: < 500ms end-to-end

┌────────────────────────────────────────────────────────────────────────┐
│                          READ PATH                                      │
│                    (Customer Views Order)                              │
└────────────────────────────────────────────────────────────────────────┘

Customer App
    ↓ GET /api/orders/:id
API Gateway
    ↓
Order Service
    ↓
    ├→ Redis Cache (check)
    │   ↓ Cache HIT → Return (< 1ms)
    │   ↓ Cache MISS
    └→ PostgreSQL
        ↓ Query (indexed, <50ms)
    Store in Redis (TTL: 5 min)
        ↓
    Return to Client

Cache Hit Rate: 90%
P95 Latency: < 100ms
```

---

## 🏗️ INFRASTRUCTURE SCALING

```
┌────────────────────────────────────────────────────────────────────────┐
│                     KUBERNETES AUTO-SCALING                            │
└────────────────────────────────────────────────────────────────────────┘

Monitor Metrics (every 30s)
    ↓
CPU > 70% OR Memory > 80%?
    ↓ YES
Current pods < Max (100)?
    ↓ YES
Scale UP (+5 pods)
    ↓
Wait 2 min for stabilization
    ↓
Re-check metrics
    ↓ Still high?
Repeat scaling
    ↓ NO, CPU < 30% AND Memory < 40%
Current pods > Min (10)?
    ↓ YES
Scale DOWN (-3 pods)
    ↓
Wait 5 min before next check

Current Capacity:
┌─────────────────────────────────────────────────────────┐
│ Component       │ Min Pods │ Max Pods │ Per Pod Capacity│
├─────────────────┼──────────┼──────────┼─────────────────┤
│ API Servers     │    10    │    50    │   10k req/s     │
│ WS Servers      │    10    │   100    │    2k conn      │
│ Tracking Svc    │     5    │    50    │   20k msg/s     │
│ Order Svc       │     5    │    30    │   15k req/s     │
└─────────────────────────────────────────────────────────┘

100k concurrent users:
- WS Servers: 50 pods (2k conn each)
- API Servers: 20 pods
- Tracking: 10 pods
- Total cost: ~$5000/month
```

---

## 🔐 SECURITY FLOW

```
Client Request
    ↓
1. SSL/TLS Encryption (HTTPS/WSS)
    ↓
2. CDN (CloudFlare)
   - DDoS protection
   - Rate limiting (IP-based)
    ↓
3. API Gateway
   - Rate limiting (1000 req/min per user)
   - IP whitelist
   - Request validation
    ↓
4. JWT Validation
   - Verify signature (RS256)
   - Check expiry
   - Check blacklist (Redis)
    ↓
5. Authorization (RBAC)
   ┌─────────────────────────────────┐
   │ customer: [view:own_order]      │
   │ driver: [update:location]       │
   │ admin: [view:all_orders]        │
   └─────────────────────────────────┘
    ↓
6. Input Validation
   - Schema validation (Zod)
   - Sanitize input
   - SQL injection prevention
    ↓
7. Business Logic
    ↓
8. Audit Log (ElasticSearch)
   - Who did what when
   - IP address
   - User agent
```

---

## 📈 MONITORING & ALERTING

```
Every Request/Event
    ↓
Middleware Captures:
┌─────────────────────────────────┐
│ - Timestamp                     │
│ - Latency                       │
│ - Status code                   │
│ - User ID                       │
│ - Region                        │
│ - Error details (if any)        │
└─────────────────────────────────┘
    ↓
Prometheus Metrics
┌─────────────────────────────────┐
│ Counters:                       │
│ - request_total                 │
│ - error_total                   │
│                                 │
│ Histograms:                     │
│ - request_duration_seconds      │
│ - location_update_latency       │
│                                 │
│ Gauges:                         │
│ - websocket_connections_active  │
│ - cpu_usage_percent             │
└─────────────────────────────────┘
    ↓
Grafana Dashboards
┌─────────────────────────────────┐
│ 📊 Real-time Visualization      │
│ - Request rate                  │
│ - Error rate                    │
│ - P50, P95, P99 latency        │
│ - Active connections            │
└─────────────────────────────────┘
    ↓
Alert Rules
┌─────────────────────────────────┐
│ IF P99 latency > 3s             │
│ IF error rate > 1%              │
│ IF WS disconnect rate > 10%     │
│ IF CPU > 80% for 5 min          │
└─────────────────────────────────┘
    ↓
PagerDuty
┌─────────────────────────────────┐
│ 🚨 Alert on-call engineer       │
│ - SMS                           │
│ - Email                         │
│ - Slack                         │
└─────────────────────────────────┘
```

---

## ✅ COMPLETE CHECKLIST

### Interview Prep
- [ ] Day 1: Read ACTUAL_INTERVIEW_QUESTIONS + Code
- [ ] Day 2: Practice presenting system design
- [ ] Day 3: Mock interview with feedback
- [ ] Day 4: Final review + relax
- [ ] Day 5: Interview @ 16:00 SGT

### System Understanding
- [ ] Flow 1: Order placement
- [ ] Flow 2: Driver assignment
- [ ] Flow 3: Real-time tracking (3s interval)
- [ ] Flow 4: ETA calculation (ML model)
- [ ] Flow 5: Status updates
- [ ] Flow 6: Error handling
- [ ] Flow 7: Complete lifecycle (0-25 min)

### Key Numbers to Remember
- [ ] 100k concurrent users
- [ ] 3-second update interval
- [ ] 33,333 updates/second
- [ ] 50+ WebSocket pods (2k connections each)
- [ ] 95% compression (TimescaleDB)
- [ ] < 500ms latency requirement
- [ ] 99.9% availability
- [ ] ~$5000/month infrastructure cost

### Technologies
- [ ] Frontend: React + TypeScript + WebSocket
- [ ] Backend: Node.js + Go (performance-critical)
- [ ] Real-time: Socket.io + Redis Pub/Sub
- [ ] Streaming: Kafka (partitioned by region)
- [ ] Database: PostgreSQL (orders) + TimescaleDB (locations)
- [ ] Cache: Redis (multi-level)
- [ ] Monitoring: Prometheus + Grafana
- [ ] Deployment: Kubernetes + Auto-scaling

---

**🎯 BẮT ĐẦU NGAY: [QUICK_START.md](./QUICK_START.md)**

**Good luck, Dai! 🚀**

