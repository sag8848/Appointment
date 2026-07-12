import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import  doctors  from "../data/doctors";

const AppointmentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const doctor = doctors.find((doc) => doc.id === Number(id));

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    age: "",
    phone: "",
    address: "",
    date: "",
  });

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    age: "",
    phone: "",
    address: "",
    date: "",
  });

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isValidPhone = (phone: string) => {
    return /^\d{1,10}$/.test(phone);
  };

  const isValidDate = (date: string) => {
    if (!date) return false;
    const selectedDate = new Date(date);
    selectedDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return selectedDate >= today;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      fullName: "",
      email: "",
      age: "",
      phone: "",
      address: "",
      date: "",
    };

    let isValid = true;

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
      isValid = false;
    } else if (formData.fullName.trim().length > 50) {
      newErrors.fullName = "Full Name must be 50 characters or less";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!isValidEmail(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
      isValid = false;
    }

    if (!formData.age.trim()) {
      newErrors.age = "Age is required";
      isValid = false;
    } else {
      const ageNumber = Number(formData.age);
      if (Number.isNaN(ageNumber) || ageNumber <= 0 || ageNumber > 120) {
        newErrors.age = "Enter a valid age between 1 and 120";
        isValid = false;
      }
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
      isValid = false;
    } else if (!isValidPhone(formData.phone.trim())) {
      newErrors.phone = "Phone Number must be numeric and up to 10 digits";
      isValid = false;
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
      isValid = false;
    } else if (formData.address.trim().length < 5) {
      newErrors.address = "Address must be at least 5 characters";
      isValid = false;
    }

    if (!formData.date.trim()) {
      newErrors.date = "Appointment Date is required";
      isValid = false;
    } else if (!isValidDate(formData.date.trim())) {
      newErrors.date = "Appointment date cannot be in the past";
      isValid = false;
    }

    setErrors(newErrors);

    if (!isValid) return;

    console.log({
      doctor,
      ...formData,
    });

    alert("Appointment Booked Successfully!");

    setFormData({
      fullName: "",
      email: "",
      age: "",
      phone: "",
      address: "",
      date: "",
    });

    setErrors({
      fullName: "",
      email: "",
      age: "",
      phone: "",
      address: "",
      date: "",
    });
  };

  if (!doctor) {
    return (
      <h1 className="text-center text-4xl mt-40">
        Doctor Not Found
      </h1>
    );
  }

  return (
    <section className="bg-gray-100 min-h-screen py-36">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        {/* Doctor Information */}
        <div className="flex justify-between items-start mb-10">

          <div className="flex gap-6">

            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-24 h-24 rounded-full border-2 border-blue-100 object-cover"
            />

            <div>
              <h1 className="text-4xl font-bold text-[#135D8C]">
                {doctor.name}
              </h1>

              <p className="text-cyan-600 text-xl">
                {doctor.department}
              </p>

              <p className="text-gray-700">
                {doctor.degree}
              </p>

              <p className="text-gray-500">
                {doctor.experience}
              </p>
            </div>

          </div>

          <button
            onClick={() => navigate("/appointment")}
            className="text-[#135D8C] font-semibold hover:text-cyan-600 cursor-pointer"
          >
            ← Change Doctor
          </button>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >

          {/* Full Name */}
          <div>
            <label className="font-medium">Full Name</label>

            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full border rounded-lg p-4 mt-2"
            />

            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="font-medium">Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-4 mt-2"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Age */}
          <div>
            <label className="font-medium">Age</label>

            <input
              type="number"
              name="age"
              placeholder="Enter your age"
              value={formData.age}
              onChange={handleChange}
              className="w-full border rounded-lg p-4 mt-2"
            />

            {errors.age && (
              <p className="text-red-500 text-sm mt-1">
                {errors.age}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="font-medium">Phone</label>

            <input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded-lg p-4 mt-2"
            />

            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Address */}
          <div>
            <label className="font-medium">Address</label>

            <input
              type="text"
              name="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border rounded-lg p-4 mt-2"
            />

            {errors.address && (
              <p className="text-red-500 text-sm mt-1">
                {errors.address}
              </p>
            )}
          </div>

          {/* Appointment Date */}
          <div>
            <label className="font-medium">
              Appointment Date
            </label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border rounded-lg p-4 mt-2"
            />

            {errors.date && (
              <p className="text-red-500 text-sm mt-1">
                {errors.date}
              </p>
            )}
          </div>

          {/* Button */}
          <div className="md:col-span-2 mt-2">
            <button
              type="submit"
              className="w-full bg-[#135D8C] hover:bg-[#2F55D4] text-white py-4 rounded-xl text-lg font-semibold transition-all duration-300"
            >
              Book Appointment
            </button>
          </div>

        </form>

      </div>
    </section>
  );
};

export default AppointmentForm;