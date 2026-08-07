import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';

const projects = [
  {
    id: "borne-recharge-deauville",
    title: "Installation de borne de recharge 22 KW",
    space: "Maison individuelle",
    location: "Deauville",
    image: "/images/projects/borne-recharge-deauville/installation-borne-recharge-22kw-description-deauville.webp",
    alt: "Installation d'une borne de recharge 22 KW pour véhicule électrique dans une propriété résidentielle à Deauville, description du projet électrique.",
  },
  {
    id: "remplacement-tableau-dives",
    title: "Remplacement de tableau électrique – Mise en conformité",
    space: "Maison individuelle",
    location: "Dives-sur-Mer",
    image: "/images/projects/remplacement-tableau-dives-sur-mer/remplacement-tableau-electrique-description-dives-sur-mer.webp",
    alt: "Remplacement d'un tableau électrique ancien et mise en conformité dans une habitation à Dives-sur-mer, description du projet de rénovation électrique.",
  },
  {
    id: "installation-pv-trouville",
    title: "Installation électrique complète & panneaux photovoltaïques",
    space: "Maison neuve",
    location: "Trouville-sur-Mer",
    image: "/images/projects/installation-panneaux-trouville/installation-electrique-panneaux-photovoltaiques-description-trouville.webp",
    alt: "Installation électrique complète et panneaux photovoltaïques pour une maison à Trouville-sur-Mer, description du projet d'énergie solaire.",
  },
  {
    id: "recherche-panne-cabourg",
    title: "Recherche de panne & rétablissement de l'alimentation électrique",
    space: "Maison individuelle",
    location: "Cabourg",
    image: "/images/projects/recherche-panne-cabourg/recherche-panne-retablissement-alimentation-description-cabourg.webp",
    alt: "Recherche de panne électrique et rétablissement de l'alimentation dans une habitation à Cabourg, description du diagnostic et de l'intervention.",
  },
];

const Projects = () => {
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(3);

  const showMore = () => setVisibleCount(prev => Math.min(prev + 3, projects.length));
  const visibleProjects = projects.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-dark-gray">
      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-black overflow-hidden h-[40vh] flex items-center">
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src="/images/projects/electricien-itinérant-avec-sac-et-vehicule-societe-hero-projets.webp"
            alt="Électricien professionnel itinérant avec sac d'outils et véhicule de société en arrière-plan, prêt pour l'intervention sur site."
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
            NOS <span className="text-gold">PROJETS</span>
          </motion.h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-base md:text-lg text-white/70 max-w-3xl mx-auto leading-relaxed px-4">
            Découvrez nos réalisations en électricité, sécurité et solutions techniques dans le Calvados.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => navigate(`/project/${project.id}`)}
                className="group relative h-[380px] md:h-[450px] rounded-xl overflow-hidden border border-gold/10 hover:border-gold/40 transition-all duration-500 cursor-pointer"
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/80 group-hover:bg-black/70 transition-colors duration-300"></div>
                </div>

                <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-8 text-left">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-gold transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <div className="w-12 h-1 bg-gold mb-4 group-hover:w-20 transition-all duration-500"></div>
                    <p className="text-gold text-sm font-bold tracking-wider uppercase mb-1">{project.space}</p>
                    <p className="text-white/60 text-sm italic">📍 {project.location}</p>
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
                    <span className="bg-transparent border border-gold text-gold px-6 py-3 rounded-[4px] font-bold text-center w-full block transition-all group-hover:bg-gold group-hover:text-black text-sm md:text-base">
                      👉 Voir le projet
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {visibleCount < projects.length && (
            <div className="mt-12 md:mt-16 text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={showMore}
                className="inline-flex items-center gap-3 bg-transparent border-2 border-gold text-gold px-8 md:px-10 py-4 rounded-[4px] font-bold text-base md:text-lg hover:bg-gold hover:text-black transition-all group"
              >
                🔍 Afficher plus de projets
                <Plus className="group-hover:rotate-90 transition-transform" />
              </motion.button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projects;
