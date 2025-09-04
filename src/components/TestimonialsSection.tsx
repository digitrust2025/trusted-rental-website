import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
  location?: string;
  rentingFor?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Property Owner",
    content:
      "DigiTrust made onboarding our landlords 70% faster — no paperwork chaos anymore",
    rating: 5,
    image: "/images/testimonial/testimonial-1.jpg",
    location: "Dubai, UAE",
    rentingFor: "4 years",
  },
  {
    id: 2,
    name: "Mr. Arjun Patel",
    role: "Landlord",
    content:
      "As a landlord, I verified my identity and listed properties in 15 minutes. Smooth experience.",
    rating: 5,
    image: "/images/testimonial/testimonial-2.png",
    location: "Doha, Qatar",
    rentingFor: "2+ years",
  },
  {
    id: 3,
    name: "Jessica Rodriguez",
    role: "Property Investor",
    content:
      "As an investor, I appreciate how DigiTrust maximizes my returns while maintaining high-quality properties. Their market analysis has been invaluable for my investment decisions.",
    rating: 4,
    image: "/images/testimonial/testimonial-3.jpg",
    location: "Riyadh, Saudi Arabia",
    rentingFor: "3 years",
  },
  // {
  //   id: 4,
  //   name: "David Chen",
  //   role: "Tenant",
  //   content:
  //     "I've rented through several companies before, but Trusted Rentals provided the best experience by far. They were responsive to my requests and the property was exactly as advertised.",
  //   rating: 5,
  //   image: "https://source.unsplash.com/random/100x100/?portrait,man,2",
  //   location: "San Francisco, CA",
  //   rentingFor: "1 year",
  // },
  // {
  //   id: 5,
  //   name: "Emma Wilson",
  //   role: "Property Owner",
  //   content:
  //     "The team at Trusted Rentals takes all the stress out of being a landlord. Their tenant screening process is thorough and they handle maintenance issues promptly.",
  //   rating: 4,
  //   image: "https://source.unsplash.com/random/100x100/?portrait,woman,3",
  //   location: "Austin, TX",
  //   rentingFor: "4 years",
  // },
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleTestimonials, setVisibleTestimonials] = useState<Testimonial[]>(
    []
  );

  useEffect(() => {
    // Initialize intersection observer for scroll animations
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

  // Function to determine how many testimonials to show based on screen size
  const updateVisibleTestimonials = () => {
    const width = window.innerWidth;
    let count = 1; // Mobile default

    if (width >= 1024) {
      count = 3; // Desktop: 3 testimonials
    } else if (width >= 768) {
      count = 2; // Tablet: 2 testimonials
    }

    let startIndex = activeIndex;
    let endIndex = startIndex + count;

    // Handle wrapping around to the beginning
    if (endIndex > testimonials.length) {
      endIndex = testimonials.length;
    }

    setVisibleTestimonials(testimonials.slice(startIndex, endIndex));
  };

  useEffect(() => {
    updateVisibleTestimonials();
    window.addEventListener("resize", updateVisibleTestimonials);

    return () => {
      window.removeEventListener("resize", updateVisibleTestimonials);
    };
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex < testimonials.length - 1 ? prevIndex + 1 : prevIndex
    );
  };

  // Force visibility of testimonials after mount
  useEffect(() => {
    // Initialize with the first testimonials on component mount
    setVisibleTestimonials(
      testimonials.slice(
        0,
        window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1
      )
    );

    // Add a small delay to ensure testimonials are shown
    const timer = setTimeout(() => {
      updateVisibleTestimonials();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 scroll-reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-realestate-blue mb-4">
            What Our Clients Say
          </h2>
          <p className="text-realestate-gray max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients
            have to say about their experience with DigiTrust.
          </p>
          <div className="h-1 w-24 bg-realestate-gold mx-auto mt-6"></div>
        </div>

        <div className="relative">
          {visibleTestimonials.length === 0 ? (
            <div className="text-center py-8">
              <p>Loading testimonials...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visibleTestimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className=" transition-all duration-300 ease-in-out opacity-100"
                >
                  <Card className="h-full border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                    <CardHeader className="flex flex-row items-center space-x-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="rounded-full w-16 h-16 object-cover border-2 border-realestate-gold"
                      />
                      <div>
                        <h3 className="font-semibold text-realestate-blue">
                          {testimonial.name}
                        </h3>
                        <CardDescription>{testimonial.role}</CardDescription>
                        <div className="flex text-realestate-gold mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < testimonial.rating
                                  ? "fill-current"
                                  : "stroke-current fill-none"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-realestate-gray mb-4">
                        {testimonial.content}
                      </p>
                      <div className="flex flex-col text-sm text-realestate-gray mt-4 pt-4 border-t border-gray-200">
                        {testimonial.location && (
                          <span className="mb-1">
                            Location: {testimonial.location}
                          </span>
                        )}
                        {testimonial.rentingFor && (
                          <span>Client for: {testimonial.rentingFor}</span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-center mt-8 gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              className="bg-white hover:bg-realestate-light text-realestate-blue border-realestate-blue"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              disabled={
                activeIndex >= testimonials.length - visibleTestimonials.length
              }
              className="bg-white hover:bg-realestate-light text-realestate-blue border-realestate-blue"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
