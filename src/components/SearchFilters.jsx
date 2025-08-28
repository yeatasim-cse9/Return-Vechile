import { useState } from "react";
import { Star, DollarSign } from "lucide-react";

const SearchFilters = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    priceRange: [0, 50000],
    minRating: 0,
  });

  const handlePriceChange = (index, value) => {
    const newPriceRange = [...filters.priceRange];
    newPriceRange[index] = parseInt(value);

    const updatedFilters = {
      ...filters,
      priceRange: newPriceRange,
    };

    setFilters(updatedFilters);
    onFilter(updatedFilters);
  };

  const handleRatingChange = (rating) => {
    const updatedFilters = {
      ...filters,
      minRating: rating,
    };

    setFilters(updatedFilters);
    onFilter(updatedFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      priceRange: [0, 50000],
      minRating: 0,
    };

    setFilters(defaultFilters);
    onFilter(defaultFilters);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button
          onClick={resetFilters}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Reset All
        </button>
      </div>

      {/* Price Range Filter */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <DollarSign className="h-5 w-5 text-gray-500 mr-2" />
          <h4 className="font-medium text-gray-900">Price Range</h4>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <label className="block text-sm text-gray-600 mb-1">
                Min Price
              </label>
              <input
                type="number"
                min="0"
                max="50000"
                step="500"
                value={filters.priceRange[0]}
                onChange={(e) => handlePriceChange(0, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>
            <div className="text-gray-400">-</div>
            <div className="flex-1">
              <label className="block text-sm text-gray-600 mb-1">
                Max Price
              </label>
              <input
                type="number"
                min="0"
                max="50000"
                step="500"
                value={filters.priceRange[1]}
                onChange={(e) => handlePriceChange(1, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="50000"
              />
            </div>
          </div>

          <div className="text-center text-sm text-gray-600">
            ৳{filters.priceRange[0].toLocaleString()} - ৳
            {filters.priceRange[1].toLocaleString()}
          </div>
        </div>

        {/* Quick Price Options */}
        <div className="mt-4">
          <div className="text-sm text-gray-600 mb-2">Quick Select:</div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Under ৳2K", min: 0, max: 2000 },
              { label: "৳2K-৳5K", min: 2000, max: 5000 },
              { label: "৳5K-৳10K", min: 5000, max: 10000 },
              { label: "Above ৳10K", min: 10000, max: 50000 },
            ].map((option) => (
              <button
                key={option.label}
                onClick={() => {
                  const updatedFilters = {
                    ...filters,
                    priceRange: [option.min, option.max],
                  };
                  setFilters(updatedFilters);
                  onFilter(updatedFilters);
                }}
                className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mb-6">
        <div className="flex items-center mb-4">
          <Star className="h-5 w-5 text-gray-500 mr-2" />
          <h4 className="font-medium text-gray-900">Minimum Rating</h4>
        </div>

        <div className="space-y-2">
          {[4.5, 4.0, 3.5, 3.0, 0].map((rating) => (
            <label key={rating} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={filters.minRating === rating}
                onChange={() => handleRatingChange(rating)}
                className="sr-only"
              />
              <div
                className={`flex items-center space-x-2 w-full p-2 rounded-md transition-colors ${
                  filters.minRating === rating
                    ? "bg-blue-50 border border-blue-200"
                    : "hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center">
                  {rating === 0 ? (
                    <span className="text-sm text-gray-600">Any Rating</span>
                  ) : (
                    <>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(rating)
                                ? "text-yellow-400 fill-current"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 ml-2">
                        {rating}+ and above
                      </span>
                    </>
                  )}
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Additional Filters */}
      <div className="border-t border-gray-200 pt-6">
        <h4 className="font-medium text-gray-900 mb-4">Additional Options</h4>

        <div className="space-y-3">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-600">Instant Booking</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-600">AC Available</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-600">Pets Allowed</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
