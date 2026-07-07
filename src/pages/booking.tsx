import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { salons } from '../constants/barbers';
import { FiArrowLeft, FiCreditCard, FiLock } from 'react-icons/fi';

export const BookingPage = () => {
  const { salonId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(3);
  const [selectedTime, setSelectedTime] = useState('12:00');
  const [selectedDate, setSelectedDate] = useState('29');

  const salon = salons.find(s => s.id === parseInt(salonId || '1'));

  const service = {
    id: 1,
    name: 'Soch olish (premium)',
    duration: '45 min',
    price: 40000,
  };

  const master = {
    name: 'Aziz Karimov',
    specialty: 'Senior barber',
  };

  const timeSlots = [
    '09:00', '09:45', '10:30', '11:15', '12:00', '12:45',
    '13:30', '14:15', '15:00', '15:45', '16:30', '17:15',
  ];

  const unavailableTimes = ['09:00', '09:45', '14:15'];

  const dates = [
    { day: 'Dush', date: '28', month: 'Apr' },
    { day: 'Sesh', date: '29', month: 'Apr', selected: true },
    { day: 'Chor', date: '30', month: 'Apr' },
    { day: 'Pay', date: '1', month: 'May' },
    { day: 'Jum', date: '2', month: 'May' },
    { day: 'Shan', date: '3', month: 'May' },
  ];

  if (!salon) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">Salon topilmadi</p>
        </div>
        <Footer />
      </div>
    );
  }

  const deposit = 5000;
  const total = service.price;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Bron qilish</h2>
        <p className="text-gray-600 mb-8">{salon.name} — Xizmat va vaqtni tanlang</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Section - Steps */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              {/* Step Indicator */}
              <div className="flex items-center gap-2 mb-8">
                <div className="w-9 h-9 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">
                  ✓
                </div>
                <div className="flex-1 h-1 bg-green-500"></div>
                <div className="w-9 h-9 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">
                  ✓
                </div>
                <div className="flex-1 h-1 bg-green-500"></div>
                <div className="w-9 h-9 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div className="flex-1 h-1 bg-gray-300"></div>
                <div className="w-9 h-9 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-bold text-sm">
                  4
                </div>
              </div>

              <div className="mb-8">
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Qadam 3 / 4</p>
                <h3 className="text-2xl font-bold text-gray-900">Vaqtni tanlang</h3>
              </div>

              {/* Service & Master Summary */}
              <div className="flex gap-4 mb-8">
                <div className="flex-1 bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                  <p className="text-xs font-bold text-gray-600 uppercase">XIZMAT</p>
                  <p className="font-bold text-gray-900 mb-1">{service.name}</p>
                  <p className="text-sm text-gray-600">{service.duration} • {service.price.toLocaleString()} so'm</p>
                </div>
                <div className="flex-1 bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded">
                  <p className="text-xs font-bold text-gray-600 uppercase">USTA</p>
                  <p className="font-bold text-gray-900 mb-1">{master.name}</p>
                  <p className="text-sm text-gray-600">{master.specialty}</p>
                </div>
              </div>

              {/* Date Selection */}
              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-4">Sanani tanlang</h4>
                <div className="overflow-x-auto pb-2">
                  <div className="flex gap-2 min-w-min">
                    {dates.map((d) => (
                      <button
                        key={d.date}
                        onClick={() => setSelectedDate(d.date)}
                        className={`px-4 py-3 rounded-lg font-semibold text-center min-w-max transition-colors ${
                          selectedDate === d.date
                            ? 'bg-purple-600 text-white border-purple-600'
                            : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-purple-500'
                        }`}
                      >
                        <div className="text-xs">{d.day}</div>
                        <div className="text-xl font-bold">{d.date}</div>
                        <div className="text-xs">{d.month}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Time Selection */}
              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-4">Vaqtni tanlang</h4>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => !unavailableTimes.includes(time) && setSelectedTime(time)}
                      disabled={unavailableTimes.includes(time)}
                      className={`py-2 rounded-lg font-semibold transition-colors text-sm ${
                        unavailableTimes.includes(time)
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed line-through'
                          : selectedTime === time
                          ? 'bg-purple-600 text-white'
                          : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-purple-500'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between pt-6 border-t border-gray-200">
                <button
                  onClick={() => navigate(`/salon/${salon.id}`)}
                  className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:border-purple-500 hover:text-purple-600 transition-colors flex items-center gap-2"
                >
                  <FiArrowLeft /> Orqaga
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                  <FiCreditCard /> Depozit to'lash
                </button>
              </div>
            </div>
          </div>

          {/* Right Section - Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200 flex items-center gap-2">
                📋 Buyurtma
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Salon</span>
                  <span className="font-semibold text-gray-900">{salon.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Xizmat</span>
                  <span className="font-semibold text-gray-900">{service.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Usta</span>
                  <span className="font-semibold text-gray-900">{master.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sana</span>
                  <span className="font-semibold text-gray-900">29 Aprel, 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Vaqt</span>
                  <span className="font-semibold text-gray-900">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Davomiyligi</span>
                  <span className="font-semibold text-gray-900">{service.duration}</span>
                </div>
              </div>

              <div className="border-t-2 border-gray-200 pt-4 mb-4 flex justify-between items-center">
                <span className="font-bold text-gray-900">Jami narx</span>
                <span className="text-2xl font-bold text-purple-600">{total.toLocaleString()} so'm</span>
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded mb-4">
                <p className="text-sm font-semibold text-green-700 flex items-center gap-2">
                  <FiLock /> Depozit: {deposit.toLocaleString()} so'm (hozir to'lanadi)
                </p>
              </div>

              <p className="text-xs text-gray-600 text-center">
                <FiLock className="inline mr-1" /> Kelmagan taqdirda depozit qaytarilmaydi
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
