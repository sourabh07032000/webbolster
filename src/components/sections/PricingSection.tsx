import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowRight, Star } from 'lucide-react';

export const PricingSection = () => {
  const pricingPlans = [
    {
      name: 'Starter',
      price: '₹5,999',
      period: 'One-time',
      description: 'Perfect for small businesses and startups getting online',
      features: [
        '5 responsive pages',
        'Mobile-friendly design',
        'Basic SEO setup',
        'Contact form',
        'Social media integration',
        '30-day support',
        'Free SSL certificate',
        'Basic analytics setup'
      ],
      popular: false,
      cta: 'Get Started',
      delivery: '7-10 days'
    },
    {
      name: 'Business',
      price: '₹15,999',
      period: 'One-time',
      description: 'Comprehensive solution for growing businesses',
      features: [
        '10-12 responsive pages',
        'Custom design & branding',
        'Advanced SEO optimization',
        'Blog/News section',
        'Admin panel (CMS)',
        'Email integration',
        'Performance optimization',
        '30-day support',
        'Free SSL certificate',
        'Advanced analytics',
        'Social media integration',
        'Contact forms & lead capture'
      ],
      popular: true,
      cta: 'Most Popular',
      delivery: '14-18 days'
    },
    {
      name: 'Enterprise',
      price: '₹35,999',
      period: 'One-time',
      description: 'Custom solutions for large businesses and e-commerce',
      features: [
        'Unlimited pages',
        'E-commerce functionality',
        'Payment gateway integration',
        'Inventory management',
        'User accounts & profiles',
        'Advanced admin panel',
        'Custom development',
        'API integrations',
        'Performance optimization',
        '60-day support',
        'Priority support',
        'Training included',
        'Ongoing maintenance plan'
      ],
      popular: false,
      cta: 'Contact Sales',
      delivery: '21-30 days'
    }
  ];

  // 🔑 Smooth scroll function
  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-animate="true">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Transparent{' '}
            <span className="bg-gradient-to-r from-brand to-brand-glow bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect package for your business needs. No hidden costs, 
            no surprises - just honest, upfront pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={plan.name}
              className={`card-premium relative ${
                plan.popular ? 'ring-2 ring-brand scale-105' : ''
              } animate-fade-in-up animate-delay-${(index + 1) * 100}`}
              data-animate="true"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-brand text-primary-foreground px-4 py-1 font-medium">
                    <Star className="h-3 w-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-brand">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>
                <p className="text-muted-foreground text-sm">{plan.description}</p>
                <div className="mt-4 text-sm text-brand font-medium">
                  📅 Delivery: {plan.delivery}
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-brand mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button → Smooth Scroll */}
              <Button 
                onClick={handleScrollToContact}
                className={`w-full font-semibold ${
                  plan.popular 
                    ? 'bg-brand hover:bg-brand-dark text-primary-foreground' 
                    : 'bg-secondary hover:bg-secondary-hover text-secondary-foreground'
                }`}
                size="lg"
              >
                {plan.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              {/* Request Custom Quote → Smooth Scroll */}
              <div className="text-center mt-4">
                <Button 
                  variant="link" 
                  size="sm" 
                  className="text-brand"
                  onClick={handleScrollToContact}
                >
                  Request Custom Quote
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12" data-animate="true">
          <div className="max-w-2xl mx-auto">
            <p className="text-muted-foreground mb-4">
              All packages include free consultation, project planning, and 30-day support. 
              Need something custom? Let's discuss your requirements.
            </p>
            <Button 
              variant="outline" 
              size="lg" 
              className="font-semibold"
              onClick={handleScrollToContact}
            >
              Schedule Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
