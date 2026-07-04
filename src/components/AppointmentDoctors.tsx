
import DoctorCard from "./DoctorCard";
import SearchBar from "./SearchBar";
import  doctors  from "../data/doctors";


const AppointmentDoctors = () => {
 
  return (
    <section className="bg-gray-50 pt-32 mt-[100px]">
      <h1 className="text-5xl font-bold text-center text-[#135D8C]">
        Find Your Doctor
      </h1>
      <p className="text-center text-gray-600 mt-4">
        Book an appointment with our expert doctors
      </p>
      <SearchBar />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-20">
        {doctors.map((doctor)=> (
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
    </section>
  )
}

export default AppointmentDoctors;