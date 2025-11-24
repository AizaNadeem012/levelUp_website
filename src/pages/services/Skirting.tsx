import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Skirting = () => {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200" alt="Skirting Installation" className="w-full h-full object-cover" />
          <div className="hero-overlay"></div>
        </div>
        <div className="section-container relative z-10 text-center text-white py-20">
          <h1 className="mb-6">Skirting Installation & Repair</h1>
          <p className="text-xl max-w-3xl mx-auto mb-8">Professional mobile home skirting services for improved aesthetics, insulation, and pest protection.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+16892730135"><Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2"><Phone className="h-5 w-5" />(689) 273-0135</Button></a>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">Get Free Estimate</Button></Link>
          </div>
        </div>
      </section>

      <section className="section-container py-16">
        <h2 className="text-center mb-12">Skirting Materials Available</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { title: "Vinyl Skirting", description: "Durable, low-maintenance, weather-resistant" },
            { title: "Metal Skirting", description: "Heavy-duty protection, hurricane-rated" },
            { title: "Cement Board", description: "Fire-resistant, long-lasting solution" },
            { title: "Brick/Stone", description: "Premium appearance, maximum durability" },
          ].map((item, index) => (
            <Card key={index} className="hover:shadow-primary transition-base">
              <CardContent className="pt-6 text-center">
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6">Benefits of Professional Skirting</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Protects plumbing from freezing temperatures",
                "Prevents pest and rodent intrusion",
                "Improves energy efficiency and insulation",
                "Enhances curb appeal and property value",
                "Protects undercarriage from weather damage",
                "Creates secure storage space underneath",
                "Blocks wind and moisture",
                "Meets community standards and codes",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 bg-background p-4 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="gradient-primary text-white py-16">
        <div className="section-container text-center">
          <h2 className="mb-4 text-white">Professional Skirting Installation</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Protect and beautify your mobile home with quality skirting</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+16892730135"><Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2"><Phone className="h-5 w-5" />(689) 273-0135</Button></a>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">Request Free Estimate</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skirting;
