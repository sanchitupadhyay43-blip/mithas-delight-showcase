import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  category?: string;
}

const ProductCard = ({ name, description, price, image, category }: ProductCardProps) => {
  return (
    <Card className="overflow-hidden group hover:shadow-gold transition-smooth border-border">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
        />
        {category && (
          <div className="absolute top-3 right-3">
            <span className="gradient-gold text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-warm">
              {category}
            </span>
          </div>
        )}
      </div>
      <CardContent className="p-5">
        <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2">
          {description}
        </p>
      </CardContent>
      <CardFooter className="px-5 pb-5 pt-0">
        <span className="font-playfair text-2xl font-bold text-primary">
          {price}
        </span>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
