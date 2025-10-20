# BidSutra Frontend-Backend Integration Guide

## 🎯 Overview

This guide explains how the BidSutra React frontend is integrated with the Spring Boot backend to provide dynamic data through REST APIs.

## 🏗️ Architecture

```
┌─────────────────┐    HTTP Requests    ┌──────────────────┐
│   React Frontend│ ──────────────────→ │ Spring Boot API  │
│   (localhost:5173)│ ←─────────────────── │ (localhost:8080) │
└─────────────────┘    JSON Responses   └──────────────────┘
```

## 🔄 Data Flow

### 1. **Frontend Application Startup**

- HomePage component loads
- `useEffect` hook triggers data loading
- API health check performed first

### 2. **Backend Connection Check**

```typescript
const isBackendHealthy = await apiUtils.checkBackendHealth();
```

### 3. **Data Loading Strategy**

- **Backend Available**: Load live data from APIs
- **Backend Offline**: Use fallback static data
- **Error Handling**: Graceful degradation with user notification

### 4. **API Endpoints Integration**

| Frontend Data      | Backend Endpoint             | Purpose               |
| ------------------ | ---------------------------- | --------------------- |
| `categories`       | `GET /api/categories`        | Vehicle categories    |
| `featuredVehicles` | `GET /api/vehicles/featured` | Featured vehicles     |
| `upcomingAuctions` | `GET /api/auctions`          | Auction listings      |
| `testimonials`     | `GET /api/testimonials`      | Customer testimonials |

## 📁 Implementation Files

### Frontend Files

- **`src/services/apiService.ts`** - API service layer
- **`src/components/HomePage.tsx`** - Updated with API integration
- **`test-integration.sh`** - Integration testing script

### Backend Files

- **`bidsutra-backend/`** - Complete Spring Boot application
- **`bidsutra-backend/start-server.sh`** - Backend startup script

## 🚀 Getting Started

### Option 1: Full Stack (Frontend + Backend)

1. **Start Backend Server**

   ```bash
   cd bidsutra-backend
   ./start-server.sh
   ```

2. **Start Frontend Server**

   ```bash
   npm run dev
   ```

3. **Verify Integration**
   ```bash
   ./test-integration.sh
   ```

### Option 2: Frontend Only (Offline Mode)

```bash
npm run dev
```

_Will use fallback static data when backend is unavailable_

## 🎨 User Experience Features

### Status Indicators

The frontend displays clear status indicators:

**✅ Backend Connected**

```
🟢 Connected to Backend: Showing live data from the API server.
```

**⚠️ Backend Offline**

```
🟡 Backend Server Offline: Currently showing cached data.
   Start the backend server to get live data from the API.
```

### Loading States

- Spinner animation during data loading
- Conditional rendering of content
- Smooth transitions between states

### Error Handling

- Graceful fallback to static data
- User-friendly error messages
- Console logging for debugging

## 📊 Data Structure Mapping

### Categories

```typescript
// Frontend Interface
interface Category {
  id: number;
  name: string;
  image: string;
}

// Backend Entity
@Entity Category {
  @Id Long id;
  String name;
  String image;
}
```

### Featured Vehicles

```typescript
// Frontend Interface
interface Vehicle {
  id: number;
  name: string;
  mfd: string;
  price: string;
  image: string;
  isFeatured: boolean;
}

// Backend Entity
@Entity Vehicle {
  @Id Long id;
  String name;
  String mfd;
  String price;
  String image;
  Boolean isFeatured;
}
```

## 🔧 API Service Architecture

### Core Service (`apiService.ts`)

```typescript
// Generic API request function
async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T>

// Specialized service methods
export const apiService = {
  getCategories(): Promise<Category[]>
  getFeaturedVehicles(): Promise<Vehicle[]>
  getAllAuctions(): Promise<Auction[]>
  getAllTestimonials(): Promise<Testimonial[]>
}

// Utility functions
export const apiUtils = {
  checkBackendHealth(): Promise<boolean>
  loadHomepageData(): Promise<{...}>
}
```

### Error Handling Strategy

1. **Network Errors**: Fallback to static data
2. **HTTP Errors**: Log and display user-friendly messages
3. **Parsing Errors**: Graceful degradation
4. **Timeout Handling**: Configurable request timeouts

## 🧪 Testing

### Manual Testing Checklist

**Backend Running + Frontend Running:**

- [ ] Green status indicator shows
- [ ] Live data loads from API
- [ ] All sections populate correctly
- [ ] Console shows "✅ Data loaded from backend API"

**Backend Offline + Frontend Running:**

- [ ] Yellow warning indicator shows
- [ ] Fallback data displays
- [ ] Application remains functional
- [ ] Console shows "⚠️ Backend not available, using fallback data"

**Both Offline:**

- [ ] Application shows loading spinner
- [ ] Error states handle gracefully

### Automated Testing

```bash
# Run integration test script
./test-integration.sh

# Test individual endpoints
curl http://localhost:8080/api/categories
curl http://localhost:8080/api/vehicles/featured
curl http://localhost:8080/api/auctions
curl http://localhost:8080/api/testimonials
```

## 🔄 CORS Configuration

The backend is configured to accept requests from:

- `http://localhost:3000` (React default)
- `http://localhost:5173` (Vite default)
- `http://localhost:8080` (Local development)

## 💡 Key Benefits

### 1. **Graceful Degradation**

- Frontend works with or without backend
- No breaking changes for offline use
- Seamless user experience

### 2. **Performance Optimization**

- Parallel API calls for homepage data
- Efficient loading states
- Minimal re-renders

### 3. **Developer Experience**

- Clear status indicators
- Comprehensive error logging
- Easy debugging with browser dev tools

### 4. **Production Ready**

- TypeScript type safety
- Error boundary handling
- Configurable API endpoints

## 🚀 Production Considerations

### Frontend Deployment

- Update `API_BASE_URL` in `apiService.ts`
- Configure production CORS origins
- Add environment variable support

### Backend Deployment

- Replace H2 with production database
- Configure production CORS settings
- Add authentication/authorization
- Set up monitoring and logging

## 📝 Troubleshooting

### Common Issues

**1. CORS Errors**

```
Access to fetch at 'http://localhost:8080/api/categories'
from origin 'http://localhost:5173' has been blocked by CORS policy
```

_Solution_: Ensure backend CORS configuration includes frontend URL

**2. Connection Refused**

```
TypeError: Failed to fetch
```

_Solution_: Start the backend server or check if it's running on correct port

**3. Empty Data Arrays**

```
Categories: []
```

_Solution_: Check if DataLoaderService populated the database on startup

## 🎯 Next Steps

1. **Authentication Integration**: Add user authentication flow
2. **Real-time Updates**: Implement WebSocket connections
3. **Caching Strategy**: Add client-side caching
4. **State Management**: Consider Redux/Zustand for complex state
5. **API Optimization**: Implement pagination and filtering

---

## 📞 Support

For issues or questions about the integration:

1. Check browser console for errors
2. Run `./test-integration.sh` for diagnostics
3. Verify both frontend and backend are running
4. Check CORS configuration if seeing network errors
