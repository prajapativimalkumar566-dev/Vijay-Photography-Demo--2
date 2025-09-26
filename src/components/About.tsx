import { Award, Camera, Users, Heart } from "lucide-react";
import photographerPortrait from "../assets/photographer-portrait.jpg";

const About = () => {
  const stats = [
    { icon: Camera, value: "5000+", label: "Photos Captured" },
    { icon: Users, value: "200+", label: "Happy Clients" },
    { icon: Award, value: "50+", label: "Awards Won" },
    { icon: Heart, value: "10+", label: "Years Experience" },
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <div className="relative animate-slide-in-left">
            <div className="relative">
              <img
                src={photographerPortrait}
                alt="Vijay - Professional Photographer"
                className="w-full max-w-md mx-auto rounded-2xl shadow-luxury"
              />
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-primary/30 to-primary/10 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8 animate-slide-in-right">
            <div>
              <h2 className="heading-lg mb-6">
                About <span className="text-primary">Vijay</span>
              </h2>
              <div className="space-y-4 text-muted-foreground body-md">
                <p>
                  With over a decade of experience in professional photography, I specialize in capturing 
                  the essence of life's most precious moments. My journey began with a simple passion for 
                  storytelling through imagery, which has evolved into a commitment to creating timeless 
                  visual narratives.
                </p>
                <p>
                  I believe that every photograph should tell a story, evoke emotion, and preserve memories 
                  that last a lifetime. Whether it's the joy of a wedding day, the confidence in a corporate 
                  portrait, or the raw beauty of nature, my approach combines technical expertise with 
                  artistic vision.
                </p>
                <p>
                  My work has been featured in numerous publications and has earned recognition from 
                  industry professionals. But what truly drives me is the satisfaction of my clients 
                  and the privilege of being part of their most important moments.
                </p>
              </div>
            </div>

            {/* Signature */}
            <div className="flex items-center space-x-4">
              <div className="font-playfair text-2xl text-primary">Vijay</div>
              <div className="h-px bg-primary/30 flex-1"></div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-fade-in-up">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="heading-md text-foreground mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;