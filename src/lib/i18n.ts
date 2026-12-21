export type Language = 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt';

export const languages: Record<Language, { name: string; flag: string }> = {
  en: { name: 'English', flag: '🇺🇸' },
  es: { name: 'Español', flag: '🇪🇸' },
  fr: { name: 'Français', flag: '🇫🇷' },
  de: { name: 'Deutsch', flag: '🇩🇪' },
  it: { name: 'Italiano', flag: '🇮🇹' },
  pt: { name: 'Português', flag: '🇵🇹' },
};

export const defaultLanguage: Language = 'en';

// Translation keys - expand as needed
export type TranslationKey = 
  | 'nav.home'
  | 'nav.about'
  | 'nav.services'
  | 'nav.portfolio'
  | 'nav.team'
  | 'nav.blog'
  | 'nav.careers'
  | 'nav.contact'
  | 'nav.getStarted'
  | 'hero.title'
  | 'hero.subtitle'
  | 'hero.cta'
  | 'footer.company'
  | 'footer.services'
  | 'footer.resources'
  | 'footer.rights';

// English translations (default)
export const translations: Record<Language, Record<TranslationKey, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.team': 'Team',
    'nav.blog': 'Blog',
    'nav.careers': 'Careers',
    'nav.contact': 'Contact',
    'nav.getStarted': 'Get Started',
    'hero.title': 'We Diagnose. We Document. We Fix.',
    'hero.subtitle': 'Orbix is a code-focused agency built on one belief: every bug has a root cause, every fix deserves documentation, and every team deserves to understand their own codebase.',
    'hero.cta': 'Get Started',
    'footer.company': 'Company',
    'footer.services': 'Services',
    'footer.resources': 'Resources',
    'footer.rights': 'All rights reserved.',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Nosotros',
    'nav.services': 'Servicios',
    'nav.portfolio': 'Portafolio',
    'nav.team': 'Equipo',
    'nav.blog': 'Blog',
    'nav.careers': 'Carreras',
    'nav.contact': 'Contacto',
    'nav.getStarted': 'Comenzar',
    'hero.title': 'Diagnosticamos. Documentamos. Solucionamos.',
    'hero.subtitle': 'Orbix es una agencia enfocada en código basada en una creencia: cada error tiene una causa raíz, cada solución merece documentación, y cada equipo merece entender su propia base de código.',
    'hero.cta': 'Comenzar',
    'footer.company': 'Empresa',
    'footer.services': 'Servicios',
    'footer.resources': 'Recursos',
    'footer.rights': 'Todos los derechos reservados.',
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.team': 'Équipe',
    'nav.blog': 'Blog',
    'nav.careers': 'Carrières',
    'nav.contact': 'Contact',
    'nav.getStarted': 'Commencer',
    'hero.title': 'Nous Diagnostiquons. Nous Documentons. Nous Corrigeons.',
    'hero.subtitle': 'Orbix est une agence axée sur le code, fondée sur une conviction : chaque bug a une cause racine, chaque correction mérite une documentation, et chaque équipe mérite de comprendre sa propre base de code.',
    'hero.cta': 'Commencer',
    'footer.company': 'Entreprise',
    'footer.services': 'Services',
    'footer.resources': 'Ressources',
    'footer.rights': 'Tous droits réservés.',
  },
  de: {
    'nav.home': 'Startseite',
    'nav.about': 'Über uns',
    'nav.services': 'Dienstleistungen',
    'nav.portfolio': 'Portfolio',
    'nav.team': 'Team',
    'nav.blog': 'Blog',
    'nav.careers': 'Karriere',
    'nav.contact': 'Kontakt',
    'nav.getStarted': 'Starten',
    'hero.title': 'Wir Diagnostizieren. Wir Dokumentieren. Wir Beheben.',
    'hero.subtitle': 'Orbix ist eine auf Code ausgerichtete Agentur, die auf einem Glauben basiert: Jeder Bug hat eine Ursache, jede Lösung verdient Dokumentation und jedes Team verdient es, seine eigene Codebasis zu verstehen.',
    'hero.cta': 'Starten',
    'footer.company': 'Unternehmen',
    'footer.services': 'Dienstleistungen',
    'footer.resources': 'Ressourcen',
    'footer.rights': 'Alle Rechte vorbehalten.',
  },
  it: {
    'nav.home': 'Home',
    'nav.about': 'Chi siamo',
    'nav.services': 'Servizi',
    'nav.portfolio': 'Portfolio',
    'nav.team': 'Team',
    'nav.blog': 'Blog',
    'nav.careers': 'Carriere',
    'nav.contact': 'Contatti',
    'nav.getStarted': 'Inizia',
    'hero.title': 'Diagnosticiamo. Documentiamo. Risolviamo.',
    'hero.subtitle': 'Orbix è un\'agenzia focalizzata sul codice, basata su una convinzione: ogni bug ha una causa radice, ogni soluzione merita documentazione e ogni team merita di comprendere la propria base di codice.',
    'hero.cta': 'Inizia',
    'footer.company': 'Azienda',
    'footer.services': 'Servizi',
    'footer.resources': 'Risorse',
    'footer.rights': 'Tutti i diritti riservati.',
  },
  pt: {
    'nav.home': 'Início',
    'nav.about': 'Sobre',
    'nav.services': 'Serviços',
    'nav.portfolio': 'Portfólio',
    'nav.team': 'Equipe',
    'nav.blog': 'Blog',
    'nav.careers': 'Carreiras',
    'nav.contact': 'Contato',
    'nav.getStarted': 'Começar',
    'hero.title': 'Diagnosticamos. Documentamos. Corrigimos.',
    'hero.subtitle': 'Orbix é uma agência focada em código, baseada em uma crença: cada bug tem uma causa raiz, cada solução merece documentação e cada equipe merece entender sua própria base de código.',
    'hero.cta': 'Começar',
    'footer.company': 'Empresa',
    'footer.services': 'Serviços',
    'footer.resources': 'Recursos',
    'footer.rights': 'Todos os direitos reservados.',
  },
};

export function getTranslation(key: TranslationKey, language: Language = defaultLanguage): string {
  return translations[language]?.[key] || translations[defaultLanguage][key] || key;
}
