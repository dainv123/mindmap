# 💻 Coding Challenges - Grab Interview Practice

## Frontend Coding Problems

---

## 1. 🔍 Implement Auto-complete Search

### Problem
Tạo một search component với auto-complete feature:
- Debounce user input
- Fetch suggestions from API
- Highlight matching text
- Handle keyboard navigation (up/down arrows, Enter)

### Solution

```javascript
import React, { useState, useEffect, useRef, useCallback } from 'react';

const AutoComplete = ({ fetchSuggestions, onSelect }) => {
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  // Debounce function
  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  };

  // Fetch suggestions with debounce
  const debouncedFetch = useCallback(
    debounce(async (query) => {
      if (!query.trim()) {
        setSuggestions([]);
        return;
      }

      setIsLoading(true);
      try {
        const results = await fetchSuggestions(query);
        setSuggestions(results);
        setShowSuggestions(true);
      } catch (error) {
        console.error('Error fetching suggestions:', error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 300),
    [fetchSuggestions]
  );

  useEffect(() => {
    debouncedFetch(inputValue);
  }, [inputValue, debouncedFetch]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev =>
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;

      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
        break;

      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSelect(suggestions[selectedIndex]);
        }
        break;

      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;

      default:
        break;
    }
  };

  const handleSelect = (suggestion) => {
    setInputValue(suggestion.name);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    onSelect(suggestion);
  };

  const highlightText = (text, query) => {
    if (!query) return text;

    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <strong key={index} className="highlight">
          {part}
        </strong>
      ) : (
        <span key={index}>{part}</span>
      )
    );
  };

  return (
    <div className="autocomplete-container">
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => inputValue && setShowSuggestions(true)}
        placeholder="Search..."
        className="autocomplete-input"
      />

      {isLoading && <div className="loading-indicator">Loading...</div>}

      {showSuggestions && suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.map((suggestion, index) => (
            <li
              key={suggestion.id}
              className={`suggestion-item ${
                index === selectedIndex ? 'selected' : ''
              }`}
              onClick={() => handleSelect(suggestion)}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              {highlightText(suggestion.name, inputValue)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// Usage
const App = () => {
  const fetchRestaurants = async (query) => {
    const response = await fetch(`/api/restaurants/search?q=${query}`);
    return response.json();
  };

  const handleSelectRestaurant = (restaurant) => {
    console.log('Selected restaurant:', restaurant);
  };

  return (
    <div>
      <h1>Restaurant Search</h1>
      <AutoComplete
        fetchSuggestions={fetchRestaurants}
        onSelect={handleSelectRestaurant}
      />
    </div>
  );
};
```

### CSS
```css
.autocomplete-container {
  position: relative;
  width: 100%;
  max-width: 500px;
}

.autocomplete-input {
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s;
}

.autocomplete-input:focus {
  border-color: #00b14f;
}

.suggestions-list {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 4px;
  padding: 0;
  list-style: none;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-height: 300px;
  overflow-y: auto;
  z-index: 1000;
}

.suggestion-item {
  padding: 12px 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.suggestion-item:hover,
.suggestion-item.selected {
  background-color: #f5f5f5;
}

.suggestion-item .highlight {
  color: #00b14f;
  font-weight: 600;
}

.loading-indicator {
  position: absolute;
  top: 50%;
  right: 16px;
  transform: translateY(-50%);
  font-size: 14px;
  color: #999;
}
```

---

## 2. 📍 Implement Infinite Scroll with Intersection Observer

### Problem
Tạo infinite scroll list cho restaurant listing:
- Load more items khi scroll đến cuối
- Show loading indicator
- Handle errors gracefully

### Solution

