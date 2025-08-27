import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Star, Quote, UserCircle2 } from 'lucide-react';

export const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Vishal Baviskar',
      role: 'Founder, Sarte Infosoft & Solutions',
      content:
        'Webbolster helped us create a strong digital identity with our investment platform. The modern design and smooth user experience directly boosted client inquiries 3x.',
      rating: 5,
    },
    {
      name: 'Avijit Shukla',
      role: 'Director, Shodavali Ventures',
      content:
        'From planning to execution, the Webbolster team delivered exactly what we needed. Their technical expertise and responsive design gave us a major edge over competitors.',
      rating: 5,
    },
    {
      name: 'Prashant Makode',
      role: 'CEO, Homentor',
      content:
        'We wanted a platform that was scalable and simple for our clients. Webbolster went above and beyond, building a seamless system that exceeded our expectations.',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-animate="true">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Client{' '}
            <span className="bg-gradient-to-r from-brand to-brand-glow bg-clip-text text-transparent">
              Success Stories
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real feedback from our valued clients who trusted Webbolster to
            transform their ideas into impactful digital solutions.
          </p>
        </div>

        <div className="max-w-4xl mx-auto" data-animate="true">
          <div className="card-premium text-center relative">
            <div className="mb-8">
              <Quote className="h-12 w-12 text-brand/20 mx-auto mb-6" />
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-brand fill-current" />
                ))}
              </div>
              <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8 italic">
                "{testimonials[currentTestimonial].content}"
              </blockquote>
            </div>

            <div className="flex items-center justify-center space-x-4">
              <UserCircle2 className="w-16 h-16 text-brand" />
              <div className="text-left">
                <div className="font-semibold text-lg">
                  {testimonials[currentTestimonial].name}
                </div>
                <div className="text-muted-foreground">
                  {testimonials[currentTestimonial].role}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center space-x-4 mt-8">
              <Button
                variant="outline"
                size="sm"
                onClick={prevTestimonial}
                className="rounded-full w-10 h-10 p-0"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentTestimonial ? 'bg-brand' : 'bg-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={nextTestimonial}
                className="rounded-full w-10 h-10 p-0"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
