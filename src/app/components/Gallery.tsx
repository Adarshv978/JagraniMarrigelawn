// import { useState } from 'react';
// import { motion, AnimatePresence } from 'motion/react';
// import { X, ChevronLeft, ChevronRight } from 'lucide-react';
// import { ImageWithFallback } from './figma/ImageWithFallback';

// const galleryImages = [
//   {
//     id: 1,
//     url: 'https://images.unsplash.com/photo-1640355105827-2aa98e908a7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwc3RhZ2UlMjBkZWNvcmF0aW9uJTIwaW5kaWF8ZW58MXx8fHwxNzczMTM0OTEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//     category: 'Stage Decoration',
//     title: 'Elegant Wedding Stage',
//   },
//   {
//     id: 2,
//     url: 'https://images.unsplash.com/photo-1771992219800-fab697bf0475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwbmlnaHQlMjBsaWdodHMlMjBvdXRkb29yfGVufDF8fHx8MTc3MzEzNDkxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//     category: 'Night Lighting',
//     title: 'Beautiful Night Ambiance',
//   },
//   {
//     id: 3,
//     url: 'https://images.unsplash.com/photo-1565986438088-b7d99e8c8184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwbGF3biUyMHNlYXRpbmclMjBhcnJhbmdlbWVudHxlbnwxfHx8fDE3NzMxMzQ5MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//     category: 'Seating Arrangement',
//     title: 'Premium Seating Setup',
//   },
//   {
//     id: 4,
//     url: 'https://images.unsplash.com/photo-1769812343890-4e406a33cfbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwb3V0ZG9vciUyMHdlZGRpbmclMjB2ZW51ZXxlbnwxfHx8fDE3NzMxMzQ5MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//     category: 'Lawn View',
//     title: 'Outdoor Lawn Setting',
//   },
//   {
//     id: 5,
//     url: 'https://images.unsplash.com/photo-1769812343590-485512e27838?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwaGFsbCUyMGRlY29yYXRlZHxlbnwxfHx8fDE3NzMwNDE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//     category: 'Wedding Setup',
//     title: 'Reception Hall',
//   },
//   {
//     id: 6,
//     url: 'https://images.unsplash.com/photo-1710498689566-868b93f934c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwbWFuZGFwJTIwZGVjb3JhdGlvbiUyMGZsb3dlcnN8ZW58MXx8fHwxNzczMTM0OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//     category: 'Stage Decoration',
//     title: 'Floral Mandap Design',
//   },
// ];

// export function Gallery() {
//   const [selectedImage, setSelectedImage] = useState<number | null>(null);
//   const [filter, setFilter] = useState('All');

//   const categories = ['All', ...Array.from(new Set(galleryImages.map((img) => img.category)))];

//   const filteredImages =
//     filter === 'All'
//       ? galleryImages
//       : galleryImages.filter((img) => img.category === filter);

//   const handlePrevious = () => {
//     if (selectedImage !== null) {
//       const currentIndex = filteredImages.findIndex((img) => img.id === selectedImage);
//       const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
//       setSelectedImage(filteredImages[prevIndex].id);
//     }
//   };

//   const handleNext = () => {
//     if (selectedImage !== null) {
//       const currentIndex = filteredImages.findIndex((img) => img.id === selectedImage);
//       const nextIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
//       setSelectedImage(filteredImages[nextIndex].id);
//     }
//   };

//   return (
//     <section id="gallery" className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Our <span className="text-amber-700">Gallery</span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-amber-700 mx-auto mb-6"></div>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Explore our beautifully decorated venue and see how we transform dreams into reality
//           </p>
//         </motion.div>

//         {/* Category Filter */}
//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           {categories.map((category) => (
//             <button
//               key={category}
//               onClick={() => setFilter(category)}
//               className={`px-6 py-2 rounded-full font-medium transition-all ${
//                 filter === category
//                   ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg'
//                   : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//               }`}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Gallery Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredImages.map((image, index) => (
//             <motion.div
//               key={image.id}
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer aspect-[4/3]"
//               onClick={() => setSelectedImage(image.id)}
//             >
//               <ImageWithFallback
//                 src={image.url}
//                 alt={image.title}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
//                 <span className="text-amber-400 text-sm font-medium mb-1">{image.category}</span>
//                 <h3 className="text-white text-xl font-bold">{image.title}</h3>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Lightbox */}
//         <AnimatePresence>
//           {selectedImage !== null && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
//               onClick={() => setSelectedImage(null)}
//             >
//               <button
//                 onClick={() => setSelectedImage(null)}
//                 className="absolute top-4 right-4 text-white hover:text-amber-400 transition-colors z-10"
//               >
//                 <X className="w-8 h-8" />
//               </button>

//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handlePrevious();
//                 }}
//                 className="absolute left-4 text-white hover:text-amber-400 transition-colors z-10"
//               >
//                 <ChevronLeft className="w-12 h-12" />
//               </button>

