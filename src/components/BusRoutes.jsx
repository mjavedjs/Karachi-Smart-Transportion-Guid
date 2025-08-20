import { useState } from 'react';

const BusRoutes = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const busRoutes = [
    {
      id: 1,
      routeName: 'Red Line BRT',
      start: 'Malir Halt',
      end: 'Numaish Chowrangi',
      timings: '6:00 AM - 10:00 PM',
      fare: 'Rs. 15-25',
      frequency: '5-10 mins'
    },
    {
      id: 2,
      routeName: 'Green Line BRT',
      start: 'Surjani Town',
      end: 'Municipal Park',
      timings: '6:00 AM - 10:00 PM',
      fare: 'Rs. 15-30',
      frequency: '8-12 mins'
    },
    {
      id: 3,
      routeName: 'W-11',
      start: 'Tower',
      end: 'Super Highway',
      timings: '5:30 AM - 11:00 PM',
      fare: 'Rs. 10-20',
      frequency: '10-15 mins'
    },
    {
      id: 4,
      routeName: 'C-5',
      start: 'Saddar',
      end: 'Gulshan-e-Iqbal',
      timings: '6:00 AM - 9:00 PM',
      fare: 'Rs. 12-18',
      frequency: '15-20 mins'
    },
    {
      id: 5,
      routeName: 'A-25',
      start: 'Defence',
      end: 'Korangi',
      timings: '6:30 AM - 10:30 PM',
      fare: 'Rs. 15-25',
      frequency: '12-18 mins'
    },
    {
      id: 6,
      routeName: 'D-7',
      start: 'North Nazimabad',
      end: 'Clifton',
      timings: '6:00 AM - 9:30 PM',
      fare: 'Rs. 20-30',
      frequency: '10-15 mins'
    }
  ];

  const filteredRoutes = busRoutes.filter(route =>
    route.routeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.start.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.end.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="routes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bus Routes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find detailed information about Karachi's public bus routes, timings, and fares
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search routes, start or end points..."
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Routes Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Route Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Start Point
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    End Point
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timings
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fare Range
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Frequency
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRoutes.map((route) => (
                  <tr key={route.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{route.routeName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{route.start}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{route.end}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{route.timings}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {route.fare}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {route.frequency}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredRoutes.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No routes found matching your search.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BusRoutes;