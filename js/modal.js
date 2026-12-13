/* ============================================
   MODAL — Project Detail Modal & Private Repo Notice (Bilingual)
   ============================================ */

class ProjectModal {
  constructor() {
    this.modal = document.getElementById('project-modal');
    this.backdrop = document.getElementById('modal-backdrop');
    this.closeBtn = document.getElementById('modal-close');
    this.triggers = document.querySelectorAll('[data-modal-trigger]');

    /* Private Repo Alert Modal Elements */
    this.privateRepoModal = document.getElementById('private-repo-modal');
    this.privateRepoBackdrop = document.getElementById('private-repo-backdrop');
    this.privateRepoCloseBtn = document.getElementById('private-repo-close');
    this.privateRepoOkBtn = document.getElementById('private-repo-ok');
    this.privateRepoDetailsBtn = document.getElementById('private-repo-details-btn');
    this.privateRepoTriggers = document.querySelectorAll('.js-private-repo-trigger');
    this.modalRepoPrivateBtn = document.getElementById('modal-repo-private-btn');

    this.currentProjectId = null;
    this.currentAlertProjectId = null;

    this.projectsData = {
      nexomail: {
        title: {
          es: 'NexoMail — Asistente de correo con IA, seguro por diseño',
          en: 'NexoMail — Secure-by-Design AI Email Assistant'
        },
        image: 'assets/images/nexomail-01-phishing.jpg',
        images: [
          {
            src: 'assets/images/nexomail-01-phishing.jpg',
            alt: { es: 'Detección de phishing en la bandeja', en: 'Phishing detection in the inbox' },
            caption: { es: 'Detección de phishing: enlaces engañosos, enlaces sin HTTPS y acortadores que ocultan el destino, con nivel de riesgo y opción de verificar por otro canal.', en: 'Phishing detection: deceptive links, non-HTTPS links and shorteners hiding the destination, with a risk level and an option to verify through another channel.' }
          },
          {
            src: 'assets/images/nexomail-02-dmarc.jpg',
            alt: { es: 'Remitente no verificado por DMARC', en: 'Sender not verified by DMARC' },
            caption: { es: 'Verificación del remitente (SPF, DKIM y DMARC) y detección de dominios que imitan a bancos y marcas conocidas.', en: 'Sender verification (SPF, DKIM and DMARC) and detection of domains impersonating banks and well-known brands.' }
          },
          {
            src: 'assets/images/nexomail-03-fraude-cuenta.jpg',
            alt: { es: 'Alerta de fraude de cambio de cuenta bancaria', en: 'Bank account change fraud alert' },
            caption: { es: 'Alerta de fraude por cambio de cuenta bancaria e hilo de conversación secuestrado por un dominio parecido.', en: 'Bank account change fraud alert and a conversation thread hijacked by a look-alike domain.' }
          },
          {
            src: 'assets/images/nexomail-04-acciones.jpg',
            alt: { es: 'Acciones pendientes de aprobación', en: 'Actions pending approval' },
            caption: { es: 'Human-in-the-loop: el agente solo propone; nada se envía, borra ni recupera hasta que el usuario lo aprueba.', en: 'Human-in-the-loop: the agent only proposes; nothing is sent, deleted or restored until the user approves it.' }
          },
          {
            src: 'assets/images/nexomail-05-consentimiento.jpg',
            alt: { es: 'Consentimiento antes de conectar Gmail', en: 'Consent before connecting Gmail' },
            caption: { es: 'Consentimiento informado antes de conectar la cuenta: qué datos se usan, dónde se guardan y cómo borrarlos.', en: 'Informed consent before connecting the account: what data is used, where it is stored and how to delete it.' }
          },
          {
            src: 'assets/images/nexomail-06-auditoria.jpg',
            alt: { es: 'Historial de auditoría', en: 'Audit history' },
            caption: { es: 'Auditoría completa: cada consulta, propuesta, aprobación, rechazo o error queda registrado y se puede exportar.', en: 'Full audit trail: every query, proposal, approval, rejection or error is recorded and can be exported.' }
          },
          {
            src: 'assets/images/nexomail-07-chat.jpg',
            alt: { es: 'Chat con el agente', en: 'Chat with the agent' },
            caption: { es: 'Chat con el agente: resumen del día que señala los correos peligrosos y advierte no abrir sus enlaces.', en: 'Chat with the agent: a daily summary that flags dangerous emails and warns against opening their links.' }
          },
          {
            src: 'assets/images/nexomail-08-redactar.jpg',
            alt: { es: 'Redactar un correo nuevo', en: 'Composing a new email' },
            caption: { es: 'Redacción con formato, Cc y adjuntos; el envío queda como propuesta en Acciones hasta aprobarlo.', en: 'Rich-text compose with Cc and attachments; sending stays as a proposal in Actions until approved.' }
          },
          {
            src: 'assets/images/nexomail-09-modelo-ia.jpg',
            alt: { es: 'Ajustes del modelo de IA', en: 'AI model settings' },
            caption: { es: 'Elección del modelo de IA (Claude o Gemini) y control de los datos guardados y los permisos concedidos.', en: 'Choice of AI model (Claude or Gemini) and control over stored data and granted permissions.' }
          }
        ],
        description: {
          es: 'Proyecto de tesis en la UNEMI, desarrollado junto a Marlon Aguiño. NexoMail es una extensión de navegador (Manifest V3) para Chrome, Edge y Brave que integra un agente de IA dentro de Gmail y Outlook web, diseñado con la seguridad como eje central. Analiza cada correo en busca de riesgos: verifica al remitente con SPF, DKIM y DMARC; detecta dominios que imitan a bancos, marcas y contactos habituales; identifica enlaces engañosos, fraude por cambio de cuenta bancaria, hilos de conversación secuestrados y remitentes nuevos. El HTML se muestra aislado y las imágenes remotas quedan bloqueadas. Además, protege al propio asistente frente a prompt injection: los correos se le entregan como datos no confiables y se avisa si contienen instrucciones ocultas dirigidas a la IA. El agente usa tool calling con Claude o Gemini (u Ollama local) y tiene un motor de reglas de respaldo.',
          en: 'Thesis project at UNEMI, developed together with Marlon Aguiño. NexoMail is a browser extension (Manifest V3) for Chrome, Edge and Brave that brings an AI agent into Gmail and Outlook web, designed with security at its core. It analyzes every email for risks: it verifies the sender with SPF, DKIM and DMARC; detects domains impersonating banks, brands and usual contacts; and flags deceptive links, bank account change fraud, hijacked conversation threads and first-time senders. HTML is rendered in isolation and remote images are blocked. It also protects the assistant itself against prompt injection: emails are passed to it as untrusted data, with a warning when they contain hidden instructions aimed at the AI. The agent uses tool calling with Claude or Gemini (or local Ollama) and has a rule-based fallback engine.'
        },
        problem: {
          es: 'Delegar el correo a una IA sin control es riesgoso: puede enviar o borrar mensajes por error, caer en phishing o ser manipulada por un correo malicioso con instrucciones ocultas. NexoMail aplica un modelo human-in-the-loop y defensa en profundidad: las herramientas del agente solo crean propuestas, unos guardrails validan cada acción (destinatario, intención, sesión y cuenta), nada sensible se ejecuta sin aprobación del usuario y todo queda registrado en un historial de auditoría. El acceso usa OAuth 2.0 con PKCE y el servidor local solo escucha en 127.0.0.1 protegido con una clave de enlace.',
          en: 'Handing email to an unchecked AI is risky: it may send or delete messages by mistake, fall for phishing or be manipulated by a malicious email with hidden instructions. NexoMail applies a human-in-the-loop model and defense in depth: the agent tools only create proposals, guardrails validate every action (recipient, intent, session and account), nothing sensitive runs without user approval and everything is recorded in an audit history. Access uses OAuth 2.0 with PKCE, and the local server only listens on 127.0.0.1, protected by a link key.'
        },
        technologies: ['Cybersecurity', 'Anti-phishing', 'SPF / DKIM / DMARC', 'Prompt Injection Defense', 'OAuth 2.0 / PKCE', 'React 19', 'TypeScript', 'Chrome Extensions (MV3)', 'Python', 'FastAPI', 'PostgreSQL', 'Claude API', 'Google Gemini', 'Gmail API', 'Microsoft Graph'],
        repoPrivate: true,
        repoPrivateMessage: {
          es: 'El repositorio con el código fuente de NexoMail es confidencial y no está disponible públicamente. Puedes conocer el proyecto en «Ver detalles del proyecto», con capturas de la interfaz y la descripción de sus funciones de seguridad.',
          en: 'The NexoMail source code repository is confidential and not publicly available. You can explore the project in "View Project Details", with interface screenshots and a description of its security features.'
        },
        confidentialNotice: {
          es: 'El código fuente de NexoMail es confidencial y no se publica. Esta sección muestra la interfaz y las funciones de seguridad del proyecto.',
          en: 'The NexoMail source code is confidential and not published. This section shows the interface and security features of the project.'
        },
        repoUrl: '#',
        liveUrl: '#',
      },
      zarahy: {
        title: {
          es: 'La Pequeña Zarahy',
          en: 'La Pequeña Zarahy'
        },
        image: 'assets/images/project-zarahy.png',
        description: {
          es: 'Sitio web desarrollado para la fundación social "La Pequeña Zarahy", una organización dedicada a apoyar a niños y familias en situación de vulnerabilidad. El proyecto incluye secciones informativas sobre la misión de la fundación, programas activos, y formularios de contacto para voluntarios y donantes.',
          en: 'Website developed for the non-profit foundation "La Pequeña Zarahy", an organization dedicated to supporting children and families in vulnerable situations. The project includes informative sections on the foundation\'s mission, active programs, and contact forms for volunteers and donors.'
        },
        problem: {
          es: 'La fundación necesitaba una presencia digital profesional para comunicar su misión, atraer voluntarios y facilitar donaciones. Antes no contaban con un sitio web oficial.',
          en: 'The foundation needed a professional digital presence to communicate its mission, attract volunteers, and facilitate donations. Previously, they had no official website.'
        },
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        repoUrl: 'https://github.com/JonaPerezSoftware/la-pequena-zarahy',
        liveUrl: 'https://lapequeñazarahy.es/',
      },
      'talento-humano': {
        title: {
          es: 'Módulo de Talento Humano — Agrícola e Industrial Primobanano S.A.',
          en: 'Human Talent Module — Agrícola e Industrial Primobanano S.A.'
        },
        image: 'assets/images/project-talento-humano-solicitud.png',
        images: [
          {
            src: 'assets/images/project-talento-humano-solicitud.png',
            alt: {
              es: 'Estructura general de Nueva Solicitud de Empleo en el módulo de Talento Humano',
              en: 'General layout of New Job Application in Human Talent module'
            },
            caption: {
              es: 'Formulario de Nueva Solicitud de Empleo con 13 secciones colapsables y guardado de borrador independiente por sección.',
              en: 'New Job Application Form with 13 collapsible sections and independent per-section draft saving.'
            }
          },
          {
            src: 'assets/images/project-talento-humano-formulario.png',
            alt: {
              es: 'Formulario de Datos Personales con campos detallados y cálculo automático de edad',
              en: 'Personal Details Form with extensive fields and automatic age calculation'
            },
            caption: {
              es: 'Sección de Datos Personales: validación de cédula, selección de país/provincia, discapacidad y cálculo dinámico de edad en tiempo real.',
              en: 'Personal Data section: national ID validation, country/province selector, disability status, and dynamic real-time age calculation.'
            }
          },
          {
            src: 'assets/images/project-talento-humano-login.png',
            alt: {
              es: 'Pantalla de autenticación y acceso seguro al sistema empresarial Primobanano',
              en: 'Authentication screen and secure login to Primobanano enterprise platform'
            },
            caption: {
              es: 'Pantalla de Login con autenticación segura y control de accesos para el personal administrativo de Primobanano S.A.',
              en: 'Login screen with secure authentication and role-based access control for Primobanano S.A. administrative personnel.'
            }
          }
        ],
        description: {
          es: 'Módulo de Talento Humano desarrollado a medida para Agrícola e Industrial Primobanano S.A., empresa bananera ecuatoriana. El sistema digitaliza y centraliza integralmente el proceso de contratación de nuevo personal. Cuenta con una interfaz modular por departamentos (Balanza, Estadísticas, Asistencia, Bodegas, Talento Humano) y un flujo de registro progresivo estructurado en 13 secciones colapsables: Datos Administrativos, Datos Personales, Documentación, Datos Referenciales, Estado Civil, Datos Familiares, Datos Educativos, entre otras, con persistencia independiente de borradores en cada etapa para no perder información en registros extensos.',
          en: 'Custom Human Talent Module developed for Agrícola e Industrial Primobanano S.A., an Ecuadorian banana agribusiness. The platform completely digitalizes and centralizes the recruitment process for new personnel. It features a department-based modular interface (Scale, Statistics, Attendance, Warehouses, Human Talent) and a progressive 13-section collapsible registration flow (Administrative Info, Personal Data, Documentation, References, Marital Status, Family, Education, etc.) with independent draft autosaving per section.'
        },
        problem: {
          es: 'Primobanano S.A. gestionaba las postulaciones de personal de campo y administrativo con formularios en papel y registros descentralizados, lo que generaba pérdida de datos, demoras y falta de validación oportuna. Se requería una solución web robusta con backend API (Laravel/PHP), base de datos híbrida (MySQL + SQL Server), guardado progresivo de borradores, validaciones automáticas (cédula, cálculo de edad) y acceso restringido por credenciales para garantizar la seguridad de la información sensible de los empleados.',
          en: 'Primobanano S.A. previously managed field and office applications via paper forms and decentralized documents, resulting in data loss, operational delays, and lack of timely validation. A robust web solution was required with a REST API backend (Laravel/PHP), hybrid database (MySQL + SQL Server), progressive draft saving, automatic validation (national ID, age calculation), and credential-based access control to protect sensitive employee records.'
        },
        technologies: ['Angular', 'Laravel', 'PHP', 'MySQL', 'SQL Server'],
        repoUrl: '#',
        repoPrivate: true,
        repoPrivateMessage: {
          es: 'No es posible mostrar el repositorio con el código fuente de esta aplicación ya que la empresa propietaria (Agrícola e Industrial Primobanano S.A.) no lo permite bajo políticas de privacidad y acuerdos de confidencialidad comercial.',
          en: 'The source code repository cannot be displayed because the owning company (Agrícola e Industrial Primobanano S.A.) does not permit it under privacy policies and commercial confidentiality agreements.'
        },
        liveUrl: '#',
      },
      'galaxy': {
        title: {
          es: 'Clasificador de Galaxias con CNN',
          en: 'Galaxy Classifier with CNN'
        },
        image: 'assets/images/galaxy-1.png',
        images: [
          {
            src: 'assets/images/galaxy-1.png',
            alt: { es: 'Vista general del comparador en Colab', en: 'Overview of CNN comparator in Colab' },
            caption: { es: 'Comparador de arquitecturas CNN en Google Colab.', en: 'CNN architecture comparison benchmark in Google Colab.' }
          },
          {
            src: 'assets/images/galaxy-2.png',
            alt: { es: 'Carga de la imagen de prueba', en: 'Test image upload' },
            caption: { es: 'Preprocesamiento y carga de la imagen de una galaxia para predicción.', en: 'Preprocessing and test galaxy image upload for model prediction.' }
          },
          {
            src: 'assets/images/galaxy-3.png',
            alt: { es: 'Resultados de las predicciones', en: 'Prediction results' },
            caption: { es: 'Resultados de las 4 arquitecturas con su nivel de confianza y clase predicha.', en: 'Results of the 4 architectures with confidence scores and predicted classes.' }
          },
          {
            src: 'assets/images/galaxy-4.png',
            alt: { es: 'Gráficas de probabilidad', en: 'Probability charts' },
            caption: { es: 'Análisis detallado de probabilidad por modelo.', en: 'Detailed model-by-model probability distribution breakdown.' }
          },
          {
            src: 'assets/images/galaxy-5.png',
            alt: { es: 'Evaluación del modelo', en: 'Model evaluation' },
            caption: { es: 'Métricas de evaluación del modelo entrenado.', en: 'Comprehensive evaluation metrics of trained neural network models.' }
          },
          {
            src: 'assets/images/galaxy-6.png',
            alt: { es: 'Matriz de confusión', en: 'Confusion matrix' },
            caption: { es: 'Matriz de confusión mostrando el rendimiento en la clasificación.', en: 'Confusion matrix displaying classification accuracy and performance.' }
          },
          {
            src: 'assets/images/galaxy-7.png',
            alt: { es: 'Conclusiones y detalles adicionales', en: 'Conclusions and extra details' },
            caption: { es: 'Detalles finales del proceso de clasificación.', en: 'Final conclusions and highlights of the classification process.' }
          }
        ],
        description: {
          es: 'Proyecto de Inteligencia Artificial enfocado en la clasificación de galaxias utilizando Deep Learning. Se entrenaron y compararon cuatro arquitecturas de Redes Neuronales Convolucionales (MobileNetV2, DenseNet121, InceptionV3 y ResNet50) para procesar el dataset de Galaxy Zoo, el cual contiene aproximadamente 70,000 imágenes espaciales. El sistema logró clasificar exitosamente las galaxias en cinco categorías: espiral, espiral barrada, elíptica, vista de perfil e irregular.',
          en: 'Artificial Intelligence project focused on galaxy morphology classification using Deep Learning. Four Convolutional Neural Network architectures (MobileNetV2, DenseNet121, InceptionV3, and ResNet50) were trained and evaluated on the Galaxy Zoo dataset (~70,000 celestial images). The system successfully classified galaxies into five categories: spiral, barred spiral, elliptical, edge-on, and irregular.'
        },
        problem: {
          es: 'Clasificar de forma automatizada decenas de miles de imágenes astronómicas mediante un comparador hecho en Google Colab para elegir la arquitectura más óptima, facilitando la investigación y el análisis del universo.',
          en: 'Automating the classification of tens of thousands of astronomical images via an interactive Google Colab benchmark to identify the optimal architecture, facilitating cosmic analysis and astrophysical research.'
        },
        technologies: ['Python', 'Deep Learning', 'CNN', 'TensorFlow / Keras'],
        repoUrl: 'https://drive.google.com/drive/folders/1IU6pQ9-1LKThClcSjsQqAKSxmV4D7Y5Y?usp=sharing',
        liveUrl: 'https://drive.google.com/file/d/11F64jBACLS7-QhIHG9iuMeIB8kTi8SE0/view?usp=sharing',
      },
      'esp32-clasificador': {
        title: {
          es: 'Clasificador Inteligente de Objetos Escolares mediante IA y ESP32-CAM',
          en: 'Smart School Supplies Classifier using Edge AI & ESP32-CAM'
        },
        video: 'assets/images/video de respaldo modelo.mp4',
        description: {
          es: 'Innovador sistema de Inteligencia Artificial Embebida (Edge AI) diseñado para clasificar objetos escolares mediante Visión por Computadora. Utilizando un microcontrolador ESP32-CAM, el sistema captura imágenes en tiempo real y las analiza de forma local a través de un modelo de Machine Learning entrenado con Edge Impulse. Al identificar el objeto (cuaderno, mochila o útil escolar), el dispositivo activa respuestas físicas automatizadas: enciende un LED específico y ajusta la posición de un servomotor. Hardware integrado: Módulo ESP32-CAM AI-Thinker, Cámara OV2640, Servomotor, Indicadores LED (Verde para cuaderno, Azul para mochila, Amarillo para útil, Rojo para desconocido) y circuitos de soporte.',
          en: 'Innovative Embedded Edge AI system designed to classify school supplies using Computer Vision. Powered by an ESP32-CAM microcontroller, the system captures real-time video and analyzes frames locally through a Machine Learning model trained in Edge Impulse. Upon object detection (notebook, backpack, or stationery), the device triggers physical responses: lighting dedicated status LEDs and adjusting a servomotor angle. Integrated hardware: ESP32-CAM AI-Thinker module, OV2640 camera, Servomotor, multi-color LED indicators, and support circuitry.'
        },
        problem: {
          es: 'Implementar un modelo de Machine Learning capaz de ejecutar inferencias de procesamiento de imágenes directamente en el borde (Edge Computing) sobre hardware de bajos recursos (ESP32-CAM), eliminando la dependencia de servidores externos, reduciendo la latencia y permitiendo una automatización física en tiempo real.',
          en: 'Deploying an image-processing Machine Learning model capable of running inferences directly at the edge on resource-constrained hardware (ESP32-CAM), eliminating cloud server dependency, minimizing latency, and achieving real-time physical automation.'
        },
        technologies: ['C/C++', 'ESP32-CAM', 'Edge Impulse', 'Machine Learning', 'Computer Vision', 'Arduino IDE', 'ESP32Servo', 'GPIO', 'OV2640'],
        repoUrl: '#',
        liveUrl: '#',
      },
    };

    this.init();
  }

