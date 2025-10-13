Được! Để tôi vẽ lại với **CDN tách riêng** và **monitoring đơn giản hơn**:

## 🎯 GRABFOOD TRACKING - OPTIMIZED MERMAID FLOWCHART

```mermaid
flowchart TB
    %% ============================================
    %% USERS & FRONTEND
    %% ============================================
    Customer[👤 Customer<br/>Mobile App]
    Driver[🚗 Driver<br/>Mobile App]
    Restaurant[🍽️ Restaurant<br/>Portal]
    Admin[👨‍💼 Admin<br/>Dashboard]
    
    %% ============================================
    %% FRONTEND ARCHITECTURE
    %% ============================================
    ReactApp[⚛️ React App<br/>TypeScript + Vite<br/>PWA + Offline Support]
    StateManager[🗃️ Zustand Store<br/>Global State<br/>Order, User, Location]
    MapsAPI[🗺️ Google Maps API<br/>Real-time Tracking<br/>Route Optimization]
    PWA[📱 PWA Features<br/>Service Worker<br/>Push Notifications<br/>Background Sync]
    
    %% ============================================
    %% CDN (Static Assets Only)
    %% ============================================
    CDN[🌐 CloudFront CDN<br/>Static Assets ONLY<br/>HTML, JS, CSS, Images]
    
    %% ============================================
    %% API GATEWAY (API Calls)
    %% ============================================
    ALB[🚪 API Gateway / ALB<br/>SSL, Auth, Rate Limit<br/>Load Balancing]
    
    %% ============================================
    %% API LAYER
    %% ============================================
    RestAPI[🖥️ REST API Servers<br/>50 pods - Stateless<br/>HTTP: POST/GET/PUT/DELETE]
    WebSocket[📡 WebSocket Servers<br/>30 pods - Stateful<br/>Real-time: emit/on]
    
    %% ============================================
    %% MESSAGE QUEUE
    %% ============================================
    Kafka[📨 Apache Kafka<br/>6 brokers, 3 AZs<br/>Topics: order.*, restaurant.*<br/>driver.*, location_updates]
    
    %% ============================================
    %% MICROSERVICES
    %% ============================================
    OrderService[📦 Order Service<br/>5 pods<br/>State machine, Orchestration]
    RestaurantService[🍽️ Restaurant Service<br/>5 pods<br/>Accept/Reject, Prep tracking]
    MatchingService[🚗 Driver Matching<br/>5 pods<br/>Geohashing, Scoring]
    TrackingService[📍 Tracking Service<br/>10 pods<br/>Location save & broadcast]
    ETAService[⏱️ ETA Service<br/>3 pods<br/>Maps API, ML model]
    PaymentService[💳 Payment Service<br/>3 pods<br/>Stripe API, Distribute]
    NotificationService[🔔 Notification Service<br/>5 pods<br/>FCM, Email, SMS]
    AnalyticsService[📊 Analytics Service<br/>5 pods<br/>BigQuery, Metrics]
    
    %% ============================================
    %% DATABASES (Read/Write Split)
    %% ============================================
    PG_Master[(🗄️ PostgreSQL Master<br/>WRITE ONLY<br/>30% traffic<br/>Orders, Restaurants)]
    PG_Replica1[(🗄️ PG Read Replica 1<br/>READ ONLY<br/>35% traffic)]
    PG_Replica2[(🗄️ PG Read Replica 2<br/>READ ONLY<br/>35% traffic)]
    TimescaleDB[(⏱️ TimescaleDB<br/>Location History<br/>30 days retention<br/>Partitioned by time)]
    Redis[(⚡ Redis Cluster<br/>3 nodes<br/>Cache + Geospatial<br/>Session management)]
    S3[(📦 S3<br/>Photos, Receipts<br/>Logs Archive<br/>Database Backups)]
    BigQuery[(📊 BigQuery<br/>Data Warehouse<br/>Analytics & Reports)]
    
    %% ============================================
    %% MONITORING
    %% ============================================
    Monitoring[📊 Monitoring Stack<br/>Prometheus + Grafana<br/>ELK Stack + Jaeger<br/>PagerDuty Alerts]
    
    %% ============================================
    %% FRONTEND CONNECTIONS
    %% ============================================
    Customer --> ReactApp
    Driver --> ReactApp
    Restaurant --> ReactApp
    Admin --> ReactApp
    
    ReactApp --> StateManager
    ReactApp --> MapsAPI
    ReactApp --> PWA
    
    %% ============================================
    %% STATIC ASSETS PATH (CDN)
    %% ============================================
    ReactApp -.->|Static assets<br/>HTML/JS/CSS| CDN
    
    %% ============================================
    %% API CALLS PATH (Bypass CDN)
    %% ============================================
    ReactApp -->|API calls<br/>REST/WebSocket| ALB
    
    %% ============================================
    %% GATEWAY TO API LAYER
    %% ============================================
    ALB --> RestAPI
    ALB --> WebSocket
    
    %% ============================================
    %% API TO KAFKA
    %% ============================================
    RestAPI --> Kafka
    WebSocket --> Kafka
    
    %% ============================================
    %% KAFKA TO SERVICES
    %% ============================================
    Kafka --> OrderService
    Kafka --> RestaurantService
    Kafka --> MatchingService
    Kafka --> TrackingService
    Kafka --> ETAService
    Kafka --> PaymentService
    Kafka --> NotificationService
    Kafka --> AnalyticsService
    
    %% ============================================
    %% SERVICES BACK TO KAFKA (Publish)
    %% ============================================
    OrderService --> Kafka
    RestaurantService --> Kafka
    MatchingService --> Kafka
    PaymentService --> Kafka
    
    %% ============================================
    %% TRACKING TO WEBSOCKET (Direct broadcast)
    %% ============================================
    TrackingService -->|Broadcast location<br/>to customers| WebSocket
    
    %% ============================================
    %% SERVICES TO DATABASES (Read/Write Split)
    %% ============================================
    OrderService -->|Write 30%| PG_Master
    OrderService -->|Read 70%| PG_Replica1
    OrderService --> Redis
    
    RestaurantService -->|Write 20%| PG_Master
    RestaurantService -->|Read 80%| PG_Replica2
    
    MatchingService -->|Read 90%| PG_Replica1
    MatchingService --> Redis
    
    TrackingService --> TimescaleDB
    TrackingService --> Redis
    
    ETAService --> Redis
    
    PaymentService -->|Write 40%| PG_Master
    PaymentService -->|Read 60%| PG_Replica2
    
    AnalyticsService --> BigQuery
    AnalyticsService --> S3
    
    %% ============================================
    %% DATABASE REPLICATION
    %% ============================================
    PG_Master -.->|Async Replication<br/>~100ms lag| PG_Replica1
    PG_Master -.->|Async Replication<br/>~100ms lag| PG_Replica2
    
    %% ============================================
    %% CDN TO S3 (Origin)
    %% ============================================
    CDN -.->|Origin fetch<br/>on cache miss| S3
    
    %% ============================================
    %% STYLING
    %% ============================================
    classDef userClass fill:#e1f5ff,stroke:#01579b,stroke-width:2px
    classDef frontendClass fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef cdnClass fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef gatewayClass fill:#ffebee,stroke:#b71c1c,stroke-width:2px
    classDef apiClass fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef kafkaClass fill:#fff9c4,stroke:#f57f17,stroke-width:3px
    classDef serviceClass fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    classDef dbClass fill:#fce4ec,stroke:#880e4f,stroke-width:2px
    classDef monitorClass fill:#e0f2f1,stroke:#004d40,stroke-width:2px
    
    class Customer,Driver,Restaurant,Admin userClass
    class ReactApp,StateManager,MapsAPI,PWA frontendClass
    class CDN cdnClass
    class ALB gatewayClass
    class RestAPI,WebSocket apiClass
    class Kafka kafkaClass
    class OrderService,RestaurantService,MatchingService,TrackingService,ETAService,PaymentService,NotificationService,AnalyticsService serviceClass
    class PG_Master,PG_Replica1,PG_Replica2,TimescaleDB,Redis,S3,BigQuery dbClass
    class Monitoring monitorClass
```

