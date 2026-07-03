import React from "react";
import {ShieldCheck, Stethoscope, HeartPulse, Clock3,} from "lucide-react";

const WhyChooseUs = () => {
  const data = [
    {
      icon: <ShieldCheck size={35} />,
      title: "Trusted Treatment",
      desc: "We provide safe and quality healthcare with experienced medical professionals.",
    },
    {
      icon: <Stethoscope size={35} />,
      title: "Expert Doctors",
      desc: "Our specialists are highly qualified and dedicated to patient care.",
    },
    {
      icon: <HeartPulse size={35} />,
      title: "Modern Equipment",
      desc: "Advanced medical technology ensures accurate diagnosis and treatment.",
    },
    {
      icon: <Clock3 size={35} />,
      title: "24/7 Emergency",
      desc: "Emergency services available every day for immediate medical care.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold uppercase">
            Why Choose Us
          </p>

          <h2 className="text-4xl font-bold mt-3">
            We Always Put Your Health First
          </h2>

          <p className="text-gray-500 mt-5 max-w-3xl mx-auto">
            Our mission is to provide high-quality healthcare services
            with compassion, innovation and excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {data.map((item, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-2xl p-8 shadow hover:shadow-xl transition duration-300 text-center"
            >
              <div className="text-blue-700 flex justify-center mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;