# 🗺️ GrabFood Order Tracking - System Design Solution

## Requirements Summary

### Functional Requirements
- ✅ Real-time driver location tracking
- ✅ Order status updates
- ✅ ETA calculation and display
- ✅ Location history (1 month retention)
- ✅ Push notifications on status change
- ✅ Multi-country support
- ✅ 3 personas: End-user, Admin, Driver

### Non-Functional Requirements
- ✅ 100k concurrent users
- ✅ Location update frequency: 3 seconds
- ✅ Location accuracy: Meter-level precision
- ✅ Responsive (web + mobile web)
- ✅ Auto-reconnect on network failure
- ✅ Graceful degradation

---

## 🏗️ High-Level Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        Client Layer                               │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│   │ Customer Web │  │  Admin Web   │  │  Driver App  │          │
│   │   (React)    │  │   (React)    │  │   (React)    │          │
│   └───┬──────────┘  └───┬──────────┘  └───┬──────────┘          │
└───────┼─────────────────┼─────────────────┼────────────────────┘
        │                 │                 │
        │ ❶ Static        │                 │
        │   Assets        │ ❷ API Calls     │
        │                 │   (REST/WS)     │
        ▼                 │                 │
   ┌────────────────┐     │                 │
   │  AWS           │     │                 │
   │  CloudFront    │     │                 │
   │  CDN           │     │                 │
   │  (Static Only) │     │                 │
   └────────────────┘     │                 │
        │                 │                 │
        └─────────────────┼─────────────────┘
              (HTML/JS/CSS returned)
                          │
                          ▼
        ┌─────────────────────────────────────────────┐
        │      API Gateway (Kong/AWS ALB)             │
        │      - Rate limiting                        │
        │      - Authentication                       │
        │      - Load balancing                       │
        │      - SSL termination                      │
        └─────────┬──────────────────┬────────────────┘
                  │                  │
        ┌─────────▼─────┐   ┌───────▼────────┐
        │   REST API    │   │   WebSocket    │
        │   Servers     │   │    Servers     │
        │  (Node.js)    │   │   (Socket.io)  │
        └─────────┬─────┘   └───────┬────────┘
                  │                  │
        ┌─────────▼──────────────────▼─────────────────────┐
        │              Message Queue (Kafka)                │
        │  Topics: location_updates, status_changes,       │
        │          notifications                            │
        └─────────┬────────────────────────────────────────┘
                  │
        ┌─────────▼──────────┬──────────────┬──────────────┐
        │                    │              │              │
    ┌───▼────────┐  ┌───────▼─────┐  ┌────▼──────┐  ┌────▼──────┐
    │ Tracking   │  │  Order      │  │  Notif    │  │  ETA      │
    │ Service    │  │  Service    │  │  Service  │  │  Service  │
    └───┬────────┘  └───────┬─────┘  └────┬──────┘  └────┬──────┘
        │                   │              │              │
        └───────┬───────────┴──────────────┴──────────────┘
                │
        ┌───────▼────────────────────────────────────────────┐
        │              Data Layer                            │
        │  ┌──────────────┐  ┌──────────────┐  ┌──────────┐│
        │  │   Redis      │  │  PostgreSQL  │  │ TimescaleDB│
        │  │  (Cache)     │  │  (Orders)    │  │ (Location)││
        │  └──────────────┘  └──────────────┘  └──────────┘│
        └────────────────────────────────────────────────────┘

📌 Flow Explanation:
   ❶ Static Assets: Client → CloudFront (cached, end here)
   ❷ API Calls: Client → API Gateway → Backend (bypass CDN)
```

---

## 🔄 Request/Response Flow Chi Tiết

### ❶ Static Assets Flow (CDN Round-trip)

```
User opens browser
     │ [1] GET https://tracking.grab.com
     ▼
DNS Resolution → CloudFront Edge Location (Singapore)
     │ [2] Request: GET /index.html
     ▼
CloudFront checks cache
     │
     ├─ Cache HIT  
     │    │ [3] Response: 200 OK + HTML ⬆️
     │    └─────────────────────────────────┐
     │                                      │
     └─ Cache MISS                          │
          │ [2a] Forward to S3 Origin       │
          ▼                                 │
       S3 Bucket                            │
          │ [2b] Response: HTML file ⬆️     │
          ▼                                 │
       CloudFront                           │
          │ [2c] Cache + Return ⬆️          │
          └─────────────────────────────────┘
                         │
                         ▼
                    User Browser
                    (Renders page)

⏱️  Latency: 
   - Cache HIT: 10-50ms
   - Cache MISS: 100-200ms (first time)
📦  Cached: HTML, JS, CSS, Images, Fonts
```

### ❷ API Calls Flow (Direct Round-trip)

```
React App (running in browser)
     │ [1] GET /v1/tracking/orders/ABC123
     │     Headers: Authorization: Bearer xxx
     ▼
API Gateway (api.grab.com)
     │ [2] Validate JWT token ✓
     │     Check rate limit ✓
     │     Route to service
     ▼
Order Service (Backend)
     │ [3] Query: SELECT * FROM orders WHERE id=ABC123
     ▼
PostgreSQL Database
     │ [4] Response: Order data ⬆️
     ▼
Order Service
     │ [5] Format JSON response ⬆️
     │     { orderId, restaurant, status, eta, driver }
     ▼
API Gateway
     │ [6] Response: 200 OK + JSON ⬆️
     │     Add CORS headers
     │     Log metrics
     ▼
React App
     │ [7] Update UI state
     └─> Display on map

