import { Square, Circle, Triangle, Hexagon } from "lucide-react";

export const heroConfig = {
    badge: "Cartographie · SIG · Télédetection · GNSS · ArpentGIS · Postgrsql · PostGIS",
    headlines: [
        { text: "Alternant chef de projet", className: "bg-gradient-to-r from-[#0a2540] via-[#1e3a5f] to-[#3b82f6] bg-clip-text text-transparent" },
    ],
    description:
        "We create minimalist digital experiences that make an impact. Raw, unfiltered, and straight to the point.",
    buttons: {
        primary: { label: "Mon CV" },
        secondary: { label: "Mes projets" },
    },
    shapeAnimationDelay: 0.6,
};

export const featuresConfig = {
    label: "Our Approach",
    title: "Minimalist Design",
    subtitle: "Maximum Impact",
    features: [
        {
            icon: Square,
            title: "Minimalist Design",
            description:
                "Clean, uncluttered interfaces that focus on content and functionality without unnecessary elements.",
        },
        {
            icon: Circle,
            title: "Brutalist Approach",
            description:
                "Raw, honest design that embraces the digital medium without trying to mimic physical materials.",
        },
        {
            icon: Triangle,
            title: "Responsive Layout",
            description:
                "Perfectly adapted experiences across all devices, from desktop to mobile, without compromise.",
        },
        {
            icon: Hexagon,
            title: "Performance Focus",
            description:
                "Lightning-fast loading times and smooth interactions for optimal user experience.",
        },
    ],
};

export const workConfig = {
    label: "Selected Work",
    title: "Our Latest",
    subtitle: "Projects",
    projects: [
        {
            title: "BRUTALIST",
            subtitle: "Digital Platform",
            image: "/works/1.webp?height=600&width=800",
            year: "2023",
        },
        {
            title: "MONOCHROME",
            subtitle: "Brand Identity",
            image: "/works/2.webp?height=600&width=800",
            year: "2023",
        },
        {
            title: "MINIMAL",
            subtitle: "Web Experience",
            image: "/works/3.webp?height=600&width=800",
            year: "2022",
        },
        {
            title: "CONTRAST",
            subtitle: "Mobile Application",
            image: "/works/4.webp?height=600&width=800",
            year: "2022",
        },
    ],
};

export const processConfig = {
    label: "Mon Parcours",
    title: "Formation et Expériences",
    subtitle: "Professionnel",
    educations: [
        {
            type: "Licence professionnelle",
            title: "Conception et Processus de Mise en Forme des Matériaux",
            period: "09/2023 - En cours",
            institution: "École d'ingénieurs (URCA, EISINE)",
            location: "Charleville-Mézières",
            specialization: "Métallurgie, Forge, Fonderie",
        },
        {
            type: "BTS",
            title: "Conception et Réalisation en Chaudronnerie industrielle",
            period: "09/2020 - 07/2023",
            institution: "LYCÉE JEAN LURÇAT",
            location: "Fleury-les-Aubrais",
        },
        {
            type: "Baccalauréat professionnel",
            title: "Brevet de technicien en structure métallique",
            period: "11/2016 - 07/2019",
            institution: "LYCÉE TECHNIQUE ANDRE PEYTAVIN",
            location: "Saint-Louis",
        },
    ],
    experiences: [
        {
            role: "Apprenti Recherche et Développement",
            period: "10/2023 - Actuel",
            company: "Aginode anciennement Nexans",
            location: "FUMAY",
            contractType: "Contrat d'apprentissage",
            responsibilities: [
                "Rédaction de rapport d'étonnement",
                "Réalisation d'essais process (rédaction de compte rendu)",
                "Mise en œuvre des test de tourets pour les besoin de l'équipe QSE (rédaction de compte rendu)",
                "Test de solidification touret pour les besoin du bureau d'étude",
                "Contrôle qualité (mesure du Ø de cuivre et des isolants, HF, BF, Linéique, ZT) (rédaction de compte rendu)",
                "Benchmarking",
                "Test de qualification colorant",
                "Test d'homologation ruban",
                "Mesure de densité",
                "Essais mécanique",
                "Test MFI (mesure de viscosité matière)",
                "Vérification du bon fonctionnement des programmes (fiches de process), suivi de production, analyse des anomalies repérées et faire une demande mise en œuvre des actions correctives",
                "Reporting d'activité auprès du responsable, point sur le travail effectué, signalement des problèmes techniques rencontrés et des solutions apportées",
            ],
        },
        {
            role: "Apprenti Chaudronnerie",
            period: "11/2021 - 07/2023",
            company: "PARIS SUD HYDRAULIQUE (PSH)",
            location: "SAINT AIGNAN DES GUES",
            contractType: "Contrat d'apprentissage",
            responsibilities: [
                "Soudage semi-automatique (MIG-MAG), cisaillage, pliage, traçage, peinture",
                "Calcul (feuille de débit)",
                "Installation d'un ensemble chaudronnier",
                "Rénovation de benne",
                "Démontage, remontage de centrales hydrauliques",
                "Câblage basculeur",
                "Fabrication de rambardes servant de garde-fous au niveau de plateformes",
            ],
        },
        {
            role: "Stagiaire",
            period: "05/2021 - 07/2021",
            company: "RATP DEPARTEMENT MRF",
            location: "PARIS PORTE DE CHOISY",
            contractType: "Stage",
            responsibilities: [
                "Participation de rédaction cahier des charges (projet de stage)",
                "Conception et réalisation de rack de rangement",
                "Soudage semi-automatique (MIG-MAG), Cisaillage, Débitage, Pliage, Traçage",
                "Calcul (Débit), installation d'un ensemble chaudronnier",
                "Conception et réalisation d'un rack de rangement (projet de stage)",
            ],
        },
    ],
    steps: [
        {
            number: "01",
            title: "Discovery",
            description:
                "We analyze your needs, goals, and target audience to establish a solid foundation for the project.",
        },
        {
            number: "02",
            title: "Strategy",
            description:
                "We develop a comprehensive plan that aligns with your business objectives and user expectations.",
        },
        {
            number: "03",
            title: "Design",
            description:
                "We create minimalist, brutalist designs that focus on functionality and user experience.",
        },
        {
            number: "04",
            title: "Development",
            description:
                "We build your digital product using modern technologies and best practices for optimal performance.",
        },
        {
            number: "05",
            title: "Launch",
            description:
                "We deploy your project and ensure everything works flawlessly across all platforms and devices.",
        },
    ],
};

