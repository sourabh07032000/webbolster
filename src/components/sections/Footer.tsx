import { Button } from '@/components/ui/button';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUp
} from 'lucide-react';

export const Footer = () => {
  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' }
  ];

  const services = [
    'Website Development',
    'E-Commerce Solutions',
    'Web Applications',
    'UI/UX Design',
    'Maintenance & Support'
  ];

  const socialLinks = [

    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/web-bolster-268b96299/', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            {/* <div className="flex items-center space-x-2">
              <img 
                src="/lovable-uploads/cb0c3c3f-3b5c-4af7-9a7c-bc1834c6257a.png" 
                alt="webbolster Pvt. Ltd." 
                className="h-8 w-auto"
              />
            </div> */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building modern websites that grow your business. We're a registered Pvt. Ltd. 
              company in Indore, committed to delivering exceptional web solutions.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2" />
                <span>209-210 Sapphire Heights, Opposite C-21 Mall, Sch No 54, Indore, Madhya Pradesh 452010</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Phone className="h-4 w-4 mr-2" />
                <a href="tel:+919876543210" className="hover:text-brand transition-colors">
                  +91 88892 23659
                </a>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Mail className="h-4 w-4 mr-2" />
                <a href="mailto:hello@webbolster.com" className="hover:text-brand transition-colors">
                  webbolster@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <div key={link.label}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-brand transition-colors block"
                  >
                    {link.label}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <div className="space-y-2">
              {services.map((service) => (
                <div key={service}>
                  <span className="text-sm text-muted-foreground block">
                    {service}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="font-semibold mb-4">Stay Connected</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Follow us on social media for latest updates and web development tips.
            </p>
            
            <div className="flex space-x-3 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 bg-brand rounded-lg  transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <Button 
              size="sm" 
              className="w-full bg-brand hover:bg-brand-dark text-primary-foreground"
            >
              Get Free Consultation
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © 2024 webbolster Pvt. Ltd. All rights reserved. | 
              <a href="#" className="hover:text-brand transition-colors ml-1">Privacy Policy</a> |
              <a href="#" className="hover:text-brand transition-colors ml-1">Terms of Service</a>
            </div>
            <div className="text-sm text-muted-foreground">
              Made with ❤️ in Indore, India
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};