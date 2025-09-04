import React, { useEffect } from "react";
import {
  Building,
  MapPin,
  Search,
  UserCheck,
  FileSearch,
  Smartphone,
  RectangleEllipsis,
  User,
  Brain,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const services: Service[] = [
  {
    id: 1,
    title: "OTP-Based Onboarding",
    description: "Secure email and mobile verification for all users",
    icon: <RectangleEllipsis className="h-10 w-10 text-realestate-gold" />,
  },
  {
    id: 2,
    title: "Document Upload & KYC",
    description: " Identity verification via ID scan, face match, and more",
    icon: <UserCheck className="h-10 w-10 text-realestate-gold" />,
  },
  {
    id: 3,
    title: "Property Management",
    description: "Add, edit, and link properties to landlords and agencies.",
    icon: <Building className="h-10 w-10 text-realestate-gold" />,
  },
  {
    id: 4,
    title: "DigiTrust Contract Generator",
    description: "Auto-generate verified contracts with one click.",
    icon: <Brain className="h-10 w-10 text-realestate-gold" />,
  },
  {
    id: 5,
    title: "Role-Based Dashboards",
    description: "Tailored views for agencies, landlords, tenants.",
    icon: <User className="h-10 w-10 text-realestate-gold" />,
  },
  {
    id: 6,
    title: "Mobile Dashboard",
    description: "Manage everything from the palm of your hand.",
    icon: <Smartphone className="h-10 w-10 text-realestate-gold" />,
  },
];

const ServicesSection: React.FC = () => {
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

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-realestate-blue mb-4">
            Our Features
          </h2>
          <p className="text-realestate-gray max-w-2xl mx-auto">
            At DigiTrust, we offer comprehensive digital real estate services
            tailored to meet your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="scroll-reveal">
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-col items-center">
                  <div className="mb-4">{service.icon}</div>
                  <CardTitle className="text-xl text-realestate-blue">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-realestate-gray">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
