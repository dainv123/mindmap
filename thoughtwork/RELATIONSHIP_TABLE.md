# 🏗️ **BẢNG RELATIONSHIP CÁC MODULE TRONG JOI ENERGY**

## 📊 **ENTITY RELATIONSHIP DIAGRAM**

```
┌─────────────────────────────────────────────────────────────────┐
│                        JOI ENERGY SYSTEM                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐         │
│  │   METERS   │    │  READINGS   │    │PRICE PLANS  │         │
│  │            │    │             │    │             │         │
│  │ smart-meter│◄───┤ electricity │    │   supplier  │         │
│  │     -0     │    │  readings   │    │     rate    │         │
│  │ smart-meter│    │    time     │    │             │         │
│  │     -1     │    │   reading   │    │             │         │
│  │ smart-meter│    │             │    │             │         │
│  │     -2     │    │             │    │             │         │
│  │ smart-meter│    │             │    │             │         │
│  │     -3     │    │             │    │             │         │
│  │ smart-meter│    │             │    │             │         │
│  │     -4     │    │             │    │             │         │
│  └─────────────┘    └─────────────┘    └─────────────┘         │
│         │                   │                   │               │
│         │                   │                   │               │
│         ▼                   ▼                   ▼               │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐         │
│  │ METER-PRICE │    │    USAGE     │    │ CONTROLLERS │         │
│  │    MAP      │    │             │    │             │         │
│  │             │    │   average   │    │   readings  │         │
│  │ meterId     │    │ timeElapsed │    │  controller │         │
│  │ pricePlan   │    │    usage    │    │             │         │
│  │             │    │ usageCost   │    │ price-plans│         │
│  │             │    │             │    │  controller│         │
│  └─────────────┘    └─────────────┘    └─────────────┘         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 📋 **BẢNG RELATIONSHIP CHI TIẾT**

### **1. METERS ↔ PRICE PLANS (Many-to-One)**

| Smart Meter ID | Customer | Current Price Plan | Supplier | Rate |
|----------------|----------|-------------------|----------|------|
| smart-meter-0  | Sarah    | price-plan-0      | Dr Evil's Dark Energy | 10 |
| smart-meter-1  | Peter    | price-plan-1      | Power for Everyone | 2 |
| smart-meter-2  | Charlie  | price-plan-2      | The Green Eco | 1 |
| smart-meter-3  | Andrea   | price-plan-1      | Power for Everyone | 2 |
| smart-meter-4  | Alex     | price-plan-2        | The Green Eco | 1 |

**Relationship:** `METER → PRICE_PLAN` (1:1)
- Mỗi smart meter có 1 price plan hiện tại
- 1 price plan có thể được sử dụng bởi nhiều meters

### **2. METERS ↔ READINGS (One-to-Many)**

| Smart Meter ID | Reading Time | Reading Value | Usage Pattern |
|----------------|--------------|---------------|---------------|
| smart-meter-0  | 1606636800   | 0.0503        | High usage    |
| smart-meter-0  | 1606636860   | 0.0621        | High usage    |
| smart-meter-0  | 1606636920   | 0.0222        | Low usage     |
| smart-meter-1  | 1606636800   | 0.0300        | Medium usage  |
| smart-meter-1  | 1606636860   | 0.0400        | Medium usage  |

**Relationship:** `METER → READINGS` (1:N)
- 1 smart meter có nhiều readings
- Mỗi reading thuộc về 1 smart meter

### **3. READINGS ↔ USAGE CALCULATIONS (One-to-One)**

| Smart Meter ID | Average Reading | Time Elapsed (hours) | Usage (kW/h) |
|----------------|-----------------|---------------------|--------------|
| smart-meter-0  | 0.0449          | 0.033               | 1.36         |
| smart-meter-1  | 0.0350          | 0.033               | 1.06         |
| smart-meter-2  | 0.0200          | 0.033               | 0.61         |

**Relationship:** `READINGS → USAGE` (1:1)
- Mỗi bộ readings tạo ra 1 usage calculation
- Usage được tính: `average(readings) / timeElapsedInHours(readings)`

### **4. USAGE ↔ COST CALCULATIONS (One-to-Many)**

| Smart Meter ID | Usage (kW/h) | Price Plan | Rate | Cost |
|----------------|--------------|------------|------|------|
| smart-meter-0  | 1.36         | price-plan-0 | 10   | 13.6 |
| smart-meter-0  | 1.36         | price-plan-1 | 2    | 2.72 |
| smart-meter-0  | 1.36         | price-plan-2 | 1    | 1.36 |

**Relationship:** `USAGE → COSTS` (1:N)
- 1 usage calculation tạo ra nhiều cost calculations
- Mỗi cost = usage × rate của price plan

## 🔄 **DATA FLOW RELATIONSHIPS**

### **Luồng Dữ Liệu Chính:**

```
1. SMART METER → READINGS
   └── Gửi dữ liệu tiêu thụ điện
   └── POST /readings/store

