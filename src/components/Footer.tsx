import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0B2343] text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* Hospital */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Makalu Everest Hospital
          </h2>

          <p className="text-gray-300 leading-7">
            Providing quality healthcare with experienced doctors,
            modern facilities and compassionate service for every
            patient.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/doctors">Doctors</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Services
          </h3>

          <ul className="space-y-3">
            <li>Emergency Care</li>
            <li>Cardiology</li>
            <li>Dental Care</li>
            <li>Neurology</li>
            <li>Orthopedic</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact Us
          </h3>

          <p>📍 Itahari, Sunsari</p>

          <p className="mt-3">
            📞 +977-9800000000
          </p>

          <p className="mt-3">
            ✉ info@makaluhospital.com
          </p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-600 py-5 text-center text-gray-300">
        © 2026 Makalu Everest Hospital. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;