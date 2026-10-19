/* ============================================
   I18N — Internationalization (ES / EN)
   ============================================ */

const translations = {
  es: {
    meta: {
      title: "Jonathan Pérez | Portafolio — Software Engineering",
      description: "Portafolio de Jonathan Abraham Pérez Chiquito — Estudiante de Ingeniería de Software. Desarrollo web, proyectos y habilidades técnicas."
    },
    nav: {
      home: "Inicio",
      about: "Sobre Mí",
      skills: "Skills",
      projects: "Proyectos",
      designSystem: "Design System",
      contact: "Contacto",
      langToggleAria: "Cambiar idioma a inglés",
      langToggleTitle: "Cambiar a inglés",
      themeToggleAriaDark: "Cambiar a tema oscuro",
      themeToggleAriaLight: "Cambiar a tema claro",
      themeToggleTitleDark: "Tema oscuro",
      themeToggleTitleLight: "Tema claro",
      menuAria: "Abrir menú",
      scrollTopAria: "Volver al inicio"
    },
    hero: {
      greeting: "👋 ¡Hola! Soy",
      title: "Estudiante de Ingeniería de Software • Desarrollo Web",
      btnProjects: "🌟 Ver Proyectos",
      btnContact: "📬 Contáctame",
      scroll: "Scroll"
    },
    about: {
      subtitle: "// Sobre Mí",
      title: "Conóceme",
      bio: "Soy estudiante de Ingeniería de Software apasionado por crear experiencias digitales que generen impacto. Me especializo en desarrollo web, combinando creatividad con código limpio para construir soluciones funcionales y visualmente atractivas. Actualmente enfocado en expandir mis habilidades en frameworks modernos de frontend y backend.",
      detailEducationLabel: "Formación",
      detailEducationValue: "Ingeniería de Software",
      detailFocusLabel: "Enfoque",
      detailFocusValue: "Desarrollo Web",
      detailInterestsLabel: "Intereses",
      detailInterestsValue: "UI/UX, Open Source",
      detailLanguagesLabel: "Idiomas",
      detailLanguagesValue: "Español, Inglés",
      btnContact: "📬 Contactar",
      btnDesignSystem: "🎨 Design System"
    },
    skills: {
      subtitle: "// Habilidades",
      title: "Tech Stack",
      description: "Tecnologías y herramientas con las que trabajo y estoy aprendiendo.",
      catAll: "Todas",
      catFrontend: "Frontend",
      catBackend: "Backend",
      catDatabase: "Bases de datos",
      catAi: "IA & Data",
      catTools: "Herramientas",
      levelAdvanced: "Avanzado",
      levelIntermAdv: "Intermedio-Avanzado",
      levelIntermediate: "Intermedio",
      levelLearning: "Aprendiendo",
      levelBasic: "Básico"
    },
    projects: {
      subtitle: "// Proyectos",
      title: "Trabajo Destacado",
      description: "Una selección de proyectos académicos, personales y profesionales.",
      filterAll: "Todos",
      btnCode: "⟨/⟩ Código",
      btnLive: "🌐 Ver Sitio",
      btnDetails: "🔍 Detalles",
      btnRepoPrivate: "🔒 Repositorio",
      btnDataset: "📁 Dataset & Modelos",
      btnColab: "📓 Colab Notebook",
      badgeConfidential: "🔒 Confidencial",
      badgeConfidentialTitle: "Código fuente bajo acuerdo de confidencialidad empresarial",
      btnConfidentialTitle: "Código confidencial no distribuible",
      zarahy: {
        title: "La Pequeña Zarahy",
        description: "Sitio web para fundación social dedicada a apoyar a niños y familias en situación de vulnerabilidad. Diseño cálido y accesible."
      },
      talentoHumano: {
        title: "Talento Humano — Primobanano",
        description: "Módulo empresarial desarrollado para Agrícola e Industrial Primobanano S.A. que digitaliza el proceso completo de contratación con 13 secciones colapsables y guardado progresivo de borradores."
      },
      galaxy: {
        title: "Clasificador de Galaxias con CNN",
        description: "Comparativa de 4 arquitecturas de Deep Learning (MobileNetV2, DenseNet121, InceptionV3, ResNet50) para clasificar ~70,000 imágenes del dataset Galaxy Zoo en 5 clases."
      },
      esp32: {
        title: "Clasificador Inteligente ESP32-CAM",
        description: "Sistema inteligente de clasificación de objetos escolares con visión artificial e IA embebida (Edge Impulse) ejecutado localmente con control de actuadores."
      }
    },
    contact: {
      subtitle: "// Contacto",
      title: "¿Hablamos?",
      description: "¿Tienes un proyecto en mente o quieres colaborar? ¡Escríbeme!",
      asideTitle: "Conectemos",
      asideText: "Estoy disponible para proyectos freelance, colaboraciones académicas o simplemente para conversar sobre tecnología.",
      formNameLabel: "Nombre completo",
      formNamePlaceholder: "Tu nombre",
      formEmailLabel: "Correo electrónico",
      formEmailPlaceholder: "tu@email.com",
      formSubjectLabel: "Asunto",
      formSubjectPlaceholder: "¿De qué quieres hablar?",
      formMessageLabel: "Mensaje",
      formMessagePlaceholder: "Cuéntame sobre tu proyecto o idea...",
      btnSubmit: "🚀 Enviar Mensaje",
      btnSubmitting: "Enviando...",
      successTitle: "¡Mensaje enviado!",
      successText: "Gracias por escribirme. Te responderé lo antes posible."
    },
    validation: {
      nameRequired: "El nombre es obligatorio.",
      nameMin: "El nombre debe tener al menos 2 caracteres.",
      nameMax: "El nombre no puede exceder 100 caracteres.",
      emailRequired: "El correo electrónico es obligatorio.",
      emailPattern: "Por favor ingresa un correo válido.",
      subjectRequired: "El asunto es obligatorio.",
      subjectMin: "El asunto debe tener al menos 3 caracteres.",
      messageRequired: "El mensaje es obligatorio.",
      messageMin: "El mensaje debe tener al menos 10 caracteres.",
      messageMax: "El mensaje no puede exceder 2000 caracteres."
    },
    footer: {
      text: "Diseñado y desarrollado por",
      home: "Inicio",
      about: "Sobre Mí",
      projects: "Proyectos",
      designSystem: "Design System"
    },
    modal: {
      descTitle: "Descripción",
      problemTitle: "Problema que resuelve",
      techTitle: "Tecnologías",
      btnRepoPrivate: "🔒 Repositorio Privado",
      btnRepo: "⟨/⟩ Repositorio",
      btnLive: "🌐 Ver en Vivo",
      closeAria: "Cerrar modal",
      confidentialTitle: "Código Fuente Confidencial",
      confidentialDesc: "No es posible mostrar el repositorio con el código fuente de esta aplicación ya que la empresa de esta app no lo permite debido a políticas de privacidad y acuerdos de confidencialidad de la hacienda."
    },
    alertModal: {
      title: "🔒 Repositorio Privado",
      closeAria: "Cerrar aviso",
      alertTitle: "Código Fuente Confidencial",
      alertDefaultMsg: "No es posible mostrar el repositorio con el código fuente de esta aplicación ya que la empresa de esta app no lo permite bajo políticas de privacidad y acuerdos de confidencialidad comercial de la hacienda.",
      tagEnterprise: "Empresarial",
      tagInternal: "Uso Interno",
      tagConfidential: "Confidencialidad",
      btnOk: "Entendido",
      btnDetails: "🔍 Ver Detalles del Proyecto"
    },
    ds: {
      back: "← Volver al portafolio",
      navPortfolio: "← Portafolio",
      navColors: "Colores",
      navTypography: "Tipografía",
      navSpacing: "Espaciado",
      navComponents: "Componentes",
      title: "Sistema de Diseño",
      desc: "Documentación de las decisiones visuales y componentes reutilizables del portafolio. Este sistema garantiza consistencia a lo largo de todo el proyecto."
    }
  },

  en: {
    meta: {
      title: "Jonathan Pérez | Portfolio — Software Engineering",
      description: "Portfolio of Jonathan Abraham Pérez Chiquito — Software Engineering Student. Web development, projects, and technical skills."
    },
    nav: {
      home: "Home",
      about: "About Me",
      skills: "Skills",
      projects: "Projects",
      designSystem: "Design System",
      contact: "Contact",
      langToggleAria: "Switch language to Spanish",
      langToggleTitle: "Switch to Spanish",
      themeToggleAriaDark: "Switch to dark theme",
      themeToggleAriaLight: "Switch to light theme",
      themeToggleTitleDark: "Dark theme",
      themeToggleTitleLight: "Light theme",
      menuAria: "Open menu",
      scrollTopAria: "Back to top"
    },
    hero: {
      greeting: "👋 Hi! I'm",
      title: "Software Engineering Student • Web Development",
      btnProjects: "🌟 View Projects",
      btnContact: "📬 Contact Me",
      scroll: "Scroll"
    },
    about: {
      subtitle: "// About Me",
      title: "Get to Know Me",
      bio: "I am a Software Engineering student passionate about crafting digital experiences that make an impact. I specialize in web development, combining creativity with clean code to build functional and visually appealing solutions. Currently focused on expanding my skills in modern frontend and backend frameworks.",
      detailEducationLabel: "Education",
      detailEducationValue: "Software Engineering",
      detailFocusLabel: "Focus",
      detailFocusValue: "Web Development",
      detailInterestsLabel: "Interests",
      detailInterestsValue: "UI/UX, Open Source",
      detailLanguagesLabel: "Languages",
      detailLanguagesValue: "Spanish, English",
      btnContact: "📬 Contact",
      btnDesignSystem: "🎨 Design System"
    },
    skills: {
      subtitle: "// Skills",
      title: "Tech Stack",
      description: "Technologies and tools I work with and am currently learning.",
      catAll: "All",
      catFrontend: "Frontend",
      catBackend: "Backend",
      catDatabase: "Databases",
      catAi: "AI & Data",
      catTools: "Tools",
      levelAdvanced: "Advanced",
      levelIntermAdv: "Intermediate-Advanced",
      levelIntermediate: "Intermediate",
      levelLearning: "Learning",
      levelBasic: "Basic"
    },
    projects: {
      subtitle: "// Projects",
      title: "Featured Work",
      description: "A selection of academic, personal, and professional projects.",
      filterAll: "All",
      btnCode: "⟨/⟩ Code",
      btnLive: "🌐 View Site",
      btnDetails: "🔍 Details",
      btnRepoPrivate: "🔒 Repository",
      btnDataset: "📁 Dataset & Models",
      btnColab: "📓 Colab Notebook",
      badgeConfidential: "🔒 Confidential",
      badgeConfidentialTitle: "Source code under enterprise confidentiality agreement",
      btnConfidentialTitle: "Confidential non-distributable code",
      zarahy: {
        title: "La Pequeña Zarahy",
        description: "Website for a non-profit foundation dedicated to supporting children and families in vulnerable situations. Warm, accessible design."
      },
      talentoHumano: {
        title: "Human Talent — Primobanano",
        description: "Enterprise module developed for Agrícola e Industrial Primobanano S.A. that digitizes the entire recruitment workflow across 13 collapsible sections with progressive draft autosaving."
      },
      galaxy: {
        title: "Galaxy Classifier with CNN",
        description: "Comparison of 4 Deep Learning architectures (MobileNetV2, DenseNet121, InceptionV3, ResNet50) to classify ~70,000 images from Galaxy Zoo into 5 classes."
      },
      esp32: {
        title: "Smart ESP32-CAM Classifier",
        description: "Smart school supplies classification system powered by computer vision and Embedded Edge AI (Edge Impulse) running locally with actuator control."
      }
    },
    contact: {
      subtitle: "// Contact",
      title: "Let's Talk",
      description: "Have a project in mind or want to collaborate? Get in touch!",
      asideTitle: "Let's Connect",
      asideText: "I am available for freelance projects, academic collaborations, or simply discussing technology.",
      formNameLabel: "Full Name",
      formNamePlaceholder: "Your name",
      formEmailLabel: "Email Address",
      formEmailPlaceholder: "you@email.com",
      formSubjectLabel: "Subject",
      formSubjectPlaceholder: "What would you like to talk about?",
      formMessageLabel: "Message",
      formMessagePlaceholder: "Tell me about your project or idea...",
      btnSubmit: "🚀 Send Message",
      btnSubmitting: "Sending...",
      successTitle: "Message sent!",
      successText: "Thank you for reaching out. I will get back to you as soon as possible."
    },
    validation: {
      nameRequired: "Name is required.",
      nameMin: "Name must have at least 2 characters.",
      nameMax: "Name cannot exceed 100 characters.",
      emailRequired: "Email address is required.",
      emailPattern: "Please enter a valid email address.",
      subjectRequired: "Subject is required.",
      subjectMin: "Subject must have at least 3 characters.",
      messageRequired: "Message is required.",
      messageMin: "Message must have at least 10 characters.",
      messageMax: "Message cannot exceed 2000 characters."
    },
    footer: {
      text: "Designed and developed by",
      home: "Home",
      about: "About Me",
      projects: "Projects",
      designSystem: "Design System"
    },
    modal: {
      descTitle: "Description",
      problemTitle: "Problem Solved",
      techTitle: "Technologies",
      btnRepoPrivate: "🔒 Private Repository",
      btnRepo: "⟨/⟩ Repository",
      btnLive: "🌐 Live Demo",
      closeAria: "Close modal",
      confidentialTitle: "Confidential Source Code",
      confidentialDesc: "The source code repository cannot be displayed because the company does not allow it under privacy policies and enterprise confidentiality agreements."
    },
    alertModal: {
      title: "🔒 Private Repository",
      closeAria: "Close notice",
      alertTitle: "Confidential Source Code",
      alertDefaultMsg: "The source code repository cannot be displayed because the company does not allow it under commercial privacy policies and confidentiality agreements.",
      tagEnterprise: "Enterprise",
      tagInternal: "Internal Use",
      tagConfidential: "Confidentiality",
      btnOk: "Got it",
      btnDetails: "🔍 View Project Details"
    },
    ds: {
      back: "← Back to portfolio",
      navPortfolio: "← Portfolio",
      navColors: "Colors",
      navTypography: "Typography",
      navSpacing: "Spacing",
      navComponents: "Components",
      title: "Design System",
      desc: "Documentation of the visual decisions and reusable components of the portfolio. This system ensures consistency throughout the entire project."
    }
  }
};

class LanguageManager {
  constructor() {
    this.storageKey = 'portfolio-lang';
    this.currentLang = 'es';
    this.toggleBtn = document.getElementById('lang-toggle');
    this.langCurrentEl = document.getElementById('lang-current');
    this.callbacks = [];

    this.init();
  }

  init() {
    const savedLang = localStorage.getItem(this.storageKey);

    if (savedLang && (savedLang === 'es' || savedLang === 'en')) {
      this.setLanguage(savedLang, false);
    } else {
      /* Default to Spanish */
      this.setLanguage('es', false);
    }

    this.toggleBtn?.addEventListener('click', () => this.toggle());
  }

  getLanguage() {
    return this.currentLang;
  }

  t(path) {
    const keys = path.split('.');
    let result = translations[this.currentLang];
    for (const key of keys) {
      if (result && result[key] !== undefined) {
        result = result[key];
      } else {
        return path;
      }
    }
    return result;
  }

  setLanguage(lang, save = true) {
    if (lang !== 'es' && lang !== 'en') return;

    this.currentLang = lang;
    document.documentElement.setAttribute('lang', lang);

    if (save) {
      localStorage.setItem(this.storageKey, lang);
    }

    /* Update button visual state */
    this.updateToggleUI();

    /* Translate DOM elements */
    this.translateDOM();

    /* Notify listeners */
    this.callbacks.forEach(cb => {
      try {
        cb(this.currentLang);
      } catch (err) {
        console.error('Error in language callback:', err);
      }
    });

    /* Dispatch custom event */
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: this.currentLang } }));
  }

  toggle() {
    const nextLang = this.currentLang === 'es' ? 'en' : 'es';
    this.setLanguage(nextLang, true);

    /* Animation on toggle button */
    this.toggleBtn?.classList.add('spin');
    setTimeout(() => {
      this.toggleBtn?.classList.remove('spin');
    }, 400);
  }

  updateToggleUI() {
    if (!this.toggleBtn) return;

    if (this.langCurrentEl) {
      this.langCurrentEl.textContent = this.currentLang.toUpperCase();
    }

    const ariaLabel = this.t('nav.langToggleAria');
    const titleText = this.t('nav.langToggleTitle');
    this.toggleBtn.setAttribute('aria-label', ariaLabel);
    this.toggleBtn.title = titleText;
  }

  translateDOM() {
    /* Translate text content */
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translation = this.t(key);
      if (translation && translation !== key) {
        el.textContent = translation;
      }
    });

    /* Translate HTML content */
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const translation = this.t(key);
      if (translation && translation !== key) {
        el.innerHTML = translation;
      }
    });

    /* Translate placeholder */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const translation = this.t(key);
      if (translation && translation !== key) {
        el.setAttribute('placeholder', translation);
      }
    });

    /* Translate title attribute */
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      const translation = this.t(key);
      if (translation && translation !== key) {
        el.setAttribute('title', translation);
      }
    });

    /* Translate aria-label */
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      const translation = this.t(key);
      if (translation && translation !== key) {
        el.setAttribute('aria-label', translation);
      }
    });

    /* Document title and meta description */
    const metaTitle = this.t('meta.title');
    if (metaTitle && metaTitle !== 'meta.title') {
      document.title = metaTitle;
    }

    const metaDesc = this.t('meta.description');
    const metaDescEl = document.querySelector('meta[name="description"]');
    if (metaDescEl && metaDesc && metaDesc !== 'meta.description') {
      metaDescEl.setAttribute('content', metaDesc);
    }
  }

  onLanguageChange(callback) {
    if (typeof callback === 'function') {
      this.callbacks.push(callback);
    }
  }
}

window.translations = translations;
window.LanguageManager = LanguageManager;
