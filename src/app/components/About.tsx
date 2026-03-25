import { motion } from 'motion/react';
import { MapPin, Heart, Users, Star } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Prime Location',
      description: 'Located at Godaicha Chauraha, Mahmoodabad, easily accessible',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Beautiful Venue',
      description: 'Spacious and elegantly designed for memorable celebrations',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Large Capacity',
      description: 'Accommodates gatherings of all sizes with comfort',
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Premium Service',
      description: 'Dedicated team ensuring your event is perfect',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-amber-700">Jagrani Marriage Lawn</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-amber-700 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Welcome to Jagrani Marriage Lawn, a premier wedding and event venue located at 
            <span className="font-semibold text-amber-800"> Godaicha Chauraha, Mahmoodabad, District Sitapur, Uttar Pradesh</span>. 
            We pride ourselves on providing a spacious, beautiful, and well-maintained venue perfect for all types of celebrations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-700 rounded-full flex items-center justify-center text-white mb-4 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{feature.title}</h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-amber-700 to-amber-600 rounded-3xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Why Choose Us?</h3>
          <p className="text-lg mb-6 max-w-3xl mx-auto opacity-90">
            At Jagrani Marriage Lawn, we understand that your special day deserves a special place. 
            Our venue offers the perfect blend of traditional elegance and modern amenities, ensuring 
            your celebration is unforgettable. With ample space, beautiful surroundings, and professional 
            service, we make your dream event a reality.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-1">20+</div>
              <div className="text-amber-100">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-1">20+</div>
              <div className="text-amber-100">Events Hosted</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-1">1</div>
              <div className="text-amber-100">Years Experience</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