```javascript
import React, { useState, useEffect, useRef, useCallback } from 'react';

const InfiniteScrollList = ({ fetchItems, renderItem }) => {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);

  const observerRef = useRef();
  const lastItemRef = useCallback(
    (node) => {
      if (loading) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage(prev => prev + 1);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore]
  );

  useEffect(() => {
    const loadItems = async () => {
      setLoading(true);
      setError(null);

      try {
        const newItems = await fetchItems(page);

        if (newItems.length === 0) {
          setHasMore(false);
        } else {
          setItems(prev => [...prev, ...newItems]);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadItems();
  }, [page, fetchItems]);

  if (error && items.length === 0) {
    return (
      <div className="error-container">
        <p>Error: {error}</p>
        <button onClick={() => setPage(1)}>Retry</button>
      </div>
    );
  }

  return (
    <div className="infinite-scroll-container">
      <div className="items-grid">
        {items.map((item, index) => {
          if (items.length === index + 1) {
            return (
              <div ref={lastItemRef} key={item.id}>
                {renderItem(item)}
              </div>
            );
          }
          return <div key={item.id}>{renderItem(item)}</div>;
        })}
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading more items...</p>
        </div>
      )}

      {!hasMore && items.length > 0 && (
        <div className="end-message">
          <p>No more items to load</p>
        </div>
      )}

      {error && items.length > 0 && (
        <div className="error-container">
          <p>Error loading more items: {error}</p>
          <button onClick={() => setPage(prev => prev + 1)}>Retry</button>
        </div>
      )}
    </div>
  );
};

// Usage - Restaurant List
const RestaurantList = () => {
  const fetchRestaurants = async (page) => {
    const response = await fetch(`/api/restaurants?page=${page}&limit=20`);
    if (!response.ok) throw new Error('Failed to fetch restaurants');
    const data = await response.json();
    return data.restaurants;
  };

  const renderRestaurant = (restaurant) => (
    <div className="restaurant-card">
      <img src={restaurant.image} alt={restaurant.name} />
      <h3>{restaurant.name}</h3>
      <p>{restaurant.cuisine}</p>
      <div className="rating">⭐ {restaurant.rating}</div>
      <p className="delivery-time">🚚 {restaurant.deliveryTime} min</p>
    </div>
  );

  return (
    <div>
      <h1>Restaurants Near You</h1>
      <InfiniteScrollList
        fetchItems={fetchRestaurants}
        renderItem={renderRestaurant}
      />
    </div>
  );
};
```

---

## 3. 🛒 Shopping Cart with React + TypeScript

### Problem
Implement shopping cart với:
- Add/remove items
- Update quantities
- Calculate total
- Persist to localStorage
- TypeScript typing

### Solution

```typescript
import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Types
interface MenuItem {
  id: string;
  name: string;
  price: number;
  restaurant: string;
  image: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  total: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: MenuItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartItem[] };

// Context
const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | undefined>(undefined);

// Reducer
const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(
        item => item.id === action.payload.id
      );

      let newItems: CartItem[];

      if (existingItem) {
        newItems = state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newItems = [...state.items, { ...action.payload, quantity: 1 }];
      }

      return {
        items: newItems,
        total: calculateTotal(newItems)
      };
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload);
      return {
        items: newItems,
        total: calculateTotal(newItems)
      };
    }

    case 'UPDATE_QUANTITY': {
      const newItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      ).filter(item => item.quantity > 0);

      return {
        items: newItems,
        total: calculateTotal(newItems)
      };
    }

    case 'CLEAR_CART':
      return {
        items: [],
        total: 0
      };

    case 'LOAD_CART':
      return {
        items: action.payload,
        total: calculateTotal(action.payload)
      };

    default:
      return state;
  }
};

const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

// Provider
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0
  });

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const items = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: items });
      } catch (error) {
        console.error('Failed to load cart:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items));
  }, [state.items]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

// Cart Component
export const Cart: React.FC = () => {
  const { state, dispatch } = useCart();

  const handleUpdateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const handleRemoveItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const handleCheckout = () => {
    // Implement checkout logic
    console.log('Proceeding to checkout with:', state.items);
  };

  if (state.items.length === 0) {
    return (
      <div className="cart-empty">
        <p>Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      <div className="cart-items">
        {state.items.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />

            <div className="item-details">
              <h3>{item.name}</h3>
              <p className="restaurant">{item.restaurant}</p>
              <p className="price">${item.price.toFixed(2)}</p>
            </div>

            <div className="quantity-controls">
              <button
                onClick={() =>
                  handleUpdateQuantity(item.id, item.quantity - 1)
                }
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() =>
                  handleUpdateQuantity(item.id, item.quantity + 1)
                }
              >
                +
              </button>
            </div>

            <div className="item-total">
              ${(item.price * item.quantity).toFixed(2)}
            </div>

            <button
              className="remove-btn"
              onClick={() => handleRemoveItem(item.id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${state.total.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Delivery Fee</span>
          <span>$2.00</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>${(state.total + 2).toFixed(2)}</span>
        </div>

        <button className="checkout-btn" onClick={handleCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};
```

