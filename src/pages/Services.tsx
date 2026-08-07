import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import {
  Clock, Zap, Flame, PhoneCall, Lock, Key
} from 'lucide-react';

const services = [
  { id: "depannage", icon: <Clock className="h-12 w-12" />, title: "Dépannage Rapide 24h/7j", text: "Intervention d'urgence pour toutes pannes électriques. Diagnostic précis et réparation immédiate." },
  { id: "installation", icon: <Zap className="h-12 w-12" />, title: "Installation Électrique", text: "Nous réalisons tous types de travaux d'installation électrique pour les logements et les locaux professionnels." },
  { id: "renovation", icon: <i className="fas fa-tools text-5xl"></i>, title: "Rénovation Électrique & Mise en Conformité", text: "Nous intervenons pour mettre à niveau votre réseau électrique, améliorer son fonctionnement et garantir une installation fiable." },
  { id: "eclairage", icon: <i className="fas fa-tree text-5xl"></i>, title: "Éclairage extérieur\nsur mesure", text: "Nous concevons et installons des solutions d'éclairage extérieur sur mesure, pensées pour mettre en valeur vos espaces." },
  { id: "videosurveillance", icon: <i className="fas fa-video text-5xl"></i>, title: "Système de Vidéosurveillance", text: "Nous concevons et installons des systèmes de vidéosurveillance adaptés à vos besoins, pour sécuriser vos locaux." },
  { id: "alarme", icon: <i className="fas fa-shield-alt text-5xl"></i>, title: "Système d'Alarme\net Anti-Intrusion", text: "Nous installons des systèmes d'alarme et anti-intrusion fiables et adaptés, conçus pour protéger vos biens." },
  { id: "incendie", icon: <Flame className="h-12 w-12" />, title: "Système de Sécurité Incendie", text: "Nous concevons, installons et maintenons des systèmes de sécurité incendie adaptés aux exigences des bâtiments." },
  { id: "interphone", icon: <PhoneCall className="h-12 w-12" />, title: "Interphone & visiophone", text: "Nous installons des systèmes d'interphone et de visiophone permettant de contrôler les accès et d'identifier les visiteurs." },
  { id: "service-borne", icon: <i className="fas fa-charging-station text-5xl"></i>, title: "Borne de recharge (VE)", text: "Nous installons des bornes de recharge pour véhicules électriques et hybrides rechargeables, adaptés à vos besoins." },
  { id: "photovoltaique", icon: <i className="fas fa-solar-panel text-5xl"></i>, title: "Panneaux Photovoltaïques", text: "Nous vous accompagnons dans votre projet d'installation de panneaux photovoltaïques pour votre bâtiment." },
  { id: "portail", icon: <Lock className="h-12 w-12" />, title: "Portail Motorisé", text: "Nous vous proposons l'installation et la motorisation de portails, afin de faciliter l'accès à votre propriété." },
  { id: "acces", icon: <Key className="h-12 w-12" />, title: "Contrôle d'Accès", text: "Le contrôle d'accès permet de gérer précisément les entrées et sorties de vos locaux, tout en renforçant la sécurité." },
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-gray">
      {/* Hero Section */}
      <section className="relative py-16 px-6 bg-black overflow-hidden h-[40vh] flex items-center">
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src="/images/shared/hero-electricien-tenue-uniforme-atelier-entreprise-ibrahim-alagha.webp"
            alt="Services électriques professionnels par ibrahim alagha Électricité en Normandie : installation, dépannage, mise en conformité, vidéosurveillance et énergies renouvelables."
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            NOS <span className="text-gold">SERVICES</span>
          </motion.h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-base md:text-lg text-white/70 max-w-3xl mx-auto leading-relaxed px-4">
            Une expertise complète pour tous vos besoins en électricité générale et sécurité.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => navigate(`/service/${service.id}`)}
                className="bg-black p-8 md:p-10 rounded-xl border border-gold/10 hover:border-gold/40 transition-all duration-500 group cursor-pointer flex flex-col items-center text-center min-h-[320px] md:min-h-[400px] justify-between"
              >
                <div className="flex flex-col items-center">
                  <div className="text-gold mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-500 h-12 flex items-center justify-center">
                    {service.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-gold transition-colors leading-tight whitespace-pre-line">
                    {service.title}
                  </h3>
                  <p className="text-white/60 text-sm md:text-base leading-relaxed">{service.text}</p>
                </div>
                <div className="mt-6 md:mt-8 w-full">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-transparent border border-gold text-gold hover:bg-gold hover:text-black px-8 py-3 rounded-[4px] font-bold text-sm transition-all duration-300 w-full"
                  >
                    Voir Détails
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