---

## 📊 SIMPLIFIED SEQUENCE DIAGRAM

```mermaid
sequenceDiagram
    autonumber
    participant C as 👤 Customer
    participant CDN as 🌐 CDN
    participant API as 🖥️ REST API
    participant K as 📨 Kafka
    participant OS as 📦 Order Svc
    participant RS as 🍽️ Restaurant Svc
    participant MS as 🚗 Matching Svc
    participant D as 🚗 Driver
    participant WS as 📡 WebSocket
    participant DB as 🗄️ Database
    
    %% Static assets
    Note over C,CDN: Load App (Static Assets)
    C->>CDN: GET /index.html, /app.js
    CDN-->>C: Return cached assets
    
    %% Create order
    Note over C,DB: Create Order Flow
    C->>API: POST /v1/orders
    API->>K: Publish: order.created
    
    par Parallel Processing
        K->>OS: Consume: order.created
        OS->>DB: INSERT order
        and
        K->>RS: Consume: order.created
        RS->>RS: Auto-accept if available
        RS->>K: Publish: restaurant.accepted
    end
    
    K->>MS: Consume: restaurant.accepted
    MS->>MS: Find nearby driver (Geohash)
    MS->>K: Publish: driver.assigned
    K-->>D: Notify: New order
    
    %% Real-time tracking
    Note over D,C: Real-time Tracking
    loop Every 3 seconds
        D->>WS: emit('location_update')
        WS->>K: Publish to Kafka
        WS-->>C: Broadcast to customer
    end
    
    D->>WS: emit('order.delivered')
    WS->>K: Publish: order.delivered
    K->>OS: Update order status
    OS->>DB: UPDATE status='delivered'
    K-->>C: Push: Order delivered!
```

