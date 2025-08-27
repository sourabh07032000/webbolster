import { 
  Globe, 
  ShoppingCart, 
  Smartphone, 
  Palette, 
  Settings 
} from 'lucide-react';

export const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Custom websites built with modern technologies like React, Next.js, and Tailwind CSS for optimal performance and user experience.',
      features: ['Responsive Design', 'SEO Optimization', 'Fast Loading', 'Modern UI/UX']
    },
    {
      icon: ShoppingCart,
      title: 'E-Commerce Solutions',
      description: 'Complete online stores with payment integration, inventory management, and customer-friendly shopping experiences.',
      features: ['Payment Gateway', 'Inventory System', 'Order Management', 'Mobile Commerce']
    },
    {
      icon: Smartphone,
      title: 'Web Applications',
      description: 'Complex web applications with advanced functionality, database integration, and scalable architecture.',
      features: ['Custom Logic', 'Database Design', 'API Integration', 'Cloud Deployment']
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that convert visitors into customers with focus on user experience and brand identity.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Brand Design']
    },
    {
      icon: Settings,
      title: 'Maintenance & Care',
      description: 'Ongoing support, updates, security monitoring, and performance optimization to keep your website running perfectly.',
      features: ['Security Updates', 'Performance Monitoring', 'Backup Management', '24/7 Support']
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-animate="true">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-brand to-brand-glow bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive web solutions tailored to your business needs, from simple websites 
            to complex applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`card-premium group animate-fade-in-up animate-delay-${(index + 1) * 100}`}
              data-animate="true"
            >
              <div className="mb-6">
                <div className="p-4 bg-brand/10 rounded-lg inline-block mb-4 group-hover:bg-brand/20 transition-colors duration-300">
                  <service.icon className="h-8 w-8 text-brand" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-brand rounded-full mr-3" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};