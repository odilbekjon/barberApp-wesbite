import { useState } from 'react';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { FiChevronLeft, FiChevronRight, FiCheck, FiX, FiEye } from 'react-icons/fi';

export const AdminPage = () => {
  const [paymentFilter, setPaymentFilter] = useState<'all' | 'click' | 'payme'>('all');

  const statCards = [
    { label: 'Jami salonlar', value: '524', change: '+15 ta yangi', icon: '🏪', color: 'purple' },
    { label: 'Jami foydalanuvchilar', value: '12,840', change: '+340 ta yangi', icon: '👥', color: 'green' },
    { label: 'Jami bronlar', value: '52,300', change: '+18% o\'sish', icon: '📅', color: 'blue' },
    { label: 'Jami to\'lovlar', value: '85M', change: '+22% o\'sish', icon: '💰', color: 'orange' },
  ];

  const users = [
    {
      id: 1,
      name: 'Odil Karimov',
      phone: '+998 90 987 65 43',
      role: 'Mijoz',
      status: 'active',
      avatar: 'OK',
    },
    {
      id: 2,
      name: 'Prestige Salon',
      phone: 'prestige@mail.uz',
      role: 'Salon egasi',
      status: 'active',
      avatar: 'PS',
    },
    {
      id: 3,
      name: 'Nodira Ahmedova',
      phone: '+998 97 111 22 33',
      role: 'Mijoz',
      status: 'new',
      avatar: 'NA',
    },
  ];

  const moderation = [
    {
      id: 1,
      name: 'New Style Salon',
      type: 'Yangi ro\'yxatdan o\'tish',
    },
    {
      id: 2,
      name: 'Beauty Queen',
      type: 'Sharh moderatsiyasi',
    },
    {
      id: 3,
      name: 'Royal Barbershop',
      type: 'Shikoyat',
    },
  ];

  const payments = [
    {
      id: '#TXN-8842',
      user: 'Odil Karimov',
      amount: '5,000',
      type: 'Depozit',
      system: 'Click',
      status: 'paid',
    },
    {
      id: '#TXN-8841',
      user: 'Bobur Nazarov',
      amount: '5,000',
      type: 'Depozit',
      system: 'Payme',
      status: 'paid',
    },
    {
      id: '#TXN-8840',
      user: 'Sherzod Hasanov',
      amount: '5,000',
      type: 'Depozit (no-show)',
      system: 'Click',
      status: 'refunded',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 text-white rounded-xl p-6 h-full">
              <div className="text-2xl font-bold mb-6">🛡️ Admin Panel</div>
              <ul className="space-y-1">
                {[
                  { icon: '📊', label: 'Umumiy', active: true },
                  { icon: '🏪', label: 'Salonlar', badge: '524' },
                  { icon: '👥', label: 'Foydalanuvchilar' },
                  { icon: '💳', label: 'To\'lovlar' },
                  { icon: '⛔', label: 'Moderatsiya', badge: '8' },
                  { icon: '📈', label: 'Statistika' },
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
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-1">Admin Panel</h1>
              <p className="text-gray-600">Super Admin • 27 Aprel, 2026</p>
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
                  <div className="text-sm text-gray-600">{stat.label}</div>
                  <div className="text-sm font-semibold text-green-600 mt-2">{stat.change}</div>
                </div>
              ))}
            </div>

            {/* Admin Tables Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Users Table */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="border-b border-gray-200 p-6 flex justify-between items-center">
                  <h3 className="font-bold text-gray-900">So'nggi foydalanuvchilar</h3>
                  <button className="text-sm px-3 py-2 border-2 border-gray-300 rounded-lg hover:border-purple-500 transition-colors">
                    Barchasini ko'rish
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Foydalanuvchi</th>
                        <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Ro'l</th>
                        <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Holat</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center text-white font-bold text-xs">
                                {user.avatar}
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{user.name}</div>
                                <div className="text-xs text-gray-600">{user.phone}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-900">{user.role}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              user.status === 'active'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                              {user.status === 'active' ? 'Faol' : 'Yangi'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Moderation Table */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="border-b border-gray-200 p-6 flex justify-between items-center">
                  <h3 className="font-bold text-gray-900">Moderatsiya</h3>
                  <span className="text-xs px-3 py-1 bg-red-100 text-red-700 rounded-full font-bold">
                    8 ta kutilmoqda
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Salon</th>
                        <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Tur</th>
                        <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Amal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {moderation.map((item) => (
                        <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-semibold text-gray-900">{item.name}</td>
                          <td className="px-6 py-4 text-gray-700">{item.type}</td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              {item.type !== 'Shikoyat' ? (
                                <>
                                  <button className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors">
                                    <FiCheck size={18} />
                                  </button>
                                  <button className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                                    <FiX size={18} />
                                  </button>
                                </>
                              ) : (
                                <button className="px-3 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors font-semibold text-sm flex items-center gap-2">
                                  <FiEye size={16} /> Ko'rish
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Payment Monitoring */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="border-b border-gray-200 p-6 flex justify-between items-center flex-wrap gap-4">
                <h3 className="font-bold text-gray-900">To'lov monitoringi</h3>
                <div className="flex gap-2">
                  {(['click', 'payme', 'all'] as const).map(filter => (
                    <button
                      key={filter}
                      onClick={() => setPaymentFilter(filter)}
                      className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        paymentFilter === filter
                          ? 'bg-purple-600 text-white'
                          : 'border-2 border-gray-300 text-gray-700 hover:border-purple-500'
                      }`}
                    >
                      {filter === 'click' ? 'Click' : filter === 'payme' ? 'Payme' : 'Barchasi'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">ID</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Foydalanuvchi</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Summa</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Tur</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">To'lov tizimi</th>
                      <th className="text-left px-6 py-3 font-bold text-xs text-gray-600 uppercase tracking-wider">Holat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment) => (
                      <tr key={payment.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-mono text-sm text-gray-900">{payment.id}</td>
                        <td className="px-6 py-4 text-gray-900">{payment.user}</td>
                        <td className="px-6 py-4 font-bold text-gray-900">{payment.amount}</td>
                        <td className="px-6 py-4 text-gray-700">{payment.type}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            payment.system === 'Click'
                              ? 'bg-purple-100 text-purple-600'
                              : 'bg-cyan-100 text-cyan-600'
                          }`}>
                            {payment.system}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            payment.status === 'paid'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {payment.status === 'paid' ? 'To\'langan' : 'Yechilgan'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
