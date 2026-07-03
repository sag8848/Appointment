import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";
import About from "@/components/About";
import Services from "@/components/Services";
import Doctors from "@/components/Doctors";
import Blogs from "@/components/Blogs";
import Testimonials from "@/components/Testimonials";
import { Contact } from "lucide-react";
import Header from "@/components/Header";

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <WhyChooseUs />
      <About />
      <Services />
      <Doctors />
      <Blogs />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;