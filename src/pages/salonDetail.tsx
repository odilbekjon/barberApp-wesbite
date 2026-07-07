import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { salons } from '../constants/barbers';
import { masters } from '../constants/masters';
import { reviews } from '../constants/reviews';
import { FiMapPin, FiPhone, FiClock, FiStar } from 'react-icons/fi';

export const SalonDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'services' | 'masters' | 'gallery' | 'reviews' | 'about'>('services');

  const salon = salons.find(s => s.id === parseInt(id || '1'));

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

  const salonServices = [
    { id: 1, name: 'Soch olish (klassik)', duration: '30 min', price: 25000, desc: 'Klassik erkaklar soch turmagi' },
    { id: 2, name: 'Soch olish (premium)', duration: '45 min', price: 40000, desc: 'Premium uslubda soch turmagi + yuvish' },
    { id: 3, name: 'Soqol olish', duration: '20 min', price: 15000, desc: 'Klassik soqol olish va shakl berish' },
    { id: 4, name: 'Soch + Soqol (Combo)', duration: '50 min', price: 35000, desc: 'Soch olish va soqol olish birgalikda' },
    { id: 5, name: 'Bola soch olish', duration: '25 min', price: 20000, desc: '12 yoshgacha bolalar uchun' },
    { id: 6, name: 'Soch bo\'yash', duration: '90 min', price: 80000, desc: 'Professional soch bo\'yash xizmati' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-6xl mb-4">{salon.logo}</div>
          <h1 className="text-4xl font-bold mb-4">{salon.name}</h1>
          <div className="flex justify-center gap-6 text-sm flex-wrap">
            <span className="flex items-center gap-2"><FiMapPin /> {salon.address}</span>
            <span className="flex items-center gap-2"><FiStar className="text-yellow-300" /> {salon.rating} ({salon.reviewCount} sharh)</span>
            <span className="flex items-center gap-2"><FiClock /> {salon.hours}</span>
            <span className="flex items-center gap-2"><FiPhone /> {salon.phone}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 flex justify-center gap-2 flex-wrap">
          {(['services', 'masters', 'gallery', 'reviews', 'about'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === tab
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              {tab === 'services' && 'Xizmatlar'}
              {tab === 'masters' && 'Ustalar'}
              {tab === 'gallery' && 'Galereya'}
              {tab === 'reviews' && 'Sharhlar'}
              {tab === 'about' && 'Haqida'}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Services */}
        {activeTab === 'services' && (
          <div className="max-w-2xl mx-auto">
            <div className="space-y-3">
              {salonServices.map(service => (
                <div key={service.id} className="bg-white rounded-xl p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                  <div>
                    <h4 className="font-bold text-gray-900">{service.name}</h4>
                    <p className="text-sm text-gray-600">{service.desc}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">⏱️ {service.duration}</span>
                    <span className="text-lg font-bold text-purple-600">{service.price.toLocaleString()}</span>
                    <button
                      onClick={() => navigate(`/booking/${salon.id}/${service.id}`)}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors text-sm"
                    >
                      Tanlash
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Masters */}
        {activeTab === 'masters' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {masters.slice(0, 3).map(master => (
              <div key={master.id} className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                  {master.avatar}
                </div>
                <h4 className="font-bold text-lg text-gray-900 mb-1">{master.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{master.specialty} • {master.experience} yil tajriba</p>
                <div className="flex justify-center gap-1 mb-4 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} size={16} className={i < Math.floor(master.rating) ? 'fill-current' : ''} />
                  ))}
                  <span className="text-gray-600 text-sm ml-2">({master.reviewCount})</span>
                </div>
                <button
                  onClick={() => navigate(`/booking/${salon.id}/1`)}
                  className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors text-sm"
                >
                  Bron qilish
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Gallery */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`h-48 rounded-lg ${[
                  'bg-gradient-to-br from-purple-400 to-purple-600',
                  'bg-gradient-to-br from-pink-400 to-red-500',
                  'bg-gradient-to-br from-cyan-400 to-cyan-600',
                  'bg-gradient-to-br from-emerald-400 to-cyan-500',
                  'bg-gradient-to-br from-orange-400 to-yellow-400',
                  'bg-gradient-to-br from-purple-300 to-pink-300',
                ][i]} flex items-center justify-center text-4xl text-white opacity-50`}
              >
                🖼️
              </div>
            ))}
          </div>
        )}

        {/* Reviews */}
        {activeTab === 'reviews' && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div className="text-5xl font-bold text-purple-600 mb-2">{salon.rating}</div>
              <div className="flex justify-center gap-1 mb-2 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} size={24} className="fill-current" />
                ))}
              </div>
              <p className="text-gray-600">{salon.reviewCount} ta sharhga asoslangan</p>
            </div>

            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review.id} className="bg-white rounded-xl p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center text-white font-bold text-sm">
                      {review.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{review.author}</p>
                      <p className="text-xs text-gray-600">{review.date}</p>
                    </div>
                    <div className="flex gap-1 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} size={14} className={i < review.rating ? 'fill-current' : ''} />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* About */}
        {activeTab === 'about' && (
          <div className="bg-white rounded-xl p-8 max-w-2xl mx-auto shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{salon.name} haqida</h3>
            <p className="text-gray-700 leading-relaxed mb-6">{salon.description}</p>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-bold text-gray-600 uppercase mb-2">ISH VAQTI</h4>
                <p className="text-gray-900 mb-1">Dush - Shan: {salon.hours}</p>
                <p className="text-gray-900">Yakshanba: 10:00 - 18:00</p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-600 uppercase mb-2">MANZIL</h4>
                <p className="text-gray-900">{salon.address}</p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-600 uppercase mb-2">ALOQA</h4>
                <p className="text-gray-900 mb-1">{salon.phone}</p>
                <p className="text-gray-900">info@salon.uz</p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-600 uppercase mb-2">IJTIMOIY</h4>
                <p className="text-gray-900 mb-1">📱 {salon.telegram}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};