⏱️  Total Round-trip: 100-200ms
📍  Path: Browser → API Gateway → Service → DB → Service → API Gateway → Browser
```

```javascript
// Code example với request/response
const fetchOrderTracking = async (orderId) => {
  try {
    // ⬇️ REQUEST đi xuống
    const response = await fetch(
      `https://api.grab.com/v1/tracking/orders/${orderId}`,
      {
        method: 'GET',
        headers: {
          'Authorization': 'Bearer ' + token,
          'Content-Type': 'application/json'
        }
      }
    );
    
    // ⬆️ RESPONSE đi lên
    const data = await response.json();
    // data = { orderId, restaurant, status, eta, driver }
    
    return data;
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
};
```

### ❸ WebSocket Flow (Bidirectional - 2 chiều)

```
Driver App (emits location every 3s)
     │ [1] emit('location_update', { lat, lng, speed })
     ▼
WebSocket Server (tracking-sg.grab.com)
     │ [2] Receive location update
     │     Validate driver authentication
     ▼
Kafka Message Queue
     │ [3] Publish to 'location_updates' topic
     ▼
Tracking Service (Consumer)
     │ [4] Process location
     │     Save to TimescaleDB
     │     Calculate ETA
     ▼
WebSocket Server
     │ [5] Broadcast to subscribed customers
     │ emit('location_update', data) ⬆️
     ▼
Customer Browser
     │ [6] on('location_update', (data) => {
     │       updateMap(data.lat, data.lng)
     │     })
     └─> Update driver marker on map

═══════════════════════════════════════════════════════════

Timeline (cùng lúc):

T=0s    Driver: emit location ⬇️
T=50ms  Server: receive & process
T=100ms Customer: receive update ⬆️ → Update map
T=3s    Driver: emit location ⬇️ (next update)
T=3.1s  Customer: receive update ⬆️ → Update map
...     (loop every 3 seconds)

⏱️  Latency: 50-100ms per update
🔄  Frequency: Every 3 seconds
📡  Protocol: WebSocket (persistent connection)
```

```typescript
// Driver App - gửi location (⬇️)
const emitLocation = () => {
  navigator.geolocation.getCurrentPosition((position) => {
    socket.emit('location_update', {
      orderId: currentOrder.id,
      driverId: driverId,
      lat: position.coords.latitude,
      lng: position.coords.longitude,
      speed: position.coords.speed,
      heading: position.coords.heading,
      accuracy: position.coords.accuracy,
      timestamp: Date.now()
    });
  });
};

// Gửi mỗi 3 giây
setInterval(emitLocation, 3000);

// Customer App - nhận location (⬆️)
socket.on('location_update', (data) => {
  console.log('Received location:', data);
  
  // Update map marker
  updateDriverMarker({
    lat: data.lat,
    lng: data.lng,
    heading: data.heading
  });
  
  // Update ETA
  updateETA(data.eta);
});
```

### 🤔 Tại Sao Tách 2 Flows?

| Aspect | Static Assets (CDN) | API Calls (Direct) |
|--------|-------------------|-------------------|
| **Mục đích** | Serve file tĩnh nhanh | Dynamic data real-time |
| **Cache** | ✅ Cache lâu dài (1 year) | ❌ Không cache (hoặc rất ngắn) |
| **Latency** | 10-50ms (edge location) | 100-200ms (origin server) |
| **Change Frequency** | Ít (deploy mới) | Liên tục (real-time data) |
| **Data Size** | Lớn (MB) | Nhỏ (KB) |
| **Authentication** | ❌ Public | ✅ Required (JWT) |

### 📊 Complete Flow Diagram (Request ⬇️ & Response ⬆️)

```
┌─────────────────────────────────────────────────────────────────┐
│                    BROWSER (Customer)                            │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ HTML/JS/CSS  │  │  REST API    │  │  WebSocket   │         │
│  │   (Static)   │  │   (Dynamic)  │  │  (Real-time) │         │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘         │
└─────────┼──────────────────┼──────────────────┼────────────────┘
          │                  │                  │
          │ ❶ Static Flow    │ ❷ API Flow       │ ❸ WebSocket Flow
          │                  │                  │
┌─────────▼─────────┐        │                  │
│   CloudFront      │        │                  │
│   Edge Location   │        │                  │
│                   │        │                  │
│  Request ⬇️       │        │                  │
│  GET /index.html  │        │                  │
│                   │        │                  │
│  Response ⬆️      │        │                  │
│  200 + HTML       │        │                  │
│  (cached)         │        │                  │
└───────────────────┘        │                  │
                             │                  │
          ┌──────────────────▼──────────────────▼────────────┐
          │          API Gateway (ALB/Kong)                   │
          │                                                   │
          │  Request ⬇️                    Connection ⬇️⬆️    │
          │  GET /orders/ABC123            WebSocket          │
          │  Auth: Bearer xxx              Persistent         │
          │                                                   │
          │  Response ⬆️                   Stream ⬇️⬆️        │
          │  200 + JSON                    Every 3s           │
          └──────────────────┬──────────────────┬────────────┘
                             │                  │
          ┌──────────────────▼─────┐   ┌────────▼─────────────┐
          │   Order Service        │   │  WebSocket Server    │
          │                        │   │                      │
          │   Request ⬇️           │   │  Receive ⬇️         │
          │   Query DB             │   │  emit() from Driver  │
          │                        │   │                      │
          │   Response ⬆️          │   │  Broadcast ⬆️       │
          │   Return JSON          │   │  to Customers        │
          └────────────────────────┘   └──────────────────────┘

Timeline:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

T=0ms     User types: tracking.grab.com
          ↓
T=20ms    CloudFront returns HTML ⬆️
          ↓
T=50ms    Browser parses HTML, loads JS from CloudFront ⬆️
          ↓
T=200ms   React app loaded ✓
          ↓
T=250ms   App calls API: GET /orders/ABC123 ⬇️
          ↓
T=350ms   API returns order data ⬆️
          ↓
T=400ms   App connects WebSocket ⬇️⬆️
          ↓
T=450ms   WebSocket connected ✓
          ↓
T=500ms   Receive first location update ⬆️
          ↓
T=3500ms  Receive 2nd location update ⬆️
          ↓
T=6500ms  Receive 3rd location update ⬆️
          ...
```

### 📊 Example với GrabFood Tracking

```typescript
// 1️⃣ Initial Page Load (từ CDN)
// User vào: https://tracking.grab.com/order/ABC123

// CloudFront trả về:
// - index.html (20 KB)
// - main.js (500 KB)
// - styles.css (50 KB)
// - logo.png (30 KB)
// Total: ~600 KB từ CDN edge location

// 2️⃣ Sau khi page load xong, React app gọi APIs:

// API 1: Get Order Details
fetch('https://api.grab.com/v1/orders/ABC123')
  // → API Gateway → Order Service → PostgreSQL
  // Response: { orderId, restaurantName, status, eta, ... }

// API 2: WebSocket cho real-time tracking
const socket = io('wss://tracking-sg.grab.com', {
  auth: { token, orderId: 'ABC123' }
});
  // → API Gateway → WebSocket Server
  // Receive every 3s: { lat, lng, heading, speed }

// API 3: Get Location History
fetch('https://api.grab.com/v1/tracking/ABC123/history')
  // → API Gateway → Tracking Service → TimescaleDB
  // Response: [{ lat, lng, timestamp }, ...]
```

### 🎯 Separation of Concerns

```
┌─────────────────────────────────────────┐
│           CloudFront CDN                │
│                                         │
│  ✅ Static content delivery             │
│  ✅ Global edge caching                 │
│  ✅ DDoS protection                     │
│  ✅ SSL/TLS termination                 │
│  ❌ NO business logic                   │
│  ❌ NO database access                  │
│  ❌ NO authentication                   │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│          API Gateway                    │
│                                         │
│  ✅ API routing                         │
│  ✅ Authentication/Authorization        │
│  ✅ Rate limiting                       │
│  ✅ Request/Response transformation     │
│  ✅ Load balancing                      │
│  ✅ API versioning                      │
└─────────────────────────────────────────┘
```

### 💡 Alternative: API qua CDN (không recommended cho real-time)

```
Client → CloudFront → API Gateway → Backend
         ↑
      (Cache API responses - BAD cho real-time!)
```

**Vì sao KHÔNG dùng cho GrabFood Tracking?**
- ❌ Location updates mỗi 3s → cache vô nghĩa
- ❌ Real-time data → cần fresh data
- ❌ WebSocket không cache được
- ❌ Thêm 1 hop → tăng latency

---

## 📱 Frontend Architecture

### Tech Stack
```javascript
// Core
- React 18 (Concurrent features)
- TypeScript (Type safety)
- Vite (Fast builds)

// State Management
- Zustand (Lightweight, ~1KB)
- React Query (Server state, caching)

// Real-time
- Socket.io-client (WebSocket + fallback)

// Maps
- Google Maps API / Mapbox GL
- React Map GL

// UI
- TailwindCSS (Styling)
- Framer Motion (Animations)

// PWA
- Workbox (Service Worker)
- Web Push API (Notifications)
```

### Folder Structure
```
src/
├── apps/
│   ├── customer/          # Customer tracking app
│   ├── driver/            # Driver tracking app
│   └── admin/             # Admin dashboard
├── shared/
│   ├── components/
│   │   ├── Map/
│   │   │   ├── TrackingMap.tsx
│   │   │   ├── DriverMarker.tsx
│   │   │   └── RoutePolyline.tsx
│   │   ├── OrderStatus/
│   │   │   ├── StatusTimeline.tsx
│   │   │   └── ETADisplay.tsx
│   │   └── common/
│   ├── hooks/
│   │   ├── useWebSocket.ts
│   │   ├── useLocation.ts
│   │   ├── useOrderTracking.ts
│   │   └── useNotification.ts
│   ├── services/
│   │   ├── api.ts
│   │   ├── websocket.ts
│   │   └── geolocation.ts
│   ├── store/
│   │   ├── orderStore.ts
│   │   ├── locationStore.ts
│   │   └── uiStore.ts
│   └── utils/
│       ├── mapUtils.ts
│       ├── timeUtils.ts
│       └── geoUtils.ts
└── types/
    ├── order.ts
    ├── location.ts
    └── driver.ts
```

---

## 🔌 Real-time Communication Strategy

### WebSocket Connection Management

```typescript
// services/websocket.ts
import io, { Socket } from 'socket.io-client';

interface LocationUpdate {
  orderId: string;
  driverId: string;
  location: {
    lat: number;
    lng: number;
    accuracy: number; // meters
    heading: number;  // degrees
    speed: number;    // m/s
  };
  timestamp: number;
}

interface OrderStatusUpdate {
  orderId: string;
  status: 'confirmed' | 'preparing' | 'picked_up' | 'in_transit' | 'delivered';
  eta: number; // seconds
  timestamp: number;
}

class WebSocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000; // Start with 1s

  connect(orderId: string, userId: string, region: string) {
    // Choose region-specific WebSocket server
    const wsUrl = this.getRegionalWSUrl(region);

    this.socket = io(wsUrl, {
      auth: {
        token: this.getAuthToken(),
        userId,
        orderId,
      },
      transports: ['websocket', 'polling'], // Fallback to polling
      reconnection: true,
      reconnectionDelay: this.reconnectDelay,
      reconnectionDelayMax: 10000,
      reconnectionAttempts: this.maxReconnectAttempts,
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    if (!this.socket) return;

    // Connection events
    this.socket.on('connect', () => {
      console.log('WebSocket connected');
      this.reconnectAttempts = 0;
      this.reconnectDelay = 1000;
    });

    this.socket.on('disconnect', (reason) => {
      console.log('WebSocket disconnected:', reason);
      
      if (reason === 'io server disconnect') {
        // Server disconnected, try to reconnect manually
        this.socket?.connect();
      }
    });

    this.socket.on('reconnect_attempt', (attemptNumber) => {
      console.log('Reconnect attempt:', attemptNumber);
      this.reconnectAttempts = attemptNumber;
      
      // Exponential backoff
      this.reconnectDelay = Math.min(
        this.reconnectDelay * 2,
        10000
      );
    });

    this.socket.on('reconnect_failed', () => {
      console.error('Failed to reconnect');
      // Fall back to polling
      this.fallbackToPolling();
    });

    // Data events
    this.socket.on('location_update', (data: LocationUpdate) => {
      this.handleLocationUpdate(data);
    });

    this.socket.on('status_update', (data: OrderStatusUpdate) => {
      this.handleStatusUpdate(data);
    });

    this.socket.on('eta_update', (data: { orderId: string; eta: number }) => {
      this.handleETAUpdate(data);
    });

    // Error handling
    this.socket.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
  }

  private handleLocationUpdate(data: LocationUpdate) {
    // Update location store
    useLocationStore.getState().updateLocation(data);
    
    // Interpolate between updates for smooth animation
    this.interpolateLocation(data);
  }

  private handleStatusUpdate(data: OrderStatusUpdate) {
    // Update order store
    useOrderStore.getState().updateStatus(data);
    
    // Show notification
    this.showNotification(data);
  }

  private handleETAUpdate(data: { orderId: string; eta: number }) {
    useOrderStore.getState().updateETA(data);
  }

  private interpolateLocation(newLocation: LocationUpdate) {
    // Smooth location transition over 3 seconds
    const currentLocation = useLocationStore.getState().currentLocation;
    if (!currentLocation) return;

    const steps = 30; // 100ms intervals over 3s
    const latStep = (newLocation.location.lat - currentLocation.lat) / steps;
    const lngStep = (newLocation.location.lng - currentLocation.lng) / steps;

    let step = 0;
    const interval = setInterval(() => {
      if (step >= steps) {
        clearInterval(interval);
        return;
      }

      useLocationStore.getState().setInterpolatedLocation({
        lat: currentLocation.lat + latStep * step,
        lng: currentLocation.lng + lngStep * step,
      });

      step++;
    }, 100);
  }

  private fallbackToPolling() {
    // Implement REST API polling as fallback
    console.log('Falling back to HTTP polling');
    
    const pollInterval = setInterval(async () => {
      try {
        const order = useOrderStore.getState().currentOrder;
        if (!order) return;

        const response = await fetch(`/api/orders/${order.id}/tracking`);
        const data = await response.json();

        this.handleLocationUpdate(data.location);
        this.handleStatusUpdate(data.status);
      } catch (error) {
        console.error('Polling error:', error);
      }
    }, 5000); // Poll every 5s instead of 3s

    // Store interval ID for cleanup
    useOrderStore.getState().setPollingInterval(pollInterval);
  }

  private getRegionalWSUrl(region: string): string {
    // Regional WebSocket endpoints
    const regions = {
      'sg': 'wss://tracking-sg.grab.com',
      'vn': 'wss://tracking-vn.grab.com',
      'th': 'wss://tracking-th.grab.com',
      'id': 'wss://tracking-id.grab.com',
      'my': 'wss://tracking-my.grab.com',
    };

    return regions[region as keyof typeof regions] || regions.sg;
  }

  private getAuthToken(): string {
    return localStorage.getItem('auth_token') || '';
  }

  private showNotification(data: OrderStatusUpdate) {
    const messages = {
      confirmed: 'Your order has been confirmed!',
      preparing: 'Restaurant is preparing your food',
      picked_up: 'Driver has picked up your order',
      in_transit: 'Driver is on the way',
      delivered: 'Order delivered! Enjoy your meal!',
    };

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Order Update', {
        body: messages[data.status],
        icon: '/grab-icon.png',
      });
    }
  }

  subscribe(orderId: string) {
    this.socket?.emit('subscribe', { orderId });
  }

  unsubscribe(orderId: string) {
    this.socket?.emit('unsubscribe', { orderId });
  }

  disconnect() {
    this.socket?.disconnect();
  }
}

