import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import MapboxMap from "@/components/MapboxMap";

const LakeCounty = () => {
  const cities = ["Clermont", "Leesburg", "Eustis", "Mount Dora", "Tavares", "Groveland", "Minneola", "Umatilla", "Fruitland Park", "Lady Lake"];

  return (
    <div className="min-h-screen">
      <section className="gradient-primary text-white py-20">
        <div className="section-container text-center">
          <MapPin className="h-12 w-12 mx-auto mb-4" />
          <h1 className="mb-4">Mobile Home Services in Lake County</h1>
          <p className="text-xl max-w-3xl mx-auto">Expert mobile and manufactured home leveling, anchoring, and repair services throughout Lake County, Florida</p>
        </div>
      </section>

      <section className="section-container py-16">
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="mb-6">Serving Lake County Communities</h2>
            <p className="text-lg text-muted-foreground mb-6">From Clermont to Leesburg and all Lake County communities, we provide comprehensive mobile home services. Our experienced team understands the unique challenges of Lake County's terrain and weather patterns.</p>
            <div className="grid grid-cols-2 gap-3">
              {cities.map((city) => (
                <div key={city} className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span>{city}</span>
                </div>
              ))}
            </div>
          </div>
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-4">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">Call for Service</p>
                    <a href="tel:+16892730135" className="text-primary text-lg hover:underline">(689) 273-0135</a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center">Lake County Service Area Map</h3>
          <MapboxMap center={[-81.7295, 28.7]}zoom={9} markerTitle="Lake County Mobile Home Services" height="500px" />
        </div>
      </section>

      <section className="gradient-primary text-white py-16">
        <div className="section-container text-center">
          <h2 className="mb-4 text-white">Get a Free Estimate in Lake County</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Licensed mobile home contractors serving all of Lake County</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+16892730135"><Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2"><Phone className="h-5 w-5" />(689) 273-0135</Button></a>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">Request Free Estimate</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LakeCounty;
