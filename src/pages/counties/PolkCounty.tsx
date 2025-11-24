import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import MapboxMap from "@/components/MapboxMap";

const PolkCounty = () => {
  const cities = [
    "Lakeland",
    "Winter Haven",
    "Bartow",
    "Haines City",
    "Auburndale",
    "Lake Wales",
    "Davenport",
    "Eagle Lake",
    "Fort Meade",
    "Frostproof",
  ];

  const services = [
    "Mobile Home Leveling & Re-leveling",
    "Ground Anchors Installation",
    "Tie-Down Systems for Storm Protection",
    "Pier & Block Foundation Support",
    "Skirting Installation & Repair",
    "Crawl Space Stabilization",
    "Floor Leveling & Sagging Correction",
    "Hurricane & Wind Load Tie-Downs",
    "Chassis & Frame Adjustments",
    "Deck & Porch Leveling",
    "Mobile Home Inspection Services",
    "Emergency Repair Services",
  ];

  return (
    <div className="min-h-screen">
      <section className="gradient-primary text-white py-20">
        <div className="section-container text-center">
          <MapPin className="h-12 w-12 mx-auto mb-4" />
          <h1 className="mb-4">Mobile Home Services in Polk County</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Expert mobile and manufactured home leveling, anchoring, and repair services throughout Polk County, Florida
          </p>
        </div>
      </section>

      <section className="section-container py-16">
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="mb-6">Serving Polk County Communities</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Central Florida Level Up provides comprehensive mobile home services throughout Polk County, from Lakeland to Winter Haven and all surrounding communities. Our licensed contractors understand the unique soil conditions and weather challenges in Polk County.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Whether you need mobile home leveling in Lakeland, ground anchor installation in Winter Haven, or hurricane tie-downs in Haines City, we're your local mobile home service experts.
            </p>
            <div className="space-y-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Call for Service</p>
                      <a href="tel:+16892730135" className="text-primary text-lg hover:underline">
                        (689) 273-0135
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Cities & Areas We Serve in Polk County</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {cities.map((city) => (
                <div key={city} className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span>{city}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              And all surrounding areas throughout Polk County
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center">Polk County Service Area Map</h3>
          <MapboxMap
            center={[-81.7295, 28.0394]}
            zoom={9}
            markerTitle="Polk County Mobile Home Services"
            height="500px"
          />
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="section-container">
          <h2 className="text-center mb-12">Complete Mobile Home Services in Polk County</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="flex items-start gap-3 bg-background p-4 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="font-medium">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container py-16">
        <Card className="gradient-primary text-white">
          <CardContent className="pt-8 pb-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="mb-4 text-white">Get a Free Estimate in Polk County</h2>
              <p className="text-lg mb-8">
                Licensed and insured mobile home contractors serving all of Polk County. Same-day estimates available.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+16892730135">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2">
                    <Phone className="h-5 w-5" />
                    (689) 273-0135
                  </Button>
                </a>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">
                    Request Free Estimate
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default PolkCounty;
