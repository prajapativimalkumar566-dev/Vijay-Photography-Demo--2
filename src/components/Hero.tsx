import { ArrowDown, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "../assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-60"></div>
      <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-primary rounded-full animate-float opacity-40" style={{ animationDelay: "2s" }}></div>
      <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-primary rounded-full animate-float opacity-50" style={{ animationDelay: "4s" }}></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="heading-xl text-white">
            Capturing
            <span className="block bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              Timeless Moments
            </span>
          </h1>
          
          <p className="body-lg text-gray-200 max-w-2xl mx-auto">
            Professional photography services that transform your precious moments into stunning visual stories. 
            Experience the art of luxury photography with Vijay Photography.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button className="btn-luxury group">
              <span>View Portfolio</span>
              <Play className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
            
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:border-primary">
              Book Session
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-primary" />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default Hero;