export const wsService = new WebSocketService();
```

### Custom Hook for Order Tracking

```typescript
// hooks/useOrderTracking.ts
import { useEffect, useCallback } from 'react';
import { wsService } from '../services/websocket';
import { useOrderStore } from '../store/orderStore';
import { useLocationStore } from '../store/locationStore';

interface UseOrderTrackingOptions {
  orderId: string;
  userId: string;
  region: string;
  enabled?: boolean;
}

export const useOrderTracking = ({
  orderId,
  userId,
  region,
  enabled = true,
}: UseOrderTrackingOptions) => {
  const order = useOrderStore((state) => state.currentOrder);
  const location = useLocationStore((state) => state.currentLocation);
  const isConnected = useOrderStore((state) => state.isConnected);

  useEffect(() => {
    if (!enabled) return;

    // Connect WebSocket
    wsService.connect(orderId, userId, region);

    // Subscribe to order updates
    wsService.subscribe(orderId);

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Cleanup
    return () => {
      wsService.unsubscribe(orderId);
      wsService.disconnect();
    };
  }, [orderId, userId, region, enabled]);

  const refetch = useCallback(async () => {
    // Manual refetch via REST API
    try {
      const response = await fetch(`/api/orders/${orderId}/tracking`);
      const data = await response.json();
      
      useOrderStore.getState().setOrder(data.order);
      useLocationStore.getState().updateLocation(data.location);
    } catch (error) {
      console.error('Failed to refetch order:', error);
    }
  }, [orderId]);

  return {
    order,
    location,
    isConnected,
    refetch,
  };
};
```

---

## 🗺️ Map Components

### Customer Tracking Map

```typescript
// components/Map/CustomerTrackingMap.tsx
import React, { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import { useOrderTracking } from '../../hooks/useOrderTracking';
import { calculateETA, getRoute } from '../../utils/mapUtils';

interface CustomerTrackingMapProps {
  orderId: string;
  userId: string;
  region: string;
}

export const CustomerTrackingMap: React.FC<CustomerTrackingMapProps> = ({
  orderId,
  userId,
  region,
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const driverMarker = useRef<mapboxgl.Marker | null>(null);

  const { order, location, isConnected } = useOrderTracking({
    orderId,
    userId,
    region,
  });

  const [eta, setEta] = useState<number | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_TOKEN!;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [103.8198, 1.3521], // Singapore
      zoom: 14,
      attributionControl: false,
    });

    // Add controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Add user location marker
    if (order?.deliveryAddress?.coordinates) {
      new mapboxgl.Marker({ color: '#00b14f' })
        .setLngLat(order.deliveryAddress.coordinates)
        .addTo(map.current);
    }

    return () => {
      map.current?.remove();
    };
  }, [order]);

  // Update driver location
  useEffect(() => {
    if (!map.current || !location) return;

    // Create or update driver marker
    if (!driverMarker.current) {
      const el = document.createElement('div');
      el.className = 'driver-marker';
      el.innerHTML = `
        <div class="driver-marker-icon">
          <img src="/driver-icon.png" alt="Driver" />
        </div>
      `;

      driverMarker.current = new mapboxgl.Marker({
        element: el,
        rotationAlignment: 'map',
      })
        .setLngLat([location.lng, location.lat])
        .addTo(map.current);
    } else {
      // Smooth transition
      driverMarker.current.setLngLat([location.lng, location.lat]);
      
      // Rotate marker based on heading
      if (location.heading) {
        const el = driverMarker.current.getElement();
        el.style.transform = `rotate(${location.heading}deg)`;
      }
    }

    // Update route
    updateRoute();

    // Fit bounds to show both driver and destination
    if (order?.deliveryAddress?.coordinates) {
      const bounds = new mapboxgl.LngLatBounds();
      bounds.extend([location.lng, location.lat]);
      bounds.extend(order.deliveryAddress.coordinates);

      map.current?.fitBounds(bounds, {
        padding: 50,
        maxZoom: 15,
      });
    }
  }, [location, order]);

  const updateRoute = async () => {
    if (!location || !order?.deliveryAddress?.coordinates) return;

    try {
      const route = await getRoute(
        [location.lng, location.lat],
        order.deliveryAddress.coordinates
      );

      // Draw route on map
      if (map.current?.getSource('route')) {
        (map.current.getSource('route') as mapboxgl.GeoJSONSource).setData({
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: route.geometry.coordinates,
          },
        });
      } else {
        map.current?.addLayer({
          id: 'route',
          type: 'line',
          source: {
            type: 'geojson',
            data: {
              type: 'Feature',
              properties: {},
              geometry: {
                type: 'LineString',
                coordinates: route.geometry.coordinates,
              },
            },
          },
          layout: {
            'line-join': 'round',
            'line-cap': 'round',
          },
          paint: {
            'line-color': '#00b14f',
            'line-width': 4,
            'line-opacity': 0.8,
          },
        });
      }

      // Calculate ETA
      const calculatedEta = calculateETA(route.distance, location.speed);
      setEta(calculatedEta);
    } catch (error) {
      console.error('Failed to get route:', error);
    }
  };

  return (
    <div className="relative w-full h-full">
      {/* Map Container */}
      <div ref={mapContainer} className="w-full h-full" />

      {/* Connection Status */}
      {!isConnected && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-4 py-2 rounded-full">
          Reconnecting...
        </div>
      )}

      {/* Order Status Card */}
      <div className="absolute bottom-4 left-4 right-4 bg-white rounded-lg shadow-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">{order?.restaurant?.name}</h3>
            <p className="text-sm text-gray-600">
              Order #{order?.id?.substring(0, 8)}
            </p>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-green-600">
              {eta ? `${Math.ceil(eta / 60)} min` : 'Calculating...'}
            </div>
            <p className="text-xs text-gray-500">Estimated arrival</p>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="mt-4">
          <StatusTimeline status={order?.status} />
        </div>

        {/* Driver Info */}
        {order?.driver && (
          <div className="mt-4 flex items-center gap-3 pt-4 border-t">
            <img
              src={order.driver.avatar}
              alt={order.driver.name}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="font-medium">{order.driver.name}</p>
              <p className="text-sm text-gray-600">
                ⭐ {order.driver.rating} • {order.driver.vehicleType}
              </p>
            </div>
            <a
              href={`tel:${order.driver.phone}`}
              className="bg-green-600 text-white px-4 py-2 rounded-lg"
            >
              Call
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
```

---

## 📊 State Management

```typescript
// store/locationStore.ts
import create from 'zustand';
import { devtools } from 'zustand/middleware';

interface Location {
  lat: number;
  lng: number;
  accuracy: number;
  heading: number;
  speed: number;
  timestamp: number;
}

interface LocationHistory {
  locations: Location[];
  maxSize: number;
}

interface LocationStore {
  currentLocation: Location | null;
  interpolatedLocation: { lat: number; lng: number } | null;
  history: LocationHistory;
  
  updateLocation: (location: Location) => void;
  setInterpolatedLocation: (location: { lat: number; lng: number }) => void;
  addToHistory: (location: Location) => void;
  clearHistory: () => void;
}

export const useLocationStore = create<LocationStore>()(
  devtools(
    (set, get) => ({
      currentLocation: null,
      interpolatedLocation: null,
      history: {
        locations: [],
        maxSize: 1000, // Keep last 1000 locations
      },

      updateLocation: (location) => {
        set({ currentLocation: location });
        get().addToHistory(location);
      },

      setInterpolatedLocation: (location) => {
        set({ interpolatedLocation: location });
      },

      addToHistory: (location) => {
        const { history } = get();
        const newLocations = [...history.locations, location];
        
        // Keep only recent locations
        if (newLocations.length > history.maxSize) {
          newLocations.shift();
        }

        set({
          history: {
            ...history,
            locations: newLocations,
          },
        });
      },

      clearHistory: () => {
        set({
          history: {
            locations: [],
            maxSize: 1000,
          },
        });
      },
    }),
    { name: 'LocationStore' }
  )
);
```

```typescript
// store/orderStore.ts
import create from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface Order {
  id: string;
  status: 'confirmed' | 'preparing' | 'picked_up' | 'in_transit' | 'delivered';
  restaurant: {
    id: string;
    name: string;
    address: string;
  };
  driver?: {
    id: string;
    name: string;
    phone: string;
    avatar: string;
    rating: number;
    vehicleType: string;
  };
  deliveryAddress: {
    address: string;
    coordinates: [number, number];
  };
  eta: number;
  createdAt: number;
  updatedAt: number;
}

interface OrderStore {
  currentOrder: Order | null;
  isConnected: boolean;
  pollingInterval: NodeJS.Timeout | null;
  
  setOrder: (order: Order) => void;
  updateStatus: (data: { orderId: string; status: Order['status']; eta: number }) => void;
  updateETA: (data: { orderId: string; eta: number }) => void;
  setConnected: (connected: boolean) => void;
  setPollingInterval: (interval: NodeJS.Timeout) => void;
  clearPollingInterval: () => void;
}

export const useOrderStore = create<OrderStore>()(
  devtools(
    persist(
      (set, get) => ({
        currentOrder: null,
        isConnected: false,
        pollingInterval: null,

        setOrder: (order) => {
          set({ currentOrder: order });
        },

        updateStatus: (data) => {
          const { currentOrder } = get();
          if (currentOrder?.id === data.orderId) {
            set({
              currentOrder: {
                ...currentOrder,
                status: data.status,
                eta: data.eta,
                updatedAt: Date.now(),
              },
            });
          }
        },

        updateETA: (data) => {
          const { currentOrder } = get();
          if (currentOrder?.id === data.orderId) {
            set({
              currentOrder: {
                ...currentOrder,
                eta: data.eta,
              },
            });
          }
        },

        setConnected: (connected) => {
          set({ isConnected: connected });
        },

        setPollingInterval: (interval) => {
          set({ pollingInterval: interval });
        },

        clearPollingInterval: () => {
          const { pollingInterval } = get();
          if (pollingInterval) {
            clearInterval(pollingInterval);
            set({ pollingInterval: null });
          }
        },
      }),
      {
        name: 'order-storage',
        partialize: (state) => ({
          currentOrder: state.currentOrder,
        }),
      }
    ),
    { name: 'OrderStore' }
  )
);
```

---

## ⚡ Performance Optimization

### 1. Connection Pooling & Regional Distribution

```typescript
// WebSocket connection pooling
class ConnectionPool {
  private pools: Map<string, Socket[]> = new Map();
  private maxConnectionsPerRegion = 1000;

  getConnection(region: string): Socket {
    const pool = this.pools.get(region) || [];
    
    // Reuse existing connection if available
    const availableConnection = pool.find(
      (conn) => conn.connected && !conn.isBusy
    );

    if (availableConnection) {
      return availableConnection;
    }

    // Create new connection
    const newConnection = this.createConnection(region);
    pool.push(newConnection);
    this.pools.set(region, pool);

    return newConnection;
  }

  private createConnection(region: string): Socket {
    // Implementation
    return io(this.getRegionalWSUrl(region));
  }
}
```

### 2. Data Compression

```typescript
// Compress location updates
interface CompressedLocationUpdate {
  o: string; // orderId
  d: string; // driverId
  l: [number, number]; // [lat, lng]
  a: number; // accuracy
  h: number; // heading
  s: number; // speed
  t: number; // timestamp
}

// Decompression
function decompressLocation(compressed: CompressedLocationUpdate): LocationUpdate {
  return {
    orderId: compressed.o,
    driverId: compressed.d,
    location: {
      lat: compressed.l[0],
      lng: compressed.l[1],
      accuracy: compressed.a,
      heading: compressed.h,
      speed: compressed.s,
    },
    timestamp: compressed.t,
  };
}
```

### 3. Viewport-based Updates

```typescript
// Only subscribe to orders in viewport
function subscribeToVisibleOrders(bounds: mapboxgl.LngLatBounds) {
  const visibleOrders = orders.filter((order) => {
    const location = order.driver?.location;
    if (!location) return false;
    
    return bounds.contains([location.lng, location.lat]);
  });

  // Subscribe only to visible orders
  visibleOrders.forEach((order) => {
    wsService.subscribe(order.id);
  });
}
```

### 4. Caching Strategy

```typescript
// Multi-level caching
class CacheManager {
  private memoryCache: Map<string, any> = new Map();
  private indexedDB: IDBDatabase | null = null;

  async get(key: string): Promise<any> {
    // L1: Memory cache
    if (this.memoryCache.has(key)) {
      return this.memoryCache.get(key);
    }

    // L2: IndexedDB
    const cached = await this.getFromIndexedDB(key);
    if (cached) {
      this.memoryCache.set(key, cached);
      return cached;
    }

    return null;
  }

  async set(key: string, value: any, ttl: number) {
    // Set in memory
    this.memoryCache.set(key, value);

    // Set in IndexedDB with expiry
    await this.setInIndexedDB(key, value, Date.now() + ttl);

    // Auto-cleanup after TTL
    setTimeout(() => {
      this.memoryCache.delete(key);
    }, ttl);
  }

  private async getFromIndexedDB(key: string): Promise<any> {
    // IndexedDB implementation
    return null;
  }

  private async setInIndexedDB(key: string, value: any, expiry: number) {
    // IndexedDB implementation
  }
}
```

---

## 📱 PWA & Offline Support

```typescript
// Service Worker for offline support
// sw.js

import { precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { NetworkFirst, CacheFirst } from 'workbox-strategies';

// Precache static assets
precacheAndRoute(self.__WB_MANIFEST);

// Network first for API calls
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/'),
  new NetworkFirst({
    cacheName: 'api-cache',
    networkTimeoutSeconds: 3,
  })
);

// Cache first for map tiles
registerRoute(
  ({ url }) => url.hostname.includes('mapbox.com'),
  new CacheFirst({
    cacheName: 'map-tiles',
  })
);

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-location') {
    event.waitUntil(syncOfflineData());
  }
});

