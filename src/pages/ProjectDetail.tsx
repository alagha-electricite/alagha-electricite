import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkBreaks from 'remark-breaks';

const projectDetails = {
  "borne-recharge-deauville": {
    title: "Installation de borne de recharge 22 KW",
    space: "Maison individuelle",
    location: "Deauville",
    gallery: [
      "/images/projects/borne-recharge-deauville/installation-borne-recharge-22kw-description-deauville.webp",
      "/images/projects/borne-recharge-deauville/installation-borne-recharge-22kw-contraintes-deauville.webp",
      "/images/projects/borne-recharge-deauville/installation-borne-recharge-22kw-solution-mise-en-place-deauville.webp",
      "/images/projects/borne-recharge-deauville/installation-borne-recharge-22kw-resultat-deauville.webp",
    ],
    blocks: [
      {
        title: "📝 Description du projet",
        text: "Installation d'une **borne de recharge 22 KW** pour un usage résidentiel, avec **raccordement direct** au tableau électrique.\n\nLe projet a été réalisé dans le **respect strict des normes**, avec une attention particulière portée à la **sécurité** et à la **qualité** de l'installation.",
        image: "/images/projects/borne-recharge-deauville/installation-borne-recharge-22kw-description-deauville.webp"
      },
      {
        title: "⚠️ Contraintes rencontrées",
        text: "- **Distance importante** entre le tableau électrique et le point d'installation\n- Passage du câble dans un **espace limité**\n- **Adaptation nécessaire** de la protection électrique existante",
        image: "/images/projects/borne-recharge-deauville/installation-borne-recharge-22kw-contraintes-deauville.webp"
      },
      {
        title: "🛠️ Solution mise en place",
        text: "- Mise en place d'une **ligne dédiée** pour la borne\n- Installation des **protections électriques adaptées**\n- Passage de câble **discret et sécurisé**\n- Fixation sur pied **propre et durable**\n- **Configuration et mise en service** complète",
        image: "/images/projects/borne-recharge-deauville/installation-borne-recharge-22kw-solution-mise-en-place-deauville.webp"
      },
      {
        title: "✅ Résultat",
        text: "- Recharge **rapide (22 KW)** et **sécurisée**\n- Installation **100% conforme** aux normes NF C 15-100\n- Utilisation **simple et intuitive** au quotidien\n- Intégration **propre et esthétique** dans l'environnement",
        image: "/images/projects/borne-recharge-deauville/installation-borne-recharge-22kw-resultat-deauville.webp"
      }
    ],
    cta: "🎯 Besoin d'une installation similaire ?",
    buttonText: "👉 Demandez votre devis gratuit et sans engagement",
    motif: "Borne de recharge pour véhicules électriques (VE)"
  },
  "remplacement-tableau-dives": {
    title: "Remplacement de tableau électrique – Mise en conformité",
    space: "Maison individuelle",
    location: "Dives-sur-mer",
    gallery: [
      "/images/projects/remplacement-tableau-dives-sur-mer/remplacement-tableau-electrique-description-dives-sur-mer.webp",
      "/images/projects/remplacement-tableau-dives-sur-mer/remplacement-tableau-electrique-contraintes-dives-sur-mer.webp",
      "/images/projects/remplacement-tableau-dives-sur-mer/remplacement-tableau-electrique-solution-dives-sur-mer.webp",
      "/images/projects/remplacement-tableau-dives-sur-mer/remplacement-tableau-electrique-resultat-dives-sur-mer.webp",
    ],
    blocks: [
      {
        title: "📝 Description du projet",
        text: "Remplacement d'un **ancien tableau électrique à 2 rangées** par un **nouveau tableau moderne à 3 rangées**, plus sécurisé, mieux organisé et adapté aux besoins actuels de l'habitation.\n\nLe client souhaitait une **installation plus fiable**, avec des protections modernes et une meilleure capacité d'évolution pour les futurs équipements électriques.\n\nL'intervention a été réalisée dans le **respect des normes**, avec une attention particulière portée à la **sécurité**, à la **conformité** et à la **qualité des finitions**.",
        image: "/images/projects/remplacement-tableau-dives-sur-mer/remplacement-tableau-electrique-description-dives-sur-mer.webp"
      },
      {
        title: "⚠️ Contraintes rencontrées",
        text: "- Ancien tableau devenu **insuffisant** pour les besoins actifs\n- Protections **obsolètes** et organisation limitée\n- Nécessité de conserver l'alimentation avec **interruption minimale**\n- **Réorganisation complète** des circuits existants",
        image: "/images/projects/remplacement-tableau-dives-sur-mer/remplacement-tableau-electrique-contraintes-dives-sur-mer.webp"
      },
      {
        title: "🛠️ Solution mise en place",
        text: "- Dépose de l'ancien tableau électrique\n- Installation d'un **nouveau tableau 3 rangées**\n- Mise en place de **protections modernes adaptées** (disjoncteurs, interrupteurs différentiels)\n- **Réorganisation complète** des circuits\n- **Identification claire** des départs\n- **Vérification finale** et contrôle de conformité",
        image: "/images/projects/remplacement-tableau-dives-sur-mer/remplacement-tableau-electrique-solution-dives-sur-mer.webp"
      },
      {
        title: "✅ Résultat",
        text: "- Installation **plus sûre** et **conforme aux normes**\n- Tableau électrique **moderne**, **évolutif** et mieux protégé\n- **Meilleure répartition** des circuits\n- **Préparation idéale** pour de futurs équipements\n- Finition **propre**, **claire** et **durable**",
        image: "/images/projects/remplacement-tableau-dives-sur-mer/remplacement-tableau-electrique-resultat-dives-sur-mer.webp"
      }
    ],
    cta: "🎯 Vous avez un tableau ancien à remplacer ?",
    buttonText: "👉 Demandez votre devis gratuit et sans engagement",
    motif: "Rénovation Électrique & Mise en Conformité"
  },
  "installation-pv-trouville": {
    title: "Installation électrique complète & panneaux photovoltaïques",
    space: "Maison neuve",
    location: "Trouville-sur-Mer",
    gallery: [
      "/images/projects/installation-panneaux-trouville/installation-electrique-panneaux-photovoltaiques-description-trouville.webp",
      "/images/projects/installation-panneaux-trouville/installation-electrique-panneaux-photovoltaiques-contraintes-trouville.webp",
      "/images/projects/installation-panneaux-trouville/installation-electrique-panneaux-photovoltaiques-solution-trouville.webp",
      "/images/projects/installation-panneaux-trouville/installation-electrique-panneaux-photovoltaiques-resultat-trouville.webp",
    ],
    blocks: [
      {
        title: "📝 Description du projet",
        text: "Réalisation d'une **installation électrique complète** pour une maison neuve, incluant la mise en place d'un système de **panneaux photovoltaïques** pour la production d'énergie.\n\nLe projet a été conçu dès le départ pour offrir une installation **moderne, évolutive et économe en énergie**, parfaitement adaptée aux besoins actuels et futurs des occupants.\n\nL'ensemble des travaux a été réalisé avec une attention particulière portée à la **qualité**, à la **sécurité** et à l'**optimisation énergétique**.",
        image: "/images/projects/installation-panneaux-trouville/installation-electrique-panneaux-photovoltaiques-description-trouville.webp"
      },
      {
        title: "⚠️ Contraintes rencontrées",
        text: "- **Coordination** avec les différents corps de métier sur chantier neuf\n- **Optimisation** des passages de gaines avant fermeture des murs\n- **Intégration** du système photovoltaïque dans l'installation électrique\n- **Répartition équilibrée** des circuits pour une consommation maîtrisée",
        image: "/images/projects/installation-panneaux-trouville/installation-electrique-panneaux-photovoltaiques-contraintes-trouville.webp"
      },
      {
        title: "🛠️ Solution mise en place",
        text: "- Réalisation complète de l'installation électrique (**câblage, prises, éclairage, circuits spécialisés**)\n- Installation d'un **tableau électrique moderne** et évolutif\n- Mise en place des **protections conformes** aux normes\n- Installation de **panneaux photovoltaïques** en toiture\n- Raccordement de l'**onduleur** et du système de production\n- Préparation pour **autoconsommation énergétique**\n- **Tests complets** et mise en service",
        image: "/images/projects/installation-panneaux-trouville/installation-electrique-panneaux-photovoltaiques-solution-trouville.webp"
      },
      {
        title: "✅ Résultat",
        text: "- Installation électrique **neuve, fiable et conforme**\n- **Production d'énergie solaire** intégrée\n- **Réduction** de la consommation énergétique\n- Système **évolutif** et adapté aux besoins futurs\n- Finition **propre** et installation optimisée",
        image: "/images/projects/installation-panneaux-trouville/installation-electrique-panneaux-photovoltaiques-resultat-trouville.webp"
      }
    ],
    cta: "🎯 Vous construisez ou rénovez votre maison ?",
    buttonText: "👉 Demandez votre devis gratuit et sans engagement",
    motif: "Installation Électrique"
  },
  "recherche-panne-cabourg": {
    title: "Recherche de panne & rétablissement de l'alimentation électrique",
    space: "Maison individuelle",
    location: "Cabourg",
    gallery: [
      "/images/projects/recherche-panne-cabourg/recherche-panne-retablissement-alimentation-description-cabourg.webp",
      "/images/projects/recherche-panne-cabourg/recherche-panne-retablissement-alimentation-contraintes-cabourg.webp",
      "/images/projects/recherche-panne-cabourg/recherche-panne-retablissement-alimentation-solution-cabourg.webp",
      "/images/projects/recherche-panne-cabourg/recherche-panne-retablissement-alimentation-resultat-cabourg.webp",
    ],
    blocks: [
      {
        title: "📝 Description du projet",
        text: "**Intervention rapide** suite à une **coupure partielle d'électricité** dans une maison individuelle, affectant une grande partie de l'habitation.\n\nLe client constatait une **perte d'alimentation** sur plusieurs zones de la maison, sans origine clairement identifiable.\n\nL'objectif était de **localiser précisément la panne**, **sécuriser l'installation** et rétablir un fonctionnement normal dans les meilleurs délais.",
        image: "/images/projects/recherche-panne-cabourg/recherche-panne-retablissement-alimentation-description-cabourg.webp"
      },
      {
        title: "⚠️ Contraintes rencontrées",
        text: "- **Origine de la panne** non visible immédiatement\n- Plusieurs circuits potentiellement concernés\n- **Vérification nécessaire** de plusieurs équipements électriques\n- **Intervention rapide** demandée pour **rétablir le confort** du logement",
        image: "/images/projects/recherche-panne-cabourg/recherche-panne-retablissement-alimentation-contraintes-cabourg.webp"
      },
      {
        title: "🛠️ Solution mise en place",
        text: "- **Contrôle complet** du tableau électrique\n- Vérification des **protections et disjoncteurs**\n- Tests des différents circuits concernés\n- **Recherche ciblée** sur plusieurs équipements\n- **Identification précise** de l'élément défectueux\n- **Réparation de la panne** et remise en service sécurisée",
        image: "/images/projects/recherche-panne-cabourg/recherche-panne-retablissement-alimentation-solution-cabourg.webp"
      },
      {
        title: "✅ Résultat",
        text: "- **Alimentation électrique rétablie** rapidement\n- Installation **sécurisée et vérifiée**\n- **Origine de la panne** clairement identifiée\n- **Fonctionnement normal** retrouvé dans toute la maison\n- Intervention **propre, rapide et durable**",
        image: "/images/projects/recherche-panne-cabourg/recherche-panne-retablissement-alimentation-resultat-cabourg.webp"
      }
    ],
    cta: "🎯 Une panne électrique chez vous ?",
    buttonText: "👉 Demandez une intervention rapide et un devis gratuit",
    motif: "Dépannage Rapide 24h/7j"
  }
};

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const project = projectDetails[id as keyof typeof projectDetails];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-dark-gray pt-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Projet non trouvé</h2>
          <Link to="/project" className="text-gold hover:underline">Retour aux projets</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-gray py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <Link to="/project" className="relative z-10 flex items-center text-gold mb-12 hover:text-white transition-colors group">
          <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          Retour aux projets
        </Link>

        <div className="mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-gold mb-4"
          >
            {project.title}
          </motion.h1>
          <div className="flex flex-col md:flex-row gap-4 text-white/70 text-lg">
            <span className="font-bold text-white uppercase tracking-wider">{project.space}</span>
            <span className="hidden md:inline text-gold">|</span>
            <span>📍 {project.location}</span>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-24 relative z-10">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">📷 Galerie</h2>
          <div className="flex overflow-x-auto pb-6 gap-6 scrollbar-hide snap-x">
            {project.gallery.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedImage(img)}
                className="flex-shrink-0 w-72 md:w-80 h-72 rounded-xl overflow-hidden shadow-lg border border-gold/20 cursor-pointer group relative snap-start"
              >
                <img
                  src={img}
                  alt={`Photo du projet ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 transition-colors duration-300"></div>
              </motion.div>
            ))}
          </div>
          <p className="text-white/40 text-sm mt-2 italic md:hidden">← Glissez pour voir plus de photos →</p>
        </div>

        {/* Content Blocks */}
        <div className="space-y-32">
          {project.blocks.map((block, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
            >
              <div className="w-full md:w-1/2 relative z-10">
                <div
                  className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold/20 group cursor-pointer"
                  onClick={() => setSelectedImage(block.image)}
                >
                  <img
                    src={block.image}
                    alt={block.title}
                    className="w-full h-[350px] md:h-[450px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-gold text-black px-6 py-2 rounded-full font-bold shadow-xl flex items-center gap-2">
                      <X size={20} className="rotate-45" /> Agrandir
                    </span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-6 text-left">
                <h2 className="text-3xl font-bold text-gold">{block.title}</h2>
                <div className="w-16 h-1 bg-gold/50"></div>
                <div className="text-lg text-white/70 leading-relaxed prose prose-invert max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkBreaks]}>{block.text}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center py-24 border-t border-gold/10 mt-24">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl md:text-3xl font-bold text-white mb-10"
          >
            {project.cta}
          </motion.h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gold text-black px-12 py-5 rounded-[4px] font-bold text-xl hover:bg-white transition-colors shadow-xl"
            onClick={() => navigate(`/contact?motif=${encodeURIComponent(project.motif)}`)}
          >
            {project.buttonText}
          </motion.button>
        </div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Vue agrandie du projet"
                className="max-w-full max-h-[90vh] object-contain rounded-lg border border-white/10"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 md:-right-12 text-white hover:text-gold transition-colors p-2"
              >
                <X size={40} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
