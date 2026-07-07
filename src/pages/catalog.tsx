import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { salons } from '../constants/barbers';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { FiSearch, FiSliders } from 'react-icons/fi';

export const CatalogPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const districts = ['all', 'Chilonzor', 'Yakkasaroy', 'Mirzo Ulug\'bek', 'Shayxontohur', 'Yunusobod', 'Sergeli'];

  let filteredSalons = salons.filter(salon => {
    const matchesSearch = salon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      salon.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistrict = selectedDistrict === 'all' || salon.address.includes(selectedDistrict);
    return matchesSearch && matchesDistrict;
  });

  // Sort
  if (sortBy === 'rating') {
    filteredSalons = [...filteredSalons].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'price-low') {
    filteredSalons = [...filteredSalons].sort((a, b) => {
      const priceA = parseInt(String(a.services[0]?.match(/\d+/)?.[0] ?? '0'), 10);
      const priceB = parseInt(String(b.services[0]?.match(/\d+/)?.[0] ?? '0'), 10);
      return priceA - priceB;
    });
  } else if (sortBy === 'price-high') {
    filteredSalons = [...filteredSalons].sort((a, b) => {
      const priceA = parseInt(String(a.services[0]?.match(/\d+/)?.[0] ?? '0'), 10);
      const priceB = parseInt(String(b.services[0]?.match(/\d+/)?.[0] ?? '0'), 10);
      return priceB - priceA;
    });
  } else if (sortBy === 'newest') {
    filteredSalons = [...filteredSalons].reverse();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 flex-wrap items-center">
          <div className="flex-1 min-w-[250px] relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Salon qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>

          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
          >
            <option value="all">Barcha tumanlar</option>
            {districts.map(district => (
              <option key={district} value={district}>{district === 'all' ? 'Barcha tumanlar' : district}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
          >
            <option value="rating">Reyting bo'yicha</option>
            <option value="price-low">Narx: past → yuqori</option>
            <option value="price-high">Narx: yuqori → past</option>
            <option value="newest">Eng yangi</option>
          </select>

          <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-purple-500 transition-colors flex items-center gap-2 text-gray-700 hover:text-purple-500">
            <FiSliders /> Filtr
          </button>
        </div>

        <p className="text-gray-600 text-sm mb-6">
          <strong>{filteredSalons.length}</strong> ta salon topildi
        </p>

        {/* Salon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSalons.map(salon => (
            <div
              key={salon.id}
              onClick={() => navigate(`/salon/${salon.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:translate-y-[-4px] transition-all cursor-pointer"
            >
              {/* Image */}
              <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center relative text-6xl">
                {salon.logo}
                {salon.isAvailable && (
                  <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {salon.category === 'sartaroshxona' ? 'SARTAROSH' : 'SALON'}
                  </span>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="absolute top-3 right-3 bg-white rounded-full w-9 h-9 flex items-center justify-center text-red-500 hover:bg-gray-100 transition-colors"
                >
                  ♡
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{salon.name}</h3>
                <p className="text-sm text-gray-600 mb-3">📍 {salon.address}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400">⭐ {salon.rating}</span>
                    <span className="text-gray-500 text-sm">({salon.reviewCount})</span>
                  </div>
                  <span className="text-purple-600 font-bold text-sm">{salon.nextSlot || 'Band'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSalons.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Hech qanday salon topilmadi</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};