async function syncOfflineData() {
  const data = await getOfflineData();
  
  for (const item of data) {
    try {
      await fetch('/api/sync', {
        method: 'POST',
        body: JSON.stringify(item),
      });
    } catch (error) {
      console.error('Sync failed:', error);
    }
  }
}
```

---

## 📊 Monitoring & Analytics

```typescript
// Performance monitoring
class PerformanceMonitor {
  trackWebSocketLatency(startTime: number) {
    const latency = Date.now() - startTime;
    
    // Send to analytics
    this.sendMetric('websocket_latency', latency);
    
    // Alert if latency > 3s
    if (latency > 3000) {
      this.sendAlert('High WebSocket latency', latency);
    }
  }

  trackLocationAccuracy(accuracy: number) {
    this.sendMetric('location_accuracy', accuracy);
    
    // Alert if accuracy > 100m (requirement: meter-level)
    if (accuracy > 100) {
      this.sendAlert('Low location accuracy', accuracy);
    }
  }

  trackMapLoadTime(loadTime: number) {
    this.sendMetric('map_load_time', loadTime);
  }

  private sendMetric(name: string, value: number) {
    // Send to monitoring service (DataDog, New Relic, etc.)
    console.log(`Metric: ${name} = ${value}`);
  }

  private sendAlert(message: string, value: number) {
    // Send alert to monitoring system
    console.error(`Alert: ${message} (${value})`);
  }
}

