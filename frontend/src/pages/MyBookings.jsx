import {
    FaHotel,
    FaCalendarAlt,
    FaUser,
    FaMapMarkerAlt,
    FaPhone,
  } from 'react-icons/fa';
  
  const MyBookings = () => {
    const bookings = [
      {
        id: 'BK123456',
        hotel: 'Northern Capital Hotel',
        room: 'Executive Suite',
        checkIn: '2023-11-15',
        checkOut: '2023-11-20',
        guests: 2,
        status: 'Confirmed',
        total: 1295.0,
        image: '/src/assets/images/executive1.jpeg',
      },
      {
        id: 'BK123457',
        hotel: 'Northern Capital Hotel',
        room: 'Standard Room',
        checkIn: '2023-12-01',
        checkOut: '2023-12-05',
        guests: 1,
        status: 'Pending',
        total: 595.0,
        image: '/src/assets/images/standard1.jpeg',
      },
    ];
  
    const formatDate = (dateString) => {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    };
  
    return (
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <div className="relative h-72 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400">
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                My Bookings
              </h1>
              <p className="text-lg text-gray-200 max-w-2xl mx-auto">
                View and manage your upcoming and past reservations
              </p>
            </div>
          </div>
        </div>
  
        {/* Bookings Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {bookings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                >
                  {/* Image */}
                  <div className="h-56 w-full overflow-hidden">
                    <img
                      src={booking.image}
                      alt={booking.room}
                      className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                  </div>
  
                  {/* Content */}
                  <div className="p-6 flex flex-col h-full">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-gray-900">
                        {booking.room}
                      </h3>
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          booking.status === 'Confirmed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
  
                    <p className="text-gray-600 mb-4 flex items-center">
                      <FaHotel className="mr-2 text-blue-600" />
                      {booking.hotel}
                    </p>
  
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
                      <p className="flex items-center">
                        <FaCalendarAlt className="mr-2 text-blue-600" />
                        {formatDate(booking.checkIn)}
                      </p>
                      <p className="flex items-center">
                        <FaCalendarAlt className="mr-2 text-blue-600" />
                        {formatDate(booking.checkOut)}
                      </p>
                      <p className="flex items-center">
                        <FaUser className="mr-2 text-blue-600" />
                        {booking.guests}{' '}
                        {booking.guests === 1 ? 'Guest' : 'Guests'}
                      </p>
                      <p className="font-semibold text-gray-900">
                        Total: ${booking.total.toFixed(2)}
                      </p>
                    </div>
  
                    {/* Actions */}
                    <div className="mt-6 flex justify-end space-x-3">
                      <button className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition">
                        Modify
                      </button>
                      <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md shadow hover:bg-blue-700 transition">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <FaHotel className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-lg font-medium text-gray-900">
                No bookings found
              </h3>
              <p className="mt-2 text-gray-500">
                You don’t have any upcoming or past bookings.
              </p>
              <div className="mt-6">
                <a
                  href="/rooms"
                  className="inline-flex items-center px-6 py-3 text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 shadow transition"
                >
                  <FaHotel className="mr-2" />
                  Book a Room
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
  
  export default MyBookings;
  