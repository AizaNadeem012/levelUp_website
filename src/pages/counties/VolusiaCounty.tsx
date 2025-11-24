import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import MapboxMap from "@/components/MapboxMap";

const VolusiaCounty = () => {
  const cities = ["Daytona Beach", "Deltona", "DeLand", "Ormond Beach", "Port Orange", "New Smyrna Beach", "Edgewater", "Holly Hill", "South Daytona"];

  return (
    <div className="min-h-screen">
      <section className="gradient-primary text-white py-20">
        <div className="section-container text-center">
          <MapPin className="h-12 w-12 mx-auto mb-4" />
          <h1 className="mb-4">Mobile Home Services in Volusia County</h1>
          <p className="text-xl max-w-3xl mx-auto">Professional mobile home leveling, anchoring, and foundation services throughout Volusia County</p>
        </div>
      </section>

      <section className="section-container py-16">
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="mb-6">Serving Volusia County</h2>
            <p className="text-lg text-muted-foreground mb-6">Serving Daytona Beach, Deltona, DeLand, and all Volusia County areas with expert mobile home services.</p>
            <div className="grid grid-cols-2 gap-3">
              {cities.map((city) => (
                <div key={city} className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span>{city}</span>
                </div>
              ))}
            </div>
          </div>
          <Card><CardContent className="pt-6"><Phone className="h-8 w-8 text-primary mb-4" /><a href="tel:+16892730135" className="text-2xl font-bold text-primary hover:underline">(689) 273-0135</a></CardContent></Card>
        </div>
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center">Volusia County Service Map</h3>
          <MapboxMap center={[-81.0226, 29.0280]} zoom={9} markerTitle="Volusia County Services" height="500px" />
        </div>
      </section>

      <section className="gradient-primary text-white py-16">
        <div className="section-container text-center">
          <h2 className="mb-4 text-white">Contact Us in Volusia County</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+16892730135"><Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2"><Phone className="h-5 w-5" />(689) 273-0135</Button></a>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">Free Estimate</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VolusiaCounty;