---

## 🏗️ DEPLOYMENT DIAGRAM (Simplified)

```mermaid
graph TB
    subgraph Internet
        Users[👥 Users<br/>100k concurrent]
    end
    
    subgraph "CloudFront Edge Locations"
        CDN[☁️ CDN<br/>Static Assets<br/>Global distribution]
    end
    
    subgraph "AWS ap-southeast-1 Region"
        subgraph "Load Balancer"
            ALB[⚖️ Application LB<br/>Multi-AZ<br/>SSL termination]
        end
        
            subgraph "Frontend Layer"
            React[⚛️ React App<br/>TypeScript + Vite<br/>PWA + Offline]
            State[🗃️ Zustand Store<br/>Global State]
            Maps[🗺️ Google Maps API<br/>Real-time Tracking]
        end
        
        subgraph "Compute Layer (ECS/K8s)"
            API[🖥️ API Servers<br/>50 pods<br/>Auto-scaling]
            WS[📡 WebSocket<br/>30 pods<br/>Sticky sessions]
            Services[⚙️ Microservices<br/>40+ pods<br/>8 services]
        end
        
        subgraph "Message Queue"
            Kafka[📨 Kafka<br/>6 brokers<br/>3 AZs]
        end
        
        subgraph "Data Layer"
            PG_M[(🗄️ PostgreSQL Master<br/>WRITE ONLY<br/>30% traffic)]
            PG_R1[(🗄️ PG Replica 1<br/>READ ONLY<br/>35% traffic)]
            PG_R2[(🗄️ PG Replica 2<br/>READ ONLY<br/>35% traffic)]
            TS[(⏱️ TimescaleDB<br/>Time-series)]
            RD[(⚡ Redis<br/>3-node cluster)]
            S3[(📦 S3<br/>Object storage)]
            
            PG_M -.->|Async Replication| PG_R1
            PG_M -.->|Async Replication| PG_R2
        end
        
        subgraph "Monitoring"
            Mon[📊 Monitoring<br/>Prometheus<br/>Grafana<br/>ELK]
        end
    end
    
    Users --> React
    React --> State
    React --> Maps
    
    React -.->|Static| CDN
    React -->|API| ALB
    
    CDN -.->|Origin| S3
    
    ALB --> API
    ALB --> WS
    
    API --> Kafka
    WS --> Kafka
    
    Kafka --> Services
    Services --> Kafka
    
    Services -->|Write 30%| PG_M
    Services -->|Read 70%| PG_R1
    Services -->|Read| PG_R2
    Services --> TS
    Services --> RD
    Services --> S3
    
    API -.->|metrics| Mon
    WS -.->|metrics| Mon
    Services -.->|metrics| Mon
    Kafka -.->|metrics| Mon
    PG_M -.->|metrics| Mon
    PG_R1 -.->|metrics| Mon
    PG_R2 -.->|metrics| Mon
    
    classDef userLayer fill:#e3f2fd,stroke:#1976d2
    classDef frontendLayer fill:#e8f5e9,stroke:#2e7d32
    classDef cdnLayer fill:#fff3e0,stroke:#e65100
    classDef computeLayer fill:#e8f5e9,stroke:#2e7d32
    classDef dataLayer fill:#fce4ec,stroke:#c2185b
    classDef monitorLayer fill:#e0f2f1,stroke:#00695c
    
    class Users userLayer
    class React,State,Maps frontendLayer
    class CDN cdnLayer
    class ALB,API,WS,Services,Kafka computeLayer
    class PG_M,PG_R1,PG_R2,TS,RD,S3 dataLayer
    class Mon monitorLayer
```