  getLocalized(val, lang) {
    if (!val) return '';
    if (typeof val === 'object' && !Array.isArray(val)) {
      return val[lang] || val['es'] || '';
    }
    return val;
  }

  init() {
    if (!this.modal) return;

    /* Trigger buttons for project modal */
    this.triggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = trigger.dataset.modalTrigger;
        this.open(projectId);
      });
    });

    /* Close actions for project modal */
    this.closeBtn?.addEventListener('click', () => this.close());
    this.backdrop?.addEventListener('click', () => this.close());

    /* Private repo modal actions */
    this.privateRepoTriggers.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = btn.dataset.project || 'talento-humano';
        this.openPrivateRepoAlert(projectId);
      });
    });

    this.modalRepoPrivateBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      this.openPrivateRepoAlert(this.currentProjectId || 'talento-humano');
    });

    this.privateRepoCloseBtn?.addEventListener('click', () => this.closePrivateRepoAlert());
    this.privateRepoOkBtn?.addEventListener('click', () => this.closePrivateRepoAlert());
    this.privateRepoBackdrop?.addEventListener('click', () => this.closePrivateRepoAlert());

    this.privateRepoDetailsBtn?.addEventListener('click', () => {
      const projectId = this.currentAlertProjectId || 'talento-humano';
      this.closePrivateRepoAlert();
      this.open(projectId);
    });

    /* Escape key handler */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.privateRepoModal?.classList.contains('active')) {
          this.closePrivateRepoAlert();
        } else {
          this.close();
        }
      }
    });

    /* Language change handler: update active modal if open */
    document.addEventListener('languagechange', () => {
      if (this.modal.classList.contains('active') && this.currentProjectId) {
        this.populate(this.currentProjectId);
      }
      if (this.privateRepoModal?.classList.contains('active') && this.currentAlertProjectId) {
        this.updatePrivateRepoMessage(this.currentAlertProjectId);
      }
    });
  }

  populate(projectId) {
    const project = this.projectsData[projectId];
    if (!project) return;

    const lang = document.documentElement.getAttribute('lang') || 'es';

    /* Populate modal content */
    const title = this.getLocalized(project.title, lang);
    const description = this.getLocalized(project.description, lang);
    const problem = this.getLocalized(project.problem, lang);

    this.modal.querySelector('.modal__title').textContent = title;
    this.modal.querySelector('.modal__description').textContent = description;
    this.modal.querySelector('.modal__problem').textContent = problem;

    /* Gallery handling */
    const mainImage = this.modal.querySelector('#modal-main-image');
    const mainVideo = this.modal.querySelector('#modal-main-video');
    const imageCaption = this.modal.querySelector('#modal-image-caption');
    const thumbnailsContainer = this.modal.querySelector('#modal-thumbnails');

    if (project.video) {
      /* Video handling */
      if (mainImage) mainImage.style.display = 'none';
      if (mainVideo) {
        mainVideo.src = project.video;
        mainVideo.style.display = 'block';
      }
      if (imageCaption) imageCaption.style.display = 'none';
      if (thumbnailsContainer) {
        thumbnailsContainer.innerHTML = '';
        thumbnailsContainer.style.display = 'none';
      }
    } else if (project.images && project.images.length > 1) {
      /* Multi-image gallery */
      const firstImg = project.images[0];
      const firstAlt = this.getLocalized(firstImg.alt, lang);
      const firstCaption = this.getLocalized(firstImg.caption, lang);

      mainImage.src = firstImg.src;
      mainImage.alt = firstAlt;
      imageCaption.textContent = firstCaption || '';
      imageCaption.style.display = firstCaption ? 'block' : 'none';

      thumbnailsContainer.innerHTML = project.images
        .map((img, idx) => {
          const imgAlt = this.getLocalized(img.alt, lang);
          return `
            <button type="button" class="modal__thumbnail ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="${lang === 'en' ? 'View image' : 'Ver imagen'} ${idx + 1}: ${imgAlt}">
              <img src="${img.src}" alt="${imgAlt}" loading="lazy">
            </button>
          `;
        })
        .join('');
      thumbnailsContainer.style.display = 'flex';

      const thumbBtns = thumbnailsContainer.querySelectorAll('.modal__thumbnail');
      thumbBtns.forEach(thumb => {
        thumb.addEventListener('click', () => {
          thumbBtns.forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
          const index = parseInt(thumb.dataset.index, 10);
          const selected = project.images[index];
          const selAlt = this.getLocalized(selected.alt, lang);
          const selCaption = this.getLocalized(selected.caption, lang);

          /* Smooth image fade */
          mainImage.style.opacity = '0.4';
          setTimeout(() => {
            mainImage.src = selected.src;
            mainImage.alt = selAlt;
            imageCaption.textContent = selCaption || '';
            imageCaption.style.display = selCaption ? 'block' : 'none';
            mainImage.style.opacity = '1';
          }, 150);
        });
      });
    } else {
      /* Single image */
      if (mainVideo) {
        mainVideo.pause();
        mainVideo.style.display = 'none';
      }
      if (mainImage) mainImage.style.display = 'block';
      mainImage.src = project.image || '';
      mainImage.alt = `${lang === 'en' ? 'Screenshot of' : 'Captura de'} ${title}`;
      if (imageCaption) imageCaption.style.display = 'none';
      if (thumbnailsContainer) {
        thumbnailsContainer.innerHTML = '';
        thumbnailsContainer.style.display = 'none';
      }
    }

    /* Confidential notice */
    const notice = this.modal.querySelector('#modal-confidential-notice');
    if (notice) {
      notice.style.display = project.repoPrivate ? 'flex' : 'none';
      const noticeDesc = notice.querySelector('.modal__confidential-desc');
      if (noticeDesc && project.repoPrivate) {
        noticeDesc.textContent = project.confidentialNotice
          ? this.getLocalized(project.confidentialNotice, lang)
          : (window.languageManager?.t('modal.confidentialDesc') || noticeDesc.textContent);
      }
    }

    /* Technologies tags */
    const tagsContainer = this.modal.querySelector('.modal__tags');
    tagsContainer.innerHTML = project.technologies
      .map(tech => `<span class="tag">${tech}</span>`)
      .join('');

    /* Links & Buttons */
    const repoLink = this.modal.querySelector('.modal__repo-link');
    const liveLink = this.modal.querySelector('.modal__live-link');
    const privateRepoBtn = this.modal.querySelector('#modal-repo-private-btn');

    if (project.repoPrivate) {
      if (repoLink) repoLink.style.display = 'none';
      if (privateRepoBtn) privateRepoBtn.style.display = 'inline-flex';
    } else {
      if (privateRepoBtn) privateRepoBtn.style.display = 'none';
      if (repoLink) {
        repoLink.href = project.repoUrl;
        repoLink.style.display = project.repoUrl && project.repoUrl !== '#' ? 'inline-flex' : 'none';
      }
    }

    if (liveLink) {
      liveLink.href = project.liveUrl;
      liveLink.style.display = project.liveUrl && project.liveUrl !== '#' ? 'inline-flex' : 'none';
    }
  }

  open(projectId) {
    this.currentProjectId = projectId;
    this.populate(projectId);

    /* Show modal */
    this.modal.classList.add('active');
    this.backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';

    /* Focus trap */
    this.closeBtn?.focus();
  }

  close() {
    this.currentProjectId = null;
    this.modal?.classList.remove('active');
    this.backdrop?.classList.remove('active');
    document.body.style.overflow = '';
    const mainVideo = this.modal?.querySelector('#modal-main-video');
    if (mainVideo) {
      mainVideo.pause();
      mainVideo.src = '';
    }
  }

  updatePrivateRepoMessage(projectId) {
    const project = this.projectsData[projectId];
    const messageEl = document.getElementById('private-repo-message');
    const lang = document.documentElement.getAttribute('lang') || 'es';
    if (project && project.repoPrivateMessage && messageEl) {
      messageEl.textContent = this.getLocalized(project.repoPrivateMessage, lang);
    }
  }

  openPrivateRepoAlert(projectId) {
    if (!this.privateRepoModal || !this.privateRepoBackdrop) return;
    this.currentAlertProjectId = projectId;
    this.updatePrivateRepoMessage(projectId);

    this.privateRepoModal.classList.add('active');
    this.privateRepoBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    this.privateRepoOkBtn?.focus();
  }

  closePrivateRepoAlert() {
    if (!this.privateRepoModal || !this.privateRepoBackdrop) return;
    this.currentAlertProjectId = null;
    this.privateRepoModal.classList.remove('active');
    this.privateRepoBackdrop.classList.remove('active');
    /* Only restore body overflow if project modal isn't open */
    if (!this.modal?.classList.contains('active')) {
      document.body.style.overflow = '';
    }
  }
}

window.ProjectModal = ProjectModal;
