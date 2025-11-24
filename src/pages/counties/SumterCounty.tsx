import { Button } from "@/components/ui/button";
import { Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import MapboxMap from "@/components/MapboxMap";

const SumterCounty = () => {
  return (
    <div className="min-h-screen">
      <section className="gradient-primary text-white py-20">
        <div className="section-container text-center">
          <MapPin className="h-12 w-12 mx-auto mb-4" />
          <h1 className="mb-4">Mobile Home Services in Sumter County</h1>
          <p className="text-xl max-w-3xl mx-auto">Specialized mobile home services for The Villages and all Sumter County communities</p>
        </div>
      </section>

      <section className="section-container py-16">
        <div className="mb-12">
          <h2 className="mb-6">Serving The Villages & Sumter County</h2>
          <p className="text-lg text-muted-foreground mb-6">Expert services for manufactured homes in retirement communities including The Villages, Bushnell, Wildwood, Coleman, and Webster.</p>
        </div>
        <div><h3 className="text-2xl font-bold mb-6 text-center">Sumter County Service Map</h3><MapboxMap center={[-82.0451, 28.7619]} zoom={10} markerTitle="Sumter County Services" height="500px" /></div>
      </section>

      <section className="gradient-primary text-white py-16">
        <div className="section-container text-center">
          <h2 className="mb-4 text-white">Contact Us</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+16892730135"><Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2"><Phone className="h-5 w-5" />(689) 273-0135</Button></a>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">Free Estimate</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SumterCounty;
