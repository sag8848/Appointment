
const doctors = [
  {
    name: "Dr. Rajesh Sharma",
    post: "Cardiologist",
  },
  {
    name: "Dr. Sita Rai",
    post: "Neurologist",
  },
  {
    name: "Dr. Binod Karki",
    post: "Orthopedic Surgeon",
  },
];

const Doctors = () => {

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-700">
            Meet Our Doctors
          </h2>

          <p className="text-gray-500 mt-4">
            Our experienced medical professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition"
            >

              <div className="w-28 h-28 rounded-full bg-blue-100 mx-auto mb-6 flex items-center justify-center text-4xl font-bold text-blue-700">
                👨‍⚕️
              </div>

              <h3 className="text-2xl font-bold">
                {doctor.name}
              </h3>

              <p className="text-blue-600 mt-2">
                {doctor.post}
              </p>

              <button className="mt-6 bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-800">
                Book Appointment
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Doctors;