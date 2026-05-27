import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactDetails = [
    {
      icon: Phone,
      title: "Phone",
      detail: "+91 98765 43210",
      action: "tel:+919876543210",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      detail: "+91 98765 43210",
      action: "https://wa.me/919876543210",
    },
    {
      icon: Mail,
      title: "Email",
      detail: "hello@mithasdelight.com",
      action: "mailto:hello@mithasdelight.com",
    },
    {
      icon: MapPin,
      title: "Address",
      detail: "123 Sweet Street, Mumbai, MH 400001",
      action: "https://maps.google.com",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col pt-20">
      <Navbar />

      {/* Header */}
      <section className="gradient-maroon text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            We'd love to hear from you. Reach out for orders, inquiries, or just to say hello!
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 flex-grow">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="font-playfair text-3xl font-bold text-foreground mb-8">
                Contact Information
              </h2>

              <div className="space-y-6 mb-12">
                {contactDetails.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start space-x-4 p-4 rounded-xl bg-card hover:shadow-warm transition-smooth"
                    >
                      <div className="w-12 h-12 rounded-full gradient-gold flex-shrink-0 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-accent-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {item.title}
                        </h3>
                        <a
                          href={item.action}
                          className="text-muted-foreground hover:text-accent transition-smooth"
                        >
                          {item.detail}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden shadow-warm h-64 bg-muted flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Map Location</p>
                  <Button variant="outline" className="mt-4" asChild>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-playfair text-3xl font-bold text-foreground mb-8">
                Send Us a Message
              </h2>
              <div className="bg-card rounded-2xl p-8 shadow-warm">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
