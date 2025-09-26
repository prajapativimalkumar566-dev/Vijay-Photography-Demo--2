import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah & Michael",
      role: "Wedding Clients",
      content: "Vijay captured our wedding day perfectly! Every emotion, every moment was beautifully preserved. We couldn't be happier with the results.",
      rating: 5,
      image: "/api/placeholder/60/60",
    },
    {
      id: 2,
      name: "Jennifer Clarke",
      role: "Corporate Executive",
      content: "Professional, creative, and incredibly talented. My corporate headshots exceeded all expectations. Highly recommend for business photography.",
      rating: 5,
      image: "/api/placeholder/60/60",
    },
    {
      id: 3,
      name: "David Thompson",
      role: "Family Portrait Client",
      content: "Amazing experience from start to finish. Vijay made our family feel comfortable and the photos are absolutely stunning. True artistry!",
      rating: 5,
      image: "/api/placeholder/60/60",
    },
  ];

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="heading-lg mb-6">
            Client <span className="text-primary">Testimonials</span>
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take my word for it. Here's what my clients have to say about their experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-background rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-8 h-8 text-primary/60" />
              </div>

              {/* Content */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Client Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-playfair font-semibold text-primary">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;