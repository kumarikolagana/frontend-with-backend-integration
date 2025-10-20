// API Service for BidSutra Backend Integration

const API_BASE_URL = "http://localhost:8080/api";

// Generic API request function
async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    throw error;
  }
}

// Type definitions matching backend entities
export interface Category {
  id: number;
  name: string;
  image: string;
}

export interface Vehicle {
  id: number;
  name: string;
  mfd: string;
  price: string;
  image: string;
  isFeatured: boolean;
}

export interface Auction {
  id: number;
  name: string;
  status: string;
  statusColor: string;
  startDate: string;
  endDate: string;
  lots: number;
  bids: number;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  title: string;
  image: string;
  text: string;
}

// API Service functions
export const apiService = {
  // Categories
  async getCategories(): Promise<Category[]> {
    return apiRequest<Category[]>("/categories");
  },

  async getCategoryById(id: number): Promise<Category> {
    return apiRequest<Category>(`/categories/${id}`);
  },

  async createCategory(category: Omit<Category, "id">): Promise<Category> {
    return apiRequest<Category>("/categories", {
      method: "POST",
      body: JSON.stringify(category),
    });
  },

  // Vehicles
  async getAllVehicles(): Promise<Vehicle[]> {
    return apiRequest<Vehicle[]>("/vehicles");
  },

  async getFeaturedVehicles(): Promise<Vehicle[]> {
    return apiRequest<Vehicle[]>("/vehicles/featured");
  },

  async getVehicleById(id: number): Promise<Vehicle> {
    return apiRequest<Vehicle>(`/vehicles/${id}`);
  },

  async searchVehicles(name: string): Promise<Vehicle[]> {
    return apiRequest<Vehicle[]>(
      `/vehicles/search?name=${encodeURIComponent(name)}`
    );
  },

  async createVehicle(vehicle: Omit<Vehicle, "id">): Promise<Vehicle> {
    return apiRequest<Vehicle>("/vehicles", {
      method: "POST",
      body: JSON.stringify(vehicle),
    });
  },

  // Auctions
  async getAllAuctions(): Promise<Auction[]> {
    return apiRequest<Auction[]>("/auctions");
  },

  async getAuctionById(id: number): Promise<Auction> {
    return apiRequest<Auction>(`/auctions/${id}`);
  },

  async getAuctionsByStatus(status: string): Promise<Auction[]> {
    return apiRequest<Auction[]>(
      `/auctions/status/${encodeURIComponent(status)}`
    );
  },

  async searchAuctions(name: string): Promise<Auction[]> {
    return apiRequest<Auction[]>(
      `/auctions/search?name=${encodeURIComponent(name)}`
    );
  },

  async createAuction(auction: Omit<Auction, "id">): Promise<Auction> {
    return apiRequest<Auction>("/auctions", {
      method: "POST",
      body: JSON.stringify(auction),
    });
  },

  // Testimonials
  async getAllTestimonials(): Promise<Testimonial[]> {
    return apiRequest<Testimonial[]>("/testimonials");
  },

  async getTestimonialById(id: number): Promise<Testimonial> {
    return apiRequest<Testimonial>(`/testimonials/${id}`);
  },

  async searchTestimonialsByName(name: string): Promise<Testimonial[]> {
    return apiRequest<Testimonial[]>(
      `/testimonials/search/name?name=${encodeURIComponent(name)}`
    );
  },

  async searchTestimonialsByTitle(title: string): Promise<Testimonial[]> {
    return apiRequest<Testimonial[]>(
      `/testimonials/search/title?title=${encodeURIComponent(title)}`
    );
  },

  async createTestimonial(
    testimonial: Omit<Testimonial, "id">
  ): Promise<Testimonial> {
    return apiRequest<Testimonial>("/testimonials", {
      method: "POST",
      body: JSON.stringify(testimonial),
    });
  },
};

// Utility functions for common operations
export const apiUtils = {
  // Check if backend is running
  async checkBackendHealth(): Promise<boolean> {
    try {
      await apiRequest("/categories");
      return true;
    } catch (error) {
      return false;
    }
  },

  // Load all homepage data in parallel
  async loadHomepageData(): Promise<{
    categories: Category[];
    featuredVehicles: Vehicle[];
    auctions: Auction[];
    testimonials: Testimonial[];
  }> {
    try {
      const [categories, featuredVehicles, auctions, testimonials] =
        await Promise.all([
          apiService.getCategories(),
          apiService.getFeaturedVehicles(),
          apiService.getAllAuctions(),
          apiService.getAllTestimonials(),
        ]);

      return {
        categories,
        featuredVehicles,
        auctions,
        testimonials,
      };
    } catch (error) {
      console.error("Failed to load homepage data:", error);
      throw error;
    }
  },
};