export const testimonialsConfig = {
    label: "Testimonials",
    title: "What Our Clients",
    subtitle: "Say About Us",
    testimonials: [
        {
            quote:
                "The minimalist approach perfectly captured our brand essence. Their attention to detail and focus on typography made our digital presence stand out.",
            author: "Sarah Johnson",
            role: "Creative Director, Studio Black",
        },
        {
            quote:
                "Working with this team was refreshing. They stripped away all the unnecessary elements and delivered a product that was both beautiful and functional.",
            author: "Michael Chen",
            role: "Founder, Monochrome",
        },
        {
            quote:
                "Their brutalist design philosophy challenged our conventional thinking and resulted in a website that truly captures attention and drives engagement.",
            author: "Emily Rodriguez",
            role: "Marketing Lead, Contrast Inc.",
        },
    ],
};

export const pricingConfig = {
    label: "Pricing",
    title: "Simple Pricing",
    subtitle: "No Hidden Fees",
    plans: [
        {
            name: "Basic",
            description: "For small projects and individuals",
            monthlyPrice: 199,
            annualPrice: 1900,
            features: [
                "Minimalist design",
                "Responsive layout",
                "Basic animations",
                "1 revision round",
                "14-day delivery",
            ],
            cta: "Get Started",
            popular: false,
        },
        {
            name: "Standard",
            description: "For growing businesses and brands",
            monthlyPrice: 399,
            annualPrice: 3900,
            features: [
                "Everything in Basic",
                "Custom brutalist design",
                "Advanced animations",
                "3 revision rounds",
                "Content strategy",
                "7-day delivery",
            ],
            cta: "Get Started",
            popular: true,
        },
        {
            name: "Premium",
            description: "For established companies and enterprises",
            monthlyPrice: 799,
            annualPrice: 7900,
            features: [
                "Everything in Standard",
                "Comprehensive design system",
                "Custom functionality",
                "Unlimited revisions",
                "SEO optimization",
                "Priority support",
                "5-day delivery",
            ],
            cta: "Contact Us",
            popular: false,
        },
    ],
};

export const contactConfig = {
    label: "Contact",
    title: "Contactez-moi",
    subtitle: "",
    info: {
        email: "bayeelsamba95@gmail.com",
        phone: "0753521292",
        address: {
            street: "38 rue de Mont joly",
            city: "08000, Charleville-Mézières",
            country: "France",
        },
        drivingLicense: "Permis B en cours",
        maritalStatus: "Célibataire",
        linkedin: "https://www.linkedin.com/in/samba-diedhiou-91887a164/",
    },
};