//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handleNext();
//                 }}
//                 className="absolute right-4 text-white hover:text-amber-400 transition-colors z-10"
//               >
//                 <ChevronRight className="w-12 h-12" />
//               </button>

//               <motion.div
//                 initial={{ scale: 0.8 }}
//                 animate={{ scale: 1 }}
//                 exit={{ scale: 0.8 }}
//                 className="max-w-5xl max-h-[90vh] w-full"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 {filteredImages.find((img) => img.id === selectedImage) && (
//                   <ImageWithFallback
//                     src={filteredImages.find((img) => img.id === selectedImage)!.url}
//                     alt={filteredImages.find((img) => img.id === selectedImage)!.title}
//                     className="w-full h-full object-contain rounded-lg"
//                   />
//                 )}
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </section>
//   );
// }





import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const galleryItems = [
  {
    id: 1,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1640355105827-2aa98e908a7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwc3RhZ2UlMjBkZWNvcmF0aW9uJTIwaW5kaWF8ZW58MXx8fHwxNzczMTM0OTEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Stage Decoration',
    title: 'Elegant Wedding Stage',
  },
  {
    id: 2,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1771992219800-fab697bf0475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwbmlnaHQlMjBsaWdodHMlMjBvdXRkb29yfGVufDF8fHx8MTc3MzEzNDkxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Night Lighting',
    title: 'Beautiful Night Ambiance',
  },
  {
    id: 3,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1565986438088-b7d99e8c8184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwbGF3biUyMHNlYXRpbmclMjBhcnJhbmdlbWVudHxlbnwxfHx8fDE3NzMxMzQ5MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Seating Arrangement',
    title: 'Premium Seating Setup',
  },
  {
    id: 4,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1769812343890-4e406a33cfbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwb3V0ZG9vciUyMHdlZGRpbmclMjB2ZW51ZXxlbnwxfHx8fDE3NzMxMzQ5MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Lawn View',
    title: 'Outdoor Lawn Setting',
  },
  {
    id: 5,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1769812343590-485512e27838?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwaGFsbCUyMGRlY29yYXRlZHxlbnwxfHx8fDE3NzMwNDE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Wedding Setup',
    title: 'Reception Hall',
  },
  {
    id: 6,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1710498689566-868b93f934c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwbWFuZGFwJTIwZGVjb3JhdGlvbiUyMGZsb3dlcnN8ZW58MXx8fHwxNzczMTM0OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Stage Decoration',
    title: 'Floral Mandap Design',
  },
  {
    id: 7,
    type: 'video',
    url: '/videos/wedding-event.mp4',
    thumbnail: '/videos/wedding-event-thumb.jpg',
    category: 'Event Video',
    title: 'Wedding Highlight Video',
  },
];

type GalleryItem = {
  id: number;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  category: string;
  title: string;
};

export function Gallery() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(galleryItems.map((item) => item.category)))];

  const filteredItems =
    filter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  const selectedItemData = filteredItems.find((item) => item.id === selectedItem);

  const handlePrevious = () => {
    if (selectedItem !== null) {
      const currentIndex = filteredItems.findIndex((item) => item.id === selectedItem);
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
      setSelectedItem(filteredItems[prevIndex].id);
    }
  };

  const handleNext = () => {
    if (selectedItem !== null) {
      const currentIndex = filteredItems.findIndex((item) => item.id === selectedItem);
      const nextIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
      setSelectedItem(filteredItems[nextIndex].id);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-amber-700">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-amber-700 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our beautifully decorated venue and see how we transform dreams into reality
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === category
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer aspect-[4/3]"
              onClick={() => setSelectedItem(item.id)}
            >
              {item.type === 'image' ? (
                <ImageWithFallback
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="relative w-full h-full">
                  <ImageWithFallback
                    src={item.thumbnail || item.url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                      <Play className="w-8 h-8 text-amber-700 ml-1" />
                    </div>
                  </div>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-amber-400 text-sm font-medium mb-1">{item.category}</span>
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedItem !== null && selectedItemData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
              onClick={() => setSelectedItem(null)}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 text-white hover:text-amber-400 transition-colors z-10"
              >
                <X className="w-8 h-8" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevious();
                }}
                className="absolute left-4 text-white hover:text-amber-400 transition-colors z-10"
              >
                <ChevronLeft className="w-12 h-12" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 text-white hover:text-amber-400 transition-colors z-10"
              >
                <ChevronRight className="w-12 h-12" />
              </button>

              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="max-w-5xl max-h-[90vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                {selectedItemData.type === 'image' ? (
                  <ImageWithFallback
                    src={selectedItemData.url}
                    alt={selectedItemData.title}
                    className="w-full h-full object-contain rounded-lg"
                  />
                ) : (
                  <video
                    src={selectedItemData.url}
                    controls
                    autoPlay
                    className="w-full max-h-[90vh] rounded-lg bg-black"
                  >
                    Your browser does not support the video tag.
                  </video>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}