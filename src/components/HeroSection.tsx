import React from "react";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const HeroSection: React.FC = () => {
  const scrollToProperties = () => {
    const propertiesSection = document.getElementById("properties");
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="relative h-screen flex items-center justify-center"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&h=900&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-realestate-blue bg-opacity-70"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Verified Rentals, Seamless Onboarding
        </h1>
        <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
          Empowering real estate agencies, landlords, and tenants to rent with
          confidence — secure, verified, and 100% digital.
        </p>

        {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            className="bg-white hover:bg-realestate-gold text-realestate-blue hover:text-realestate-blue text-lg px-8 py-6 rounded-lg font-medium transition-colors"
            onClick={scrollToContact}
          >
            Get Started
          </Button>{" "}
          <Button
            className="bg-realestate-gold hover:bg-realestate-blue text-realestate-blue hover:text-white text-lg px-8 py-6 rounded-lg font-medium transition-colors"
            onClick={scrollToProperties}
          >
            Request a Demo
          </Button>
          <Button
            className="bg-white hover:bg-realestate-gold text-realestate-blue hover:text-realestate-blue text-lg px-8 py-6 rounded-lg font-medium transition-colors"
            onClick={scrollToContact}
          >
            Login
          </Button>
        </div> */}
      </div>
    </section>
  );
};

export default HeroSection;
