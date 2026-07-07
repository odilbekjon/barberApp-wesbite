import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { bookings } from '../constants/bookings';
import { FiCalendar, FiBell, FiHeart, FiStar, FiSettings, FiLogOut } from 'react-icons/fi';

export const ProfilePage = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
  const [activeMenu, setActiveMenu] = useState<'bookings' | 'notifications'>('bookings');

  let filteredBookings = bookings;
  if (activeFilter === 'upcoming') {
    filteredBookings = bookings.filter(b => b.status === 'upcoming');
  } else if (activeFilter === 'completed') {
    filteredBookings = bookings.filter(b => b.status === 'completed');
  } else if (activeFilter === 'cancelled') {
    filteredBookings = bookings.filter(b => b.status === 'cancelled' || b.status === 'no-show');
  }

  const notifications = [
    {
      id: 1,
      title: 'Bron tasdiqlandi!',
      message: 'Prestige Barbershop, 29 Aprel, 12:00',
      type: 'booking',
      unread: true,
      time: '5 min oldin',
    },
    {
      id: 2,
      title: 'Depozit to\'landi',
      message: '5,000 so\'m muvaffaqiyatli yechildi',
      type: 'payment',
      unread: true,
      time: '6 min oldin',
    },
    {
      id: 3,
      title: 'Eslatma: Ertangi bron',
      message: 'Beauty Lab Studio, 20 Aprel, 15:00 da bron bor',
      type: 'reminder',
      unread: false,
      time: '1 kun oldin',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-purple-100 text-purple-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      case 'no-show':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'Kelayotgan';
      case 'completed':
        return 'Bajarilgan';
      case 'cancelled':
        return 'Bekor qilingan';
      case 'no-show':
        return 'No-show';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm text-center sticky top-24">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4">
                OK
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Odil Karimov</h3>
              <p className="text-gray-600 text-sm mb-6">+998 90 987 65 43</p>

              <ul className="space-y-2">
                <li
                  onClick={() => setActiveMenu('bookings')}
                  className={`p-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3 ${
                    activeMenu === 'bookings'
                      ? 'bg-purple-100 text-purple-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <FiCalendar size={18} /> Bronlarim
                </li>
                <li
                  onClick={() => setActiveMenu('notifications')}
                  className={`p-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3 ${
                    activeMenu === 'notifications'
                      ? 'bg-purple-100 text-purple-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <FiBell size={18} /> Bildirishnomalar
                </li>
                <li className="p-3 rounded-lg cursor-pointer text-gray-700 hover:bg-gray-100 flex items-center gap-3">
                  <FiHeart size={18} /> Sevimlilar
                </li>
                <li className="p-3 rounded-lg cursor-pointer text-gray-700 hover:bg-gray-100 flex items-center gap-3">
                  <FiStar size={18} /> Sharhlarim
                </li>
                <li className="p-3 rounded-lg cursor-pointer text-gray-700 hover:bg-gray-100 flex items-center gap-3">
                  <FiSettings size={18} /> Sozlamalar
                </li>
                <li className="p-3 rounded-lg cursor-pointer text-red-600 hover:bg-red-50 flex items-center gap-3 font-semibold">
                  <FiLogOut size={18} /> Chiqish
                </li>
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {activeMenu === 'bookings' && (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Mening bronlarim</h2>

                <div className="flex gap-2 mb-6 flex-wrap">
                  {(['all', 'upcoming', 'completed', 'cancelled'] as const).map(filter => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                        activeFilter === filter
                          ? 'bg-purple-600 text-white'
                          : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-purple-500'
                      }`}
                    >
                      {filter === 'all' && 'Barchasi'}
                      {filter === 'upcoming' && 'Kelayotgan'}
                      {filter === 'completed' && 'Bajarilgan'}
                      {filter === 'cancelled' && 'Bekor qilingan'}
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  {filteredBookings.map(booking => (
                    <div
                      key={booking.id}
                      className="bg-white rounded-xl p-6 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
                    >
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl flex-shrink-0 ${
                          booking.status === 'upcoming'
                            ? 'bg-purple-100 text-purple-600'
                            : booking.status === 'completed'
                            ? 'bg-green-100 text-green-600'
                            : booking.status === 'cancelled'
                            ? 'bg-red-100 text-red-600'
                            : 'bg-yellow-100 text-yellow-600'
                        }`}
                      >
                        {booking.status === 'upcoming' && '📅'}
                        {booking.status === 'completed' && '✓'}
                        {booking.status === 'cancelled' && '✕'}
                        {booking.status === 'no-show' && '⚠️'}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-900 text-lg">{booking.salonName}</h4>
                        <p className="text-sm text-gray-600">
                          {booking.serviceName} • {booking.masterName}
                        </p>
                        <p className="text-sm text-gray-600">
                          {booking.date} • {booking.time} • {booking.duration}
                        </p>
                      </div>

                      <span className={`px-4 py-2 rounded-full font-semibold text-sm flex-shrink-0 ${getStatusColor(booking.status)}`}>
                        {getStatusText(booking.status)}
                      </span>

                      {booking.status === 'upcoming' && (
                        <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-red-500 hover:text-red-600 transition-colors flex-shrink-0">
                          Bekor qilish
                        </button>
                      )}

                      {booking.status === 'completed' && (
                        <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-purple-500 hover:text-purple-600 transition-colors flex-shrink-0">
                          Sharh yozish
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeMenu === 'notifications' && (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">So'nggi bildirishnomalar</h2>

                <div className="space-y-3">
                  {notifications.map(notif => (
                    <div
                      key={notif.id}
                      className={`bg-white rounded-xl p-4 shadow-sm flex items-start gap-4 ${
                        notif.unread ? 'border-l-4 border-purple-600' : ''
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${
                          notif.type === 'booking'
                            ? 'bg-purple-100 text-purple-600'
                            : notif.type === 'payment'
                            ? 'bg-green-100 text-green-600'
                            : 'bg-yellow-100 text-yellow-600'
                        }`}
                      >
                        {notif.type === 'booking' && '📅'}
                        {notif.type === 'payment' && '💳'}
                        {notif.type === 'reminder' && '🔔'}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900">{notif.title}</h4>
                        <p className="text-sm text-gray-600">{notif.message}</p>
                      </div>

                      <span className="text-xs text-gray-500 flex-shrink-0 whitespace-nowrap ml-4">
                        {notif.time}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