2. READINGS → USAGE CALCULATION
   └── Tính average readings
   └── Tính time elapsed
   └── Usage = average / timeElapsed

3. USAGE + PRICE PLANS → COST COMPARISON
   └── Tính cost cho từng price plan
   └── Cost = usage × rate

4. COST COMPARISON → RECOMMENDATION
   └── Sắp xếp theo cost (thấp → cao)
   └── Đề xuất price plan rẻ nhất
```

## 🎯 **MODULE DEPENDENCIES**

### **Dependency Graph:**

```
app.js (Entry Point)
├── readings/
│   ├── readings.js (Data Access)
│   ├── readings-controller.js (HTTP Handler)
│   └── readings.data.js (Sample Data)
├── price-plans/
│   ├── price-plans.js (Definitions)
│   └── price-plans-controller.js (Business Logic)
├── usage/
│   └── usage.js (Calculations)
└── meters/
    └── meters.js (Meter Definitions)
```

### **Import Dependencies:**

```javascript
// app.js imports
const { readings } = require("./readings/readings");
const { readingsData } = require("./readings/readings.data");
const { read, store } = require("./readings/readings-controller");
const { recommend, compare } = require("./price-plans/price-plans-controller");

// price-plans-controller.js imports
const { pricePlans } = require("./price-plans");
const { usageForAllPricePlans } = require("../usage/usage");

// meters.js imports
const { pricePlans, pricePlanNames } = require("../price-plans/price-plans");
```

## 📊 **API ENDPOINT RELATIONSHIPS**

### **Endpoint Dependencies:**

| Endpoint | Dependencies | Data Flow |
|----------|-------------|-----------|
| `POST /readings/store` | readings.js, readings-controller.js | Smart Meter → Store → Response |
| `GET /readings/read/{id}` | readings.js, readings-controller.js | Request → Get → Response |
| `GET /price-plans/compare-all/{id}` | readings.js, usage.js, price-plans.js | Readings → Usage → Cost → Response |
| `GET /price-plans/recommend/{id}` | readings.js, usage.js, price-plans.js | Readings → Usage → Cost → Sort → Response |

## 🎪 **BUSINESS LOGIC RELATIONSHIPS**

### **Core Business Rules:**

1. **Meter Registration:**
   - Mỗi smart meter phải có unique ID
   - Mỗi meter phải được assign 1 price plan
   - Meter ID format: `smart-meter-{number}`

2. **Reading Storage:**
   - Readings phải có timestamp và value
   - Không được có reading = 0
   - Readings được append, không replace

3. **Usage Calculation:**
   - Usage = average(readings) / timeElapsedInHours(readings)
   - Cần ít nhất 2 readings để tính time elapsed
   - Time elapsed được làm tròn xuống (Math.floor)

4. **Cost Calculation:**
   - Cost = usage × rate
   - Mỗi price plan có rate khác nhau
   - Cost được tính cho tất cả price plans

5. **Recommendation:**
   - Sắp xếp theo cost từ thấp đến cao
   - Có thể limit số lượng recommendations
   - Luôn trả về price plan rẻ nhất đầu tiên

## 🚀 **TÓM TẮT RELATIONSHIPS**

### **Primary Relationships:**
- **METER ↔ PRICE_PLAN**: Many-to-One (1 meter → 1 price plan)
- **METER ↔ READINGS**: One-to-Many (1 meter → N readings)
- **READINGS ↔ USAGE**: One-to-One (1 set readings → 1 usage)
- **USAGE ↔ COSTS**: One-to-Many (1 usage → N costs)

### **Key Dependencies:**
- **readings.js** ← **readings-controller.js** ← **app.js**
- **usage.js** ← **price-plans-controller.js** ← **app.js**
- **price-plans.js** ← **meters.js** ← **price-plans-controller.js**

### **Data Flow:**
```
Smart Meter → Readings → Usage → Costs → Recommendations
```

**Mục tiêu:** Tạo ra một hệ thống có thể so sánh và đề xuất price plan tối ưu cho từng khách hàng dựa trên pattern tiêu thụ thực tế! 🎯