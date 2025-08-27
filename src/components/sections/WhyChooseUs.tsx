import { Shield, Layers3, DollarSign, Users, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Registered Pvt. Ltd.',
      description: 'Legally established company with proper business registration, ensuring reliability and trust for all partnerships.'
    },
    {
      icon: Layers3,
      title: 'End-to-End Solutions',
      description: 'Complete journey from initial design concepts to development, deployment, and ongoing maintenance support.'
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'Clear, upfront pricing with detailed timelines. No hidden costs, no surprises - just honest business practices.'
    },
    {
      icon: Users,
      title: 'Dedicated Team',
      description: 'Experienced professionals with quick communication, regular updates, and commitment to your project success.'
    },
    {
      icon: HeartHandshake,
      title: 'Post-Launch Support',
      description: 'Comprehensive 30-day support included, plus optional maintenance plans to keep your website running smoothly.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden">
      {/* Background Gradient Blobs */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute w-[300px] h-[300px] bg-red-500 rounded-full top-[-50px] left-[-50px] mix-blend-multiply opacity-20 animate-blob"></div>
        <div className="absolute w-[400px] h-[400px] bg-black rounded-full bottom-[-100px] right-[-50px] mix-blend-multiply opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-400 bg-clip-text text-transparent">
              Webbolster
            </span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
            We're not just another web development agency. We're your trusted technology partner 
            committed to delivering exceptional results.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="group bg-gray-50 hover:bg-red-50 border border-gray-100 hover:border-red-300 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-red-100 rounded-lg mr-4 group-hover:bg-red-200 transition-colors duration-300">
                    <Icon className="h-6 w-6 text-red-600 group-hover:text-red-700" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
