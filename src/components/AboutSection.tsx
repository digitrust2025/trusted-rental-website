import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const AboutSection: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".scroll-reveal");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const benefits = [
    "Backend by real estate & tech experts",
    "Inteligent property matching in progress",
    "Future-ready support experience",
    "Launch soon with exclusive rental partners",
    "Designed for transparency and trust",
    "Clear pricing no surprices(comiing soon)",
  ];

  return (
    <section id="about" className="py-20 bg-realestate-light">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="scroll-reveal">
            <div className="relative">
              <div className="rounded-lg overflow-hidden shadow-xl">
                <AspectRatio ratio={3 / 4}>
                  <img
                    src="https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=800&q=80"
                    alt="About DigiTrust"
                    className="w-full h-full object-cover"
                  />
                </AspectRatio>
              </div>
              {/* <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-lg shadow-lg hidden md:block">
                <div className="text-center">
                  <div className="text-5xl font-bold text-realestate-blue mb-2">
                    Backed by
                  </div>
                  <p className="text-realestate-gray">Industry Expirience</p>
                </div>
              </div> */}
            </div>
          </div>

          <div className="scroll-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-realestate-blue mb-6">
              Building the Future of Quality Rental Experiences
            </h2>

            <p className="text-realestate-gray mb-6">
              DigiTrust is an upcoming digital platform created to
              simplify and modernize the rental property experience. Designed
              with property managers, landlords, and tenants in mind, our
              platform brings all parties together through a secure,
              transparent, and user-friendly system.{" "}
            </p>

            <p className="text-realestate-gray mb-8">
              Our goal is to reduce the hassles of property management by
              enabling digital onboarding, legally compliant contract
              generation, and seamless communication between all stakeholders.
              With a team of experienced real estate and technology
              professionals, we're committed to creating a trusted environment
              where finding, listing, and managing rental homes is simpler than
              ever.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-realestate-gold mr-2 flex-shrink-0 mt-1" />
                  <span className="text-realestate-gray">{benefit}</span>
                </div>
              ))}
            </div>

            <Button className="bg-realestate-blue hover:bg-realestate-gold text-white">
              See What’s Coming
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