export const perfMonitor = new PerformanceMonitor();
```

---

## 🌍 Multi-region Support

```typescript
// Region selection based on IP or user preference
async function detectUserRegion(): Promise<string> {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    
    // Map country code to region
    const countryToRegion: Record<string, string> = {
      SG: 'sg',
      VN: 'vn',
      TH: 'th',
      ID: 'id',
      MY: 'my',
      PH: 'ph',
    };

    return countryToRegion[data.country_code] || 'sg';
  } catch (error) {
    console.error('Failed to detect region:', error);
    return 'sg'; // Default to Singapore
  }
}

// AWS CloudFront configuration for regional assets
const cdnUrls = {
  sg: 'https://d123456.cloudfront.net', // Singapore edge locations
  vn: 'https://d234567.cloudfront.net', // Vietnam edge locations
  th: 'https://d345678.cloudfront.net', // Thailand edge locations
  id: 'https://d456789.cloudfront.net', // Indonesia edge locations
  my: 'https://d567890.cloudfront.net', // Malaysia edge locations
};

function getRegionalCDN(region: string): string {
  return cdnUrls[region as keyof typeof cdnUrls] || cdnUrls.sg;
}

// AWS CloudFront Distribution Configuration
const cloudFrontConfig = {
  PriceClass: 'PriceClass_100', // Use only best performing edge locations
  Origins: [
    {
      Id: 'S3-grab-static-assets',
      DomainName: 'grab-static-assets.s3.ap-southeast-1.amazonaws.com',
      S3OriginConfig: {
        OriginAccessIdentity: 'origin-access-identity/cloudfront/XXXXX'
      }
    }
  ],
  DefaultCacheBehavior: {
    TargetOriginId: 'S3-grab-static-assets',
    ViewerProtocolPolicy: 'redirect-to-https',
    CachePolicyId: 'Managed-CachingOptimized',
    Compress: true,
    AllowedMethods: ['GET', 'HEAD', 'OPTIONS'],
  },
  // Geo-restriction for specific regions
  GeoRestriction: {
    RestrictionType: 'whitelist',
    Locations: ['SG', 'VN', 'TH', 'ID', 'MY', 'PH']
  }
};
```

---

## 🌐 AWS CloudFront CDN Setup

### Benefits of AWS CloudFront

```
✅ Global Edge Network: 400+ edge locations worldwide
✅ Low Latency: 10-50ms trong khu vực SEA (Southeast Asia)
✅ DDoS Protection: AWS Shield Standard miễn phí
✅ SSL/TLS: Free SSL certificate với ACM
✅ Compression: Automatic Gzip/Brotli
✅ Cost-effective: $0.085/GB cho Singapore region
```

### CloudFront Distribution Setup

```bash
# AWS CLI commands để setup CloudFront

