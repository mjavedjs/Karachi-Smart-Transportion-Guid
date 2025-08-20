import { useState } from 'react';

const Carpool = () => {
  const [showJoinForm, setShowJoinForm] = useState(false);
  const [selectedRide, setSelectedRide] = useState(null);

  const carpoolRides = [
    {
      id: 1,
      driver: 'Ahmed Khan',
      rating: 4.8,
      from: 'Defence Phase 2',
      to: 'Saddar',
      time: '8:00 AM',
      date: 'Today',
      seats: 3,
      fare: 150,
      car: 'Honda City - White'
    },
    {
      id: 2,
      driver: 'Sara Ahmed',
      rating: 4.9,
      from: 'Gulshan-e-Iqbal',
      to: 'Clifton',
      time: '9:15 AM',
      date: 'Today',
      seats: 2,
      fare: 200,
      car: 'Toyota Corolla - Silver'
    },
    {
      id: 3,
      driver: 'Ali Hassan',
      rating: 4.7,
      from: 'North Nazimabad',
      to: 'I.I. Chundrigar Road',
      time: '7:45 AM',
      date: 'Tomorrow',
      seats: 4,
      fare: 180,
      car: 'Suzuki Cultus - Red'
    },
    {
      id: 4,
      driver: 'Fatima Sheikh',
      rating: 4.6,
      from: 'Korangi',
      to: 'University Road',
      time: '8:30 AM',
      date: 'Today',
      seats: 1,
      fare: 120,
      car: 'Honda Civic - Black'
    }
  ];

  const handleJoinRide = (ride) => {
    setSelectedRide(ride);
    setShowJoinForm(true);
  };

  const submitJoinRequest = () => {
    alert(`Join request sent for ride with ${selectedRide.driver}`);
    setShowJoinForm(false);
    setSelectedRide(null);
  };

  return (
    <section id="carpool" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Carpool Rides</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Share rides, save money, and reduce traffic congestion in Karachi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {carpoolRides.map((ride) => (
            <div key={ride.id} className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="p-6">
                {/* Driver Info */}
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {ride.driver.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-gray-900">{ride.driver}</h3>
                    <div className="flex items-center">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-4 h-4 ${i < Math.floor(ride.rating) ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="ml-1 text-sm text-gray-600">({ride.rating})</span>
                    </div>
                  </div>
                </div>

                {/* Route Info */}
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="ml-2 text-sm font-medium text-gray-900">{ride.from}</span>
                  </div>
                  <div className="ml-2 border-l-2 border-gray-300 h-4"></div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="ml-2 text-sm font-medium text-gray-900">{ride.to}</span>
                  </div>
                </div>

                {/* Trip Details */}
                <div className="mb-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-medium">{ride.time} - {ride.date}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Available Seats:</span>
                    <span className="font-medium">{ride.seats}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Car:</span>
                    <span className="font-medium">{ride.car}</span>
                  </div>
                </div>

                {/* Fare and Join Button */}
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-blue-600">Rs. {ride.fare}</div>
                  <button
                    onClick={() => handleJoinRide(ride)}
                    className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    Join Ride
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join Ride Modal */}
        {showJoinForm && selectedRide && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Join Ride Request</h3>
              <div className="mb-4">
                <p className="text-gray-600">Driver: <span className="font-medium">{selectedRide.driver}</span></p>
                <p className="text-gray-600">Route: <span className="font-medium">{selectedRide.from} → {selectedRide.to}</span></p>
                <p className="text-gray-600">Time: <span className="font-medium">{selectedRide.time} - {selectedRide.date}</span></p>
                <p className="text-gray-600">Fare: <span className="font-medium">Rs. {selectedRide.fare}</span></p>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                <textarea
                  placeholder="Any special requests or pickup instructions..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                ></textarea>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowJoinForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={submitJoinRequest}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Send Request
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Carpool;