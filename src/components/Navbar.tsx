import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll event to change navbar style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#top" className="flex items-center">
          <img src="/lovable-uploads/c3a7c7b6-522a-4a85-82c9-97a2b8bf34fc.png" alt="DigiTrust" className="h-8" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a
            href="#services"
            className={`  ${
              isScrolled ? "text-realestate-dark" : " text-realestate-light"
            } hover:text-realestate-blue font-medium transition-colors`}
          >
            Features
          </a>
          <a
            href="#about"
            className={`  ${
              isScrolled ? "text-realestate-dark" : " text-realestate-light"
            } hover:text-realestate-blue font-medium transition-colors`}
          >
            About
          </a>
          <a
            href="#testimonials"
            className={`  ${
              isScrolled ? "text-realestate-dark" : " text-realestate-light"
            } hover:text-realestate-blue font-medium transition-colors`}
          >
            Testimonials
          </a>
          <a
            href="#contact"
            className={`  ${
              isScrolled ? "text-realestate-dark" : " text-realestate-light"
            } hover:text-realestate-blue font-medium transition-colors`}
          >
            Contact
          </a>
          <div className="flex items-center space-x-4">
            <a
              href="https://main.d2kjsrct27t1wd.amplifyapp.com/auth/sign-in"
              className={`${
                isScrolled ? "text-realestate-dark" : "text-realestate-light"
              } hover:text-realestate-blue font-medium transition-colors`}
            >
              Sign In
            </a>
            <Button
              variant="outline"
              className="bg-realestate-gold text-white border-realestate-gold hover:bg-realestate-blue"
              asChild
            >
              <a href="https://main.d2kjsrct27t1wd.amplifyapp.com/auth/sign-up">
                Sign Up
              </a>
            </Button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-realestate-dark"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                mobileMenuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg px-4 py-5">
          <div className="flex flex-col space-y-4">
            <a
              href="#services"
              className="text-realestate-dark hover:text-realestate-blue font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </a>
            <a
              href="#about"
              className="text-realestate-dark hover:text-realestate-blue font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#testimonials"
              className="text-realestate-dark hover:text-realestate-blue font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="text-realestate-dark hover:text-realestate-blue font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
            <div className="flex flex-col space-y-2 pt-2 border-t border-gray-200">
              <a
                href="https://main.d2kjsrct27t1wd.amplifyapp.com/auth/sign-in"
                className="text-realestate-dark hover:text-realestate-blue font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </a>
              <Button
                variant="outline"
                className="w-full bg-realestate-gold text-white border-realestate-gold hover:bg-realestate-blue"
                asChild
                onClick={() => setMobileMenuOpen(false)}
              >
                <a href="https://main.d2kjsrct27t1wd.amplifyapp.com/auth/sign-up">
                  Sign Up
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
