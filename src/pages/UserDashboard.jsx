import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  Calendar,
  MapPin,
  Clock,
  Star,
  User,
  Settings,
  LogOut,
  CreditCard,
} from "lucide-react";

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("bookings");

  // Mock data - will be replaced with API calls
  const [bookings] = useState([
    {
      id: 1,
      from: "Dhaka",
      to: "Chittagong",
      journeyDate: "2025-09-01",
      returnDate: "2025-09-03",
      status: "Confirmed",
      driver: "Mohammed Rahman",
      vehicleModel: "Toyota Corolla",
      price: 3500,
      seatsBooked: 2,
    },
    {
      id: 2,
      from: "Dhaka",
      to: "Sylhet",
      journeyDate: "2025-08-25",
      returnDate: "2025-08-26",
      status: "Completed",
      driver: "Abdul Karim",
      vehicleModel: "Honda City",
      price: 4000,
      seatsBooked: 1,
    },
    {
      id: 3,
      from: "Chittagong",
      to: "Cox's Bazar",
      journeyDate: "2025-09-10",
      returnDate: null,
      status: "Pending",
      driver: "Rashid Ahmed",
      vehicleModel: "Nissan Sunny",
      price: 2500,
      seatsBooked: 3,
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Completed":
        return "bg-blue-100 text-blue-800";
      case "Cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleCancelBooking = (bookingId) => {
    // TODO: Implement cancel booking functionality
    console.log("Cancel booking:", bookingId);
    alert("Booking cancellation will be implemented with backend");
  };

  const renderBookings = () => (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <div
          key={booking.id}
          className="bg-white border border-gray-200 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center text-gray-700">
                <MapPin className="h-5 w-5 mr-1" />
                <span className="font-semibold">{booking.from}</span>
                <span className="mx-2">→</span>
                <span className="font-semibold">{booking.to}</span>
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                booking.status
              )}`}
            >
              {booking.status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="flex items-center text-gray-600">
              <Calendar className="h-4 w-4 mr-2" />
              <div>
                <p className="text-xs text-gray-500">Journey Date</p>
                <p className="font-medium">{formatDate(booking.journeyDate)}</p>
              </div>
            </div>

            {booking.returnDate && (
              <div className="flex items-center text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                <div>
                  <p className="text-xs text-gray-500">Return Date</p>
                  <p className="font-medium">
                    {formatDate(booking.returnDate)}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center text-gray-600">
              <User className="h-4 w-4 mr-2" />
              <div>
                <p className="text-xs text-gray-500">Driver</p>
                <p className="font-medium">{booking.driver}</p>
              </div>
            </div>

            <div className="flex items-center text-gray-600">
              <CreditCard className="h-4 w-4 mr-2" />
              <div>
                <p className="text-xs text-gray-500">Total Amount</p>
                <p className="font-medium">
                  ৳{(booking.price * booking.seatsBooked).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <span>
                {booking.vehicleModel} • {booking.seatsBooked} seat
                {booking.seatsBooked > 1 ? "s" : ""}
              </span>
            </div>
            <div className="flex space-x-2">
              {booking.status === "Confirmed" && (
                <button
                  onClick={() => handleCancelBooking(booking.id)}
                  className="px-3 py-1 text-sm text-red-600 hover:text-red-700 border border-red-200 rounded-md hover:bg-red-50 transition-colors"
                >
                  Cancel
                </button>
              )}
              <button className="px-3 py-1 text-sm text-blue-600 hover:text-blue-700 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors">
                View Details
              </button>
            </div>
          </div>
        </div>
      ))}

      {bookings.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No Bookings Yet
          </h3>
          <p className="text-gray-600 mb-4">
            You haven't booked any rides yet.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
            Find Rides
          </button>
        </div>
      )}
    </div>
  );

  const renderProfile = () => (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">
        Profile Information
      </h3>

      <div className="flex items-center mb-6">
        <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-2xl">
            {user?.displayName?.charAt(0) || "U"}
          </span>
        </div>
        <div className="ml-6">
          <h4 className="text-xl font-semibold text-gray-900">
            {user?.displayName || "User Name"}
          </h4>
          <p className="text-gray-600">{user?.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <p className="text-gray-900">{user?.displayName || "Not provided"}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <p className="text-gray-900">{user?.email}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone
          </label>
          <p className="text-gray-900">{user?.phoneNumber || "Not provided"}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Member Since
          </label>
          <p className="text-gray-900">
            {user?.metadata?.creationTime
              ? new Date(user.metadata.creationTime).toLocaleDateString(
                  "en-BD",
                  {
                    month: "long",
                    year: "numeric",
                  }
                )
              : "Recently"}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors">
          Edit Profile
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.displayName?.split(" ")[0] || "User"}!
          </h1>
          <p className="text-gray-600">Manage your bookings and profile</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("bookings")}
                  className={`w-full flex items-center px-3 py-2 text-left rounded-md transition-colors ${
                    activeTab === "bookings"
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Calendar className="h-5 w-5 mr-3" />
                  My Bookings
                </button>
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full flex items-center px-3 py-2 text-left rounded-md transition-colors ${
                    activeTab === "profile"
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <User className="h-5 w-5 mr-3" />
                  Profile
                </button>
                <button
                  onClick={() => setActiveTab("settings")}
                  className={`w-full flex items-center px-3 py-2 text-left rounded-md transition-colors ${
                    activeTab === "settings"
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Settings className="h-5 w-5 mr-3" />
                  Settings
                </button>
                <button
                  onClick={logout}
                  className="w-full flex items-center px-3 py-2 text-left rounded-md text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="h-5 w-5 mr-3" />
                  Logout
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === "bookings" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  My Bookings
                </h2>
                {renderBookings()}
              </div>
            )}

            {activeTab === "profile" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Profile
                </h2>
                {renderProfile()}
              </div>
            )}

            {activeTab === "settings" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Settings
                </h2>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <p className="text-gray-600">
                    Settings panel will be implemented later.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
