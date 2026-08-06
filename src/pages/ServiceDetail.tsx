import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, PhoneCall } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkBreaks from 'remark-breaks';

const P1 = "/images/services/service-a-qui-s-adresse-particuliers-professionnels-alagha.jpg";
const P2 = "/images/services/service-realisation-concrete-installation-electrique-ibrahim-alagha.png";
const P3 = "/images/services/service-deroulement-intervention-electrique-etapes-ibrahim-alagha.png";
const P4 = "/images/services/service-pourquoi-choisir-ibrahim-alagha-electricite-experience-fiabilite.png";
const P5 = "/images/services/service-securite-conformite-normes-nf-c-15-100-alagha.png";
const P6 = "/images/services/service-tarifs-avantage-nouveaux-clients-alagha-electricite.png";
const P7 = "/images/services/service-zone-intervention-normandie-calvados-alagha.png";

const serviceDetails = {
  "depannage": {
    title: "🚨 Dépannage électrique rapide – 24h/7j",
    shortText: "Intervention rapide, efficace et à prix attractif.",
    topButton: "👉 Demander une intervention",
    bottomButton: "👉 Contactez-nous pour une intervention rapide",
    blocks: [
      {
        title: "Présentation du service",
        text: "Une **panne électrique** peut survenir à tout moment et perturber votre quotidien.\nNous proposons un service de **dépannage électrique rapide**, disponible **24h/7j**, pour rétablir votre installation en toute sécurité et dans les meilleurs délais.\n\nNotre priorité : identifier rapidement l'origine de la panne et apporter une **solution fiable**, sans intervention inutile.",
        image: "/images/services/depannage-electrique/service-depannage-electrique-rapide-24h-7j-ibrahim-alagha.png"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏠 **Particuliers**\n🏢 **Professionnels**\n⚠️ **Situations urgentes** ou pannes imprévues\n🔧 Installations anciennes ou récentes",
        image: P1
      },
      {
        title: "Types de pannes prises en charge",
        text: "Nous intervenons notamment pour :\n🔌 **Prises électriques** défectueuses\n💡 **Pannes d'éclairage** (points lumineux, interrupteurs)\n⚡ **Disjoncteur qui saute** / coupures répétées\n🧰 **Tableau électrique** défaillant\n🔍 **Recherche de défauts** sur circuits électriques\n\nChaque intervention débute par un contrôle et des tests précis afin d'identifier l'origine réelle du problème :\n\n🔌 prise,\n⚡ circuit,\n🧰 tableau électrique,\n📱 ou appareil connecté.",
        image: P2
      },
      {
        title: "Une réparation claire et maîtrisée",
        text: "Selon le diagnostic :\n\n🔧 Nous **réparons** l'élément défectueux\n🔄 Ou procédons au **remplacement** si nécessaire\n🔍 Nous vérifions également l'**état général** de l'installation pour éviter toute récidive\n\nAucune réparation n'est effectuée sans explication préalable.",
        image: P4
      },
      {
        title: "💶 Tarifs & avantage nouveaux clients",
        text: "Des **prix transparents** et attractifs\n\n💡 **Offre spéciale nouveaux clients**\n➡️ Réduction pouvant dépasser **50 % sur la main-d'œuvre**, selon la nature de l'intervention.*\n\n👉 Un **tarif clair** vous est annoncé après diagnostic,\nsans surprise.\n\n* Offre valable pour les premières interventions, sous conditions.",
        image: P6
      },
      {
        title: "Sécurité & bonnes pratiques",
        text: "En cas de panne grave (tableau électrique, coupures répétées),\nnous appliquons les **règles de sécurité électrique** et vous conseillons sur les mesures à prendre avant notre arrivée.\n\nToutes les réparations respectent les **normes en vigueur**.",
        image: P5
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Prise de contact** rapide\n2️⃣ **Diagnostic** sur place\n3️⃣ **Réparation immédiate** si possible\n4️⃣ **Vérification finale** et conseils",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention rapide dans **le Calvados et ses environs**\nDisponibilité selon urgence.",
        image: P7
      },
      {
        title: "Une panne électrique ? Ne prenez aucun risque.",
        text: "N'attendez pas que la situation s'aggrave. Une installation électrique défaillante peut être **dangereuse**. Contactez-nous dès maintenant pour une **intervention sécurisée**.",
        image: "/images/services/depannage-electrique/urgence-panne-electrique-ne-prenez-aucun-risque-alagha.jpg"
      }
    ]
  },
  "installation": {
    title: "⚡ Installation électrique",
    shortText: "Solution électrique professionnelle, fiable et conforme aux normes en vigueur.",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Nous réalisons tous types de travaux d'**installation électrique** pour les logements et les locaux professionnels.\nChaque installation est pensée pour être **fonctionnelle, sécurisée et durable**, avec une attention particulière aux détails et aux **normes françaises**.\n\nNotre objectif : vous fournir une installation électrique **claire, propre et évolutive**, adaptée à vos besoins actuels et futurs.",
        image: "/images/services/installation-electrique/service-installation-electrique-renovation-maison-alagha.png"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏠 **Particuliers** (maisons, appartements)\n🏢 **Professionnels** (bureaux, commerces, restaurants)\n🏗️ **Projets neufs** ou aménagements intérieurs",
        image: P1
      },
      {
        title: "Ce que nous réalisons concrètement",
        text: "Nos prestations incluent notamment :\n💡 Installation d'**éclairage** intérieur et extérieur\n🔌 Pose de **prises électriques** standards et spécialisées\n🧠 Installation de **détecteurs de mouvement**\n🔥 Raccordement et alimentation de systèmes de **chauffage électrique**\n⚡ Création et installation de **tableaux électriques**\n🌬️ Installation de systèmes **VMC** (ventilation mécanique contrôlée)\n🪟 Installation de **volets roulants électriques**\n\nChaque élément est installé avec soin, dans le respect des **règles de sécurité** et de bon fonctionnement.",
        image: P2
      },
      {
        title: "Sécurité & conformité aux normes",
        text: "Une installation électrique en **toute sécurité**\n\nToutes nos installations sont réalisées conformément\nà la norme NFC 15-100, garantissant :\n\n✅ La **sécurité** des personnes et des biens\n✅ Une protection efficace contre les **risques électriques**\n✅ Une installation **fiable et conforme** aux exigences actuelles",
        image: P5
      },
      {
        title: "Pourquoi nous choisir ?",
        text: "Nos engagements :\n🔍 **Étude précise** de vos besoins avant installation\n🧰 Travail **soigné** et finitions propres\n📋 Explications **claires** et conseils adaptés\n⏳ Solutions **durables**, pensées pour le long terme\n🛡️ **Garantie** sur nos installations",
        image: P4
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Analyse** de votre projet et de vos besoins\n2️⃣ Proposition **claire et détaillée**\n3️⃣ **Installation professionnelle**\n4️⃣ **Vérification finale** et mise en service",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements **rapides** selon disponibilité.",
        image: P7
      },
      {
        title: "Besoin d'une installation électrique fiable ?",
        text: "Ne laissez rien au hasard. Une installation de qualité est le gage de votre **confort** et de votre **sécurité**.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/installation-electrique/besoin-installation-electrique-fiable-ibrahim-alagha-electricite.png"
      }
    ]
  },
  "renovation": {
    title: "🛠️ Rénovation électrique & mise aux normes",
    shortText: "Sécurisez et modernisez votre installation électrique en toute conformité.",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "La **rénovation électrique** et la **mise aux normes** permettent de sécuriser et de moderniser une installation existante, qu'il s'agisse d'un logement ancien ou d'un bâtiment plus récent.\n\nNous intervenons pour **mettre à niveau** votre réseau électrique, améliorer son fonctionnement et garantir une installation **fiable, conforme et adaptée** à vos usages actuels.",
        image: "/images/services/renovation-conformite/service-renovation-electrique-mise-aux-normes-alagha.png"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏠 **Particuliers** (maisons, appartements anciens ou rénovés)\n🏢 **Professionnels** (bureaux, commerces, restaurants)\n🏚️ **Logements** avec installation électrique ancienne ou non conforme\n🔄 **Projets de rénovation** ou de réaménagement intérieur",
        image: P1
      },
      {
        title: "Ce que nous réalisons concrètement",
        text: "Nos prestations incluent :\n🔍 **Diagnostic complet** de l'installation existante\n⚡ **Remplacement ou mise à niveau** du tableau électrique\n🔌 Ajout ou remplacement de **prises et interrupteurs**\n💡 **Modernisation** des circuits d'éclairage\n🧠 Préparation de l'installation pour **équipements modernes**\n(chauffage, appareils connectés, domotique)\n🔄 **Réorganisation et sécurisation** des circuits\n\nChaque intervention est adaptée à l'état réel de l'installation et aux besoins du client.",
        image: P2
      },
      {
        title: "Sécurité & conformité aux normes",
        text: "Une mise aux normes selon la **NF C 15-100**\n\nToutes nos rénovations sont réalisées conformément\nà la norme NF C 15-100, qui définit :\n\n✅ Les **protections différentielles** obligatoires\n✅ L'**organisation** des circuits\n✅ La **sécurité** du tableau électrique\n✅ La **protection** des personnes et des équipements\n\n🎯 **Objectif :** réduire les risques d'électrocution, d'incendie et de surconsommation électrique.",
        image: P5
      },
      {
        title: "Pourquoi rénover et mettre aux normes ?",
        text: "🔥 **Diminution** des risques d'incendie électrique\n⚠️ **Protection** des personnes contre les contacts dangereux\n⚡ **Amélioration** des performances du réseau électrique\n💡 Plus de **confort** et de flexibilité au quotidien\n📈 **Valorisation** de votre bien immobilier",
        image: "/images/services/renovation-conformite/pourquoi-renover-mettre-aux-normes-electriques-ibrahim-alagha.png"
      },
      {
        title: "Pourquoi nous choisir ?",
        text: "Nos engagements :\n🔍 **Diagnostic précis** avant toute intervention\n🧰 Travail **soigné et durables**\n📋 Explications **claires** et solutions adaptés\n🛡️ Respect **strict** des normes en vigueur\n⏳ Installation pensée pour **durer et évoluer**",
        image: P4
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Diagnostic et analyse** de l'existant\n2️⃣ Proposition **claire** des travaux à réaliser\n3️⃣ **Intervention professionnelle**\n4️⃣ **Vérification finale** et mise en conformité",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements **rapides** selon disponibilité.",
        image: P7
      },
      {
        title: "Besoin de sécuriser votre installation électrique ?",
        text: "Ne prenez aucun risque. Une installation aux normes est la base de votre **sécurité**.\n\nContactez-nous pour un diagnostic.",
        image: "/images/services/renovation-conformite/securiser-installation-electrique-conformite-normes-alagha.png"
      }
    ]
  },
  "eclairage": {
    title: "🌿 Éclairage extérieur sur mesure",
    shortText: "Des solutions d'éclairage extérieur élégantes, durables et personnalisées.",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Nous concevons et installons des solutions d'**éclairage extérieur sur mesure**, pensées pour **mettre en valeur** vos espaces, améliorer la **sécurité** et créer une ambiance unique.\n\nChaque projet est étudié avec soin afin de proposer un éclairage **fonctionnel, esthétique** et parfaitement intégré à l'environnement.",
        image: "/images/services/eclairage-exterieur/service-eclairage-exterieur-sur-mesure-jardin-terrasse-alagha.png"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏡 **Maisons individuelles** et jardins\n🏢 **Entreprises**, commerces et locaux professionnels\n🏨 **Terrasses**, façades, allées et entrées\n🌙 Espaces extérieurs nécessitant **sécurité** et mise en valeur",
        image: P1
      },
      {
        title: "Ce que nous réalisons concrètement",
        text: "Nos prestations incluent :\n💡 Installation d'**éclairages extérieurs personnalisés**\n🌿 Mise en valeur de **façades**, jardins et chemins d'accès\n🚶‍♂️ Éclairage **fonctionnel** pour zones de passage\n🧠 Solutions adaptées à l'**usage**, à l'esthétique et à l'environnement\n⚡ Installation électrique **sécurisée et durable**\n\nChaque installation est réalisée avec une attention particulière portée aux **détails**, aux finitions et à la **fiabilité**.",
        image: P2
      },
      {
        title: "Une approche artisanale et unique",
        text: "Nous préparons actuellement une collection d'**éclairages extérieurs uniques**,\nfabriqués **artisanalement en France**, qui seront proposés dans notre boutique à partir de **décembre 2026**.\n\n👉 D'ici là, nous intervenons pour :\n\n✅ Installer des solutions d'**éclairage extérieur sur mesure**\n✅ Conseiller et préparer des **projets personnalisés**\n✅ Anticiper des installations **évolutives** pour intégrer nos futurs modèles",
        image: "/images/services/eclairage-exterieur/approche-artisanale-eclairage-exterieur-france-alagha.png"
      },
      {
        title: "Sécurité & qualité d'installation",
        text: "Toutes nos installations extérieures sont conçues pour :\n\n🛡️ Résister aux **conditions climatiques**\n🛡️ Garantir une **sécurité électrique optimale**\n🛡️ Offrir une solution **fiable et durable** dans le temps\n\nLes installations sont réalisées selon les **bonnes pratiques professionnelles** et les normes en vigueur.",
        image: P5
      },
      {
        title: "Pourquoi nous choisir ?",
        text: "Nos engagements :\n✨ Solutions **uniques et personnalisées**\n🧰 Installation **soignée et durable**\n💬 Conseils **esthétiques** et techniques\n🌱 Approche **artisanale** et qualitative\n🔒 **Sécurité et fiabilité** avant tout",
        image: P4
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Étude** de votre espace et de vos besoins\n2️⃣ Proposition d'une **solution sur mesure**\n3️⃣ **Installation professionnelle**\n4️⃣ **Réglages** et vérifications finales",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements selon projet.",
        image: P7
      },
      {
        title: "Envie de sublimer vos espaces extérieurs ?",
        text: "Ne laissez pas vos extérieurs dans l'ombre. Un bel éclairage\nchange tout.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/eclairage-exterieur/sublimer-espaces-exterieurs-eclairage-jardin-alagha.png"
      }
    ]
  },
  "videosurveillance": {
    title: "👁️ Système de vidéosurveillance",
    shortText: "Protégez vos biens avec une solution de vidéosurveillance fiable et performante.",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Nous concevons et installons des systèmes de **vidéosurveillance** adaptés à vos besoins, pour **sécuriser efficacement** les habitations et les locaux professionnels.\n\nChaque installation est pensée pour offrir une surveillance **fiable, continue et simple d'utilisation**, tout en respectant la configuration des lieux et les attentes du client.",
        image: "/images/services/videosurveillance/service-videosurveillance-maison-entreprise-cameras-ibrahim-alagha.png"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏠 **Particuliers** (maisons, appartements)\n🏢 **Professionnels** (commerces, bureaux, restaurants)\n🏭 **Locaux techniques** et zones sensibles\n🚗 **Parkings**, entrées et espaces extérieurs",
        image: P1
      },
      {
        title: "Ce que nous réalisons concrètement",
        text: "Nos prestations incluent :\n📹 Installation de **caméras de surveillance** intérieures et extérieures\n\n🧠 Configuration complète du système (**enregistreur, réseau, accès à distance**)\n📡 Optimisation de la **couverture** et des angles de vue\n🔍 Réglages adaptés à l'**environnement** (lumière, distance, obstacles)\n⚡ Installation électrique **sécurisée et propre**\n\nLes systèmes installés sont conçus pour être **fiables, discrets et évolutifs**.",
        image: P2
      },
      {
        title: "Accès simple et contrôle à distance",
        text: "Selon la configuration choisie, votre système permet :\n\n📱 Consultation des **images à distance** (smartphone, tablette, ordinateur)\n⏺️ Enregistrement **continu** ou sur détection de mouvement\n🔔 **Alertes** en cas d'activité suspecte",
        image: "/images/services/videosurveillance/acces-simple-controle-distance-videosurveillance-alagha.avif"
      },
      {
        title: "Sécurité, conformité & bonnes pratiques",
        text: "Toutes nos installations respectent :\n✅ Les règles de **sécurité électrique**\n✅ Les **bonnes pratiques** de vidéosurveillance\n✅ La configuration adaptée au **cadre légal**\n(usage privé ou professionnel)\n\nNous vous conseillons également sur les **obligations légales** liées à l'installation de caméras.",
        image: P5
      },
      {
        title: "Pourquoi nous choisir ?",
        text: "Nos engagements :\n🔍 **Étude précise** des zones à surveiller\n🧰 Installation **soignée et durable**\n🧠 Configuration **optimisée** et expliquée\n📋 Solutions **claires**, sans matériel inutile\n🛡️ **Accompagnement** et conseils personnalisés",
        image: P4
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Analyse** des lieux et des besoins\n2️⃣ Proposition d'une **solution adaptée**\n3️⃣ **Installation** et configuration\n4️⃣ **Tests**, réglages et prise en main",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements selon projet.",
        image: P7
      },
      {
        title: "Besoin de sécuriser votre habitation ou votre entreprise ?",
        text: "Ne laissez rien au hasard. La vidéosurveillance est un outil puissant pour votre **sérénité**.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/videosurveillance/securiser-habitation-entreprise-videosurveillance-alagha.png"
      }
    ]
  },
  "alarme": {
    title: <><i className="fas fa-shield-alt inline-block mr-4"></i>Système d'alarme et anti-intrusion</>,
    shortText: "Protégez efficacement vos espaces contre les intrusions et les tentatives d'effraction.",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Nous installons des systèmes d'**alarme et anti-intrusion** fiables et adaptés, conçus pour **protéger efficacement** les habitations et les locaux professionnels contre les accès non autorisés.\n\nChaque installation est étudiée pour offrir une protection **efficace, discrète et simple d'utilisation**, tout en s'adaptant à la configuration des lieux.",
        image: "/images/services/alarme-intrusion/service-alarme-anti-intrusion-maison-professionnels-alagha.webp"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏠 **Particuliers** (maisons, appartements)\n🏢 **Professionnels** (commerces, bureaux, entrepôts)\n🚪 **Locaux** nécessitant un contrôle d'accès renforcé\n🌙 **Espaces sensibles** ou peu fréquentés",
        image: P1
      },
      {
        title: "Ce que nous réalisons concrètement",
        text: "Nos prestations incluent :\n🚪 Installation de **systèmes d'alarme anti-intrusion**\n🧠 Mise en place de **détecteurs de mouvement et d'ouverture**\n🔔 **Sirènes** intérieures et extérieures\n📡 Configuration et **paramétrage** du système\n⚡ Installation électrique **sécurisée et soignée**\n\nLes systèmes installés sont sélectionnés pour leur **fiabilité**, leur efficacité et leur simplicité d'utilisation.",
        image: P2
      },
      {
        title: "Surveillance et alertes",
        text: "Selon la configuration choisie, votre système permet :\n\n📱 **Alertes** en cas de tentative d'intrusion\n🔔 **Déclenchement immédiat** de l'alarme\n🧠 Gestion simple des **zones et des accès**\n\nNous vous expliquons le fonctionnement du système pour une **prise en main rapide**.",
        image: "/images/services/alarme-intrusion/surveillance-alertes-systeme-alarme-alagha-electricite.webp"
      },
      {
        title: "Sécurité & bonnes pratiques",
        text: "Nos installations respectent :\n\n✅ Les règles de **sécurité électrique**\n✅ Les **bonnes pratiques** en matière de protection des biens\n✅ Une installation **discrète**, sans dégradation inutile\n\nNous vous conseillons sur la **solution la plus adaptée** à votre situation, sans matériel superflu.",
        image: P5
      },
      {
        title: "Pourquoi nous choisir ?",
        text: "Nos engagements :\n🔍 **Analyse précise** des risques et des accès\n🧰 Installation **propre et durable**\n📋 **Paramétrage clair** et expliqué\n🔒 Solutions **fiables et évolutives**\n🛡️ **Accompagnement** et conseils personnalisés",
        image: P4
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Étude** des lieux et des besoins\n2️⃣ Proposition d'une **solution adaptée**\n3️⃣ **Installation** et configuration\n4️⃣ **Tests et validation** du système",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements selon projet.",
        image: P7
      },
      {
        title: "Sécurisez vos espaces dès aujourd'hui",
        text: "Ne laissez pas votre sécurité au hasard. Un système d'alarme performant est votre **meilleur allié**.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/alarme-intrusion/securiser-espaces-alarme-anti-intrusion-ibrahim-alagha.webp"
      }
    ]
  },
  "incendie": {
    title: "🔥 Système de sécurité incendie",
    shortText: "Des solutions de sécurité incendie fiables, conformes et éprouvées sur le terrain.",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Nous concevons, installons et maintenons des systèmes de **sécurité incendie** adaptés aux exigences des bâtiments professionnels et des établissements recevant du public (**ERP**).\n\nGrâce à une expérience significative acquise en France, nous intervenons sur des installations nécessitant **rigueur, conformité stricte et fiabilité absolue**.",
        image: "/images/services/securite-incendie/service-securite-incendie-detecteur-fumee-erp-alagha.png"
      },
      {
        title: "Une expertise confirmée sur le terrain",
        text: "Nous avons participé à la mise en œuvre et à la maintenance de systèmes de sécurité incendie dans **plus de 200 sites**, notamment :\n\n🏥 **Hôpitaux**\n🏨 **Hôtels**\n🏭 **Sites industriels** et usines\n🏢 **Bâtiments professionnels** et ERP\n\nCette expérience nous permet d'anticiper les **contraintes techniques et réglementaires** propres à chaque type de bâtiment.",
        image: "/images/services/securite-incendie/expertise-securite-incendie-terrain-alagha-electricite.jpg"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏢 **Professionnels** et entreprises\n🏨 **Hôtels**, restaurants et commerces\n🏥 **Établissements de santé**\n🏭 **Sites industriels**\n🏫 **Établissements recevant du public** (ERP)",
        image: P1
      },
      {
        title: "Ce que nous réalisons concrètement",
        text: "Nos prestations incluent :\n🔥 Installation de **systèmes de détection incendie**\n🚨 Mise en place d'**alarmes incendie**\n🔊 **Signalisation sonore et visuelle**\n🧠 Configuration et **paramétrage** des équipements\n⚡ Raccordement électrique **sécurisé**\n🔍 **Vérification et tests** de bon fonctionnement\n\nChaque installation est adaptée à la **réglementation applicable** et aux spécificités du site.",
        image: P2
      },
      {
        title: "Conformité & sécurité réglementaire",
        text: "Toutes nos interventions respectent :\n\n✅ Les **normes et réglementations françaises** en vigueur\n✅ Les exigences spécifiques aux **ERP** et sites industriels\n✅ Les règles de **sécurité électrique et incendie**\n\n🎯 **Objectif :** détection rapide, alerte efficace et protection des personnes et des biens.",
        image: P5
      },
      {
        title: "Pourquoi nous choisir ?",
        text: "Nos engagements :\n🔍 **Analyse précise** des risques et des contraintes du site\n🧰 Installation **rigoureuse et durable**\n📋 Respect **strict** des normes et obligations réglementaires\n🧠 Solutions **fiables**, testées et éprouvées\n🛡️ **Accompagnement professionnel** et conseils clairs",
        image: P4
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Analyse** du site et des obligations réglementaires\n2️⃣ Proposition d'une **solution adaptée**\n3️⃣ **Installation** et configuration\n4️⃣ **Tests**, vérifications et validation finale",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements selon projet.",
        image: P7
      },
      {
        title: "Besoin d'un système de sécurité incendie conforme et fiable ?",
        text: "Ne laissez rien au hasard. La sécurité incendie est une **priorité absolue**.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/securite-incendie/systeme-securite-incendie-conforme-fiable-alagha.png"
      }
    ]
  },
  "interphone": {
    title: <><PhoneCall className="inline-block mr-4 h-10 w-10 md:h-14 md:w-14" />Interphone & visiophone</>,
    shortText: "Contrôlez vos accès et communiquez en toute simplicité.",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Nous installons des systèmes d'**interphone et de visiophone** permettant de **contrôler les accès**, d'identifier les visiteurs et de **sécuriser les entrées** des habitations et des locaux professionnels.\n\nChaque installation est pensée pour offrir une utilisation **simple, fiable** et adaptée à votre configuration.",
        image: "/images/services/interphone-visiophone/service-interphone-visiophone-installation-alagha.png"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏠 **Maisons individuelles**\n🏢 **Immeubles résidentiels**\n🏬 **Commerces** et bureaux\n🚪 **Entrées** nécessitant un contrôle d'accès sécurisé",
        image: P1
      },
      {
        title: "Ce que nous réalisons concrètement",
        text: "Nos prestations incluent :\n🔔 Installation d'**interphones audio**\n📷 Installation de **visiophones**\n🧠 Configuration des équipements\n🔑 Intégration avec **systèmes d'ouverture** (portail, porte, gâche électrique)\n⚡ Raccordement électrique **sécurisé et discret**\n\nLes solutions proposées sont sélectionnées pour leur **fiabilité**, leur qualité d'image et leur facilité d'utilisation.",
        image: P2
      },
      {
        title: "Confort et sécurité au quotidien",
        text: "Selon la solution choisie, votre système permet :\n\n👁️ **Identifier** les visiteurs avant d'ouvrir\n🗣️ **Communiquer** facilement à distance\n🔓 **Contrôler** l'ouverture des accès\n📱 Utilisation **simple**, selon configuration\n\nNous vous accompagnons dans le choix du système le plus **adapté à vos besoins**.",
        image: "/images/services/interphone-visiophone/confort-securite-interphone-visiophone-alagha.png"
      },
      {
        title: "Sécurité & bonnes pratiques",
        text: "Nos installations respectent :\n\n✅ Les règles de **sécurité électrique**\n✅ Les **bonnes pratiques** d'installation\n✅ Une intégration **propre et esthétique**\n\nChaque système est **testé et vérifié** avant mise en service.",
        image: P5
      },
      {
        title: "Pourquoi nous choisir ?",
        text: "Nos engagements :\n🔍 **Analyse précise** de vos accès\n🧰 Installation **soignée et durable**\n📋 **Paramétrage clair** et expliqué\n🔒 Solutions **fiables et évolutives**\n🛡️ **Conseils personnalisés**",
        image: P4
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Étude** de vos accès et besoins\n2️⃣ Proposition d'une **solution adaptée**\n3️⃣ **Installation** et configuration\n4️⃣ **Tests et validation** finale",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements selon projet.",
        image: P7
      },
      {
        title: "Améliorez le contrôle de vos accès",
        text: "Ne laissez plus n'importe qui entrer. Un visiophone est la base de votre **sécurité**.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/interphone-visiophone/ameliorer-controle-acces-interphone-visiophone-alagha.png"
      }
    ]
  },
  "service-borne": {
    title: <><i className="fas fa-charging-station inline-block mr-4"></i>Borne de recharge pour véhicules électriques (VE)</>,
    shortText: "Rechargez votre véhicule en toute sécurité avec une installation fiable et conforme.",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Nous installons des **bornes de recharge** pour véhicules électriques et hybrides rechargeables, adaptées aux besoins des particuliers et des professionnels.\n\nChaque installation est réalisée avec soin afin de garantir une recharge **sécurisée, performante et durable**, en tenant compte de votre installation électrique existante.",
        image: "/images/shared/offre-borne-recharge-7-6kw-32a-alagha-electricite.webp"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏠 **Particuliers** (maisons individuelles, garages)\n🏢 **Professionnels** (entreprises, commerces, parkings)\n🚗 **Utilisateurs** de véhicules électriques ou hybrides rechargeables\n🏗️ **Projets neufs** ou existants",
        image: P1
      },
      {
        title: "Ce que nous réalisons concrètement",
        text: "Nos prestations incluent :\n⚡ Installation de **bornes de recharge VE**\n🔍 Vérification de la **capacité** de l'installation électrique existante\n🧰 Mise en place des **protections électriques** nécessaires\n🔌 Raccordement **sécurisé et soigné**\n🧠 Configuration et **mise en service** de la borne\n🧪 **Tests** de fonctionnement\n\nChaque projet est étudié afin d'assurer une **compatibilité optimale** avec votre véhicule et votre réseau électrique.",
        image: P2
      },
      {
        title: "Sécurité & conformité aux normes",
        text: "Une installation **conforme et sécurisée**\n\nToutes nos installations sont réalisées :\n\n✅ Conformément à la norme **NF C 15-100**\n✅ Dans le respect des règles de **sécurité électrique**\n✅ Avec des équipements adaptés à un **usage quotidien**\n\n🎯 **Objectif :** recharge fiable, protection de l'installation et tranquillité d'esprit.",
        image: P5
      },
      {
        title: "Pourquoi installer une borne de recharge ?",
        text: "⚡ Recharge **plus rapide** et plus sûre qu'une prise classique\n🔒 **Protection** de votre installation électrique\n🚗 **Confort** d'utilisation au quotidien\n📈 **Valorisation** de votre bien immobilier\n🌱 Solution adaptée à la **mobilité électrique**",
        image: "/images/services/borne-recharge-ve/pourquoi-installer-borne-recharge-vehicule-electrique-alagha.png"
      },
      {
        title: "Pourquoi nous choisir ?",
        text: "Nos engagements :\n🔍 **Étude précise** de votre installation\n🧰 Installation **propre et durable**\n📋 Explications **claires** et accompagnement\n⚡ Respect **strict** des normes en vigueur\n🛡️ **Garantie** sur nos installations",
        image: P4
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Analyse** de votre installation et de vos besoins\n2️⃣ Proposition d'une **solution adaptée**\n3️⃣ **Installation** et mise en service\n4️⃣ **Vérifications finales** et conseils d'utilisation",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements selon projet.",
        image: P7
      },
      {
        title: "Passez à la recharge électrique en toute sérénité",
        text: "Ne laissez pas votre recharge au hasard. Une borne bien installée est le gage de votre **liberté**.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/borne-recharge-ve/passer-recharge-electrique-serenite-borne-alagha.webp"
      }
    ]
  },
  "photovoltaique": {
    title: <>☀️ <i className="fas fa-solar-panel inline-block ml-2 mr-4"></i>Panneaux photovoltaïques</>,
    shortText: "Produisez votre propre énergie et réduisez vos factures d'électricité",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Nous vous accompagnons dans votre projet d'**installation de panneaux photovoltaïques**, que ce soit pour une maison individuelle ou un bâtiment professionnel.\n\nL'objectif est de vous permettre de produire une **énergie propre**, de réduire votre dépendance au réseau électrique et de **valoriser votre bien immobilier**.\n\nChaque installation est étudiée avec précision afin de garantir **performance, sécurité et durabilité**.",
        image: "/images/services/panneaux-photovoltaiques/service-panneaux-photovoltaiques-installation-maison-alagha.webp"
      },
      {
        title: "À qui s'adresse ce service ?",
        text: "Ce service est destiné à :\n\n🏠 **Particuliers** (maisons individuelles)\n🏢 **Professionnels** (entreprises, locaux, bâtiments)\n🌱 Personnes souhaitant **réduire leur consommation** énergétique\n🏗️ **Projets neufs** ou existants",
        image: P1
      },
      {
        title: "Nos prestations photovoltaïques",
        text: "Nous prenons en charge :\n☀️ Installation de **panneaux photovoltaïques**\n🔍 Étude technique de la **toiture** et de l'exposition\n⚡ Raccordement électrique **sécurisé**\n🧰 Installation de l'**onduleur** et des protections électriques\n🔌 Mise en service de l'installation\n🧪 **Tests et vérifications** finales\n\nChaque projet est adapté à vos **besoins réels** de consommation.",
        image: P2
      },
      {
        title: "Autoconsommation & performance",
        text: "Une solution énergétique **intelligente**\n\nSelon votre projet, nous proposons :\n\n⚡ **Autoconsommation** avec ou sans revente du surplus\n📉 **Réduction significative** de votre facture d'électricité\n🔋 Préparation possible pour **stockage** (batteries)\n\nNous privilégions des solutions **fiables et évolutives**.",
        image: "/images/services/panneaux-photovoltaiques/autoconsommation-performance-panneaux-solaires-alagha.webp"
      },
      {
        title: "Sécurité & conformité",
        text: "Toutes les installations sont réalisées :\n\n✅ Conformément aux **normes électriques** en vigueur (NF C 15-100)\n✅ Avec des **équipements certifiés**\n✅ Dans le respect des règles de **sécurité électrique et incendie**\n\n🎯 **Objectif :** une installation sûre, performante et durable.",
        image: P5
      },
      {
        title: "Pourquoi installer des panneaux photovoltaïques ?",
        text: "☀️ Production d'**énergie renouvelable**\n💰 **Réduction** des coûts énergétiques\n🌱 Démarche **écologique** et responsable\n📈 **Valorisation** du bien immobilier\n⚡ **Indépendance énergétique** partielle",
        image: "/images/services/panneaux-photovoltaiques/pourquoi-installer-panneaux-photovoltaïques-maison-alagha.webp"
      },
      {
        title: "Pourquoi nous faire confiance ?",
        text: "Nos engagements :\n🔍 **Étude personnalisée** de chaque projet\n🧰 Installation **soignée et durable**\n📋 Conseils **clairs** et accompagnement\n⚡ Respect **strict** des normes\n🛡️ **Garantie** sur nos installations",
        image: P4
      },
      {
        title: "Déroulement du projet",
        text: "Comment ça se passe ?\n\n1️⃣ **Analyse** de vos besoins et de votre toiture\n2️⃣ Proposition d'une **solution adaptée**\n3️⃣ **Installation** et raccordement\n4️⃣ **Mise en service** et contrôles finaux",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements selon projet.",
        image: P7
      },
      {
        title: "Passez à l'énergie solaire dès aujourd'hui",
        text: "Ne laissez pas le soleil se coucher sur vos économies. L'énergie solaire est l'**avenir**.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/panneaux-photovoltaiques/passer-energie-solaire-panneaux-photovoltaiques-alagha.webp"
      }
    ]
  },
  "portail": {
    title: "🚪 Portail motorisé",
    shortText: "Confort, sécurité et modernité pour votre accès",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Nous vous proposons l'**installation et la motorisation de portails**, afin de faciliter l'accès à votre propriété tout en renforçant sa **sécurité** et son **confort** au quotidien.\n\nLa motorisation permet une ouverture **simple, rapide et sécurisée**, sans effort et sans sortir du véhicule.",
        image: "/images/services/portail-motorise/service-portail-motorise-installation-alagha.png"
      },
      {
        title: "Types de portails motorisés",
        text: "Nous intervenons sur différents types de portails :\n\n🚪 **Portail battant**\n➡️ **Portail coulissant**\n🏠 Portails pour **maisons individuelles**\n🏢 Portails pour **entreprises** et copropriétés\n\nChaque solution est choisie selon la configuration du terrain et l'usage.",
        image: "/images/services/portail-motorise/types-portails-motorises-battant-coulissant-alagha.png"
      },
      {
        title: "Nos prestations",
        text: "Une prise en charge complète :\n🔧 Motorisation de **portails existants**\n🆕 Installation de **portails motorisés neufs**\n⚡ Raccordement électrique **sécurisé**\n🧰 Fourniture et pose des **accessoires**\n📡 **Télécommandes** et systèmes de commande\n🔒 Dispositifs de **sécurité** (cellules, arrêt automatique)",
        image: P2
      },
      {
        title: "Sécurité & conformité",
        text: "Toutes nos installations respectent :\n\n✅ Les **normes électriques** en vigueur (NF C 15-100)\n✅ Les règles de **sécurité** pour la motorisation de portails\n✅ Les exigences de **protection** des personnes et des biens\n\nChaque installation est **testée et réglée** avec précision.",
        image: P5
      },
      {
        title: "Options & équipements complémentaires",
        text: "Selon vos besoins, il est possible d'ajouter :\n\n📱 **Commande à distance**\n🔔 **Interphone** ou visiophone\n🚗 Ouverture depuis le **véhicule**\n⚠️ **Éclairage automatique**\n🔌 Pré-équipement **domotique**",
        image: "/images/services/portail-motorise/options-portail-motorise-commandes-distance-alagha.png"
      },
      {
        title: "Pourquoi motoriser votre portail ?",
        text: "🚗 **Confort** d'utilisation au quotidien\n🔐 **Sécurité renforcée**\n🏡 **Valorisation** de votre propriété\n⚡ Installation **fiable et durable**\n🕒 **Gain de temps** et praticité",
        image: "/images/services/portail-motorise/pourquoi-motoriser-portail-confort-securite-alagha.png"
      },
      {
        title: "Pourquoi nous faire confiance ?",
        text: "Nos engagements :\n🔍 **Étude personnalisée** de votre projet\n🧰 Installation **propre et soignée**\n⚡ Respect **strict** des normes\n📋 Conseils **clairs** et accompagnement\n🛡️ **Garantie** sur l'installation",
        image: P4
      },
      {
        title: "Déroulement de l'intervention",
        text: "Comment ça se passe ?\n\n1️⃣ **Étude** de votre portail et de son environnement\n2️⃣ Choix de la **motorisation adaptée**\n3️⃣ **Installation** et raccordement électrique\n4️⃣ **Tests, réglages** et mise en service",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements selon projet.",
        image: P7
      },
      {
        title: "Facilitez votre quotidien dès aujourd'hui",
        text: "Ne descendez plus de voiture sous la pluie. Un portail motorisé est un **confort indispensable**.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/portail-motorise/faciliter-quotidien-portail-motorise-alagha-electricite.png"
      }
    ]
  },
  "acces": {
    title: "🔐 Contrôle d'accès",
    shortText: "Gérez et sécurisez les entrées de vos locaux",
    topButton: "👉 Demander un devis gratuit",
    bottomButton: "👉 Demandez votre devis gratuit et sans engagement",
    blocks: [
      {
        title: "Présentation du service",
        text: "Le **contrôle d'accès** permet de gérer précisément les **entrées et sorties** de vos locaux, tout en renforçant la **sécurité** des personnes et des biens.\n\nNous installons des solutions **fiables et évolutives**, adaptées aussi bien aux entreprises, copropriétés qu'aux sites sensibles.",
        image: "/images/services/controle-acces/service-controle-acces-entreprise-copropriete-alagha.webp"
      },
      {
        title: "À qui s'adresse le contrôle d'accès ?",
        text: "Ce service est idéal pour :\n\n🏢 **Entreprises** et bureaux\n🏨 **Hôtels**\n🏥 **Hôpitaux** et établissements de santé\n🏭 **Sites industriels**\n🏠 **Immeubles** et copropriétés",
        image: P1
      },
      {
        title: "Types de systèmes proposés",
        text: "Selon vos besoins, nous installons :\n\n🔑 **Clavier à code**\n🪪 **Badge RFID**\n📱 Accès par **smartphone**\n🧬 Accès **biométrique** (empreinte digitale)\n🔄 Gestion des **horaires et autorisations**",
        image: "/images/services/controle-acces/types-systemes-controle-acces-badge-empreinte-alagha.webp"
      },
      {
        title: "Nos prestations",
        text: "Une solution complète clé en main :\n🔍 **Étude** de vos besoins et des zones à sécuriser\n⚡ Installation électrique et **câblage**\n🔒 Pose des **lecteurs et serrures électriques**\n🧰 Fourniture des **équipements**\n⚙️ Configuration et **paramétrage** du système\n🧪 **Tests** et mise en service",
        image: P2
      },
      {
        title: "Sécurité & conformité",
        text: "Toutes nos installations sont réalisées :\n\n✅ Conformément aux **normes électriques** en vigueur (NF C 15-100)\n✅ Dans le respect des règles de **sécurité**\n✅ Avec des **équipements certifiés** et fiables",
        image: P5
      },
      {
        title: "Avantages du contrôle d'accès",
        text: "🔐 **Sécurité renforcée**\n👥 **Gestion précise** des accès\n🕒 **Contrôle** des horaires\n🧾 **Traçabilité** des entrées\n🔄 Solution **évolutive** et personnalisable",
        image: "/images/services/controle-acces/avantages-controle-acces-securite-gestion-horaires-alagha.webp"
      },
      {
        title: "Intégration avec d'autres systèmes",
        text: "Le contrôle d'accès peut être combiné avec :\n\n📞 **Interphone & Visiophone**\n🚪 **Portail motorisé**\n🚨 **Système d'alarme** et anti-intrusion\n📷 **Vidéosurveillance**\n\n👉 Une solution **globale de sécurité**.",
        image: "/images/services/controle-acces/integration-controle-acces-alarme-videosurveillance-alagha.webp"
      },
      {
        title: "Pourquoi nous faire confiance ?",
        text: "Nos engagements :\n🧰 **Expertise technique** reconnue\n🔍 **Étude personnalisée**\n⚡ Installations **fiables et durables**\n📋 **Accompagnement clair**\n🛡️ **Garantie** sur l'installation",
        image: P4
      },
      {
        title: "Déroulement du projet",
        text: "Comment ça se passe ?\n\n1️⃣ **Analyse** des accès et besoins\n2️⃣ Proposition de **solution adaptée**\n3️⃣ **Installation** et configuration\n4️⃣ **Tests** et formation à l'utilisation",
        image: P3
      },
      {
        title: "Zone d'intervention",
        text: "📍 Intervention dans **le Calvados et ses environs**\nDéplacements selon projet.",
        image: P7
      },
      {
        title: "Sécurisez vos accès dès maintenant",
        text: "Gardez le contrôle sur qui entre et sort. La sécurité commence par un **accès maîtrisé**.\n\nContactez-nous pour une étude personnalisée.",
        image: "/images/services/controle-acces/securiser-acces-controle-acces-alagha-electricite.webp"
      }
    ]
  },
};

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = serviceDetails[id as keyof typeof serviceDetails] as any;

  const motifMap: Record<string, string> = {
    "depannage": "Dépannage Rapide 24h/7j",
    "installation": "Installation Électrique",
    "renovation": "Rénovation Électrique & Mise en Conformité",
    "eclairage": "Éclairage extérieur sur mesure",
    "videosurveillance": "Système de Vidéosurveillance",
    "alarme": "Système d'Alarme et Anti-Intrusion",
    "incendie": "Système de Sécurité Incendie",
    "interphone": "Interphone & visiophone",
    "service-borne": "Borne de recharge pour véhicules électriques (VE)",
    "photovoltaique": "Panneaux Photovoltaïques",
    "portail": "Portail Motorisé",
    "acces": "Contrôle d'Accès",
  };

  const handleContact = () => {
    const motif = motifMap[id as string] || id;
    navigate(`/contact?motif=${encodeURIComponent(motif as string)}`);
  };

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-dark-gray">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Service non trouvé</h2>
          <Link to="/service" className="text-gold hover:underline">Retour aux services</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-gray py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <Link to="/service" className="flex items-center text-gold mb-12 hover:text-white transition-colors group">
          <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          Retour aux services
        </Link>

        {service.blocks ? (
          <div className="space-y-24">
            <div className="text-center mb-20">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-bold text-gold mb-6 leading-tight"
              >
                {service.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl md:text-2xl text-white/80 mb-10 max-w-3xl mx-auto"
              >
                {service.shortText}
              </motion.p>
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gold text-black px-10 py-4 rounded-[4px] font-bold text-xl hover:bg-white transition-colors shadow-lg"
                onClick={handleContact}
              >
                {service.topButton}
              </motion.button>
            </div>

            <div className="space-y-32">
              {service.blocks.map((block: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6 }}
                  className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
                >
                  
<div className="w-full md:w-1/2">
  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold/10 group"
    style={{ position: 'relative', width: '100%', paddingBottom: '56.25%' }}>
    <img
      src={block.image}
      alt={block.title}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
      className="transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
  </div>
</div>
                  <div className="w-full md:w-1/2 space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-gold">{block.title}</h2>
                    <div className="w-16 h-1 bg-gold/50"></div>
                    <div className="text-lg text-white/70 leading-relaxed prose prose-invert max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkBreaks]}>{block.text}</ReactMarkdown>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center py-20 border-t border-gold/10 mt-20">
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-2xl md:text-3xl font-bold text-white mb-10"
              >
                {service.blocks[service.blocks.length - 1].title}
              </motion.h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gold text-black px-12 py-5 rounded-[4px] font-bold text-xl hover:bg-white transition-colors shadow-xl"
                onClick={handleContact}
              >
                {service.bottomButton}
              </motion.button>
            </div>
          </div>
        ) : (
          <div className="bg-black border border-gold/20 rounded-2xl overflow-hidden shadow-2xl">
            <div className="h-[300px] md:h-[450px] relative">
              <img
                src={service.image}
                alt={typeof service.title === 'string' ? service.title : id}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h1 className="text-3xl md:text-5xl font-bold text-gold leading-tight">{service.title}</h1>
              </div>
            </div>
            <div className="p-8 md:p-12">
              <p className="text-xl text-white/80 mb-10 leading-relaxed">{service.description || (service as any).text}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h4 className="text-2xl font-bold text-gold mb-6">🔧 Nos prestations :</h4>
                  <ul className="space-y-4 mb-8">
                    {service.points?.map((point: string, idx: number) => (
                      <li key={idx} className="flex items-start text-white/90">
                        <CheckCircle2 className="text-gold mr-3 h-5 w-5 flex-shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-center items-center md:items-end text-center md:text-right">
                  <div className="mb-10">
                    <h3 className="text-2xl font-bold text-white mb-4">Besoin d'un devis ?</h3>
                    <p className="text-white/60 mb-8">Contactez-nous pour une étude personnalisée de votre projet.</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gold text-black px-12 py-4 rounded-[4px] font-bold text-xl hover:bg-white transition-colors w-full md:w-auto"
                    onClick={handleContact}
                  >
                    NOUS CONTACTER
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceDetail;
