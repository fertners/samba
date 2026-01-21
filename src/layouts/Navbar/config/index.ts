export const navLinks = [
    { href: "/work", label: "Mes Projets" },
    { href: "/skills", label: "Mes compétences" },
    { href: "/process", label: "Mon Parcours" },
] as const;

export const mobileMenuAnimationConfig = {
    initial: { opacity: 0, height: 0 },
    animate: { opacity: 1, height: "auto" },
    exit: { opacity: 0, height: 0 },
};
