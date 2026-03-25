import { motion } from 'motion/react';
import { MapPin, Navigation, Phone, Mail, Clock } from 'lucide-react';

export function Location() {
  const address = 'Jagrani Marriage Lawn, Godaicha Chauraha, Mahmoodabad, District Sitapur, Uttar Pradesh';
  
const handleGetDirections = () => {
  window.open(
    "https://www.google.com/maps/place/Maha+Rana+punjabi+dhaba/@27.4016136,81.2010162,3a,75y,111.87h,88.97t/data=!3m7!1e1!3m5!1sUEXCAO0ur804jNYgjmcmHg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D1.0334099454177448%26panoid%3DUEXCAO0ur804jNYgjmcmHg%26yaw%3D111.87404720555267!7i13312!8i6656!4m6!3m5!1s0x399917003d9a398d:0x63c669d09e32b02b!8m2!3d27.4002013!4d81.2000176!16s%2Fg%2F11w7j4s8dw",
    "_blank"
  );
};
  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find <span className="text-amber-700">Our Location</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-amber-700 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Visit us at our conveniently located venue in Mahmoodabad, Sitapur
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl"
          >
      <iframe
  src="https://maps.google.com/maps?q=27.4002013,81.2000176&z=18&output=embed"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Jagrani Marriage Lawn Location"
></iframe>
          </motion.div>

          {/* Location Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-3xl p-8 text-white">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Our Address</h3>
                  <p className="text-amber-50 leading-relaxed">
                    Jagrani Marriage Lawn<br />
                    Godaicha Chauraha, Mahmoodabad<br />
                    District Sitapur, Uttar Pradesh<br />
                    India
                  </p>
                </div>
              </div>
              <button
                onClick={handleGetDirections}
                className="w-full mt-6 bg-white text-amber-700 font-bold py-4 rounded-xl hover:bg-amber-50 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Navigation className="w-5 h-5" />
                Get Directions
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-amber-200 rounded-2xl p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white mb-4">
                  <Phone className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Phone</h4>
                <a href="tel:+919793881864" className="text-amber-700 hover:text-amber-800 block mb-1">
                  +91 97938 81864
                </a>
                <a href="tel:+917052806266" className="text-amber-700 hover:text-amber-800 block">
                  +91 70528 06266
                </a>
              </div>

              <div className="bg-white border-2 border-amber-200 rounded-2xl p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Email</h4>
                <a href="mailto:adarshv978@gmail.com" className="text-amber-700 hover:text-amber-800 break-all">
                  adarshv978@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Visit Us</h4>
                  <p className="text-gray-700 mb-2">Open for site visits:</p>
                  <p className="text-gray-600">Monday - Sunday: 9:00 AM - 8:00 PM</p>
                  <p className="text-sm text-amber-700 mt-2">
                    Please call ahead to schedule a visit
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-100 to-amber-50 rounded-2xl p-6 border-2 border-amber-200">
              <h4 className="font-bold text-gray-900 mb-2">How to Reach</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Located at Godaicha Chauraha - a well-known landmark</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Easily accessible from Mahmoodabad and surrounding areas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Ample parking space available for guests</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}