# 1. Tạo S3 bucket cho static assets
aws s3 mb s3://grab-tracking-static-assets --region ap-southeast-1

# 2. Upload static files
aws s3 sync ./build s3://grab-tracking-static-assets --acl private

# 3. Tạo CloudFront Origin Access Identity
aws cloudfront create-cloud-front-origin-access-identity \
  --cloud-front-origin-access-identity-config \
  CallerReference=grab-tracking-$(date +%s),Comment="Grab Tracking OAI"

# 4. Tạo CloudFront distribution
aws cloudfront create-distribution --distribution-config file://cloudfront-config.json
```

### CloudFront Configuration (cloudfront-config.json)

```json
{
  "CallerReference": "grab-tracking-cdn",
  "Comment": "Grab Food Tracking CDN",
  "Enabled": true,
  "PriceClass": "PriceClass_100",
  "Origins": {
    "Quantity": 1,
    "Items": [
      {
        "Id": "S3-grab-tracking",
        "DomainName": "grab-tracking-static-assets.s3.ap-southeast-1.amazonaws.com",
        "S3OriginConfig": {
          "OriginAccessIdentity": "origin-access-identity/cloudfront/XXXXX"
        }
      }
    ]
  },
  "DefaultCacheBehavior": {
    "TargetOriginId": "S3-grab-tracking",
    "ViewerProtocolPolicy": "redirect-to-https",
    "AllowedMethods": {
      "Quantity": 3,
      "Items": ["GET", "HEAD", "OPTIONS"],
      "CachedMethods": {
        "Quantity": 2,
        "Items": ["GET", "HEAD"]
      }
    },
    "Compress": true,
    "MinTTL": 0,
    "DefaultTTL": 86400,
    "MaxTTL": 31536000,
    "ForwardedValues": {
      "QueryString": false,
      "Cookies": { "Forward": "none" }
    }
  },
  "CacheBehaviors": {
    "Quantity": 2,
    "Items": [
      {
        "PathPattern": "*.js",
        "TargetOriginId": "S3-grab-tracking",
        "MinTTL": 31536000,
        "DefaultTTL": 31536000,
        "MaxTTL": 31536000,
        "Compress": true
      },
      {
        "PathPattern": "*.css",
        "TargetOriginId": "S3-grab-tracking",
        "MinTTL": 31536000,
        "DefaultTTL": 31536000,
        "MaxTTL": 31536000,
        "Compress": true
      }
    ]
  },
  "CustomErrorResponses": {
    "Quantity": 1,
    "Items": [
      {
        "ErrorCode": 404,
        "ResponsePagePath": "/index.html",
        "ResponseCode": "200",
        "ErrorCachingMinTTL": 300
      }
    ]
  },
  "Restrictions": {
    "GeoRestriction": {
      "RestrictionType": "whitelist",
      "Quantity": 6,
      "Items": ["SG", "VN", "TH", "ID", "MY", "PH"]
    }
  },
  "ViewerCertificate": {
    "ACMCertificateArn": "arn:aws:acm:us-east-1:xxxxx:certificate/xxxxx",
    "SSLSupportMethod": "sni-only",
    "MinimumProtocolVersion": "TLSv1.2_2021"
  }
}
```

### Cost Estimation (AWS CloudFront)

```
📊 Traffic: 100k users, 10 MB per session = 1 TB/month

