import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Aboutus from '../pages/AboutUs';
import Department from '../pages/Department';
import Services from '../pages/Services';
import Contact from '../pages/Contact';
import Blog from '../pages/Blog';
import AppointmentDoctors from '../components/AppointmentDoctors';
import PageNotFound from '../pages/PageNotFound';
import AppointmentForm from '../components/AppointmentForm';
import { Routes, Route } from 'react-router-dom';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<Aboutus />} />
        <Route path="departments" element={<Department />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="blog" element={<Blog />} />
        <Route path="appointment" element={<AppointmentDoctors />} />
        <Route path="appointment/:id" element={<AppointmentForm />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes