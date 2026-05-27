import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import ladooImage from "@/assets/ladoo.jpg";
import barfiImage from "@/assets/barfi.jpg";
import jalebiImage from "@/assets/jalebi.jpg";
import rasgullaImage from "@/assets/rasgulla.jpg";
import gulabJamunImage from "@/assets/gulab-jamun.jpg";
import kajuKatliImage from "@/assets/kaju-katli.jpg";

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Bengali", "Dry Fruits", "Traditional"];

  const products = [
    {
      name: "Ladoo",
      description: "Golden gram flour balls sweetened with ghee and garnished with nuts.",
      price: "₹350/kg",
      image: ladooImage,
      category: "Traditional",
    },
    {
      name: "Barfi",
      description: "Creamy milk fudge with silver leaf and pistachio garnish.",
      price: "₹400/kg",
      image: barfiImage,
      category: "Traditional",
    },
    {
      name: "Jalebi",
      description: "Crispy spiral sweets soaked in rose-flavored sugar syrup.",
      price: "₹280/kg",
      image: jalebiImage,
      category: "Traditional",
    },
    {
      name: "Rasgulla",
      description: "Soft, spongy cheese balls in sweet cardamom syrup.",
      price: "₹320/kg",
      image: rasgullaImage,
      category: "Bengali",
    },
    {
      name: "Gulab Jamun",
      description: "Dark brown fried dough balls in fragrant rose syrup.",
      price: "₹340/kg",
      image: gulabJamunImage,
      category: "Traditional",
    },
    {
      name: "Kaju Katli",
      description: "Premium cashew fudge with delicate silver leaf decoration.",
      price: "₹850/kg",
      image: kajuKatliImage,
      category: "Dry Fruits",
    },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col pt-20">
      <Navbar />

      {/* Header */}
      <section className="gradient-maroon text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            Our Menu
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Explore our selection of authentic Indian sweets, crafted with care and tradition
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 gradient-warm sticky top-24 z-40 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "hero" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="px-6"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 flex-grow">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Menu;
