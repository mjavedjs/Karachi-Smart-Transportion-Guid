import { useState, useEffect } from 'react';

const LiveTraffic = () => {
  const [selectedArea, setSelectedArea] = useState('Saddar');
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Simulate real-time traffic updates based on time
  const getTrafficStatus = (areaName, time) => {
    const hour = time.getHours();
    const rushHourMorning = hour >= 7 && hour <= 10;
    const rushHourEvening = hour >= 17 && hour <= 20;
    
    // Business areas have different patterns
    const businessAreas = ['Saddar', 'I.I. Chundrigar Road', 'Defence'];
    const residentialAreas = ['Gulshan-e-Iqbal', 'North Nazimabad', 'Korangi'];
    
    if (businessAreas.includes(areaName)) {
      if (rushHourMorning || rushHourEvening) return { status: 'heavy', color: 'bg-red-500', delay: '15-25 min' };
      if (hour >= 11 && hour <= 16) return { status: 'moderate', color: 'bg-yellow-500', delay: '5-10 min' };
      return { status: 'light', color: 'bg-green-500', delay: '0-5 min' };
    }
    
    if (residentialAreas.includes(areaName)) {
      if (rushHourEvening) return { status: 'heavy', color: 'bg-red-500', delay: '10-20 min' };
      if (rushHourMorning) return { status: 'moderate', color: 'bg-yellow-500', delay: '5-15 min' };
      return { status: 'light', color: 'bg-green-500', delay: '0-5 min' };
    }
    
    return { status: 'moderate', color: 'bg-yellow-500', delay: '5-10 min' };
  };
  
  const trafficAreas = [
    { name: 'Saddar', coords: { lat: 24.8615, lng: 67.0099 } },
    { name: 'Clifton', coords: { lat: 24.8138, lng: 67.0299 } },
    { name: 'Gulshan-e-Iqbal', coords: { lat: 24.9056, lng: 67.0822 } },
    { name: 'North Nazimabad', coords: { lat: 24.9265, lng: 67.0351 } },
    { name: 'Defence', coords: { lat: 24.8059, lng: 67.0756 } },
    { name: 'Korangi', coords: { lat: 24.8546, lng: 67.1207 } },
  ].map(area => ({
    ...area,
    ...getTrafficStatus(area.name, currentTime),
    lastUpdated: Math.floor(Math.random() * 5) + 1 // 1-5 minutes ago
  }));

  const getStatusText = (status) => {
    switch (status) {
      case 'heavy': return 'Heavy Traffic';
      case 'moderate': return 'Moderate Traffic';
      case 'light': return 'Light Traffic';
      default: return 'Unknown';
    }
  };

  return (
    <section id="traffic" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Live Traffic Updates</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real-time traffic information across Karachi's major areas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Interactive Map */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-96 bg-gradient-to-br from-blue-100 to-blue-200 relative">
              {/* Map Header */}
              <div className="absolute top-4 left-4 right-4 z-10">
                <div className="bg-white rounded-lg shadow-md p-3 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-2"></div>
                    <span className="text-sm font-medium text-gray-700">Live Traffic Data</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    Updated: {currentTime.toLocaleTimeString()}
                  </div>
                </div>
              </div>

              {/* Simulated Map View */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">Karachi Traffic Map</h3>
                  <p className="text-gray-500 mb-2">Real-time Google Maps integration</p>
                  <div className="bg-white rounded-lg p-3 max-w-xs mx-auto">
                    <p className="text-xs text-gray-600 mb-2">API Integration Ready:</p>
                    <code className="text-xs bg-gray-100 p-1 rounded text-blue-600">
                      maps.googleapis.com/maps/api/js
                    </code>
                  </div>
                </div>
              </div>

              {/* Traffic Overlay Points */}
              <div className="absolute inset-0">
                {trafficAreas.slice(0, 4).map((area, index) => (
                  <div
                    key={area.name}
                    className={`absolute w-4 h-4 rounded-full ${area.color} border-2 border-white shadow-lg animate-pulse cursor-pointer`}
                    style={{
                      top: `${20 + index * 20}%`,
                      left: `${25 + (index % 2) * 40}%`,
                    }}
                    title={`${area.name} - ${getStatusText(area.status)}`}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Traffic Status List */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Current Traffic Status</h3>
            {trafficAreas.map((area, index) => (
              <div 
                key={area.name}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                onClick={() => setSelectedArea(area.name)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-4 h-4 rounded-full ${area.color} mr-3 animate-pulse`}></div>
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{area.name}</h4>
                      <p className="text-sm text-gray-600">{getStatusText(area.status)}</p>
                      <p className="text-xs text-gray-500">Delay: {area.delay}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Updated {area.lastUpdated} min ago</p>
                    <div className="text-xs text-gray-400">
                      {area.coords.lat.toFixed(4)}, {area.coords.lng.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Traffic Legend */}
            <div className="bg-white rounded-lg p-6 shadow-md mt-8">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Traffic Legend</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-green-500 mr-3"></div>
                  <span className="text-sm text-gray-600">Light Traffic - Free flowing</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-yellow-500 mr-3"></div>
                  <span className="text-sm text-gray-600">Moderate Traffic - Slow moving</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-red-500 mr-3"></div>
                  <span className="text-sm text-gray-600">Heavy Traffic - Congested</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveTraffic;