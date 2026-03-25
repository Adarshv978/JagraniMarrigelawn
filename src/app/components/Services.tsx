import { motion } from 'motion/react';
import {
  Heart,
  Gift,
  Sparkles,
  Cake,
  Music,
  Utensils,
  Car,
  Lightbulb,
} from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: <Heart className="w-10 h-10" />,
      title: 'Wedding Booking',
      description: 'Complete wedding venue arrangements with customized setup',
    },
    {
      icon: <Gift className="w-10 h-10" />,
      title: 'Reception Events',
      description: 'Elegant reception halls for your special celebrations',
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: 'Engagement Ceremonies',
      description: 'Intimate and beautiful settings for your engagement',
    },
    {
      icon: <Cake className="w-10 h-10" />,
      title: 'Birthday & Anniversary Parties',
      description: 'Memorable celebrations for all your special occasions',
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: 'Decoration Setup',
      description: 'Professional decoration services tailored to your theme',
    },
    {
      icon: <Utensils className="w-10 h-10" />,
      title: 'Catering Support',
      description: 'Assistance in arranging quality catering services',
    },
    {
      icon: <Car className="w-10 h-10" />,
      title: 'Parking Facility',
      description: 'Ample parking space for your guests\' convenience',
    },
    {
      icon: <Music className="w-10 h-10" />,
      title: 'Lighting & Sound',
      description: 'Professional audio-visual equipment and lighting arrangements',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-amber-700">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-amber-700 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive services to make your event seamless and memorable
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all group"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl flex items-center justify-center text-white mb-4 mx-auto group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 rounded-3xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="text-3xl font-bold mb-4">Need a Custom Package?</h3>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
            We understand every event is unique. Contact us to discuss your specific requirements 
            and get a personalized package tailored to your needs and budget.
          </p>
          <button
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-white text-amber-700 rounded-full font-bold hover:bg-amber-50 transition-all shadow-lg hover:shadow-xl"
          >
            Contact Us Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