---

## 4. 🗺️ Google Maps Integration with React

### Problem
Implement map với:
- Show user location
- Show restaurant markers
- Calculate distance
- Show directions

### Solution

```javascript
import React, { useState, useEffect, useRef } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';

const MapContainer = ({ restaurants, userLocation }) => {
  const [selected, setSelected] = useState(null);
  const [map, setMap] = useState(null);
  const mapRef = useRef(null);

  const mapStyles = {
    height: '600px',
    width: '100%'
  };

  const defaultCenter = userLocation || {
    lat: 1.3521,
    lng: 103.8198 // Singapore
  };

  // Calculate distance between two points
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of Earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) *
        Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return distance.toFixed(2);
  };

  const deg2rad = (deg) => {
    return deg * (Math.PI / 180);
  };

  // Fit map to show all markers
  useEffect(() => {
    if (map && restaurants.length > 0) {
      const bounds = new window.google.maps.LatLngBounds();

      if (userLocation) {
        bounds.extend(new window.google.maps.LatLng(
          userLocation.lat,
          userLocation.lng
        ));
      }

      restaurants.forEach(restaurant => {
        bounds.extend(new window.google.maps.LatLng(
          restaurant.latitude,
          restaurant.longitude
        ));
      });

      map.fitBounds(bounds);
    }
  }, [map, restaurants, userLocation]);

  return (
    <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY}>
      <GoogleMap
        mapContainerStyle={mapStyles}
        zoom={14}
        center={defaultCenter}
        onLoad={map => setMap(map)}
      >
        {/* User location marker */}
        {userLocation && (
          <Marker
            position={userLocation}
            icon={{
              url: '/user-marker.png',
              scaledSize: new window.google.maps.Size(40, 40)
            }}
          />
        )}

        {/* Restaurant markers */}
        {restaurants.map(restaurant => {
          const distance = userLocation
            ? calculateDistance(
                userLocation.lat,
                userLocation.lng,
                restaurant.latitude,
                restaurant.longitude
              )
            : null;

          return (
            <Marker
              key={restaurant.id}
              position={{
                lat: restaurant.latitude,
                lng: restaurant.longitude
              }}
              onClick={() => setSelected(restaurant)}
              icon={{
                url: '/restaurant-marker.png',
                scaledSize: new window.google.maps.Size(30, 30)
              }}
            />
          );
        })}

        {/* Info window */}
        {selected && (
          <InfoWindow
            position={{
              lat: selected.latitude,
              lng: selected.longitude
            }}
            onCloseClick={() => setSelected(null)}
          >
            <div className="info-window">
              <h3>{selected.name}</h3>
              <p>{selected.cuisine}</p>
              <p>⭐ {selected.rating}</p>
              {userLocation && (
                <p>
                  📍 {calculateDistance(
                    userLocation.lat,
                    userLocation.lng,
                    selected.latitude,
                    selected.longitude
                  )}{' '}
                  km away
                </p>
              )}
              <button onClick={() => console.log('View menu', selected.id)}>
                View Menu
              </button>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
};

// Usage
const RestaurantMap = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        error => {
          console.error('Error getting location:', error);
        }
      );
    }

    // Fetch restaurants
    fetchNearbyRestaurants();
  }, []);

  const fetchNearbyRestaurants = async () => {
    try {
      const response = await fetch('/api/restaurants/nearby');
      const data = await response.json();
      setRestaurants(data.restaurants);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    }
  };

  return (
    <div>
      <h1>Restaurants Near You</h1>
      <MapContainer restaurants={restaurants} userLocation={userLocation} />
    </div>
  );
};

export default RestaurantMap;
```

