import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Calendar, Users, Car } from "lucide-react";

const SearchForm = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: "",
    to: "",
    journeyDate: "",
    returnDate: "",
    category: "Car",
    passengers: 1,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!searchData.from || !searchData.to || !searchData.journeyDate) {
      alert("Please fill in all required fields");
      return;
    }

    // Create search params
    const params = new URLSearchParams({
      from: searchData.from,
      to: searchData.to,
      journeyDate: searchData.journeyDate,
      returnDate: searchData.returnDate,
      category: searchData.category,
      passengers: searchData.passengers,
    });

    // Navigate to search results
    navigate(`/search?${params.toString()}`);
  };

  // Get today's date for min date restriction
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Location Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="inline h-4 w-4 mr-1" />
              From *
            </label>
            <input
              type="text"
              name="from"
              value={searchData.from}
              onChange={handleInputChange}
              placeholder="Enter pickup location"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              required
            />
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="inline h-4 w-4 mr-1" />
              To *
            </label>
            <input
              type="text"
              name="to"
              value={searchData.to}
              onChange={handleInputChange}
              placeholder="Enter destination"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              required
            />
          </div>
        </div>

        {/* Date Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="inline h-4 w-4 mr-1" />
              Journey Date *
            </label>
            <input
              type="date"
              name="journeyDate"
              value={searchData.journeyDate}
              onChange={handleInputChange}
              min={today}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="inline h-4 w-4 mr-1" />
              Return Date
            </label>
            <input
              type="date"
              name="returnDate"
              value={searchData.returnDate}
              onChange={handleInputChange}
              min={searchData.journeyDate || today}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        {/* Category and Passengers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Car className="inline h-4 w-4 mr-1" />
              Vehicle Category
            </label>
            <select
              name="category"
              value={searchData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            >
              <option value="Car">🚗 Car</option>
              <option value="Ambulance">🚑 Ambulance</option>
              <option value="Truck">🚛 Truck</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Users className="inline h-4 w-4 mr-1" />
              Passengers
            </label>
            <select
              name="passengers"
              value={searchData.passengers}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "Person" : "People"}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          <Search className="h-5 w-5" />
          <span>Search Rides</span>
        </button>
      </form>
    </div>
  );
};

export default SearchForm;
