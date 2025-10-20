import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  apiUtils,
  type Category,
  type Vehicle,
  type Auction,
  type Testimonial,
} from "../services/apiService";

export default function HomePage() {
  // UI state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [storeAccessModalOpen, setStoreAccessModalOpen] = useState(false);
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);

  // Data state
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredVehicles, setFeaturedVehicles] = useState<Vehicle[]>([]);
  const [upcomingAuctions, setUpcomingAuctions] = useState<Auction[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  // Loading and error state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [backendConnected, setBackendConnected] = useState(false);

  // Fallback data (same as original static data)
  const fallbackCategories: Category[] = [
    { id: 1, name: "Excavator", image: "/placeholder-excavator.png" },
    { id: 2, name: "Tipper", image: "/placeholder-tipper.png" },
    { id: 3, name: "Fork Lift", image: "/placeholder-forklift.png" },
    { id: 4, name: "Truck", image: "/placeholder-truck.png" },
    { id: 5, name: "Transit Mixer", image: "/placeholder-transit.png" },
    { id: 6, name: "Crane", image: "/placeholder-crane.png" },
    { id: 7, name: "Car", image: "/placeholder-car.png" },
    { id: 8, name: "Two Wheeler", image: "/placeholder-bike.png" },
    { id: 9, name: "Tractor", image: "/placeholder-tractor.png" },
    { id: 10, name: "Motor Grader", image: "/placeholder-grader.png" },
    { id: 11, name: "Goods Van", image: "/placeholder-van.png" },
    { id: 12, name: "SCV", image: "/placeholder-scv.png" },
  ];

  const fallbackFeaturedVehicles: Vehicle[] = [
    {
      id: 1,
      name: "Tata Altroz",
      mfd: "—",
      price: "₹4,50,000",
      image:
        "https://images.unsplash.com/photo-1549924231-f129b911e442?w=400&h=250&fit=crop",
      isFeatured: true,
    },
    {
      id: 2,
      name: "Backhoe Loader",
      mfd: "—",
      price: "₹12,00,000",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop",
      isFeatured: true,
    },
  ];

  const fallbackUpcomingAuctions: Auction[] = [
    {
      id: 1,
      name: "Tata Altroz",
      status: "Live",
      statusColor: "bg-green-100 text-green-800",
      startDate: "01 Sep 2025, 10:52",
      endDate: "04 Sep 2025, 10:52",
      lots: 1,
      bids: 1,
      image:
        "https://images.unsplash.com/photo-1549924231-f129b911e442?w=400&h=250&fit=crop",
    },
    {
      id: 2,
      name: "Backhoe Loader",
      status: "Upcoming",
      statusColor: "bg-gray-100 text-gray-700",
      startDate: "31 Aug 2025, 10:31",
      endDate: "02 Sep 2025, 10:31",
      lots: 1,
      bids: 0,
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop",
    },
    {
      id: 3,
      name: "Dominor 400 CC",
      status: "Cancelled",
      statusColor: "bg-gray-200 text-gray-600",
      startDate: "29 Aug 2025, 10:26",
      endDate: "31 Aug 2025, 10:27",
      lots: 1,
      bids: 0,
      image:
        "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=250&fit=crop",
    },
  ];

  const fallbackTestimonials: Testimonial[] = [
    {
      id: 1,
      name: "Afaq Ahmed",
      title: "Medium Enterprise, Kerala",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      text: "At BidSutra, I could apply for multiple loan offers without dealing with many agents. It was quick and easy to pick the right financier.",
    },
    {
      id: 2,
      name: "Mihir Sharma",
      title: "First-time buyer, Meerut",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      text: "I'm extremely happy buying my car from BidSutra! The service was excellent, seamless, and the platform is super friendly.",
    },
    {
      id: 3,
      name: "Anthony Mullick",
      title: "Contractor, Nagpur",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      text: "I'm delighted with BidSutra's auction service! The process was smooth, transparent, and user-friendly, making my purchase truly hassle-free.",
    },
  ];

  // Load data from API or fallback to static data
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        // Check if backend is running
        const isBackendHealthy = await apiUtils.checkBackendHealth();
        setBackendConnected(isBackendHealthy);

        if (isBackendHealthy) {
          // Load data from API
          const data = await apiUtils.loadHomepageData();
          setCategories(data.categories);
          setFeaturedVehicles(data.featuredVehicles);
          setUpcomingAuctions(data.auctions);
          setTestimonials(data.testimonials);
          console.log("✅ Data loaded from backend API");
        } else {
          // Use fallback data
          setCategories(fallbackCategories);
          setFeaturedVehicles(fallbackFeaturedVehicles);
          setUpcomingAuctions(fallbackUpcomingAuctions);
          setTestimonials(fallbackTestimonials);
          console.log("⚠️ Backend not available, using fallback data");
        }
      } catch (err) {
        // Use fallback data on error
        setCategories(fallbackCategories);
        setFeaturedVehicles(fallbackFeaturedVehicles);
        setUpcomingAuctions(fallbackUpcomingAuctions);
        setTestimonials(fallbackTestimonials);
        setError("Failed to load data from backend. Using offline data.");
        console.error("❌ Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const toggleAuthModal = () => setAuthModalOpen(!authModalOpen);
  const toggleStoreAccessModal = () =>
    setStoreAccessModalOpen(!storeAccessModalOpen);
  const toggleCallbackModal = () => setCallbackModalOpen(!callbackModalOpen);

  return (
    <div className="bg-white text-gray-900">
      {/* Navbar */}
      <header className="bg-yellow-100 shadow-md sticky top-0 z-40">
        <nav className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between py-2 md:py-3">
            {/* Logo */}
            <Link to="/" className="flex items-center" aria-label="Go to home">
              <div className="block h-16 w-32 bg-yellow-500 rounded flex items-center justify-center">
                <span className="font-bold text-xl text-black">BID SUTRA</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6">
              <ul className="flex items-center gap-6">
                <li>
                  <Link
                    className="text-sm font-medium hover:text-yellow-900 text-yellow-900 underline underline-offset-4"
                    to="/"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <button
                    className="text-sm font-medium hover:text-yellow-900 text-gray-800"
                    onClick={() => toggleStoreAccessModal()}
                  >
                    Store
                  </button>
                </li>
                <li>
                  <a
                    className="text-sm font-medium hover:text-yellow-900 text-gray-800"
                    href="#auctions"
                  >
                    Auctions
                  </a>
                </li>
                <li>
                  <a
                    className="text-sm font-medium hover:text-yellow-900 text-gray-800"
                    href="#finance"
                  >
                    Finance
                  </a>
                </li>
                <li>
                  <a
                    className="text-sm font-medium hover:text-yellow-900 text-gray-800"
                    href="#insurance"
                  >
                    Insurance
                  </a>
                </li>
              </ul>

              {/* Right-side actions */}
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleCallbackModal}
                  className="border border-yellow-600 text-black font-bold px-4 py-1 rounded hover:bg-yellow-500 hover:border-yellow-600 transition-colors duration-300"
                >
                  Request a call back
                </button>

                <button
                  onClick={toggleAuthModal}
                  className="bg-yellow-500 border border-yellow-600 text-black font-bold px-4 py-1 rounded hover:bg-yellow-100 hover:border-yellow-600 transition-colors duration-300"
                >
                  Login/Signup
                </button>
              </div>
            </div>

            {/* Mobile hamburger */}
            <button
              id="navToggle"
              className="md:hidden p-2 rounded hover:bg-yellow-200"
              aria-label="Open menu"
              onClick={toggleMobileMenu}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-900"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={toggleMobileMenu}
          ></div>
          <aside className="fixed inset-y-0 right-0 w-72 max-w-[85vw] bg-yellow-100 shadow-xl z-50 md:hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-yellow-200">
              <div className="block h-16 w-32 bg-yellow-500 rounded flex items-center justify-center">
                <span className="font-bold text-xl text-black">BID SUTRA</span>
              </div>
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded hover:bg-yellow-200"
                aria-label="Close menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-900"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M6.28 5.22a.75.75 0 011.06 0L10 7.94l2.66-2.72a.75.75 0 111.08 1.04L11.06 9l2.68 2.74a.75.75 0 11-1.08 1.04L10 10.06l-2.66 2.72a.75.75 0 11-1.06-1.06L8.94 9 6.28 6.28a.75.75 0 010-1.06z" />
                </svg>
              </button>
            </div>
            <nav className="px-3 py-2">
              <ul className="space-y-1">
                <li>
                  <Link
                    className="block rounded px-3 py-2 text-sm font-medium text-yellow-900 hover:bg-yellow-200"
                    to="/"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <button
                    className="block rounded px-3 py-2 text-sm font-medium text-gray-800 hover:bg-yellow-200 w-full text-left"
                    onClick={() => toggleStoreAccessModal()}
                  >
                    Store
                  </button>
                </li>
                <li>
                  <a
                    className="block rounded px-3 py-2 text-sm font-medium text-gray-800 hover:bg-yellow-200"
                    href="#auctions"
                  >
                    Auctions
                  </a>
                </li>
                <li>
                  <a
                    className="block rounded px-3 py-2 text-sm font-medium text-gray-800 hover:bg-yellow-200"
                    href="#finance"
                  >
                    Finance
                  </a>
                </li>
                <li>
                  <a
                    className="block rounded px-3 py-2 text-sm font-medium text-gray-800 hover:bg-yellow-200"
                    href="#insurance"
                  >
                    Insurance
                  </a>
                </li>
                <li>
                  <button
                    onClick={toggleCallbackModal}
                    className="w-full text-left rounded px-3 py-2 text-sm font-medium text-gray-900 hover:bg-yellow-200 border border-yellow-600"
                  >
                    Request a call back
                  </button>
                </li>
                <li>
                  <button
                    onClick={toggleAuthModal}
                    className="w-full rounded px-3 py-2 text-sm font-medium bg-yellow-500 border border-yellow-600 text-black hover:bg-yellow-100"
                  >
                    Login/Signup
                  </button>
                </li>
              </ul>
            </nav>
          </aside>
        </>
      )}

      {/* Hero Section */}
      <section className="bg-[#fafafa]">
        <div className="w-full h-64 md:h-96 bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-4">
              Welcome to BidSutra
            </h1>
            <p className="text-xl md:text-2xl text-black/80">
              Your Premier Vehicle Auction Platform
            </p>
          </div>
        </div>
      </section>

      {/* Status Indicator */}
      {(error || !backendConnected) && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-yellow-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.485 3.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 3.495zM10 6a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 6zm0 9a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                {!backendConnected ? (
                  <>
                    <strong>Backend Server Offline:</strong> Currently showing
                    cached data. Start the backend server to get live data from
                    the API.
                  </>
                ) : (
                  error
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {backendConnected && !error && !loading && (
        <div className="bg-green-50 border-l-4 border-green-400 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-green-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.236 4.53L7.53 10.25a.75.75 0 00-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-700">
                <strong>Connected to Backend:</strong> Showing live data from
                the API server.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Loading Indicator */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-600"></div>
          <span className="ml-3 text-lg text-gray-600">
            Loading BidSutra data...
          </span>
        </div>
      )}

      {/* Main Content - Only show when not loading */}
      {!loading && (
        <>
          {/* Categories */}
          <section className="px-4 md:px-20 py-10">
            <h3 className="text-xl font-bold mb-6">Category</h3>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="border p-4 text-center border-yellow-600 rounded shadow hover:shadow-lg transition-shadow"
                >
                  <div className="mx-auto mb-2 w-10 h-10 bg-yellow-200 rounded flex items-center justify-center">
                    <span className="text-2xl">🚗</span>
                  </div>
                  <p className="text-sm">{category.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Vehicles */}
          <section className="bg-white py-10 px-4 md:px-20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Featured Vehicles</h3>
              <button
                onClick={toggleAuthModal}
                className="text-sm text-yellow-600 font-semibold hover:underline"
              >
                View All
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredVehicles.map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="bg-white rounded-[1.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.07)] overflow-hidden border border-yellow-600"
                >
                  <div className="h-52 w-full overflow-hidden">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                      {vehicle.name}
                    </h3>
                    <p className="mt-1 text-lg text-gray-500">
                      Mfd: {vehicle.mfd}
                    </p>
                    <div className="mt-4 text-3xl font-extrabold text-amber-700">
                      {vehicle.price}
                    </div>
                    <button
                      onClick={toggleAuthModal}
                      className="inline-block mt-6 px-8 py-4 rounded-[1.5rem] bg-amber-500 text-black font-semibold shadow hover:bg-amber-400 transition"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Upcoming Auctions */}
          <section id="auctions" className="bg-white py-10 px-4 md:px-20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Upcoming Auctions</h3>
              <button
                onClick={toggleAuthModal}
                className="text-sm text-yellow-600 font-semibold hover:underline"
              >
                View All
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingAuctions.map((auction) => (
                <div
                  key={auction.id}
                  className="bg-white rounded-2xl border shadow-[0_10px_30px_rgba(0,0,0,0.06)] overflow-hidden border-yellow-600"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <img
                      src={auction.image}
                      className="w-full h-full object-cover"
                      alt={auction.name}
                    />
                    <div
                      className={`absolute top-3 left-3 px-3 py-1 text-sm font-semibold rounded-lg ${auction.statusColor}`}
                    >
                      {auction.status}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900">
                      {auction.name}
                    </h3>
                    <div className="mt-3 text-gray-700">
                      <div className="mb-1">
                        <span className="text-gray-500">Starts:</span>{" "}
                        {auction.startDate}
                      </div>
                      <div className="mb-1">
                        <span className="text-gray-500">Ends:</span>{" "}
                        {auction.endDate}
                      </div>
                      <div className="flex items-center justify-between mt-2 text-gray-700">
                        <div>
                          Lots: <strong>{auction.lots}</strong>
                        </div>
                        <div>
                          Bids: <strong>{auction.bids}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Testimonials */}
          <section className="bg-white py-12 px-4 md:px-20">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                Testimonials
              </h2>
              <p className="text-gray-500 mt-2">What our clients are saying</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-yellow-50 p-6 rounded-lg border border-yellow-600 shadow hover:shadow-lg transition"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-800">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">"{testimonial.text}"</p>
                </div>
              ))}
            </div>
          </section>

          {/* Newsletter */}
          <section className="bg-yellow-100 py-10 px-4 md:px-20 text-center">
            <h3 className="text-lg font-bold mb-2">
              Subscribe to our Newsletter
            </h3>
            <div className="flex justify-center max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email..."
                className="p-2 w-full rounded-l border border-gray-300 focus:outline-none"
              />
              <button className="bg-yellow-500 text-white px-4 py-2 rounded-r hover:bg-yellow-600 transition">
                Subscribe
              </button>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-gray-900 text-white py-10 px-4 md:px-20">
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <h4 className="font-bold mb-2">Legal</h4>
                <p>
                  <a href="#privacy" className="hover:underline">
                    Privacy Policy
                  </a>
                </p>
                <p>
                  <a href="#terms" className="hover:underline">
                    Terms & Conditions
                  </a>
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Company</h4>
                <p>
                  <button onClick={toggleAuthModal} className="hover:underline">
                    Buy Assets
                  </button>
                </p>
                <p>
                  <button onClick={toggleAuthModal} className="hover:underline">
                    Sell Assets
                  </button>
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Popular Items</h4>
                <p>
                  <a href="#auctions" className="hover:underline">
                    Auctions
                  </a>
                </p>
                <p>
                  <a href="#register" className="hover:underline">
                    How to Register
                  </a>
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/"
                    aria-label="Facebook"
                    target="_blank"
                    rel="noopener"
                    className="hover:text-yellow-400"
                  >
                    📘
                  </a>
                  <a
                    href="https://www.instagram.com/"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noopener"
                    className="hover:text-yellow-400"
                  >
                    📷
                  </a>
                  <a
                    href="https://www.linkedin.com/"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener"
                    className="hover:text-yellow-400"
                  >
                    💼
                  </a>
                  <a
                    href="https://www.youtube.com/"
                    aria-label="YouTube"
                    target="_blank"
                    rel="noopener"
                    className="hover:text-yellow-400"
                  >
                    📺
                  </a>
                </div>
              </div>
            </div>
            <div className="text-center mt-6 text-sm">
              &copy; 2025 Bid Sutra. All rights reserved.
            </div>
          </footer>
        </>
      )}

      {/* Auth Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-yellow-100 rounded shadow-xl w-full max-w-xl flex relative">
            <div className="w-1/2 p-6">
              <h2 className="text-xl font-semibold mb-2">Welcome Back</h2>
              <p className="text-gray-600 mb-4">
                If you already have an account,
                <br />
                please sign in below.
              </p>
              <Link
                to="/login"
                className="border border-yellow-600 text-black font-bold px-4 py-1 rounded hover:bg-yellow-500 hover:border-yellow-600 transition-colors duration-300 inline-block"
              >
                Customer / Partner
              </Link>
            </div>
            <div className="flex items-center justify-center w-12 relative">
              <div className="border-l h-full absolute top-0 left-1/2 transform -translate-x-1/2"></div>
              <div className="bg-white rounded-full px-2 py-1 text-sm font-semibold border shadow z-10">
                OR
              </div>
            </div>
            <div className="w-1/2 p-6 text-center">
              <h2 className="text-xl font-semibold mb-2">Not a member yet?</h2>
              <p className="text-gray-600 mb-4">Sign up as</p>
              <Link
                to="/signup"
                className="bg-yellow-500 border border-yellow-600 text-black font-bold px-4 py-1 rounded hover:bg-yellow-100 hover:border-yellow-600 transition-colors duration-300 mb-3 block w-full"
              >
                CUSTOMER
              </Link>
              <p className="text-gray-500 mb-3 font-semibold">OR</p>
              <Link
                to="/partner-signup"
                className="bg-yellow-500 border border-yellow-600 text-black font-bold px-4 py-1 rounded hover:bg-yellow-100 hover:border-yellow-600 transition-colors duration-300 block w-full text-center"
              >
                PARTNER
              </Link>
            </div>
            <button
              onClick={toggleAuthModal}
              className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl font-bold"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Store Access Modal */}
      {storeAccessModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="bg-yellow-100 rounded shadow-xl w-full max-w-md p-6 relative text-center">
            <h2 className="text-xl font-semibold mb-3">Restricted Access</h2>
            <p className="text-gray-700 mb-6">
              Please signup or login to access the <strong>Store</strong>.
            </p>
            <div className="flex flex-col space-y-3">
              <Link
                to="/login"
                className="w-full bg-yellow-500 border border-yellow-600 text-black font-bold px-4 py-2 rounded hover:bg-yellow-100 hover:border-yellow-600 transition-colors duration-300"
              >
                LOGIN
              </Link>
              <Link
                to="/signup"
                className="w-full bg-yellow-500 border border-yellow-600 text-black font-bold px-4 py-2 rounded hover:bg-yellow-100 hover:border-yellow-600 transition-colors duration-300"
              >
                SIGNUP AS CUSTOMER
              </Link>
              <Link
                to="/partner-signup"
                className="w-full bg-yellow-500 border border-yellow-600 text-black font-bold px-4 py-2 rounded hover:bg-yellow-100 hover:border-yellow-600 transition-colors duration-300 text-center block"
              >
                SIGNUP AS PARTNER
              </Link>
            </div>
            <button
              onClick={toggleStoreAccessModal}
              className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl font-bold"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Callback Modal */}
      {callbackModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white w-full max-w-5xl rounded-lg shadow-lg overflow-hidden">
            <div className="bg-yellow-500 text-white px-6 py-4 flex justify-between items-center">
              <h2 className="text-lg font-semibold">Request a Callback</h2>
              <button
                onClick={toggleCallbackModal}
                className="text-white text-2xl font-bold hover:text-gray-200"
              >
                &times;
              </button>
            </div>
            <div className="p-6">
              <form className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Please enter your Full Name"
                  className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-yellow-500"
                />
                <input
                  type="tel"
                  placeholder="Mobile Number *"
                  className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-yellow-500"
                  required
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-yellow-500"
                />
                <div></div>
                <textarea
                  placeholder="Description"
                  className="border border-gray-300 px-3 py-2 rounded col-span-1 md:col-span-3 resize-none focus:outline-none focus:border-yellow-500"
                  rows={4}
                ></textarea>
              </form>
            </div>
            <div className="px-6 py-4 flex justify-end gap-4">
              <button
                onClick={toggleCallbackModal}
                className="hover:bg-yellow-500 hover:text-white font-medium px-5 py-2 rounded border border-yellow-600 bg-white text-yellow-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert("Callback request submitted!");
                  toggleCallbackModal();
                }}
                className="bg-yellow-500 text-white font-medium px-5 py-2 rounded border border-yellow-600 hover:bg-white hover:text-yellow-600 transition"
              >
                Submit
              </button>
            </div>
            <div className="bg-yellow-100 px-6 py-5 border-t border-yellow-600">
              <h3 className="text-lg font-semibold mb-1">Reach Us</h3>
              <p className="text-gray-600 text-sm mb-4">
                You can contact our customer support team using the below
                options:
              </p>
              <div className="flex flex-col md:flex-row gap-6 text-sm text-gray-800">
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 text-xl">📞</span>
                  <div>
                    <strong>MOBILE</strong>
                    <br />
                    +91 - 00000 00000
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 text-xl">✉️</span>
                  <div>
                    <strong>EMAIL</strong>
                    <br />
                    customercare@bidsutra.com
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-600 text-xl">💬</span>
                  <div>
                    <strong>WHATSAPP</strong>
                    <br />
                    +91 - 00000 00000
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
