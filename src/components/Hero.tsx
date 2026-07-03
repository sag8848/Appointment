import React from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Phone,
  HeartPulse,
  Ambulance,
  Stethoscope,
} from "lucide-react";


const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>

            <span className="text-blue-700 font-semibold uppercase tracking-widest">
              Welcome to Makalu Everest Hospital
            </span>

            <h1 className="mt-5 text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Caring For Your
              <span className="text-blue-700"> Healthy Life</span>
            </h1>

            <p className="mt-6 text-gray-600 text-lg leading-8">
              We provide trusted healthcare services with experienced doctors,
              modern technology and compassionate care for every patient.
              Your health is always our highest priority.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <Link
                to="/appointment"
                className="bg-blue-700 hover:bg-blue-800 text-white px-7 py-4 rounded-full flex items-center gap-2 transition"
              >
                <Calendar size={20} />
                Book Appointment
              </Link>

              <Link
                to="/contact"
                className="border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-7 py-4 rounded-full flex items-center gap-2 transition"
              >
                <Phone size={20} />
                Contact Us
              </Link>

            </div>

          </div>

          {/* Right Image */}
          <div className="relative flex justify-center">

            <div className="absolute w-80 h-80 bg-cyan-200 rounded-full blur-3xl opacity-30"></div>

          

          </div>

        </div>

        {/* Bottom Cards */}

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition">

            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-5">
              <HeartPulse className="text-blue-700" size={30} />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Quality Healthcare
            </h3>

            <p className="text-gray-600 leading-7">
              Expert doctors and advanced medical technology to provide
              exceptional patient care.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition">

            <div className="w-16 h-16 rounded-full bg-cyan-100 flex items-center justify-center mb-5">
              <Ambulance className="text-cyan-700" size={30} />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Emergency Service
            </h3>

            <p className="text-gray-600 leading-7">
              24/7 emergency care with rapid response and highly trained
              medical professionals.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition">

            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
              <Stethoscope className="text-green-700" size={30} />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Expert Doctors
            </h3>

            <p className="text-gray-600 leading-7">
              Highly experienced specialists dedicated to delivering the best
              healthcare services.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;