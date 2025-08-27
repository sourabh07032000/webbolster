import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Target, Award, Heart } from 'lucide-react';

export const AboutSection = () => {
  const stats = [
    { label: 'Projects Completed', value: '100+', icon: Award },
    { label: 'Happy Clients', value: '50+', icon: Heart },
    { label: 'Years Experience', value: '5+', icon: Target },
    { label: 'Team Members', value: '10+', icon: Users }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-animate="true">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About{' '}
            <span className="bg-gradient-to-r from-brand to-brand-glow bg-clip-text text-transparent">
              webbolster
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn more about our team, mission, and the values that drive us to 
            deliver exceptional web solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div data-animate="true">
            <Badge className="bg-brand/10 text-brand border-brand/20 mb-6">
              MCA Registered 
            </Badge>
            
            <h3 className="text-3xl font-bold mb-6">
              Empowering businesses with technology that delivers results
            </h3>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in the heart of Indore, webbolster Pvt. Ltd. is a registered web development 
                company dedicated to helping businesses establish a strong digital presence. We believe 
                that every business, regardless of size, deserves a professional website that drives growth.
              </p>
              
              <p>
                Our team combines technical expertise with creative vision to deliver websites and 
                applications that not only look great but also perform exceptionally. We take pride 
                in our transparent approach, reliable delivery, and long-term partnerships with our clients.
              </p>
              
              <p>
                What sets us apart is our commitment to understanding your business goals and translating 
                them into digital solutions that generate real results. We're not just developers – 
                we're your technology partners invested in your success.
              </p>
            </div>

            <div className="mt-8">
              <Button size="lg" className="bg-brand hover:bg-brand-dark text-primary-foreground font-semibold">
                Learn More About Our Story
              </Button>
            </div>
          </div>

          {/* Stats & Image */}
          <div className="space-y-8" data-animate="true">
            {/* Team Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="webbolster team working together"
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className={`card-premium text-center animate-fade-in-up animate-delay-${(index + 1) * 100}`}
                >
                  <stat.icon className="h-8 w-8 text-brand mx-auto mb-3" />
                  <div className="text-2xl font-bold text-brand mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center" data-animate="true">
          <div className="max-w-4xl mx-auto card-premium">
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              "To empower businesses with innovative web solutions that drive growth, enhance user experience, 
              and create lasting digital impact. We're committed to building long-term partnerships based on 
              trust, transparency, and exceptional results."
            </p>
            <div className="mt-6 text-brand font-semibold">
              — The webbolster Team
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};