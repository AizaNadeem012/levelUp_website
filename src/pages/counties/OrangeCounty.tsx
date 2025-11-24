import { Button } from "@/components/ui/button";
import { Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import MapboxMap from "@/components/MapboxMap";

const OrangeCounty = () => {
  const cities = ["Orlando", "Winter Park", "Apopka", "Ocoee", "Winter Garden", "Maitland", "Pine Hills", "Windermere"];

  return (
    <div className="min-h-screen">
      <section className="gradient-primary text-white py-20">
        <div className="section-container text-center">
          <MapPin className="h-12 w-12 mx-auto mb-4" />
          <h1 className="mb-4">Mobile Home Services in Orange County</h1>
          <p className="text-xl max-w-3xl mx-auto">Complete mobile home foundation repair and leveling services in Orange County</p>
        </div>
      </section>

      <section className="section-container py-16">
        <div className="mb-12">
          <h2 className="mb-6">Serving Orange County</h2>
          <p className="text-lg text-muted-foreground mb-6">From Orlando to Winter Park and throughout Orange County, we provide professional mobile home services.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {cities.map((city) => (
              <div key={city} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span>{city}</span>
              </div>
            ))}
          </div>
        </div>
        <div><h3 className="text-2xl font-bold mb-6 text-center">Orange County Service Map</h3><MapboxMap center={[-81.3792, 28.5383]} zoom={9} markerTitle="Orange County Services" height="500px" /></div>
      </section>

      <section className="gradient-primary text-white py-16">
        <div className="section-container text-center">
          <h2 className="mb-4 text-white">Call Now</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+16892730135"><Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2"><Phone className="h-5 w-5" />(689) 273-0135</Button></a>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">Free Estimate</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrangeCounty;