---

## 🎨 FRONTEND SYSTEM DESIGN

```mermaid
flowchart TB
    %% ============================================
    %% USER INTERFACES
    %% ============================================
    CustomerUI[👤 Customer App<br/>Mobile Web PWA<br/>Order, Track, Pay]
    DriverUI[🚗 Driver App<br/>Mobile Web PWA<br/>Accept, Navigate, Deliver]
    RestaurantUI[🍽️ Restaurant Portal<br/>Desktop/Tablet<br/>Orders, Menu, Analytics]
    AdminUI[👨‍💼 Admin Dashboard<br/>Desktop<br/>Analytics, Management]
    
    %% ============================================
    %% FRONTEND ARCHITECTURE
    %% ============================================
    ReactCore[⚛️ React Core<br/>TypeScript + Vite<br/>Component Library]
    StateLayer[🗃️ State Management<br/>Zustand Stores<br/>Global State]
    UILayer[🎨 UI Layer<br/>TailwindCSS + Framer Motion<br/>Responsive Design]
    ServiceLayer[🔧 Service Layer<br/>API Client + WebSocket<br/>Data Fetching]
    
    %% ============================================
    %% PWA & OFFLINE
    %% ============================================
    ServiceWorker[⚙️ Service Worker<br/>Workbox<br/>Cache Strategy]
    OfflineStorage[💾 Offline Storage<br/>IndexedDB + Cache API<br/>Background Sync]
    PushNotifications[📲 Push Notifications<br/>FCM Integration<br/>Real-time Alerts]
    
    %% ============================================
    %% CACHING STRATEGY
    %% ============================================
    BrowserCache[💾 Browser Cache<br/>HTTP Cache Headers<br/>Static Assets]
    ServiceWorkerCache[⚡ SW Cache<br/>Runtime Caching<br/>API Responses]
    IndexedDBCache[🗄️ IndexedDB<br/>Persistent Storage<br/>User Data]
    MemoryCache[🧠 Memory Cache<br/>React Query<br/>Component State]
    
    %% ============================================
    %% EXTERNAL SERVICES
    %% ============================================
    MapsService[🗺️ Maps Integration<br/>Google Maps API<br/>Real-time Tracking]
    PaymentGateway[💳 Payment Gateway<br/>Stripe SDK<br/>Secure Payments]
    AnalyticsSDK[📊 Analytics SDK<br/>Google Analytics<br/>User Behavior]
    
    %% ============================================
    %% BACKEND CONNECTIONS
    %% ============================================
    CDN[🌐 CloudFront CDN<br/>Static Assets<br/>Global Distribution]
    APIGateway[🚪 API Gateway<br/>REST + WebSocket<br/>Authentication]
    
    %% ============================================
    %% USER TO UI CONNECTIONS
    %% ============================================
    CustomerUI --> ReactCore
    DriverUI --> ReactCore
    RestaurantUI --> ReactCore
    AdminUI --> ReactCore
    
    %% ============================================
    %% REACT CORE ARCHITECTURE
    %% ============================================
    ReactCore --> StateLayer
    ReactCore --> UILayer
    ReactCore --> ServiceLayer
    
    %% ============================================
    %% STATE MANAGEMENT FLOW
    %% ============================================
    StateLayer -->|Order State| CustomerUI
    StateLayer -->|Driver State| DriverUI
    StateLayer -->|Restaurant State| RestaurantUI
    StateLayer -->|Admin State| AdminUI
    
    %% ============================================
    %% PWA INTEGRATION
    %% ============================================
    ReactCore --> ServiceWorker
    ServiceWorker --> OfflineStorage
    ServiceWorker --> PushNotifications
    
    %% ============================================
    %% CACHING INTEGRATION
    %% ============================================
    ReactCore --> BrowserCache
    ServiceWorker --> ServiceWorkerCache
    StateLayer --> MemoryCache
    ServiceLayer --> IndexedDBCache
    
    BrowserCache -.->|Cache Miss| CDN
    ServiceWorkerCache -.->|Cache Miss| APIGateway
    
    %% ============================================
    %% EXTERNAL SERVICE INTEGRATION
    %% ============================================
    ServiceLayer --> MapsService
    ServiceLayer --> PaymentGateway
    ServiceLayer --> AnalyticsSDK
    
    %% ============================================
    %% BACKEND CONNECTIONS
    %% ============================================
    ReactCore -.->|Static Assets| CDN
    ServiceLayer -->|API Calls| APIGateway
    
    %% ============================================
    %% STYLING
    %% ============================================
    classDef uiClass fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    classDef reactClass fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef pwaClass fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef cacheClass fill:#fce4ec,stroke:#880e4f,stroke-width:2px
    classDef serviceClass fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef backendClass fill:#ffebee,stroke:#b71c1c,stroke-width:2px
    
    class CustomerUI,DriverUI,RestaurantUI,AdminUI uiClass
    class ReactCore,StateLayer,UILayer,ServiceLayer reactClass
    class ServiceWorker,OfflineStorage,PushNotifications pwaClass
    class BrowserCache,ServiceWorkerCache,IndexedDBCache,MemoryCache cacheClass
    class MapsService,PaymentGateway,AnalyticsSDK serviceClass
    class CDN,APIGateway backendClass
```

