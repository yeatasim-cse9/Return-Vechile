import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Users,
  Star,
  Car,
  Truck,
  Ambulance,
  Clock,
  Phone,
  Mail,
} from "lucide-react";
import BookingForm from "../components/BookingForm";
import ConfirmModal from "../components/ConfirmModal";

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [bookingData, setBookingData] = useState(null);

  useEffect(() => {
    setLoading(true);

    // Mock API call - will be replaced with real API
    setTimeout(() => {
      const mockRides = {
        1: {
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
            phone: "+880 1712-345678",
            email: "m.rahman@email.com",
            experience: "5 years",
            totalRides: 230,
          },
          vehicleModel: "Toyota Corolla",
          vehicleNumber: "DHK-GA-11-9876",
          description:
            "Comfortable AC car with experienced driver. Non-smoking vehicle with music system available.",
          pickupTime: "08:00 AM",
          estimatedDuration: "6 hours",
          amenities: ["AC", "Music System", "Phone Charging", "Water Bottles"],
        },
        2: {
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
            phone: "+880 1812-987654",
            email: "dr.fatima@email.com",
            experience: "8 years",
            totalRides: 156,
          },
          vehicleModel: "Mercedes Ambulance",
          vehicleNumber: "DHK-AMB-15-1234",
          description:
            "Fully equipped medical ambulance with qualified medical staff.",
          pickupTime: "06:00 AM",
          estimatedDuration: "5 hours",
          amenities: [
            "Medical Equipment",
            "Oxygen Supply",
            "Stretcher",
            "Medical Staff",
          ],
        },
      };

      const foundRide = mockRides[id];
      setRide(foundRide);
      setLoading(false);
    }, 1000);
  }, [id]);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Car":
        return <Car className="h-6 w-6 text-blue-600" />;
      case "Truck":
        return <Truck className="h-6 w-6 text-green-600" />;
      case "Ambulance":
        return <Ambulance className="h-6 w-6 text-red-600" />;
      default:
        return <Car className="h-6 w-6 text-blue-600" />;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-BD", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handleBooking = (formData) => {
    setBookingData(formData);
    setShowConfirmModal(true);
  };

  const handleConfirmBooking = () => {
    // Here we would make API call to confirm booking
    console.log("Booking confirmed:", bookingData);
    setShowConfirmModal(false);

    // Redirect to user dashboard (will be implemented later)
    navigate("/user/dashboard");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!ride) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ride Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The ride you're looking for doesn't exist.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Ride Details - Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Ride Info */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    {getCategoryIcon(ride.category)}
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900">
                        {ride.vehicleModel}
                      </h1>
                      <p className="text-gray-600">{ride.vehicleNumber}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gray-900">
                      ৳{ride.price.toLocaleString()}
                    </div>
                    <p className="text-sm text-gray-600">Total Price</p>
                  </div>
                </div>

                {/* Route */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="text-center">
                      <div className="w-4 h-4 bg-green-500 rounded-full mx-auto mb-2"></div>
                      <h3 className="font-semibold text-gray-900">
                        {ride.from}
                      </h3>
                      <p className="text-sm text-gray-600">{ride.pickupTime}</p>
                    </div>
                    <div className="flex-1 mx-6">
                      <div className="border-t-2 border-dashed border-gray-300 relative">
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-50 px-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                        </div>
                      </div>
                      <p className="text-center text-sm text-gray-600 mt-2">
                        {ride.estimatedDuration}
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-4 h-4 bg-red-500 rounded-full mx-auto mb-2"></div>
                      <h3 className="font-semibold text-gray-900">{ride.to}</h3>
                      <p className="text-sm text-gray-600">Estimated</p>
                    </div>
                  </div>
                </div>

                {/* Journey Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Journey Date</p>
                      <p className="font-semibold">
                        {formatDate(ride.journeyDate)}
                      </p>
                    </div>
                  </div>

                  {ride.returnDate && (
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Return Date</p>
                        <p className="font-semibold">
                          {formatDate(ride.returnDate)}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Available Seats</p>
                      <p className="font-semibold">
                        {ride.availableSeats} of {ride.totalSeats}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Description
                  </h3>
                  <p className="text-gray-600">{ride.description}</p>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Amenities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {ride.amenities.map((amenity, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Driver Info */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Driver Information
              </h2>

              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">
                    {ride.driver.name.charAt(0)}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {ride.driver.name}
                    </h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium text-gray-700 ml-1">
                        {ride.driver.rating}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      {ride.driver.phone}
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2" />
                      {ride.driver.email}
                    </div>
                    <div>
                      <strong>Experience:</strong> {ride.driver.experience}
                    </div>
                    <div>
                      <strong>Total Rides:</strong> {ride.driver.totalRides}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form - Right Column */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <BookingForm ride={ride} onBook={handleBooking} />
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Modal */}
      <ConfirmModal
        show={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmBooking}
        ride={ride}
        bookingData={bookingData}
      />
    </div>
  );
};

export default BookingPage;
