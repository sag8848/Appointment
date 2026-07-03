import { Link } from "react-router-dom";


const Header = () => {
  return (
    <>
      {/* Top Bar */}
      <div className="bg-blue-900 text-white text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">
          <p>📍 Itahari, Sunsari, Nepal</p>

          <div className="flex gap-6">
            <p>✉ info@makaluhospital.com</p>
            <p>☎ +977-9800000000</p>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

          {/* Logo */}
          <Link to="/">
            <div>
              <h1 className="text-3xl font-bold text-blue-700">
                Makalu Everest
              </h1>

              <p className="text-gray-500 text-sm">
                Hospital
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex gap-10 font-medium">

              <li>
                <Link
                  to="/"
                  className="hover:text-blue-700 duration-300"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-blue-700 duration-300"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-blue-700 duration-300"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/doctors"
                  className="hover:text-blue-700 duration-300"
                >
                  Doctors
                </Link>
              </li>

              <li>
                <Link
                  to="/blog"
                  className="hover:text-blue-700 duration-300"
                >
                  Blog
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-blue-700 duration-300"
                >
                  Contact
                </Link>
              </li>

            </ul>
          </nav>

          


        </div>
      </header>
    </>
  );
};

export default Header;