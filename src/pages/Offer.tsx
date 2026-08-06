import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const offers = [
  {
    id: 1,
    title: "Borne de recharge",
    subtitle: "Véhicule électrique",
    description: "Installation complète 7,6 kW\nÀ partir de 279 €",
    image: "/images/shared/offre-borne-recharge-7-6kw-32a-alagha-electricite.webp",
    alt: "Offre borne de recharge véhicule électrique 7.6kW 32A - ALAGHA Électricité"
  },
  {
    id: 2,
    title: "Vidéosurveillance",
    subtitle: "Kit complet intérieur / extérieur",
    description: "Installation et configuration incluse\nÀ partir de 139 €",
    image: "/images/offers/offre-kit-videosurveillance-securite-maison-alagha.webp",
    alt: "Offre kit vidéosurveillance sécurité maison - ALAGHA Électricité"
  },
  {
    id: 3,
    title: "Diagnostic électrique",
    subtitle: "Professionnel & Certifié",
    description: "Analyse complète NFC 15-100\n100% GRATUIT",
    image: "/images/offers/offre-diagnostic-electrique-gratuit-professionnel-ibrahim-alagha.webp",
    alt: "Offre diagnostic électrique gratuit professionnel par Ibrahim Alagha"
  },
];

const Offer = () => {
  return (
    <div className="min-h-screen py-20 px-6 relative">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/offers/bg-offres-speciales-noel-motifs-dores-line-art-alagha.png"
          alt="Fond d'écran pour offres spéciales de Noël, motifs dorés line-art sur fond noir."
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-dark-gray/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <span style={{ color: '#C0C0C0' }}>NOS OFFRES DE </span>
          <span className="inline-block" style={{ color: '#D4AF37', borderBottom: '2px solid #D4AF37', paddingBottom: '4px' }}>
            SEPTEMBRE
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-16" style={{ color: '#888' }}>
          Des solutions professionnelles à des prix exceptionnels
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <Link
              key={offer.id}
              to={`/offer/${offer.id}`}
              className="group relative h-[500px] rounded-xl overflow-hidden border border-gold/20 block"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={offer.image}
                  alt={offer.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/75 group-hover:bg-black/65 transition-colors duration-300"></div>
              </div>

              <div className="relative z-10 h-full flex flex-col justify-between p-8 text-left">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-1 group-hover:text-gold transition-colors leading-tight">
                    {offer.title}
                  </h3>
                  <p className="text-gold text-sm font-bold tracking-wider uppercase mb-4 opacity-80">
                    {offer.subtitle}
                  </p>
                  <div className="w-12 h-1 bg-gold mb-6 group-hover:w-20 transition-all duration-500"></div>
                  <p className="text-white/70 text-lg leading-relaxed whitespace-pre-line">
                    {offer.description}
                  </p>
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
                  <span className="bg-gold text-black px-6 py-4 rounded-[4px] font-bold text-center w-full block transition-colors group-hover:bg-white">
                    Voir Détails
                  </span>
                </motion.div>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Offer;