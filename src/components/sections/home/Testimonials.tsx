'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  title: 'What Our Clients Say',
  subtitle: 'Discover why families trust us to find their perfect home',
  testimonials: [
    {
      id: '1',
      name: 'Sarah & Michael Johnson',
      role: 'First-Time Homebuyers',
      content:
        "The team made our dream of homeownership a reality. Their expertise in the local market and dedication to finding us the perfect family home was exceptional. We couldn't be happier with our new neighborhood!",
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      imageAlt: 'Sarah and Michael Johnson',
      location: 'Purchased in Maple Heights',
    },
    {
      id: '2',
      name: 'Jennifer Chen',
      role: 'Investment Property Buyer',
      content:
        'Professional, knowledgeable, and incredibly responsive. They helped me identify high-potential investment properties and guided me through every step of the process. My portfolio has grown significantly thanks to their insights.',
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      imageAlt: 'Jennifer Chen',
      location: 'Purchased 3 properties downtown',
    },
    {
      id: '3',
      name: 'Robert & Linda Martinez',
      role: 'Luxury Home Sellers',
      content:
        'Selling our family home after 20 years was emotional, but they handled everything with such care and professionalism. They achieved a sale price above our expectations and made the entire process seamless.',
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      imageAlt: 'Robert and Linda Martinez',
      location: 'Sold luxury estate in Riverside',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary opacity-60" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  <span data-editable={`testimonials[${idx}].content`}>
                    "{testimonial.content}"
                  </span>
                </blockquote>

                {/* Client Info */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Image
                      src={testimonial.imageUrl}
                      alt={testimonial.imageAlt}
                      width={60}
                      height={60}
                      className="rounded-full object-cover"
                      data-editable-src={`testimonials[${idx}].imageUrl`}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                    </p>
                    <p className="text-xs text-primary font-medium mt-1">
                      <span data-editable={`testimonials[${idx}].location`}>
                        {testimonial.location}
                      </span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted text-muted-foreground rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-2 text-foreground">
              Ready to Join Our Happy Clients?
            </h3>
            <p className="text-muted-foreground">
              Let us help you find your dream property or sell your current home with confidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
