import { useState } from 'react';

const FareCalculator = () => {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [fares, setFares] = useState(null);

  const calculateFares = () => {
    if (!pickup || !dropoff) {
      alert('Please enter both pickup and drop-off locations');
      return;
    }

    // Dummy fare calculation based on distance estimation
    const distance = Math.floor(Math.random() * 20) + 5; // 5-25 km
    
    const calculatedFares = {
      bus: Math.floor(distance * 1.5) + 10,
      rickshaw: Math.floor(distance * 8) + 50,
      taxi: Math.floor(distance * 15) + 100,
      distance: distance
    };

    setFares(calculatedFares);
  };

  return (
    <section id="calculator" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Fare Calculator</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calculate estimated fares for different modes of transport in Karachi
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Location</label>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Enter pickup point"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Drop-off Location</label>
                <input
                  type="text"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  placeholder="Enter destination"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={calculateFares}
                className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Calculate Fares
              </button>
            </div>

            {fares && (
              <div className="mt-8 animate-fade-in">
                <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
                  Estimated Fares ({pickup} → {dropoff})
                </h3>
                <div className="text-center text-sm text-gray-600 mb-4">
                  Estimated Distance: {fares.distance} km
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Bus Fare */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <div className="mb-4">
                      <svg className="w-12 h-12 text-green-600 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4 16c0 .88.39 1.67 1 2.22V20a1 1 0 001 1h1a1 1 0 001-1v-1h8v1a1 1 0 001 1h1a1 1 0 001-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10M7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17m9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5M5 11V6h14v5H5z"/>
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-green-800 mb-2">Bus</h4>
                    <div className="text-3xl font-bold text-green-600 mb-2">Rs. {fares.bus}</div>
                    <p className="text-sm text-green-700">Most economical option</p>
                  </div>

                  {/* Rickshaw Fare */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                    <div className="mb-4">
                      <svg className="w-12 h-12 text-yellow-600 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-yellow-800 mb-2">Rickshaw</h4>
                    <div className="text-3xl font-bold text-yellow-600 mb-2">Rs. {fares.rickshaw}</div>
                    <p className="text-sm text-yellow-700">Convenient & flexible</p>
                  </div>

                  {/* Taxi Fare */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                    <div className="mb-4">
                      <svg className="w-12 h-12 text-blue-600 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.57 8H17V6.18C17 4.43 15.35 3 13.24 3H10.76C8.64 3 7 4.43 7 6.18V8H5.43c-.78 0-1.43.65-1.43 1.43v9.14c0 .78.65 1.43 1.43 1.43h13.14c.78 0 1.43-.65 1.43-1.43V9.43c0-.78-.65-1.43-1.43-1.43zM9 6.18C9 5.54 9.76 5 10.76 5h2.48C14.24 5 15 5.54 15 6.18V8H9V6.18z"/>
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-blue-800 mb-2">Taxi</h4>
                    <div className="text-3xl font-bold text-blue-600 mb-2">Rs. {fares.taxi}</div>
                    <p className="text-sm text-blue-700">Premium comfort</p>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gray-100 rounded-lg">
                  <p className="text-sm text-gray-600 text-center">
                    * Fares are estimated and may vary based on actual distance, traffic conditions, and time of day
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FareCalculator;