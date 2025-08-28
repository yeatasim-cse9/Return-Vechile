import {
  MapPin,
  Calendar,
  Users,
  Star,
  Car,
  Truck,
  Ambulance,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const RideCard = ({ ride }) => {
  const navigate = useNavigate();

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Car":
        return <Car className="h-5 w-5 text-blue-600" />;
      case "Truck":
        return <Truck className="h-5 w-5 text-green-600" />;
      case "Ambulance":
        return <Ambulance className="h-5 w-5 text-red-600" />;
      default:
        return <Car className="h-5 w-5 text-blue-600" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Car":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Truck":
        return "bg-green-50 text-green-700 border-green-200";
      case "Ambulance":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-blue-50 text-blue-700 border-blue-200";
    }
  };

  const getButtonColor = (category) => {
    switch (category) {
      case "Car":
        return "bg-blue-600 hover:bg-blue-700";
      case "Truck":
        return "bg-green-600 hover:bg-green-700";
      case "Ambulance":
        return "bg-red-600 hover:bg-red-700";
      default:
        return "bg-blue-600 hover:bg-blue-700";
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
    });
  };

  const handleBookNow = () => {
    navigate(`/booking/${ride.id}`);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {/* Header Section */}
      <div className="p-6 pb-4">
        {/* Category and Rating */}
        <div className="flex justify-between items-center mb-4">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getCategoryColor(
              ride.category
            )}`}
          >
            {getCategoryIcon(ride.category)}
            <span className="ml-2">{ride.category}</span>
          </span>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="text-sm text-gray-700 ml-1 font-medium">
              {ride.driver.rating}
            </span>
          </div>
        </div>

        {/* Vehicle Model */}
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          {ride.vehicleModel}
        </h3>

        {/* Route */}
        <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-900">{ride.from}</p>
          </div>
          <ArrowRight className="h-5 w-5 text-gray-400 mx-4" />
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-900">{ride.to}</p>
          </div>
        </div>

        {/* Journey Details */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center text-gray-700">
            <Calendar className="h-4 w-4 text-gray-500 mr-3" />
            <div>
              <p className="text-sm font-medium">
                {formatDate(ride.journeyDate)}
                {ride.returnDate && ` - ${formatDate(ride.returnDate)}`}
              </p>
            </div>
          </div>

          <div className="flex items-center text-gray-700">
            <Users className="h-4 w-4 text-gray-500 mr-3" />
            <div>
              <p className="text-sm font-medium">
                <span className="text-green-600 font-semibold">
                  {ride.availableSeats}
                </span>{" "}
                of {ride.totalSeats} seats available
              </p>
            </div>
          </div>
        </div>

        {/* Driver */}
        <div className="flex items-center mb-4 p-3 bg-gray-50 rounded-lg">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold text-gray-700">
              {ride.driver.name.charAt(0)}
            </span>
          </div>
          <div className="ml-3">
            <p className="text-sm font-semibold text-gray-900">
              {ride.driver.name}
            </p>
            <p className="text-xs text-gray-500">Driver</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              ৳{ride.price.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">Total price</p>
          </div>
          <button
            onClick={handleBookNow}
            disabled={ride.availableSeats === 0}
            className={`px-6 py-2 rounded-lg font-semibold text-sm text-white transition-colors ${
              ride.availableSeats === 0
                ? "bg-gray-400 cursor-not-allowed"
                : `${getButtonColor(ride.category)}`
            }`}
          >
            {ride.availableSeats === 0 ? "Seat Full" : "Book Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RideCard;
