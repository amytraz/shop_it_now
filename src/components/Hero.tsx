import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          Your Electronics Marketplace
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-150">
          Discover the latest smartphones, laptops, tablets, and accessories at unbeatable prices
        </p>
        <Button
          size="lg"
          variant="secondary"
          className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300"
          onClick={scrollToProducts}
        >
          Shop Now
        </Button>
      </div>
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
    </section>
  );
}
