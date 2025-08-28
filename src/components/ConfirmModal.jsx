import {
  X,
  CheckCircle,
  MapPin,
  Calendar,
  Users,
  CreditCard,
} from "lucide-react";

const ConfirmModal = ({ show, onClose, onConfirm, ride, bookingData }) => {
  if (!show || !ride || !bookingData) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-BD", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
            <h2 className="text-xl font-bold text-gray-900">Confirm Booking</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Success Message */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Booking Confirmation
            </h3>
            <p className="text-gray-600">
              Please review your booking details before confirming.
            </p>
          </div>

          {/* Booking Summary */}
          <div className="space-y-4 mb-6">
            {/* Route */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-1"></div>
                  <p className="font-semibold text-sm">{ride.from}</p>
                </div>
                <div className="flex-1 mx-4">
                  <div className="border-t-2 border-dashed border-gray-300"></div>
                </div>
                <div className="text-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-1"></div>
                  <p className="font-semibold text-sm">{ride.to}</p>
                </div>
              </div>
            </div>

            {/* Trip Details */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                <div>
                  <p className="text-gray-600">Journey</p>
                  <p className="font-semibold">
                    {formatDate(ride.journeyDate)}
                  </p>
                </div>
              </div>

              {ride.returnDate && (
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                  <div>
                    <p className="text-gray-600">Return</p>
                    <p className="font-semibold">
                      {formatDate(ride.returnDate)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Vehicle & Driver */}
            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Vehicle:</span>
                <span className="font-semibold">{ride.vehicleModel}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Driver:</span>
                <span className="font-semibold">{ride.driver.name}</span>
              </div>
            </div>

            {/* Passenger Details */}
            <div className="border-t border-gray-200 pt-4">
              <h4 className="font-semibold text-gray-900 mb-2">
                Passenger Details
              </h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium">
                    {bookingData.passengerName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium">
                    {bookingData.passengerEmail}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-medium">
                    {bookingData.passengerPhone}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Seats:</span>
                  <span className="font-medium">{bookingData.seatsBooked}</span>
                </div>
              </div>
            </div>

            {/* Special Requests */}
            {bookingData.specialRequests && (
              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Special Requests
                </h4>
                <p className="text-sm text-gray-600">
                  {bookingData.specialRequests}
                </p>
              </div>
            )}

            {/* Payment Summary */}
            <div className="border-t border-gray-200 pt-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Price per seat:</span>
                  <span>৳{ride.price.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Seats booked:</span>
                  <span>{bookingData.seatsBooked}</span>
                </div>
                <hr className="border-blue-200 my-2" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Total Amount:</span>
                  <span className="text-xl font-bold text-blue-600">
                    ৳{bookingData.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <div className="flex items-start">
                <CreditCard className="h-5 w-5 text-amber-600 mr-2 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-amber-800">
                    Payment Information
                  </p>
                  <p className="text-amber-700 mt-1">
                    You will receive payment instructions via SMS and email
                    after confirmation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
