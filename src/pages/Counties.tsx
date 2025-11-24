import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Counties = () => {
  const counties = [
    {
      name: "Polk County",
      path: "/counties/polk",
      cities: ["Lakeland", "Winter Haven", "Bartow", "Haines City", "Auburndale"],
      description: "Comprehensive mobile home leveling, anchoring, and foundation services throughout Polk County.",
    },
    {
      name: "Lake County",
      path: "/counties/lake",
      cities: ["Clermont", "Leesburg", "Eustis", "Mount Dora", "Tavares"],
      description: "Expert manufactured home services including tie-downs and crawl space stabilization.",
    },
    {
      name: "Volusia County",
      path: "/counties/volusia",
      cities: ["Daytona Beach", "Deltona", "DeLand", "Ormond Beach", "Port Orange"],
      description: "Professional mobile home leveling and hurricane protection systems for Volusia County residents.",
    },
    {
      name: "Sumter County",
      path: "/counties/sumter",
      cities: ["The Villages", "Bushnell", "Wildwood", "Coleman", "Webster"],
      description: "Specialized services for mobile and manufactured homes in retirement communities.",
    },
    {
      name: "Orange County",
      path: "/counties/orange",
      cities: ["Orlando", "Winter Park", "Apopka", "Ocoee", "Winter Garden"],
      description: "Complete mobile home foundation repair and leveling services in Orange County.",
    },
    {
      name: "Hillsborough County",
      path: "/counties/hillsborough",
      cities: ["Tampa", "Brandon", "Plant City", "Temple Terrace", "Riverview"],
      description: "Licensed mobile home contractors providing anchoring and leveling throughout Hillsborough.",
    },
    {
      name: "Osceola County",
      path: "/counties/osceola",
      cities: ["Kissimmee", "St. Cloud", "Celebration", "Poinciana", "Buenaventura Lakes"],
      description: "Expert mobile home services including skirting, leveling, and foundation support.",
    },
    {
      name: "Manatee County",
      path: "/counties/manatee",
      cities: ["Bradenton", "Palmetto", "Lakewood Ranch", "Anna Maria", "Holmes Beach"],
      description: "Professional manufactured home leveling and coastal hurricane protection services.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-primary text-white py-20">
        <div className="section-container text-center">
          <h1 className="mb-4">Counties We Serve</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Professional mobile and manufactured home services across 8 Central Florida counties
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-container py-16">
        <div className="text-center mb-12">
          <h2 className="mb-4">Central Florida Coverage</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide mobile home leveling, anchoring, foundation repair, and more throughout Central Florida
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-16">
          {counties.map((county, index) => (
            <Card key={index} className="hover:shadow-primary transition-base">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{county.name}</h3>
                    <p className="text-muted-foreground mb-3">{county.description}</p>
                  </div>
                </div>
                <div className="pl-16">
                  <p className="text-sm font-semibold mb-2">Major Cities Served:</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {county.cities.map((city) => (
                      <span
                        key={city}
                        className="px-3 py-1 bg-secondary rounded-full text-sm"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                  <Link to={county.path}>
                    <Button variant="outline" className="w-full">
                      View {county.name} Details
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Services List */}
        <div className="bg-secondary rounded-lg p-8 mb-16">
          <h2 className="text-center mb-8">Available Services in All Counties</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              "Mobile Home Leveling",
              "Ground Anchors Installation",
              "Tie-Down Systems",
              "Foundation Repair",
              "Skirting Installation",
              "Crawl Space Stabilization",
              "Floor Leveling",
              "Hurricane Protection",
              "Pier & Block Support",
              "Frame Adjustments",
              "Code Compliance",
              "Emergency Repairs",
            ].map((service, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <p className="font-medium">{service}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Card className="gradient-primary text-white">
          <CardContent className="pt-8 pb-8 text-center">
            <h2 className="mb-4 text-white">Don't See Your Area Listed?</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              We may still be able to help! Contact us to discuss your mobile home service needs.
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
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Counties;
