import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from './LanguageContext';

/* =========================
   🎥 VIDEO AUTOPLAY
========================= */
type AutoPlayVideoProps = {
  src: string;
};

const AutoPlayVideo: React.FC<AutoPlayVideoProps> = ({ src }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';

    const play = () => {
      video.play().catch(() => {});
    };

    video.addEventListener('canplay', play);
    return () => video.removeEventListener('canplay', play);
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="auto"
      className="w-full h-96 object-cover rounded-lg shadow-lg"
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

/* =========================
   🧩 TYPES
========================= */
type ImageMoment = {
  id: number;
  titleFr: string;
  titleEn: string;
  image: string;
};

type VideoMoment = {
  id: number;
  titleFr: string;
  titleEn: string;
  videoUrl: string;
};

/* =========================
   🧠 COMPONENT
========================= */
const MomentsSection: React.FC = () => {
  const { lang } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  /* 📸 IMAGES (6) */
  const images: ImageMoment[] = [
    {
      id: 1,
      titleFr: 'À la maison',
      titleEn: 'At home',
      image: 'https://ik.imagekit.io/wvlb7dccz/WhatsApp%20Image%202026-01-10%20at%2018.17.38%20(2).jpeg',
    },
    {
      id: 2,
      titleFr: 'Au café',
      titleEn: 'At the coffee shop',
      image: 'https://ik.imagekit.io/wvlb7dccz/WhatsApp%20Image%202026-01-10%20at%2018.17.40%20(1).jpeg',
    },
    {
      id: 3,
      titleFr: 'Au travail',
      titleEn: 'At work',
      image: 'https://ik.imagekit.io/wvlb7dccz/WhatsApp%20Image%202026-01-10%20at%2018.17.39%20(1).jpeg',
    },
    {
      id: 4,
      titleFr: 'Moments de partage',
      titleEn: 'Shared moments',
      image: 'https://ik.imagekit.io/wvlb7dccz/WhatsApp%20Image%202026-01-10%20at%2018.17.38.jpeg',
    },
    {
      id: 5,
      titleFr: 'Moments de partage',
      titleEn: 'Shared moments',
      image: 'https://ik.imagekit.io/wvlb7dccz/WhatsApp%20Image%202026-01-10%20at%2018.17.38%20(1).jpeg',
    },
    {
      id: 6,
      titleFr: 'Moments de partage',
      titleEn: 'Shared moments',
      image: 'https://ik.imagekit.io/wvlb7dccz/WhatsApp%20Image%202026-01-10%20at%2018.17.39.jpeg',
    },
  ];

  /* 🎥 VIDEOS */
  const videos: VideoMoment[] = [
    {
      id: 7,
      titleFr: 'L’art du café',
      titleEn: 'The art of coffee',
      videoUrl: '/videos/video1.mp4',
    },
    {
      id: 8,
      titleFr: 'Savoir-faire FAMICO',
      titleEn: 'FAMICO craftsmanship',
      videoUrl: '/videos/video2.mp4',
    },
  ];

  return (
    <>
      {/* =========================
          📸 MOMENTS
      ========================= */}
      <section id="moments" className="py-20 bg-white" ref={ref}>
        <div className="max-w-7xl mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-red-600 mb-4">
              {lang === 'FR' ? 'Moments FAMICO' : 'FAMICO Moments'}
            </h2>
            <p className="text-gray-600 max-w-4xl mx-auto text-lg">
              {lang === 'FR'
                ? 'Chaque tasse de café FAMICO accompagne vos instants du quotidien.'
                : 'Every cup of FAMICO coffee enhances your everyday moments.'}
            </p>
          </motion.div>

          {/* IMAGES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {images.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src={item.image}
                  alt={lang === 'FR' ? item.titleFr : item.titleEn}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <h3 className="text-white text-lg font-semibold text-center px-4">
                    {lang === 'FR' ? item.titleFr : item.titleEn}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          {/* VIDEOS */}
          <div className="flex flex-col md:flex-row gap-10 justify-center">
            {videos.map(video => (
              <div key={video.id} className="w-full md:w-1/2">
                <AutoPlayVideo src={video.videoUrl} />
                <h3 className="text-center mt-4 font-semibold text-gray-800">
                  {lang === 'FR' ? video.titleFr : video.titleEn}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================
          📖 NOTRE HISTOIRE
      ========================= */}
      <section id="histoire" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-red-600 mb-4">
              {lang === 'FR' ? 'Notre Histoire' : 'Our Story'}
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
              {lang === 'FR' ? (
                <>
                  Depuis 1973, l’établissement figurait parmi les premiers torréfacteurs traditionnels spécialisés dans la torréfaction du café vert.<br /><br />
                  Jusqu'à la création de FAMICO, marque incontournable du café sur le marché algérien, fondée le 28 août 2007, Café FAMICO s’est imposé comme Maître Torréfacteur à l’échelle nationale, sans jamais perdre l’amour du produit qui caractérise le travail de l’artisan.<br /><br />
                  La torréfaction est un art que Café FAMICO perfectionne depuis sa création. Notre système de fabrication, guidé par l’expérience, garantit stabilité et régularité pour un café toujours frais et d’une qualité constante.
                </>
              ) : (
                <>
                  Since 1973, the establishment has been among the first traditional roasters specializing in green coffee roasting.<br /><br />
                  With the creation of FAMICO—now a leading coffee brand in the Algerian market, founded on August 28, 2007—Café FAMICO established itself as a Master Roaster nationwide, while preserving the passion for the product that defines true craftsmanship.<br /><br />
                  Roasting is an art that Café FAMICO has refined since its inception. Our experience-driven production system ensures stability and consistency, delivering coffee that is always fresh and of constant quality.
                </>
              )}
            </p>
          </motion.div>

        </div>
      </section>
    </>
  );
};

export default MomentsSection;