Regional Breakdown (Southeast Asia):
┌──────────────────────────────────────────────┐
│ Service              │ Usage    │ Cost/month │
├──────────────────────────────────────────────┤
│ Data Transfer (1TB)  │ 1000 GB  │ $85        │
│ HTTPS Requests       │ 100M     │ $10        │
│ Invalidation         │ 1000     │ Free       │
│ SSL Certificate      │ 1        │ Free (ACM) │
└──────────────────────────────────────────────┘
Total: ~$95/month
```

### Performance Optimization

```typescript
// Vite config cho CloudFront deployment
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        // Content hash cho long-term caching
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]'
      }
    },
    // Compression
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  },
  // CloudFront base path
  base: 'https://d123456.cloudfront.net/'
});
```

### Cache Invalidation Strategy

```bash
# Invalidate cache sau khi deploy mới
aws cloudfront create-invalidation \
  --distribution-id E1234567890ABC \
  --paths "/*"

# Chỉ invalidate specific files
aws cloudfront create-invalidation \
  --distribution-id E1234567890ABC \
  --paths "/index.html" "/assets/main.*.js"
```

---

## 📈 Scaling to 100k Concurrent Users

### Infrastructure

```yaml
# Kubernetes deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: tracking-websocket
spec:
  replicas: 50  # Scale based on load
  selector:
    matchLabels:
      app: tracking-websocket
  template:
    metadata:
      labels:
        app: tracking-websocket
    spec:
      containers:
      - name: websocket-server
        image: grab/tracking-websocket:latest
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "1Gi"
            cpu: "1000m"
        env:
        - name: MAX_CONNECTIONS
          value: "2000"  # 2k connections per pod
        - name: REDIS_URL
          valueFrom:
            secretKeyRef:
              name: redis-secret
              key: url

