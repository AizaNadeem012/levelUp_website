import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Phone, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const FloorLeveling = () => {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200" alt="Floor Leveling" className="w-full h-full object-cover" />
          <div className="hero-overlay"></div>
        </div>
        <div className="section-container relative z-10 text-center text-white py-20">
          <h1 className="mb-6">Floor Leveling & Sagging Correction</h1>
          <p className="text-xl max-w-3xl mx-auto mb-8">Expert mobile home floor repair to eliminate bouncy, sagging, or uneven floors.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+16892730135"><Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2"><Phone className="h-5 w-5" />(689) 273-0135</Button></a>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">Get Free Estimate</Button></Link>
          </div>
        </div>
      </section>

      <section className="section-container py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6 text-center">Professional Floor Leveling Services</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Sagging or uneven floors are common in mobile homes due to foundation settling, inadequate support, or moisture damage. Our expert floor leveling services restore structural integrity and eliminate bouncy, sloping floors.
          </p>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <AlertTriangle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="mb-4">Signs You Need Floor Leveling</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Floors feel bouncy or springy when walking",
                "Visible sagging in floor sections",
                "Gaps between floor and walls",
                "Doors won't close properly",
                "Cracks in floor tiles or vinyl",
                "Furniture appears tilted",
                "Water pooling on floors",
                "Squeaking or creaking sounds",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 bg-background p-4 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-container py-16">
        <h2 className="text-center mb-12">Our Floor Repair Process</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: "1", title: "Inspection", description: "Assess floor damage and support structure" },
            { step: "2", title: "Support Installation", description: "Add piers and beams where needed" },
            { step: "3", title: "Floor Repair", description: "Fix damaged subfloor and joists" },
            { step: "4", title: "Final Leveling", description: "Ensure perfect level throughout" },
          ].map((item, index) => (
            <Card key={index} className="text-center hover:shadow-primary transition-base">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="gradient-primary text-white py-16">
        <div className="section-container text-center">
          <h2 className="mb-4 text-white">Fix Your Sagging Floors Today</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Professional floor leveling and repair services</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+16892730135"><Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2"><Phone className="h-5 w-5" />(689) 273-0135</Button></a>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">Request Free Estimate</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FloorLeveling;
