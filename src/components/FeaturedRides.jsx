import { useState, useEffect } from "react";
import { Car } from "lucide-react";
import RideCard from "./RideCard";

const FeaturedRides = () => {
  const [featuredRides, setFeaturedRides] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data for now (will be replaced with API call later)
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setFeaturedRides([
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
            avatar: null,
          },
          vehicleModel: "Toyota Corolla",
          imageUrl: null,
        },
        {
          id: 2,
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
            avatar: null,
          },
          vehicleModel: "Mercedes Ambulance",
          imageUrl: null,
        },
        {
          id: 3,
          from: "Chittagong",
          to: "Cox's Bazar",
          journeyDate: "2025-09-05",
          returnDate: "2025-09-06",
          category: "Car",
          price: 2500,
          availableSeats: 2,
          totalSeats: 4,
          driver: {
            name: "Abdul Karim",
            rating: 4.7,
            avatar: null,
          },
          vehicleModel: "Honda City",
          imageUrl: null,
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
            avatar: null,
          },
          vehicleModel: "Tata Truck",
          imageUrl: null,
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Rides
            </h2>
            <p className="text-gray-600">Popular routes and trusted drivers</p>
          </div>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Rides
          </h2>
          <p className="text-gray-600">Popular routes and trusted drivers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredRides.map((ride) => (
            <RideCard key={ride.id} ride={ride} />
          ))}
        </div>

        {featuredRides.length === 0 && !loading && (
          <div className="text-center py-12">
            <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              No featured rides available at the moment.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedRides;