---

## 📱 FRONTEND COMPONENT ARCHITECTURE

```mermaid
graph TB
    subgraph "App Shell"
        App[⚛️ App Component<br/>Router + Layout]
        Header[📱 Header<br/>Navigation + User Menu]
        Footer[📄 Footer<br/>Links + Support]
    end
    
    subgraph "Customer Features"
        OrderFlow[🛒 Order Flow<br/>Restaurant → Menu → Cart → Checkout]
        TrackingMap[📍 Tracking Map<br/>Real-time Driver Location]
        OrderHistory[📋 Order History<br/>Past Orders + Reviews]
        Profile[👤 Profile<br/>Settings + Payment Methods]
    end
    
    subgraph "Driver Features"
        OrderQueue[📋 Order Queue<br/>Available Orders]
        Navigation[🗺️ Navigation<br/>Route Optimization]
        DeliveryStatus[✅ Delivery Status<br/>Pickup → Delivery]
        Earnings[💰 Earnings<br/>Daily/Weekly Stats]
    end
    
    subgraph "Restaurant Features"
        OrderManagement[📦 Order Management<br/>Accept/Reject Orders]
        MenuEditor[🍽️ Menu Editor<br/>Add/Edit Items]
        Analytics[📊 Analytics<br/>Sales + Performance]
        Settings[⚙️ Settings<br/>Hours + Delivery Zone]
    end
    
    subgraph "Shared Components"
        MapComponent[🗺️ Map Component<br/>Google Maps Integration]
        PaymentForm[💳 Payment Form<br/>Stripe Integration]
        NotificationToast[🔔 Notification Toast<br/>Real-time Alerts]
        LoadingSpinner[⏳ Loading Spinner<br/>UX Feedback]
    end
    
    subgraph "State Stores (Zustand)"
        OrderStore[🛒 Order Store<br/>Current Order State]
        UserStore[👤 User Store<br/>Authentication + Profile]
        LocationStore[📍 Location Store<br/>GPS + Tracking]
        RestaurantStore[🍽️ Restaurant Store<br/>Menu + Reviews]
        NotificationStore[🔔 Notification Store<br/>Alerts + Messages]
    end
    
    %% App Shell Connections
    App --> Header
    App --> Footer
    
    %% Feature Connections
    App --> OrderFlow
    App --> TrackingMap
    App --> OrderHistory
    App --> Profile
    App --> OrderQueue
    App --> Navigation
    App --> DeliveryStatus
    App --> Earnings
    App --> OrderManagement
    App --> MenuEditor
    App --> Analytics
    App --> Settings
    
    %% Shared Component Usage
    OrderFlow --> PaymentForm
    TrackingMap --> MapComponent
    Navigation --> MapComponent
    OrderQueue --> NotificationToast
    OrderManagement --> NotificationToast
    App --> LoadingSpinner
    
    %% State Management
    OrderFlow --> OrderStore
    TrackingMap --> LocationStore
    Profile --> UserStore
    OrderQueue --> OrderStore
    OrderManagement --> RestaurantStore
    App --> NotificationStore
    
    %% Styling
    classDef appClass fill:#e3f2fd,stroke:#1976d2
    classDef customerClass fill:#e8f5e9,stroke:#2e7d32
    classDef driverClass fill:#fff3e0,stroke:#e65100
    classDef restaurantClass fill:#f3e5f5,stroke:#4a148c
    classDef sharedClass fill:#fce4ec,stroke:#880e4f
    classDef stateClass fill:#e0f2f1,stroke:#004d40
    
    class App,Header,Footer appClass
    class OrderFlow,TrackingMap,OrderHistory,Profile customerClass
    class OrderQueue,Navigation,DeliveryStatus,Earnings driverClass
    class OrderManagement,MenuEditor,Analytics,Settings restaurantClass
    class MapComponent,PaymentForm,NotificationToast,LoadingSpinner sharedClass
    class OrderStore,UserStore,LocationStore,RestaurantStore,NotificationStore stateClass
```

