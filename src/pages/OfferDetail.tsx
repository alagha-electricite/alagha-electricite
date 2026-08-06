import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const offerDetails = {
  "1": {
    motif: "offre 1 - Borne de recharge VE 7.6 Kw 32A",
    titleLine1: "Borne de recharge voiture électrique",
    titleLine2: "Solution clé en main",
    description: "Nous installons une borne de recharge 7,6 kW (32 ampères), adaptée aux véhicules électriques et hybrides rechargeables.",
    sectionTitle: "🔧 Prestation incluse :",
    items: [
      "Borne de recharge 7,6 kW – 32A",
      "Protections électriques conformes (disjoncteur, différentiel)",
      "Câble d'alimentation et accessoires de fixation",
      "Installation complète et mise en service",
      "Garantie 1 an sur l'installation"
    ],
    info: "🌧️ La borne est étanche et peut être installée en intérieur ou en extérieur.",
    price: "279 € TTC",
    note: "Ce tarif s'applique pour une installation à proximité immédiate du tableau électrique (environ 1 mètre).",
    image: "/images/shared/offre-borne-recharge-7-6kw-32a-alagha-electricite.webp",
    alt: "Borne de recharge véhicule électrique 7.6kW 32A installée par ALAGHA Électricité"
  },
  "2": {
    motif: "offre 2 - Kit de vidéosurveillance NVR 2 CAM",
    titleLine1: "Kit de vidéosurveillance",
    titleLine2: "Intérieur / Extérieur – Clé en main",
    description: "Nous proposons un kit de vidéosurveillance complet, prêt à l'emploi, incluant le matériel, l'installation et la configuration.",
    sectionTitle: "🔧 Composition du kit :",
    items: [
      "NVR 8 canaux",
      "2 caméras Wi-Fi 6 MP (vision 3+3*)",
      "Accessoires de fixation inclus",
      "Installation et configuration complètes"
    ],
    info: "📡 Portée Wi-Fi : 10-15m (1 mur), 5-10m (2 murs).",
    price: "139 € TTC",
    note: "Ce tarif s'applique si une alimentation électrique est disponible à moins de 3 mètres.",
    image: "/images/offers/offre-kit-videosurveillance-securite-maison-alagha.webp",
    alt: "Kit vidéosurveillance sécurité maison installé par ALAGHA Électricité"
  },
  "3": {
    motif: "offre 3 - Diagnostic électrique",
    titleLine1: "Diagnostic électrique professionnel",
    titleLine2: "100 % gratuit",
    description: "Analyse complète de votre installation selon la norme française NFC 15-100.",
    sectionTitle: "Ce diagnostic permet de :",
    items: [
      "Identifier les installations défectueuses ou vétustes",
      "Vérifier les points essentiels de sécurité",
      "Détecter les risques potentiels d'incendie"
    ],
    info: "📜 À l'issue, vous recevez un rapport détaillé avec les recommandations techniques.",
    price: "GRATUIT",
    note: "Un devis de mise en conformité vous sera proposé sans aucune obligation.",
    image: "/images/offers/offre-diagnostic-electrique-gratuit-professionnel-ibrahim-alagha.webp",
    alt: "Diagnostic électrique gratuit et professionnel par Ibrahim Alagha"
  }
};

const OfferDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const offer = offerDetails[id as keyof typeof offerDetails];

  if (!offer) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Offre non trouvée</h2>
          <Link to="/offer" className="text-gold hover:underline">Retour aux offres</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-gray py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <Link to="/offer" className="flex items-center text-gold mb-12 hover:text-white transition-colors group">
          <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          Retour aux offres
        </Link>

        <div className="bg-black border border-gold/20 rounded-2xl overflow-hidden shadow-2xl">
          <div className="h-[300px] md:h-[450px] relative">
            <img 
              src={offer.image}
              alt={offer.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <h1 className="text-3xl md:text-5xl font-bold text-gold leading-tight">
                <span className="block">{offer.titleLine1}</span>
                <span className="block text-2xl md:text-4xl mt-2 opacity-90">{offer.titleLine2}</span>
              </h1>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <p className="text-xl text-white/80 mb-10 leading-relaxed">{offer.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-2xl font-bold text-gold mb-6">{offer.sectionTitle}</h4>
                <ul className="space-y-4 mb-8">
                  {offer.items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-white/90">
                      <CheckCircle2 className="text-gold mr-3 h-5 w-5 flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-dark-gray/50 p-6 rounded-xl border border-gold/10 text-white/80 italic">
                  {offer.info}
                </div>
              </div>
              <div className="flex flex-col justify-center items-center md:items-end text-center md:text-right">
                <div className="mb-8">
                  <span className="text-white/60 text-sm uppercase tracking-widest block mb-2">Prix de l'offre</span>
                  <div className="text-5xl md:text-7xl font-black text-gold tracking-tighter">{offer.price}</div>
                </div>
                <p className="text-white/50 text-sm max-w-[300px] mb-10">{offer.note}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gold text-black px-12 py-4 rounded-[4px] font-bold text-xl hover:bg-white transition-colors w-full md:w-auto"
                  onClick={() => navigate(`/contact?motif=${encodeURIComponent(offer.motif)}`)}
                >
                  PROFITER DE L'OFFRE
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferDetail;
