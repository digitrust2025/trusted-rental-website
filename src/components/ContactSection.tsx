import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactSection: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This would normally send the form data to a server
    console.log("Form submitted");
    alert("Thank you for your message! We will get back to you soon.");
  };

  return (
    <section id="contact" className="py-20 bg-realestate-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-realestate-blue mb-4">
            Get in Touch
          </h2>
          <p className="text-realestate-gray max-w-2xl mx-auto">
            Have questions or need more information? Our team is here to help
            you find the perfect rental property.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-realestate-blue mb-6">
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-realestate-gray mb-1"
                  >
                    Your Name
                  </label>
                  <Input id="name" placeholder="John Doe" required />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-realestate-gray mb-1"
                  >
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-realestate-gray mb-1"
                  >
                    Phone Number
                  </label>
                  <Input id="phone" placeholder="(123) 456-7890" />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-realestate-gray mb-1"
                  >
                    Subject
                  </label>
                  <Input id="subject" placeholder="Property Inquiry" required />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-realestate-gray mb-1"
                  >
                    Your Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="I'm interested in..."
                    rows={4}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-realestate-blue hover:bg-realestate-gold text-white"
                >
                  Send Message
                </Button>
              </div>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-realestate-blue mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-realestate-gold mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-realestate-blue">
                    Our Office
                  </h4>
                  <p className="text-realestate-gray">
                    123 Real Estate Avenue
                    <br />
                    Suite 456
                    <br />
                    New York, NY 10001
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="h-6 w-6 text-realestate-gold mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-realestate-blue">Phone</h4>
                  <p className="text-realestate-gray">
                    (123) 456-7890
                    <br />
                    (800) RENTALS
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="h-6 w-6 text-realestate-gold mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-realestate-blue">Email</h4>
                  <p className="text-realestate-gray">
                    support@trustedrentals.com
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="h-6 w-6 text-realestate-gold mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-realestate-blue">
                    Office Hours
                  </h4>
                  <p className="text-realestate-gray">
                    Monday - Friday: 9am - 6pm
                    <br />
                    Saturday: 10am - 4pm
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Map Image */}
            {/* <div className="mt-8 h-[250px] rounded-lg relative overflow-hidden">
              <img
                src="https://source.unsplash.com/random/800x400/?map,city"
                alt="Office Location"
                className="object-cover w-full h-full"
              />
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