---

## 🎯 Key Changes:

### ✅ **Frontend System Design Added**
```
🎨 Frontend System Design:
├─ 👤 Customer App (Mobile Web PWA)
├─ 🚗 Driver App (Mobile Web PWA)  
├─ 🍽️ Restaurant Portal (Desktop/Tablet)
└─ 👨‍💼 Admin Dashboard (Desktop)

📱 Component Architecture:
├─ App Shell (Router + Layout)
├─ Customer Features (Order, Track, History)
├─ Driver Features (Queue, Navigation, Earnings)
├─ Restaurant Features (Orders, Menu, Analytics)
├─ Shared Components (Maps, Payment, Notifications)
└─ State Stores (Zustand - 5 stores)

🔧 Technical Stack:
├─ ⚛️ React Core (TypeScript + Vite)
├─ 🗃️ State Management (Zustand)
├─ 🎨 UI Layer (TailwindCSS + Framer Motion)
├─ 🔧 Service Layer (API + WebSocket)
├─ ⚙️ PWA (Service Worker + Offline)
└─ 🗺️ External Services (Maps, Payment, Analytics)
```

### ✅ **CDN Separation**
```
Before:
Users → CDN → API Gateway → Services

After:
React App -.-> CDN (Static only: HTML/JS/CSS)
React App ---> API Gateway (API calls: REST/WebSocket)

CDN không liên quan đến API flow!
```

### ✅ **Monitoring Simplified**
```
Before:
Detailed metrics for each component
Logs flowing to ELK
Traces to Jaeger
Alerts to PagerDuty

After:
One "Monitoring Stack" node
Dotted lines from all components
Simple and clean!
```

### ✅ **Database Read/Write Split**
```
PostgreSQL Architecture:

Master (Write Only - 30% traffic):
├─ All INSERT, UPDATE, DELETE
├─ Critical writes (orders, payments)
└─ Lower load, higher performance

Read Replica 1 (35% traffic):
├─ Order Service reads
├─ Matching Service queries
└─ Load balanced

Read Replica 2 (35% traffic):
├─ Restaurant Service reads
├─ Payment Service queries
└─ Load balanced

Replication: Async (~100ms lag)
Benefits:
✅ 3x better read performance
✅ Horizontal scaling
✅ Master focuses on writes
✅ Replicas handle heavy reads
```

### 📊 **Traffic Distribution**
```
Total DB Queries: 10,000 QPS

Write Operations (30%):
├─ 3,000 QPS → Master
├─ INSERT orders: 500 QPS
├─ UPDATE status: 1,500 QPS
└─ INSERT payments: 1,000 QPS

Read Operations (70%):
├─ 3,500 QPS → Read Replica 1
│  ├─ Order queries
│  └─ Driver queries
└─ 3,500 QPS → Read Replica 2
   ├─ Restaurant queries
   └─ Payment history

Cache Layer (Redis):
├─ 90% cache hit rate
├─ Only 10% queries hit DB
└─ Effective QPS to DB: 1,000
```