---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: tracking-websocket-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: tracking-websocket
  minReplicas: 10
  maxReplicas: 100
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
```

### Load Testing

```typescript
// Load test script
import io from 'socket.io-client';

async function loadTest() {
  const connections: Socket[] = [];
  const numConnections = 100000;
  const connectionsPerSecond = 1000;

  for (let i = 0; i < numConnections; i++) {
    const socket = io('wss://tracking-sg.grab.com', {
      auth: {
        token: 'test-token',
        userId: `user-${i}`,
        orderId: `order-${i}`,
      },
    });

    connections.push(socket);

    // Track metrics
    socket.on('location_update', (data) => {
      const latency = Date.now() - data.timestamp;
      console.log(`Latency: ${latency}ms`);
    });

    // Rate limit connection creation
    if (i % connectionsPerSecond === 0) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  console.log(`Created ${numConnections} connections`);
}
```

---

## 🎯 Summary

### Key Design Decisions

1. **WebSocket with Polling Fallback**
   - Primary: WebSocket for real-time (3s updates)
   - Fallback: HTTP polling every 5s

2. **Regional Distribution**
   - Multi-region WebSocket servers
   - CDN for static assets
   - GeoDNS routing

3. **Smooth UX**
   - Location interpolation between updates
   - Exponential backoff for reconnection
   - Offline support with Service Worker

4. **Performance**
   - Data compression
   - Connection pooling
   - Viewport-based subscriptions
   - Multi-level caching

5. **Scalability**
   - 100k users = 50 pods × 2k connections
   - Auto-scaling based on CPU/memory
   - Redis for state management

6. **Monitoring**
   - WebSocket latency tracking
   - Location accuracy monitoring
   - Performance metrics

### Trade-offs

| Aspect | Choice | Trade-off |
|--------|--------|-----------|
| Update Frequency | 3s | Higher server load vs better UX |
| Location History | 1 month in DB | More storage vs audit capability |
| Interpolation | Client-side | Smoother UX vs potential drift |
| Fallback | Polling | Reliability vs higher load |
| Multi-region | Separate servers | Complexity vs lower latency |

---

**Estimated Development Time**: 6-8 weeks with 3-4 engineers

**Cost**: ~$5k/month for 100k concurrent users (AWS/GCP)

Good luck với interview! 🚀

