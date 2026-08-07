import { motion } from 'motion/react';
import { Zap, Shield, Clock, Award } from 'lucide-react';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          
<img 
  src="/images/shared/hero-electricien-tenue-uniforme-atelier-entreprise-ibrahim-alagha.webp" 
  alt="Ibrahim Alagha, électricien professionnel en tenue de travail, prêt pour une intervention"
  className="w-full h-full object-cover opacity-40 md:object-center  object-[21%]"
/>

          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-dark-gray"></div>
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            L'EXCELLENCE <span className="text-gold">ÉLECTRIQUE</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto mb-10"
          >
            Solutions électriques professionnelles pour particuliers et entreprises à Dives-Sur-Mer et ses environs.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a 
              href="/contact" 
              className="bg-gold text-black px-8 py-4 rounded-[4px] font-bold text-lg hover:bg-white transition-colors duration-300 inline-block"
            >
              DEMANDER UN DEVIS
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="text-center">
              <div className="bg-dark-gray w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 border border-gold/30">
                <Zap className="text-gold h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expertise</h3>
              <p className="text-white/60">Plus de 10 ans d'expérience dans le domaine électrique.</p>
            </div>
            <div className="text-center">
              <div className="bg-dark-gray w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 border border-gold/30">
                <Shield className="text-gold h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Sécurité</h3>
              <p className="text-white/60">Normes NF C 15-100 respectées pour chaque intervention.</p>
            </div>
            <div className="text-center">
              <div className="bg-dark-gray w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 border border-gold/30">
                <Clock className="text-gold h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Réactivité</h3>
              <p className="text-white/60">Interventions rapides et dépannages d'urgence.</p>
            </div>
            <div className="text-center">
              <div className="bg-dark-gray w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 border border-gold/30">
                <Award className="text-gold h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Qualité</h3>
              <p className="text-white/60">Matériel de haute qualité et finitions soignées.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-gold text-sm font-bold tracking-[0.3em] mb-4">À PROPOS DE NOUS</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Votre partenaire de confiance pour tous vos travaux électriques.</h3>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Basée à Dives-Sur-Mer, ALAGHA ÉLECTRICITÉ accompagne les particuliers et les professionnels dans leurs projets de construction, de rénovation et de maintenance électrique. 
              Notre engagement : vous fournir un service irréprochable, sécurisé et durable.
            </p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-gold rounded-full mr-4"></div>
                <span>Installation complète neuf & rénovation</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-gold rounded-full mr-4"></div>
                <span>Mise aux normes & tableaux électriques</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-gold rounded-full mr-4"></div>
                <span>Domotique & éclairage intelligent</span>
              </li>
            </ul>
            <a href="/service" className="text-gold font-bold border-b border-gold pb-1 hover:text-white hover:border-white transition-all">
              DÉCOUVRIR NOS SERVICES
            </a>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold z-0"></div>
            <div className="relative z-10 overflow-hidden">
              <img 
               src="/images/home/vehicule-societe-ibrahim-alagha-devant-maison-client-intervention.webp"
               alt="Véhicule de la société Ibrahim Alagha Électricité stationné devant une maison cliente, prêt pour une intervention électrique, représentant la fiabilité et la réactivité de l'entreprise."
               className="relative z-10 w-full h-auto transition-transform duration-700 hover:scale-105"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-gold text-sm font-bold tracking-[0.3em] mb-4 uppercase">Nos Services</h2>
            <h3 className="text-3xl md:text-5xl font-bold">Solutions Électriques Complètes</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Installation Résidentielle",
                desc: "Installation complète pour maisons neuves ou en rénovation, incluant tableaux et appareillage.",
                img: "/images/home/service-installation-electrique-residentielle-alagha.webp",
                alt: "Installation électrique résidentielle réalisée par ALAGHA Électricité"
              },
              {
                title: "Dépannage & Maintenance",
                desc: "Intervention rapide pour tous vos problèmes électriques et maintenance préventive.",
                img: "/images/home/service-depannage-electrique-urgence-maintenance-ibrahim-alagha.webp",
                alt: "Dépannage électrique d'urgence et maintenance par Ibrahim Alagha"
              },
              {
                title: "Mise en Conformité",
                desc: "Mise aux normes de vos installations anciennes pour garantir votre sécurité.",
                img: "/images/home/service-mise-en-conformite-electrique-normes-ibrahim-alagha.webp",
                alt: "Mise en conformité électrique aux normes NF C 15-100 par ALAGHA Électricité"
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-dark-gray border border-gold/10 rounded-lg overflow-hidden group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.img}
                    alt={service.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-4 text-gold">{service.title}</h4>
                  <p className="text-white/60 mb-6">{service.desc}</p>
                  <a href="/service" className="text-white font-bold text-sm hover:text-gold transition-colors flex items-center">
                    EN SAVOIR PLUS <span className="ml-2">→</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/home/pret-a-demarrer-projet-electrique-alagha-electricite.webp"
            alt="Prêt à démarrer votre projet électrique avec ALAGHA Électricité"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gold/10 mix-blend-overlay"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Prêt à démarrer votre projet ?</h2>
          <p className="text-xl text-white/80 mb-12">
            Contactez-nous dès aujourd'hui pour une étude personnalisée et un devis gratuit.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a 
              href="/contact" 
              className="bg-gold text-black px-10 py-4 rounded-[4px] font-bold text-lg hover:bg-white transition-colors duration-300"
            >
              NOUS CONTACTER
            </a>
            <a 
              href="tel:0629162635" 
              className="border border-gold text-gold px-10 py-4 rounded-[4px] font-bold text-lg hover:bg-gold hover:text-black transition-all duration-300"
            >
              06 29 16 26 35
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
