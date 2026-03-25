import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Rajesh & Priya Sharma',
      event: 'Wedding',
      rating: 5,
      text: 'Jagrani Marriage Lawn made our wedding day absolutely perfect! The spacious venue, beautiful decoration, and professional staff exceeded our expectations. Highly recommended!',
      location: 'Sitapur',
    },
    {
      name: 'Amit Verma',
      event: 'Reception',
      rating: 5,
      text: 'We hosted our daughter\'s reception at Jagrani Marriage Lawn and it was a wonderful experience. The venue is well-maintained, the location is convenient, and the service was excellent.',
      location: 'Mahmoodabad',
    },
    {
      name: 'Sunita & Vikram Singh',
      event: 'Engagement Ceremony',
      rating: 5,
      text: 'Beautiful venue with amazing facilities! The team was very cooperative and helped us plan everything perfectly. Our engagement ceremony was memorable thanks to Jagrani Marriage Lawn.',
      location: 'Lucknow',
    },
    {
      name: 'Deepak Mishra',
      event: 'Birthday Party',
      rating: 5,
      text: 'Organized my father\'s 60th birthday celebration here. The lawn is spacious, well-lit at night, and has excellent parking. Everyone loved the venue. Great value for money!',
      location: 'Sitapur',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="text-amber-700">Clients Say</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-amber-700 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Read testimonials from our happy clients who celebrated their special moments with us
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition-shadow relative"
            >
              <div className="absolute top-6 right-6 text-amber-200">
                <Quote className="w-12 h-12" />
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">
                    {testimonial.event} • {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-4 rounded-full">
            <Star className="w-5 h-5 fill-white" />
            <span className="font-bold text-lg">4.9/5.0</span>
            <span className="opacity-90">Average Rating from 200+ Reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
