
import { useMemo, useState } from "react";
import DoctorCard from "./DoctorCard";
import SearchBar from "./SearchBar";
import doctors from "../data/doctors";

const AppointmentDoctors = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return doctors;

    return doctors.filter((doctor) => {
      return (
        doctor.name.toLowerCase().includes(query) ||
        doctor.department.toLowerCase().includes(query) ||
        doctor.degree.toLowerCase().includes(query) ||
        doctor.description.toLowerCase().includes(query)
      );
    });
  }, [searchTerm]);

  return (
    <section className="bg-gray-50 pt-32 mt-[100px]">
      <h1 className="text-5xl font-bold text-center text-[#135D8C]">
        Find Your Doctor
      </h1>
      <p className="text-center text-gray-600 mt-4">
        Book an appointment with our expert doctors
      </p>
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <div className="max-w-7xl mx-auto mt-20">
        {filteredDoctors.length === 0 ? (
          <div className="text-center py-20 text-xl text-gray-600">
            No results found for "{searchTerm}".
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                id={doctor.id}
                image={doctor.image}
                name={doctor.name}
                department={doctor.department}
                degree={doctor.degree}
                experience={doctor.experience}
                time={doctor.time}
                description={doctor.description}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AppointmentDoctors;