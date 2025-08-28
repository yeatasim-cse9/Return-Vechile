import { useState } from "react";
import { User, Mail, Phone, Users, CreditCard } from "lucide-react";

const BookingForm = ({ ride, onBook }) => {
  const [formData, setFormData] = useState({
    passengerName: "",
    passengerEmail: "",
    passengerPhone: "",
    seatsBooked: 1,
    specialRequests: "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.passengerName.trim()) {
      newErrors.passengerName = "Name is required";
    }

    if (!formData.passengerEmail.trim()) {
      newErrors.passengerEmail = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.passengerEmail)) {
      newErrors.passengerEmail = "Email is invalid";
    }

    if (!formData.passengerPhone.trim()) {
      newErrors.passengerPhone = "Phone number is required";
    } else if (
      !/^(\+88)?01[3-9]\d{8}$/.test(formData.passengerPhone.replace(/\s/g, ""))
    ) {
      newErrors.passengerPhone = "Please enter a valid Bangladesh phone number";
    }

    if (
      formData.seatsBooked < 1 ||
      formData.seatsBooked > ride.availableSeats
    ) {
      newErrors.seatsBooked = `Please select between 1 and ${ride.availableSeats} seats`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onBook({
        ...formData,
        rideId: ride.id,
        totalAmount: ride.price * formData.seatsBooked,
      });
    }
  };

  const totalAmount = ride.price * formData.seatsBooked;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Book This Ride</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Passenger Name */}
        <div>
          <label
            htmlFor="passengerName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Passenger Name *
          </label>
          <div className="relative">
            <input
              type="text"
              id="passengerName"
              name="passengerName"
              value={formData.passengerName}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.passengerName ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter passenger name"
            />
            <User className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
          </div>
          {errors.passengerName && (
            <p className="mt-1 text-sm text-red-600">{errors.passengerName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="passengerEmail"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Email Address *
          </label>
          <div className="relative">
            <input
              type="email"
              id="passengerEmail"
              name="passengerEmail"
              value={formData.passengerEmail}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.passengerEmail ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter email address"
            />
            <Mail className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
          </div>
          {errors.passengerEmail && (
            <p className="mt-1 text-sm text-red-600">{errors.passengerEmail}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="passengerPhone"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Phone Number *
          </label>
          <div className="relative">
            <input
              type="tel"
              id="passengerPhone"
              name="passengerPhone"
              value={formData.passengerPhone}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.passengerPhone ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="01XXXXXXXXX"
            />
            <Phone className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
          </div>
          {errors.passengerPhone && (
            <p className="mt-1 text-sm text-red-600">{errors.passengerPhone}</p>
          )}
        </div>

        {/* Seats Selection */}
        <div>
          <label
            htmlFor="seatsBooked"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Number of Seats *
          </label>
          <div className="relative">
            <select
              id="seatsBooked"
              name="seatsBooked"
              value={formData.seatsBooked}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${
                errors.seatsBooked ? "border-red-500" : "border-gray-300"
              }`}
            >
              {[...Array(ride.availableSeats)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} {i + 1 === 1 ? "Seat" : "Seats"}
                </option>
              ))}
            </select>
            <Users className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
          </div>
          {errors.seatsBooked && (
            <p className="mt-1 text-sm text-red-600">{errors.seatsBooked}</p>
          )}
        </div>

        {/* Special Requests */}
        <div>
          <label
            htmlFor="specialRequests"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Special Requests (Optional)
          </label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Any special requirements or requests..."
          />
        </div>

        {/* Price Summary */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Price per seat:</span>
              <span>৳{ride.price.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Number of seats:</span>
              <span>{formData.seatsBooked}</span>
            </div>
            <hr className="border-gray-300" />
            <div className="flex justify-between font-semibold">
              <span>Total Amount:</span>
              <span>৳{totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Payment Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <CreditCard className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-blue-800">Payment Information</p>
              <p className="text-blue-600 mt-1">
                Payment will be processed after booking confirmation. We accept
                cash, mobile banking, and card payments.
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={ride.availableSeats === 0}
          className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors ${
            ride.availableSeats === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500"
          }`}
        >
          {ride.availableSeats === 0 ? "No Seats Available" : "Book Now"}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
