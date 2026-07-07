import { useState } from 'react';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { FiBell, FiPlus, FiArrowUp, FiArrowDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export const DashboardPage = () => {
  const [selectedDate, setSelectedDate] = useState(27);
  const [currentMonth, setCurrentMonth] = useState('Aprel 2026');

  const statCards = [
    { label: 'Bugungi bronlar', value: '48', change: '+12%', icon: '📅', color: 'purple' },
    { label: 'Oylik daromad', value: '3.2M', change: '+8%', icon: '💰', color: 'green' },
    { label: 'Yangi mijozlar', value: '156', change: '+23%', icon: '👥', color: 'blue' },
    { label: 'No-show', value: '3', change: '-5%', icon: '❌', color: 'orange' },
  ];

  const recentBookings = [
    {
      id: 1,
      client: 'Bobur Nazarov',
      phone: '+998 90 111 22 33',
      service: 'Soch olish (premium)',
      master: 'Aziz K.',
      time: '12:00',
      status: 'upcoming',
      price: 40000,
      avatar: 'BN',
    },
    {
      id: 2,
      client: 'Dilshod Aliyev',
      phone: '+998 91 444 55 66',
      service: 'Soqol olish',
      master: 'Jasur R.',
      time: '13:00',
      status: 'completed',
      price: 15000,
      avatar: 'DA',
    },
    {
      id: 3,
      client: 'Farhod Kamolov',
      phone: '+998 93 777 88 99',
      service: 'Soch + Soqol',
      master: 'Aziz K.',
      time: '14:30',
      status: 'upcoming',
      price: 35000,
      avatar: 'FK',
    },
    {
      id: 4,
      client: 'Sherzod Hasanov',
      phone: '+998 94 222 33 44',
      service: 'Soch bo\'yash',
      master: 'Sardor T.',
      time: '16:00',
      status: 'no-show',
      price: 80000,
      avatar: 'SH',
    },
  ];

  const todaySchedule = [
    { time: '12:00', client: 'Bobur N.', service: 'Soch olish', master: 'Aziz K.', duration: '45 min', status: 'upcoming' },
    { time: '13:00', client: 'Dilshod A.', service: 'Soqol olish', master: 'Jasur R.', duration: '20 min', status: 'completed' },
    { time: '14:30', client: 'Farhod K.', service: 'Soch + Soqol', master: 'Aziz K.', duration: '50 min', status: 'upcoming' },
    { time: '16:00', client: 'Sherzod H.', service: 'Soch bo\'yash', master: 'Sardor T.', duration: '90 min', status: 'warning' },
  ];

  const calendarDays = Array.from({ length: 35 }, (_, i) => {
    const day = i + 1;
    if (day > 30) return null;
    const hasBooking = [7, 9, 13, 15, 21, 25, 27, 28, 29].includes(day);
    return { day, hasBooking, isToday: day === 27 };
  }).filter(d => d !== null) as { day: number; hasBooking: boolean; isToday: boolean }[];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 text-white rounded-xl p-6 h-full">
              <div className="text-2xl font-bold mb-6">📊 Dashboard</div>
              <ul className="space-y-1">
                {[
                  { icon: '📊', label: 'Dashboard', active: true },
                  { icon: '📅', label: 'Bronlar', badge: '12' },
                  { icon: '👥', label: 'Ustalar' },
                  { icon: '⏰', label: 'Jadval' },
                  { icon: '📇', label: 'Mijozlar (CRM)' },
                  { icon: '📈', label: 'Statistika' },
                  { icon: '💵', label: 'Daromad' },
                  { icon: '⚙️', label: 'Sozlamalar' },
                ].map((item, i) => (
                  <li
                    key={i}
                    className={`px-4 py-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3 ${
                      item.active
                        ? 'bg-purple-600 text-white'
                        : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span className="flex-1 font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                        {item.badge}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Salom, Prestige! 👋
                </h1>
                <p className="text-gray-600">27 Aprel, 2026 • Dushanba</p>
              </div>
              <div className="flex gap-3">
                <button className="p-2 border-2 border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
                  <FiBell />
                </button>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2">
                  <FiPlus /> Yangi bron
                </button>
              </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              {statCards.map((stat, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4 ${
                    stat.color === 'purple' ? 'bg-purple-100' :
                    stat.color === 'green' ? 'bg-green-100' :
                    stat.color === 'blue' ? 'bg-blue-100' :
                    'bg-orange-100'
                  }`}>
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 mb-2">{stat.label}</div>
                  <div className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change.startsWith('+') ? <FiArrowUp className="inline mr-1" /> : <FiArrowDown className="inline mr-1" />}
                    {stat.change} o'sish
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Bookings Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
              <div className="border-b border-gray-200 p-6 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-900">So'nggi bronlar</h3>
                <button className="text-sm px-3 py-2 border-2 border-gray-300 rounded-lg hover:border-purple-500 transition-colors">
                  Barchasini ko'rish
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Mijoz</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Xizmat</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Usta</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Vaqt</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Holat</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Narx</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center text-white font-bold text-xs">
                              {booking.avatar}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">{booking.client}</div>
                              <div className="text-xs text-gray-600">{booking.phone}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-900 font-medium">{booking.service}</td>
                        <td className="px-6 py-4 text-gray-900">{booking.master}</td>
                        <td className="px-6 py-4 text-gray-900 font-semibold">{booking.time}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            booking.status === 'upcoming' ? 'bg-purple-100 text-purple-700' :
                            booking.status === 'completed' ? 'bg-green-100 text-green-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {booking.status === 'upcoming' ? 'Kutilmoqda' : booking.status === 'completed' ? 'Bajarilgan' : 'No-show'}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-gray-900">{booking.price.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Calendar & Schedule */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Calendar */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <FiChevronLeft />
                  </button>
                  <h4 className="font-bold text-gray-900">{currentMonth}</h4>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <FiChevronRight />
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-2 text-center text-xs">
                  {['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'].map(d => (
                    <div key={d} className="font-bold text-gray-600 uppercase py-2">{d}</div>
                  ))}
                  {calendarDays.map((d) => (
                    <button
                      key={d.day}
                      onClick={() => setSelectedDate(d.day)}
                      className={`py-2 rounded-lg transition-colors relative ${
                        d.isToday
                          ? 'bg-purple-600 text-white font-bold'
                          : selectedDate === d.day
                          ? 'bg-purple-100 text-purple-600 font-bold'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {d.day}
                      {d.hasBooking && !d.isToday && (
                        <div className="w-1 h-1 bg-cyan-500 rounded-full absolute bottom-1 left-1/2 -translate-x-1/2"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Today's Schedule */}
              <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm">
                <h4 className="font-bold text-gray-900 mb-4">Bugungi jadval</h4>
                <div className="space-y-3">
                  {todaySchedule.map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 p-3 rounded-lg border-l-4 transition-colors ${
                        item.status === 'completed'
                          ? 'bg-green-50 border-green-500'
                          : item.status === 'warning'
                          ? 'bg-yellow-50 border-yellow-500'
                          : 'bg-purple-50 border-purple-500'
                      }`}
                    >
                      <div className="font-bold min-w-fit">{item.time}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-gray-900 text-sm">{item.client} - {item.service}</div>
                        <div className="text-xs text-gray-600">{item.master} • {item.duration}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
