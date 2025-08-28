import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Calendar, Filter, SortAsc } from "lucide-react";
import RideCard from "../components/RideCard";
import SearchFilters from "../components/SearchFilters";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [rides, setRides] = useState([]);
  const [filteredRides, setFilteredRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("date");

  // Get search parameters
  const searchQuery = {
    from: searchParams.get("from") || "",
    to: searchParams.get("to") || "",
    journeyDate: searchParams.get("journeyDate") || "",
    returnDate: searchParams.get("returnDate") || "",
    category: searchParams.get("category") || "Car",
    passengers: parseInt(searchParams.get("passengers")) || 1,
  };

  // Mock data - will be replaced with API call
  useEffect(() => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const mockRides = [
        {
          id: 1,
          from: "Dhaka",
          to: "Chittagong",
          journeyDate: "2025-09-01",
          returnDate: "2025-09-03",
          category: "Car",
          price: 3500,
          availableSeats: 3,
          totalSeats: 4,
          driver: {
            name: "Mohammed Rahman",
            rating: 4.8,
          },
          vehicleModel: "Toyota Corolla",
        },
        {
          id: 2,
          from: "Dhaka",
          to: "Chittagong",
          journeyDate: "2025-09-01",
          returnDate: "2025-09-02",
          category: "Car",
          price: 4000,
          availableSeats: 2,
          totalSeats: 4,
          driver: {
            name: "Abdul Karim",
            rating: 4.6,
          },
          vehicleModel: "Honda City",
        },
        {
          id: 3,
          from: "Dhaka",
          to: "Sylhet",
          journeyDate: "2025-08-30",
          returnDate: "2025-08-31",
          category: "Ambulance",
          price: 8000,
          availableSeats: 1,
          totalSeats: 2,
          driver: {
            name: "Dr. Fatima Khan",
            rating: 4.9,
          },
          vehicleModel: "Mercedes Ambulance",
        },
        {
          id: 4,
          from: "Dhaka",
          to: "Rajshahi",
          journeyDate: "2025-09-02",
          returnDate: "2025-09-04",
          category: "Truck",
          price: 12000,
          availableSeats: 2,
          totalSeats: 3,
          driver: {
            name: "Shahid Mia",
            rating: 4.6,
          },
          vehicleModel: "Tata Truck",
        },
      ];

      // Filter rides based on search criteria
      const filtered = mockRides.filter((ride) => {
        const matchesRoute =
          ride.from.toLowerCase().includes(searchQuery.from.toLowerCase()) &&
          ride.to.toLowerCase().includes(searchQuery.to.toLowerCase());
        const matchesCategory = ride.category === searchQuery.category;
        const hasEnoughSeats = ride.availableSeats >= searchQuery.passengers;

        return matchesRoute && matchesCategory && hasEnoughSeats;
      });

      setRides(filtered);
      setFilteredRides(filtered);
      setLoading(false);
    }, 1000);
  }, [
    searchQuery.from,
    searchQuery.to,
    searchQuery.category,
    searchQuery.passengers,
  ]);

  const handleSort = (criteria) => {
    setSortBy(criteria);
    const sorted = [...filteredRides].sort((a, b) => {
      switch (criteria) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.driver.rating - a.driver.rating;
        case "date":
        default:
          return new Date(a.journeyDate) - new Date(b.journeyDate);
      }
    });
    setFilteredRides(sorted);
  };

  const handleFilter = (filters) => {
    let filtered = [...rides];

    // Apply price filter
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 50000) {
      filtered = filtered.filter(
        (ride) =>
          ride.price >= filters.priceRange[0] &&
          ride.price <= filters.priceRange[1]
      );
    }

    // Apply rating filter
    if (filters.minRating > 0) {
      filtered = filtered.filter(
        (ride) => ride.driver.rating >= filters.minRating
      );
    }

    setFilteredRides(filtered);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Summary */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="h-5 w-5 mr-2" />
                <span className="font-semibold">{searchQuery.from}</span>
                <span className="mx-2">→</span>
                <span className="font-semibold">{searchQuery.to}</span>
              </div>
              <div className="flex items-center text-sm text-gray-500 space-x-4">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{formatDate(searchQuery.journeyDate)}</span>
                  {searchQuery.returnDate && (
                    <>
                      <span className="mx-1">-</span>
                      <span>{formatDate(searchQuery.returnDate)}</span>
                    </>
                  )}
                </div>
                <span>•</span>
                <span>{searchQuery.category}</span>
                <span>•</span>
                <span>
                  {searchQuery.passengers}{" "}
                  {searchQuery.passengers === 1 ? "passenger" : "passengers"}
                </span>
              </div>
            </div>

            <div className="text-sm text-gray-600">
              <span className="font-semibold">{filteredRides.length}</span>{" "}
              rides found
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar - Desktop */}
          <div className="hidden lg:block w-80">
            <SearchFilters onFilter={handleFilter} />
          </div>

          {/* Mobile Filters Toggle */}
          <div className="lg:hidden mb-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </button>
            {showFilters && (
              <div className="mt-4">
                <SearchFilters onFilter={handleFilter} />
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort Options */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Sort by</h3>
                <div className="flex items-center space-x-2">
                  <SortAsc className="h-4 w-4 text-gray-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => handleSort(e.target.value)}
                    className="border-none bg-transparent text-sm font-medium text-gray-700 focus:outline-none"
                  >
                    <option value="date">Journey Date</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Results */}
            {filteredRides.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredRides.map((ride) => (
                  <RideCard key={ride.id} ride={ride} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <MapPin className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No rides found
                </h3>
                <p className="text-gray-600 mb-6">
                  We couldn't find any rides matching your criteria. Try
                  adjusting your search filters.
                </p>
                <button
                  onClick={() => window.history.back()}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Go Back
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
