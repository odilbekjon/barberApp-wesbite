import './App.css';
import { Route, Routes } from 'react-router-dom';

// pages
import { Home } from './pages/home';
import Login from './pages/login';
import { CatalogPage } from './pages/catalog';
import { SalonDetailPage } from './pages/salonDetail';
import { BookingPage } from './pages/booking';
import { ProfilePage } from './pages/profile';
import { DashboardPage } from './pages/dashboard';
import { AdminPage } from './pages/admin';
import { NotFoundPage } from './pages/notFound';

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/salon/:id" element={<SalonDetailPage />} />
      <Route path="/booking/:salonId/:serviceId" element={<BookingPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
