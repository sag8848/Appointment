import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-3xl font-bold text-blue-800">
          Makalu Everest Hospital
        </h1>

        <ul className="hidden lg:flex gap-10 text-lg font-semibold text-cyan-600">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/departments">Departments</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
          <li><Link to="/blog">Blog</Link></li>
        </ul>

        

      </div>
    </nav>
  );
};

export default Navbar;