### 🎨 **Frontend Tech Stack Details**
```
React App (TypeScript + Vite):
├─ 📦 Build: Vite (fast HMR, tree-shaking)
├─ 🎨 UI: TailwindCSS + Framer Motion
├─ 🗺️ Maps: Google Maps API / Mapbox GL
├─ 📱 PWA: Workbox + Service Worker
├─ 🔄 State: Zustand (lightweight Redux alternative)
├─ 📡 Real-time: Socket.io-client
├─ 🚀 Performance: React.memo, useMemo, lazy loading
└─ 📱 Offline: Background sync, cache-first strategy

State Management (Zustand):
├─ 🛒 Order Store (current order, history)
├─ 👤 User Store (profile, preferences)
├─ 📍 Location Store (current position, tracking)
├─ 🍽️ Restaurant Store (menu, reviews)
└─ 🔔 Notification Store (alerts, messages)

PWA Features:
├─ 📱 Install prompt
├─ 🔄 Background sync
├─ 📲 Push notifications
├─ 💾 Offline caching
└─ 🚀 App-like experience
```

---

## 🚀 FRONTEND CACHING STRATEGY (OPTIMIZED)

```mermaid
flowchart TB
    %% ============================================
    %% USER REQUEST FLOW
    %% ============================================
    User[👤 User Request]
    
    %% ============================================
    %% CACHE LAYERS (L1 → L4)
    %% ============================================
    L1_Memory[🧠 L1: Memory Cache<br/>React Query + Zustand<br/>0ms latency<br/>Component state]
    L2_Browser[💾 L2: Browser Cache<br/>HTTP Cache Headers<br/>~1ms latency<br/>Static assets]
    L3_ServiceWorker[⚡ L3: Service Worker<br/>Workbox Runtime Cache<br/>~5ms latency<br/>API responses]
    L4_IndexedDB[🗄️ L4: IndexedDB<br/>Persistent Storage<br/>~10ms latency<br/>User data]
    
    %% ============================================
    %% CACHE STRATEGIES
    %% ============================================
    CacheFirst[🎯 Cache First<br/>Static assets<br/>JS, CSS, Images]
    NetworkFirst[🌐 Network First<br/>API calls<br/>Real-time data]
    StaleWhileRevalidate[🔄 Stale While Revalidate<br/>Menu, Restaurant data<br/>Background updates]
    CacheOnly[💾 Cache Only<br/>Offline mode<br/>Critical resources]
    
    %% ============================================
    %% BACKEND SOURCES
    %% ============================================
    CDN[🌐 CloudFront CDN<br/>Static Assets]
    APIGateway[🚪 API Gateway<br/>Dynamic Data]
    
    %% ============================================
    %% CACHE FLOW
    %% ============================================
    User --> L1_Memory
    L1_Memory -->|Cache Miss| L2_Browser
    L2_Browser -->|Cache Miss| L3_ServiceWorker
    L3_ServiceWorker -->|Cache Miss| L4_IndexedDB
    L4_IndexedDB -->|Cache Miss| CDN
    L4_IndexedDB -->|Cache Miss| APIGateway
    
    %% ============================================
    %% CACHE STRATEGY MAPPING
    %% ============================================
    L2_Browser --> CacheFirst
    L3_ServiceWorker --> NetworkFirst
    L3_ServiceWorker --> StaleWhileRevalidate
    L4_IndexedDB --> CacheOnly
    
    CacheFirst -.->|Origin| CDN
    NetworkFirst -.->|Fallback| APIGateway
    StaleWhileRevalidate -.->|Background| APIGateway
    CacheOnly -.->|Offline| L4_IndexedDB
    
    %% ============================================
    %% STYLING
    %% ============================================
    classDef userClass fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    classDef cacheClass fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef strategyClass fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef backendClass fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    
    class User userClass
    class L1_Memory,L2_Browser,L3_ServiceWorker,L4_IndexedDB cacheClass
    class CacheFirst,NetworkFirst,StaleWhileRevalidate,CacheOnly strategyClass
    class CDN,APIGateway backendClass
```

---

## ⚡ PERFORMANCE OPTIMIZATION STRATEGY

