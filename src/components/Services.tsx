import {
  HeartPulse,
  Stethoscope,
  Brain,
  Baby,
  Ambulance,
  Activity,
} from "lucide-react";

const services = [
  {
    title: "Cardiology",
    icon: <HeartPulse size={40} />,
    desc: "Heart care with experienced cardiologists.",
  },
  {
    title: "General Medicine",
    icon: <Stethoscope size={40} />,
    desc: "Complete medical checkup and treatment.",
  },
  {
    title: "Neurology",
    icon: <Brain size={40} />,
    desc: "Advanced brain and nerve treatment.",
  },
  {
    title: "Pediatrics",
    icon: <Baby size={40} />,
    desc: "Healthcare services for children.",
  },
  {
    title: "Emergency",
    icon: <Ambulance size={40} />,
    desc: "24/7 emergency medical services.",
  },
  {
    title: "Laboratory",
    icon: <Activity size={40} />,
    desc: "Modern diagnostic laboratory facilities.",
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold uppercase">
            Our Services
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Healthcare Services We Provide
          </h2>

          <p className="text-gray-500 mt-4">
            We provide quality healthcare with modern technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition duration-300"
            >
              <div className="text-blue-600 mb-5">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 mb-5">
                {service.desc}
              </p>

              <button className="text-blue-700 font-semibold hover:underline">
                Read More →
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;