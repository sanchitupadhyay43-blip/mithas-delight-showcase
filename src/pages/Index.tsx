import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Sparkles, Heart, Clock } from "lucide-react";

const Index = () => {
  const highlights = [
    {
      icon: Sparkles,
      title: "Pure Ingredients",
      description: "Only the finest, natural ingredients go into every sweet we make.",
    },
    {
      icon: Heart,
      title: "Family Recipes",
      description: "Traditional recipes passed down through generations with love.",
    },
    {
      icon: Clock,
      title: "Fresh Every Day",
      description: "Made fresh daily to ensure the best taste and quality.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <div className="pt-20">
        <Hero />
      </div>

      {/* Highlights Section */}
      <section className="py-20 gradient-warm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-8 shadow-warm hover:shadow-gold transition-smooth text-center"
                >
                  <div className="w-16 h-16 rounded-full gradient-gold mx-auto mb-6 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <h3 className="font-playfair text-2xl font-semibold text-foreground mb-3">
                    {highlight.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {highlight.description}
                  </p>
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

export default Index;