---

## 5. ⏱️ Implement Rate Limiter

### Problem
Implement client-side rate limiter:
- Limit API calls
- Queue requests
- Show appropriate feedback

### Solution

```javascript
class RateLimiter {
  constructor(maxRequests, timeWindow) {
    this.maxRequests = maxRequests; // Max requests per time window
    this.timeWindow = timeWindow;   // Time window in ms
    this.requests = [];             // Timestamp of requests
    this.queue = [];                // Queued requests
  }

  async execute(fn) {
    const now = Date.now();

    // Remove old requests outside the time window
    this.requests = this.requests.filter(
      timestamp => now - timestamp < this.timeWindow
    );

    // Check if we can make the request
    if (this.requests.length < this.maxRequests) {
      this.requests.push(now);
      return await fn();
    }

    // If rate limit exceeded, queue the request
    return new Promise((resolve, reject) => {
      this.queue.push({ fn, resolve, reject });
      this.processQueue();
    });
  }

  processQueue() {
    if (this.queue.length === 0) return;

    const now = Date.now();
    this.requests = this.requests.filter(
      timestamp => now - timestamp < this.timeWindow
    );

    while (this.requests.length < this.maxRequests && this.queue.length > 0) {
      const { fn, resolve, reject } = this.queue.shift();
      this.requests.push(Date.now());

      fn()
        .then(resolve)
        .catch(reject);
    }

    // Schedule next processing
    if (this.queue.length > 0) {
      const oldestRequest = this.requests[0];
      const timeUntilNextSlot = this.timeWindow - (Date.now() - oldestRequest);

      setTimeout(() => {
        this.processQueue();
      }, timeUntilNextSlot);
    }
  }
}

// Usage in React
const useRateLimitedAPI = (maxRequests = 5, timeWindow = 60000) => {
  const rateLimiter = useRef(new RateLimiter(maxRequests, timeWindow));

  const makeRequest = useCallback(async (url, options) => {
    return rateLimiter.current.execute(async () => {
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  }, []);

  return { makeRequest };
};

// Component using rate-limited API
const SearchComponent = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const { makeRequest } = useRateLimitedAPI(5, 60000); // 5 requests per minute

  const handleSearch = async (searchQuery) => {
    try {
      setError(null);
      const data = await makeRequest(`/api/search?q=${searchQuery}`);
      setResults(data.results);
    } catch (err) {
      setError('Rate limit exceeded. Please try again later.');
      console.error(err);
    }
  };

  const debouncedSearch = useCallback(
    debounce((value) => handleSearch(value), 500),
    []
  );

  useEffect(() => {
    if (query.trim()) {
      debouncedSearch(query);
    }
  }, [query, debouncedSearch]);

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />

      {error && <div className="error">{error}</div>}

      <div className="results">
        {results.map(result => (
          <div key={result.id}>{result.name}</div>
        ))}
      </div>
    </div>
  );
};
```

---

## 📝 Quick Tips

### Common Patterns to Know
1. **Debounce/Throttle**: Optimize performance
2. **Infinite Scroll**: Better UX for long lists
3. **State Management**: Context API, useReducer
4. **Error Handling**: Try-catch, error boundaries
5. **Performance**: useMemo, useCallback, React.memo
6. **TypeScript**: Type safety, better IDE support

### Interview Tips
- Viết code clean, dễ đọc
- Explain trade-offs
- Handle edge cases
- Test your code mentally
- Ask clarifying questions

**Good luck! 💪**

