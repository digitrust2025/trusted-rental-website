import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Home } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-realestate-blue text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <a href="#top" className="flex items-center">
                <img src="/lovable-uploads/c3a7c7b6-522a-4a85-82c9-97a2b8bf34fc.png" alt="DigiTrust" className="h-8" />
              </a>
              {/* <Home className="h-6 w-6 mr-2 text-realestate-gold" />
              <span className="font-serif font-bold text-xl">Trusted Rentals</span> */}
            </div>
            <p className="text-gray-300 mb-4">
              Your reliable partner in finding the perfect digital rental home. We've
              been serving our community with cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-300 hover:text-realestate-gold transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-realestate-gold transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-realestate-gold transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-realestate-gold transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="font-serif text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#top"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          {/* <div>
            <h3 className="font-serif text-xl font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  Property Search
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  Property Management
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  Tenant Screening
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  Market Analysis
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-realestate-gold transition-colors"
                >
                  Neighborhood Guidance
                </a>
              </li>
            </ul>
          </div> */}

          {/* Newsletter */}
          {/* <div>
            <h3 className="font-serif text-xl font-bold mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for the latest property listings and
              real estate news.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your Email"
                className="flex-grow px-3 py-2 text-realestate-dark rounded-l focus:outline-none"
              />
              <button
                type="submit"
                className="bg-realestate-gold text-white px-4 py-2 rounded-r hover:bg-realestate-gold/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div> */}
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-300">
            &copy; {new Date().getFullYear()} DigiTrust. All rights
            reserved. |
            <a
              href="#"
              className="text-gray-300 hover:text-realestate-gold ml-1"
            >
              Privacy Policy
            </a>{" "}
            |
            <a
              href="#"
              className="text-gray-300 hover:text-realestate-gold ml-1"
            >
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
