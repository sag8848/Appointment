import React from "react";
import { CheckCircle } from "lucide-react";


const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-12 items-center">


          {/* Content */}
          <div>

            <p className="text-blue-600 font-semibold uppercase">
              About Our Hospital
            </p>

            <h2 className="text-4xl font-bold mt-4 text-gray-900">
              Makalu Everest Hospital
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              Makalu Everest Hospital is committed to providing quality
              healthcare services with experienced doctors, modern equipment,
              and compassionate care. Our goal is to improve every patient's
              health through trusted medical services.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600" />
                <p>Experienced & Qualified Doctors</p>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600" />
                <p>24/7 Emergency Services</p>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600" />
                <p>Advanced Medical Equipment</p>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600" />
                <p>Affordable Healthcare Services</p>
              </div>

            </div>

            <button className="mt-10 bg-blue-700 text-white px-8 py-4 rounded-full hover:bg-blue-800 duration-300">
              Learn More
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;