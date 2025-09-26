import { Camera, Users, Briefcase, Mountain, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: "Wedding Photography",
      description: "Capture your special day with elegant, timeless photography that tells your unique love story.",
      features: ["Full day coverage", "Engagement session", "Online gallery", "Print release"],
      price: "Starting at $2,500",
      popular: true,
    },
    {
      icon: Users,
      title: "Portrait Sessions",
      description: "Professional portraits that showcase your personality and create lasting memories.",
      features: ["Studio or location", "Multiple outfit changes", "Retouched images", "Print packages"],
      price: "Starting at $350",
      popular: false,
    },
    {
      icon: Briefcase,
      title: "Corporate Photography",
      description: "Professional business photography for headshots, team photos, and corporate events.",
      features: ["Executive headshots", "Team photography", "Event coverage", "Quick turnaround"],
      price: "Starting at $500",
      popular: false,
    },
    {
      icon: Mountain,
      title: "Landscape & Nature",
      description: "Breathtaking landscape photography that captures the beauty of the natural world.",
      features: ["Fine art prints", "Commercial licensing", "Custom expeditions", "Workshop included"],
      price: "Starting at $800",
      popular: false,
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="heading-lg mb-6">
            My <span className="text-primary">Services</span>
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the perfect photography package for your needs. Each service is crafted with 
            attention to detail and a commitment to excellence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`relative bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up ${
                service.popular ? "ring-2 ring-primary/20" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Star className="w-3 h-3" />
                  <span>Most Popular</span>
                </div>
              )}

              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-primary" />
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h3 className="heading-sm mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center space-x-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="pt-4 border-t border-border">
                  <div className="font-playfair font-semibold text-lg text-foreground mb-4">
                    {service.price}
                  </div>
                  <Button
                    variant={service.popular ? "default" : "outline"}
                    className={`w-full ${
                      service.popular
                        ? "btn-luxury"
                        : "border-border hover:border-primary hover:text-primary"
                    }`}
                  >
                    Get Quote
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12">
            <h3 className="heading-md mb-4">Need a Custom Package?</h3>
            <p className="body-md text-muted-foreground mb-8 max-w-2xl mx-auto">
              Every project is unique. Let's discuss your vision and create a custom photography 
              package that perfectly fits your needs and budget.
            </p>
            <Button className="btn-luxury">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;