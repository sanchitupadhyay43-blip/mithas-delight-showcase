import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.phone || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    // Here you would typically send the data to a backend
    console.log("Form submitted:", formData);
    toast.success("Thank you! We'll get back to you soon.");
    
    // Reset form
    setFormData({ name: "", phone: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="name" className="text-foreground font-medium">
          Name *
        </Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your full name"
          className="mt-2 transition-smooth focus:ring-accent"
          required
        />
      </div>

      <div>
        <Label htmlFor="phone" className="text-foreground font-medium">
          Phone Number *
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+91 98765 43210"
          className="mt-2 transition-smooth focus:ring-accent"
          required
        />
      </div>

      <div>
        <Label htmlFor="message" className="text-foreground font-medium">
          Message *
        </Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us how we can help you..."
          rows={5}
          className="mt-2 transition-smooth focus:ring-accent resize-none"
          required
        />
      </div>

      <Button type="submit" variant="hero" size="lg" className="w-full">
        Send Message
      </Button>
    </form>
  );
};

export default ContactForm;
