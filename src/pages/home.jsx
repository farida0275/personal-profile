import React from "react";
import Navbar from "../components/navbar";
import ProfileCard from "../components/profileCard";
import AboutSection from "../components/aboutSection";
import SkillSection from "../components/skillSection";
import Portfolio from "../components/portfolio";
import ContactMe from "../components/contactMe";
import Footer from "../components/footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16"> 
        <ProfileCard />
        <AboutSection />
        <SkillSection />
        <Portfolio />
        <ContactMe />
      </div>
      <Footer />
    </>
  );
};

export default Home;
