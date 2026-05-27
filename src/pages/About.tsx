import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import shopStoryImage from "@/assets/shop-story.jpg";
import { Award, Users, Store } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Store, value: "25+", label: "Years in Business" },
    { icon: Users, value: "10,000+", label: "Happy Customers" },
    { icon: Award, value: "50+", label: "Sweet Varieties" },
  ];

  return (
    <div className="min-h-screen flex flex-col pt-20">
      <Navbar />

      {/* Header */}
      <section className="gradient-maroon text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            Our Story
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            A sweet legacy of tradition, quality, and love
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-warm">
              <img
                src={shopStoryImage}
                alt="Mithas Delight shop interior with owners"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <h2 className="font-playfair text-4xl font-bold text-foreground">
                Heritage of Sweetness
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For over 25 years, Mithas Delight has been a beloved destination for authentic Indian sweets. What began as a small family shop with a handful of traditional recipes has blossomed into a cherished part of our community.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our founder, inspired by generations of family recipes, established Mithas Delight with a simple promise: to create sweets that taste like home. Every sweet we make is a tribute to the traditions passed down through our family, crafted with the same care and quality that defined our beginning.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Today, we continue to honor that legacy by using only pure ingredients, maintaining traditional preparation methods, and making everything fresh daily. Each sweet tells a story of heritage, celebration, and the joy of sharing something truly special with those you love.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 gradient-warm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-8 shadow-warm text-center"
                >
                  <div className="w-16 h-16 rounded-full gradient-gold mx-auto mb-4 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <div className="font-playfair text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