```mermaid
graph TB
    subgraph "🚀 Performance Layers"
        subgraph "L1: Critical Path"
            Critical[⚡ Critical Resources<br/>App Shell<br/>First Paint < 1.5s]
        end
        
        subgraph "L2: Progressive Loading"
            Progressive[📱 Progressive Enhancement<br/>Lazy Loading<br/>Code Splitting]
        end
        
        subgraph "L3: Background Loading"
            Background[🔄 Background Tasks<br/>Prefetch<br/>Preload]
        end
        
        subgraph "L4: Offline Support"
            Offline[💾 Offline First<br/>Service Worker<br/>Background Sync]
        end
    end
    
    subgraph "📊 Performance Metrics"
        CoreWebVitals[📈 Core Web Vitals<br/>LCP < 2.5s<br/>FID < 100ms<br/>CLS < 0.1]
        BusinessMetrics[💰 Business Metrics<br/>Conversion Rate<br/>User Engagement<br/>Retention]
    end
    
    subgraph "🔧 Optimization Techniques"
        BundleOptimization[📦 Bundle Optimization<br/>Tree Shaking<br/>Minification<br/>Compression]
        ImageOptimization[🖼️ Image Optimization<br/>WebP Format<br/>Lazy Loading<br/>Responsive Images]
        NetworkOptimization[🌐 Network Optimization<br/>HTTP/2<br/>CDN<br/>Compression]
    end
    
    Critical --> Progressive
    Progressive --> Background
    Background --> Offline
    
    Critical --> CoreWebVitals
    Progressive --> BusinessMetrics
    
    BundleOptimization --> Critical
    ImageOptimization --> Progressive
    NetworkOptimization --> Background
    
    classDef criticalClass fill:#ffebee,stroke:#b71c1c,stroke-width:2px
    classDef progressiveClass fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef backgroundClass fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef offlineClass fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef metricsClass fill:#e0f2f1,stroke:#004d40,stroke-width:2px
    classDef optimizationClass fill:#fce4ec,stroke:#880e4f,stroke-width:2px
    
    class Critical criticalClass
    class Progressive progressiveClass
    class Background backgroundClass
    class Offline offlineClass
    class CoreWebVitals,BusinessMetrics metricsClass
    class BundleOptimization,ImageOptimization,NetworkOptimization optimizationClass
```

---

## 🎯 **CACHING STRATEGY DETAILS**

### **L1: Memory Cache (0ms)**
```
React Query + Zustand:
├─ 🧠 Component state (0ms)
├─ 🔄 API response cache (5min TTL)
├─ 📍 Location data (1min TTL)
└─ 🛒 Order state (persistent)

Hit Rate: 95%
Size: 50MB max
```

### **L2: Browser Cache (1ms)**
```
HTTP Cache Headers:
├─ 📦 Static assets (1 year)
├─ 🎨 CSS/JS bundles (1 week)
├─ 🖼️ Images (1 month)
└─ 📄 HTML (1 hour)

Hit Rate: 80%
Size: 500MB max
```

### **L3: Service Worker (5ms)**
```
Workbox Runtime Cache:
├─ 🌐 API responses (Network First)
├─ 🍽️ Menu data (Stale While Revalidate)
├─ 📍 Restaurant data (Cache First)
└─ 🔔 Notifications (Cache Only)

Hit Rate: 70%
Size: 100MB max
```

### **L4: IndexedDB (10ms)**
```
Persistent Storage:
├─ 👤 User profile (persistent)
├─ 🛒 Order history (30 days)
├─ 🍽️ Favorite restaurants (persistent)
└─ 📱 App settings (persistent)

Hit Rate: 60%
Size: 1GB max
```

### **Cache Strategy Mapping:**
```
Static Assets → Cache First
├─ JS, CSS, Images
├─ 1 year cache
└─ CDN origin

API Calls → Network First
├─ Real-time data
├─ 5min cache
└─ API Gateway origin

Menu Data → Stale While Revalidate
├─ Restaurant menus
├─ 1 hour cache
└─ Background updates

Offline Mode → Cache Only
├─ Critical resources
├─ Persistent cache
└─ IndexedDB origin
```

### **Performance Targets:**
```
Core Web Vitals:
├─ LCP (Largest Contentful Paint): < 2.5s
├─ FID (First Input Delay): < 100ms
└─ CLS (Cumulative Layout Shift): < 0.1

Business Metrics:
├─ First Paint: < 1.5s
├─ Time to Interactive: < 3.5s
├─ Conversion Rate: > 15%
└─ User Retention: > 70%
```

Rõ ràng và sạch hơn nhiều phải không? 😊