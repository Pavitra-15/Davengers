// CivicPulse - Core Application Scripts

// 1. Language Translation Dictionary
const translations = {
    en: {
        nav_dashboard: "Dashboard",
        nav_services: "Services",
        nav_report: "Report Issue",
        nav_tracker: "Complaint Tracker",
        nav_ai_tools: "AI Tools",
        user_name: "John Doe",
        user_role: "Verified Citizen",
        dash_welcome: "Welcome back, John",
        dash_subtitle: "Here is the current status of your neighborhood and services.",
        alert_title: "Civic Alert:",
        alert_text: "Main St. lane closures starting tomorrow for fiber installation. Expect minor delays.",
        stat_resolution: "Issue Resolution Rate",
        stat_time: "Avg Response Time",
        stat_active: "AI Inquiries Today",
        stat_pending: "Your Active Requests",
        dash_recs_title: "Personalized AI Recommendations",
        dash_recs_desc: "Based on your residential zone (District 4) and recent activity.",
        rec1_title: "Residential Parking Permit",
        rec1_desc: "Your zone permit expires in 14 days. Quick-renew online using AI document autofill.",
        rec2_title: "Solar Panel Installation Subsidy",
        rec2_desc: "District 4 citizens are now eligible for up to 40% reimbursement on residential clean energy.",
        rec_action_apply: "Apply Now",
        rec_action_details: "Check Eligibility",
        dash_submissions_title: "Recent Reports",
        view_all: "View All Tracker \u2192",
        services_title: "Government Services Directory",
        services_subtitle: "Find, apply for, and renew municipal permits and licenses with AI guidance.",
        cat_all: "All",
        cat_permits: "Permits & Licenses",
        cat_utilities: "Utilities",
        cat_taxes: "Taxes & Finance",
        search_services_placeholder: "Search services (e.g. business license, pet permit)...",
        step_1: "Details",
        step_2: "Address",
        step_3: "Uploads",
        step_4: "Submit",
        pane1_title: "Personal Information",
        pane2_title: "Location Details",
        pane3_title: "Upload Documents",
        pane4_title: "Declaration & Submission",
        lbl_fullname: "Full Name *",
        lbl_email: "Email Address *",
        lbl_phone: "Phone Number",
        lbl_street: "Street Address *",
        lbl_district: "District *",
        lbl_zip: "Postal Code *",
        drag_drop: "Drag & drop files",
        or_browse: "or browse",
        max_size: "Max Size: 5MB (Upload Proof of Identity / Lease Agreement)",
        agree_terms: "I declare that the information provided is correct, and I consent to AI verification of documents.",
        btn_back: "Back",
        btn_continue: "Continue",
        btn_submit: "Submit Application",
        report_title: "Report a Public Issue",
        report_subtitle: "Alert public services of maintenance issues. AI will auto-categorize and dispatch crews.",
        issue_type_lbl: "Issue Type *",
        select_issue_type: "Select issue type",
        issue_pothole: "Pothole or Road Damage",
        issue_streetlight: "Broken Streetlight",
        issue_graffiti: "Graffiti or Vandalism",
        issue_dumping: "Trash or Illegal Dumping",
        issue_water: "Water Main Leak / Hydrant",
        issue_other: "Other Maintenance / Hazard",
        issue_desc_lbl: "Description *",
        issue_urgency_lbl: "Severity / Priority",
        urg_low: "Low",
        urg_med: "Medium",
        urg_high: "High",
        issue_loc_lbl: "Location Pin *",
        issue_photo: "Attach Photo",
        btn_submit_report: "Submit Issue Report",
        map_title: "District Interactive Map",
        map_desc: "Select a grid sector to set your location coordinates automatically.",
        leg_resolved: "Resolved",
        leg_progress: "In Progress",
        leg_review: "Under Review",
        leg_your_pin: "Selected Sector",
        tracker_title: "Complaint & Issue Tracking",
        tracker_subtitle: "Follow your reported complaints in real-time with full transparency.",
        search_report_placeholder: "Search Report ID (e.g. CP-1234)...",
        btn_go: "Track",
        my_submissions: "My Filed Tickets",
        tracker_empty_state: "Please select a ticket from the left panel or enter a ticket ID to view progress timeline.",
        ai_tools_title: "GenAI Civic Toolkit",
        ai_tools_subtitle: "Harness Generative AI to decode municipal legalities and understand service policies.",
        simplifier_title: "GenAI Legalese Simplifier",
        simplifier_desc: "Paste complex governmental documentation, bylaws, or application policies to receive a highly readable summary.",
        simplifier_input_lbl: "Complex Legal Text",
        btn_sample: "Load Sample Bylaw",
        btn_simplify: "Simplify Text",
        simplified_explanation: "Simplified Explanation",
        doc_guide_title: "GenAI Document Checklist Guide",
        doc_guide_desc: "Select any municipal program to find exact file specifications, required proofs, and tips.",
        doc_guide_select_lbl: "Select Service / Program",
        select_service_program: "Choose service...",
        service_business_title: "Business Operating License",
        service_construction_title: "Residential Deck Construction Permit",
        service_social_title: "Family Childcare Care Subsidy Program",
        bot_status_text: "GenAI Assistant Online",
        chat_welcome: "Hello John, I'm your CivicCompanion! I can answer municipal questions, simplify documents, check checklists, or search for service forms. How can I assist you today?",
        chat_input_placeholder: "Ask CivicCompanion...",
        chip_pothole: "Report Pothole",
        chip_zoning: "Zoning Laws",
        chip_bizdocs: "Business License Docs"
    },
    es: {
        nav_dashboard: "Panel",
        nav_services: "Servicios",
        nav_report: "Reportar Problema",
        nav_tracker: "Seguimiento",
        nav_ai_tools: "Herramientas IA",
        user_name: "John Doe",
        user_role: "Ciudadano Verificado",
        dash_welcome: "Bienvenido de nuevo, John",
        dash_subtitle: "Estado actual de su vecindario y sus servicios públicos.",
        alert_title: "Alerta C\u00edvica:",
        alert_text: "Cierres de carriles en Main St. ma\u00f1ana para tendido de fibra. Anticipe demoras.",
        stat_resolution: "Tasa de Resoluci\u00f3n",
        stat_time: "Tiempo de Respuesta",
        stat_active: "Consultas IA Hoy",
        stat_pending: "Solicitudes Activas",
        dash_recs_title: "Recomendaciones de IA",
        dash_recs_desc: "Basado en su zona residencial (Distrito 4) y actividad reciente.",
        rec1_title: "Permiso de Estacionamiento",
        rec1_desc: "Su permiso expira en 14 d\u00edas. Renu\u00e9velo con autocompletado de documentos por IA.",
        rec2_title: "Subsidio de Paneles Solares",
        rec2_desc: "El Distrito 4 es elegible para reembolso del 40% en energ\u00eda limpia residencial.",
        rec_action_apply: "Solicitar Ahora",
        rec_action_details: "Ver Elegibilidad",
        dash_submissions_title: "Reportes Recientes",
        view_all: "Ver Todo en Rastreador \u2192",
        services_title: "Directorio de Servicios",
        services_subtitle: "Busque, solicite y renueve permisos municipales con gu\u00eda de IA.",
        cat_all: "Todos",
        cat_permits: "Permisos y Licencias",
        cat_utilities: "Servicios P\u00fablicos",
        cat_taxes: "Impuestos y Finanzas",
        search_services_placeholder: "Buscar servicios (ej. licencia comercial, mascota)...",
        step_1: "Detalles",
        step_2: "Direcci\u00f3n",
        step_3: "Archivos",
        step_4: "Enviar",
        pane1_title: "Informaci\u00f3n Personal",
        pane2_title: "Detalles de Direcci\u00f3n",
        pane3_title: "Subir Documentos",
        pane4_title: "Declaraci\u00f3n y Env\u00edo",
        lbl_fullname: "Nombre Completo *",
        lbl_email: "Correo Electr\u00f3nico *",
        lbl_phone: "Tel\u00e9fono",
        lbl_street: "Calle y N\u00famero *",
        lbl_district: "Distrito *",
        lbl_zip: "C\u00f3digo Postal *",
        drag_drop: "Arrastre y suelte archivos",
        or_browse: "o examine",
        max_size: "M\u00e1x: 5MB (Subir ID / Contrato de Arrendamiento)",
        agree_terms: "Declaro que los datos son correctos y acepto la verificaci\u00f3n de documentos por IA.",
        btn_back: "Atr\u00e1s",
        btn_continue: "Continuar",
        btn_submit: "Enviar Solicitud",
        report_title: "Reportar Problema P\u00fablico",
        report_subtitle: "Informe sobre da\u00f1os. La IA categorizar\u00e1 y despachar\u00e1 cuadrillas.",
        issue_type_lbl: "Tipo de Problema *",
        select_issue_type: "Seleccione tipo",
        issue_pothole: "Bache o Da\u00f1o en V\u00eda",
        issue_streetlight: "Luminaria Rota",
        issue_graffiti: "Graffiti o Vandalismo",
        issue_dumping: "Basura o Vertido Ilegal",
        issue_water: "Fuga de Agua / Hidrante",
        issue_other: "Otro Mantenimiento / Peligro",
        issue_desc_lbl: "Descripci\u00f3n *",
        issue_urgency_lbl: "Gravedad / Prioridad",
        urg_low: "Baja",
        urg_med: "Media",
        urg_high: "Alta",
        issue_loc_lbl: "Ubicaci\u00f3n en Mapa *",
        issue_photo: "Adjuntar Foto",
        btn_submit_report: "Enviar Reporte",
        map_title: "Mapa Interactivo de Distrito",
        map_desc: "Haga clic en un sector del mapa para coordenadas autom\u00e1ticas.",
        leg_resolved: "Resuelto",
        leg_progress: "En Progreso",
        leg_review: "En Revisi\u00f3n",
        leg_your_pin: "Sector Seleccionado",
        tracker_title: "Seguimiento de Denuncias",
        tracker_subtitle: "Siga el estado de sus reclamos en tiempo real con total transparencia.",
        search_report_placeholder: "Buscar ID de Reporte (ej. CP-1234)...",
        btn_go: "Buscar",
        my_submissions: "Mis Reportes Enviados",
        tracker_empty_state: "Seleccione un ticket a la izquierda o ingrese un ID para ver la l\u00ednea de tiempo.",
        ai_tools_title: "Caja de Herramientas IA",
        ai_tools_subtitle: "Use Inteligencia Artificial para descifrar normas legales e informaci\u00f3n de tr\u00e1mites.",
        simplifier_title: "Simplificador IA de Textos",
        simplifier_desc: "Pegue documentos gubernamentales complejos, ordenanzas o pol\u00edticas para obtener un resumen f\u00e1cil.",
        simplifier_input_lbl: "Texto Legal Complejo",
        btn_sample: "Cargar Texto Ejemplo",
        btn_simplify: "Simplificar Texto",
        simplified_explanation: "Explicaci\u00f3n Simplificada",
        doc_guide_title: "Gu\u00eda de Documentos por IA",
        doc_guide_desc: "Seleccione un programa para ver los archivos exactos, formatos y consejos requeridos.",
        doc_guide_select_lbl: "Seleccione Servicio / Programa",
        select_service_program: "Elija servicio...",
        service_business_title: "Licencia de Operaci\u00f3n Comercial",
        service_construction_title: "Permiso de Construcci\u00f3n de Terraza",
        service_social_title: "Programa de Subsidio para Cuidado Infantil",
        bot_status_text: "Asistente IA Conectado",
        chat_welcome: "\u00a1Hola John! Soy CivicCompanion. Puedo responder dudas municipales, simplificar textos o revisar listas de tr\u00e1mites. \u00bfC\u00f3mo te ayudo hoy?",
        chat_input_placeholder: "Pregunte a CivicCompanion...",
        chip_pothole: "Reportar Bache",
        chip_zoning: "Leyes de Zonificaci\u00f3n",
        chip_bizdocs: "Requisitos Licencia Comercial"
    },
    fr: {
        nav_dashboard: "Tableau de Bord",
        nav_services: "Services",
        nav_report: "Signaler Probl\u00e8me",
        nav_tracker: "Suivi des Plaintes",
        nav_ai_tools: "Outils IA",
        user_name: "John Doe",
        user_role: "Citoyen V\u00e9rifi\u00e9",
        dash_welcome: "Bon retour, John",
        dash_subtitle: "Voici l'état actuel de votre quartier et des services.",
        alert_title: "Alerte Civique:",
        alert_text: "Fermetures de voies sur Main St. demain pour installation de fibre. Retards mineurs.",
        stat_resolution: "Taux de Résolution",
        stat_time: "Temps de Réponse",
        stat_active: "Requ\u00eates IA Aujourd'hui",
        stat_pending: "Vos Requ\u00eates Actives",
        dash_recs_title: "Recommandations IA",
        dash_recs_desc: "Basé sur votre zone résidentielle (District 4) et votre activité.",
        rec1_title: "Permis de Stationnement",
        rec1_desc: "Votre permis expire dans 14 jours. Renouvelez-le rapidement en ligne via l'IA.",
        rec2_title: "Subvention Panneaux Solaires",
        rec2_desc: "Les citoyens du District 4 sont éligibles pour un remboursement jusqu'à 40%.",
        rec_action_apply: "Postuler Maintenant",
        rec_action_details: "V\u00e9rifier l'Eligibilit\u00e9",
        dash_submissions_title: "Signalisations R\u00e9centes",
        view_all: "Voir Tout sur le Suivi \u2192",
        services_title: "Annuaire des Services",
        services_subtitle: "Trouvez, demandez et renouvelez vos permis municipaux avec l'aide de l'IA.",
        cat_all: "Tout",
        cat_permits: "Permis et Licences",
        cat_utilities: "Services Publics",
        cat_taxes: "Imp\u00f4ts et Finance",
        search_services_placeholder: "Rechercher un service...",
        step_1: "D\u00e9tails",
        step_2: "Adresse",
        step_3: "Fichiers",
        step_4: "Soumettre",
        pane1_title: "Informations Personnelles",
        pane2_title: "D\u00e9tails de l'Adresse",
        pane3_title: "T\u00e9l\u00e9charger Documents",
        pane4_title: "D\u00e9claration & Soumission",
        lbl_fullname: "Nom Complet *",
        lbl_email: "Adresse Email *",
        lbl_phone: "Num\u00e9ro de T\u00e9l\u00e9phone",
        lbl_street: "Rue et Num\u00e9ro *",
        lbl_district: "District *",
        lbl_zip: "Code Postal *",
        drag_drop: "Glissez & déposez des fichiers",
        or_browse: "ou parcourez",
        max_size: "Max : 5 Mo (Identité / Contrat de Location)",
        agree_terms: "Je déclare que les informations sont correctes et j'accepte la vérification IA.",
        btn_back: "Retour",
        btn_continue: "Continuer",
        btn_submit: "Soumettre la Demande",
        report_title: "Signaler un Probl\u00e8me",
        report_subtitle: "Alertez les services. L'IA va catégoriser et envoyer les équipes.",
        issue_type_lbl: "Type d'incident *",
        select_issue_type: "S\u00e9lectionner le type",
        issue_pothole: "Nid-de-poule ou Route Endommag\u00e9e",
        issue_streetlight: "Lampadaire Panne",
        issue_graffiti: "Graffiti ou Vandalisme",
        issue_dumping: "Déchets ou Décharge Sauvage",
        issue_water: "Fuite d'Eau Majeure / Bornes",
        issue_other: "Autre Maintenance / Danger",
        issue_desc_lbl: "Description *",
        issue_urgency_lbl: "Gravité / Priorité",
        urg_low: "Faible",
        urg_med: "Moyenne",
        urg_high: "Haute",
        issue_loc_lbl: "Localisation *",
        issue_photo: "Joindre Photo",
        btn_submit_report: "Soumettre le Signalement",
        map_title: "Carte Interactive",
        map_desc: "Cliquez sur un secteur pour définir vos coordonnées.",
        leg_resolved: "R\u00e9solu",
        leg_progress: "En Cours",
        leg_review: "En V\u00e9rification",
        leg_your_pin: "Secteur Choisi",
        tracker_title: "Suivi des Plaintes",
        tracker_subtitle: "Suivez vos signalements en temps réel avec transparence.",
        search_report_placeholder: "Rechercher ID (ex. CP-1234)...",
        btn_go: "Suivre",
        my_submissions: "Mes Plaintes Déposées",
        tracker_empty_state: "Sélectionnez un ticket ou entrez un ID pour afficher la frise chronologique.",
        ai_tools_title: "Bo\u00eete \u00e0 Outils IA",
        ai_tools_subtitle: "Exploitez l'IA pour déchiffrer les textes municipaux et les règles.",
        simplifier_title: "Simplificateur de Textes IA",
        simplifier_desc: "Collez les règlements, chartes ou critères complexes pour un résumé simple.",
        simplifier_input_lbl: "Texte Juridique Complexe",
        btn_sample: "Charger Exemple",
        btn_simplify: "Simplifier le Texte",
        simplified_explanation: "Explication Simplifi\u00e9e",
        doc_guide_title: "Guide de Documents IA",
        doc_guide_desc: "Sélectionnez un programme municipal pour voir les pièces requises et conseils.",
        doc_guide_select_lbl: "S\u00e9lectionner un Programme",
        select_service_program: "Choisir un service...",
        service_business_title: "Licence d'Exploitation Commerciale",
        service_construction_title: "Permis de Terrasse R\u00e9sidentielle",
        service_social_title: "Aide Financi\u00e8re Garde d'Enfants",
        bot_status_text: "Assistant IA En Ligne",
        chat_welcome: "Bonjour John, je suis CivicCompanion ! Je peux répondre aux questions, simplifier des textes ou vous guider dans vos formulaires. Comment puis-je vous aider ?",
        chat_input_placeholder: "Demandez \u00e0 CivicCompanion...",
        chip_pothole: "Signaler Nid-de-poule",
        chip_zoning: "R\u00e8gles de Zonage",
        chip_bizdocs: "Documents Licence Pro"
    },
    hi: {
        nav_dashboard: "\u092a\u094d\u0930\u092d\u093e\u0935\u0940 \u092a\u091f (Dashboard)",
        nav_services: "\u0938\u0947\u0935\u093e\u090f\u0902",
        nav_report: "\u0938\u092e\u0938\u094d\u092f\u093e \u0926\u0930\u094d\u091c \u0915\u0930\u0947\u0902",
        nav_tracker: "\u0936\u093f\u0915\u093e\u092f\u0924 \u091f\u094d\u0930\u0948\u0915\u0930",
        nav_ai_tools: "\u090f\u0906\u0908 \u091f\u0942\u0932\u094d\u0938",
        user_name: "\u091c\u0949\u0928 \u0921\u094b (John Doe)",
        user_role: "\u0935\u0947\u0930\u0940\u092b\u093e\u0907\u0921 \u0928\u093e\u0917\u0930\u093f\u0915",
        dash_welcome: "\u0938\u094d\u0935\u093e\u0917\u0924 \u0939\u0948, \u091c\u0949\u0928",
        dash_subtitle: "\u0906\u092a\u0915\u0947 \u0915\u094d\u0937\u0947\u0924\u094d\u0930 \u0914\u0930 \u0938\u0947\u0935\u093e\u0913\u0902 \u0915\u0940 \u0935\u0930\u094d\u0924\u092e\u093e\u0928 \u0938\u094d\u0925\u093f\u0924\u093f\u0964",
        alert_title: "\u0928\u093e\u0917\u0930\u093f\u0915 \u091a\u094d\u092f\u094b\u0924\u093e\u0935\u0928\u0940:",
        alert_text: "\u092b\u093e\u0907\u092c\u0930 \u0932\u093e\u0907\u0928 \u0915\u0947 \u0915\u093e\u092e \u0915\u0947 \u0932\u093f\u090f \u0915\u0932 \u0938\u0947 \u092e\u0947\u0928 \u0938\u094d\u091f\u094d\u0930\u0940\u091f \u092c\u0902\u0926 \u0930\u0939\u0947\u0917\u0940\u0964",
        stat_resolution: "\u0938\u092e\u093e\u0927\u093e\u0928 \u0915\u0940 \u0926\u0930",
        stat_time: "\u0914\u0938\u0924 \u092a\u094d\u0930\u092d\u093e\u0935\u0940 \u0938\u092e\u092f",
        stat_active: "\u0906\u091c \u0915\u0947 \u090f\u0906\u0908 \u092a\u094d\u0930\u0936\u094d\u0928",
        stat_pending: "\u0906\u092a\u0915\u0940 \u0938\u0915\u094d\u0930\u093f\u092f \u092e\u093e\u0902\u0917\u0947\u0902",
        dash_recs_title: "\u0935\u094d\u092f\u0915\u094d\u0924\u093f\u0917\u0924 \u090f\u0906\u0908 \u0938\u0941\u091d\u093e\u0935",
        dash_recs_desc: "\u0906\u092a\u0915\u0947 \u0915\u094d\u0937\u0947\u0924\u094d\u0930 (\u0921\u093f\u0938\u094d\u091f\u094d\u0930\u093f\u0915\u094d\u091f \u096a) \u0914\u0930 \u0939\u093e\u0932\u093f\u092f\u093e \u0917\u0924\u093f\u0935\u093f\u0927\u093f\u092f\u094b\u0902 \u0915\u0947 \u0906\u0927\u093e\u0930 \u092a\u0930\u0965",
        rec1_title: "\u0930\u0947\u0938\u0940\u0921\u0947\u0902\u0936\u093f\u092f\u0932 \u092a\u093e\u0930\u094d\u0915\u093f\u0902\u0917 \u092a\u0930\u092e\u093f\u091f",
        rec1_desc: "\u0906\u092a\u0915\u093e \u092a\u0930\u092e\u093f\u091f \u0967\u096f \u0926\u093f\u0928\u094b\u0902 \u092e\u0947\u0902 \u0938\u092e\u093e\u092a\u094d\u0924 \u0939\u094b \u0930\u0939\u093e \u0939\u0948\u0965 \u090f\u0906\u0908 \u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u093c \u092b\u093f\u0932\u0930 \u0938\u0947 \u0924\u0941\u0930\u0902\u0924 \u0928\u0935\u0940\u0928\u0940\u0915\u0930\u0923 \u0915\u0930\u0947\u0902\u0965",
        rec2_title: "\u0938\u094b\u0932\u0930 \u092a\u0948\u0928\u0932 \u0938\u092c\u094d\u0938\u093f\u0921\u0940",
        rec2_desc: "\u0921\u093f\u0938\u094d\u091f\u094d\u0930\u093f\u0915\u094d\u091f \u096a \u0915\u0947 \u0928\u093e\u0917\u0930\u093f\u0915 \u096a\u0966% \u0924\u0915 \u0915\u0940 \u0938\u094b\u0932\u0930 \u0938\u0939\u093e\u092f\u0924\u093e \u0915\u0947 \u092a\u093e\u0924\u094d\u0930 \u0939\u0948\u0902\u0965",
        rec_action_apply: "\u0905\u092d\u0940 \u0906\u0935\u0947\u0926\u0928 \u0915\u0930\u0947\u0902",
        rec_action_details: "\u092a\u093e\u0924\u094d\u0930\u0924\u093e \u091c\u093e\u0902\u091a\u0947\u0902",
        dash_submissions_title: "\u0939\u093e\u0932\u093f\u092f\u093e \u0930\u093f\u092a\u094b\u0930\u094d\u091f\u094d\u0938",
        view_all: "\u0938\u092d\u0940 \u091f\u094d\u0930\u0948\u0915\u0930 \u0926\u0947\u0916\u0947\u0902 \u2192",
        services_title: "\u0938\u0930\u0915\u093e\u0930\u0940 \u0938\u0947\u0935\u093e\u090f\u0902 \u0921\u093e\u092f\u0930\u0947\u0915\u094d\u091f\u094d\u0930\u0940",
        services_subtitle: "\u090f\u0906\u0908 \u0915\u0940 \u092e\u092द\u0926 \u0938\u0947 \u092e\u094d\u092f\u0941\u0928\u093f\u0938\u093f\u092a\u0932 \u092a\u0930\u092e\u093f\u091f \u0914\u0930 \u0932\u093e\u0907\u0938\u0947\u0902\u0938 \u0916\u094b\u091c\u0947\u0902\u0965",
        cat_all: "\u0938\u092d\u0940",
        cat_permits: "\u092a\u0930\u092e\u093f\u091f \u0914\u0930 \u0932\u093e\u0907\u0938\u0947\u0902\u0938",
        cat_utilities: "\u0909\u092a\u092f\u094b\u0917\u093f\u0924\u093e\u090f\u0902",
        cat_taxes: "\u0911\u0928\u0932\u093e\u0907\u0928 \u091f\u0948\u0915\u094d\u0938",
        search_services_placeholder: "\u0938\u0947\u0935\u093e\u0913\u0902 \u0915\u094b \u0916\u094b\u091c\u0947\u0902...",
        step_1: "\u0935\u093f\u0935\u0930\u0923",
        step_2: "\u092a\u0924\u093e",
        step_3: "\u0905\u092a\u0932\u094b\u0921",
        step_4: "\u092d\u0947\u091c\u0947\u0902",
        pane1_title: "\u0935\u094d\u092f\u0915\u094d\u0924\u093f\u0917\u0924 \u091c\u093e\u0928\u0915\u093e\u0930\u0940",
        pane2_title: "\u092a\u0924\u0947 \u0915\u093e \u0935\u093f\u0935\u0930\u0923",
        pane3_title: "\u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u093c \u0905\u092a\u0932\u094b\u0921 \u0915\u0930\u0947\u0902",
        pane4_title: "\u0918\u094b\u0937\u0923\u093e \u0914\u0930 \u091c\u092e\u093e \u0915\u0930\u0947\u0902",
        lbl_fullname: "\u092a\u0942\u0930\u093e \u0928\u093e\u092e *",
        lbl_email: "\u0907\u092e\u0947\u0932 \u092a\u0924\u093e *",
        lbl_phone: "\u092c\u094b\u092c\u093e\u0907\u0932 \u0928\u0902\u092c\u0930",
        lbl_street: "\u0938\u0921\u0915 \u0915\u093e \u092a\u0924\u093e *",
        lbl_district: "\u091c\u093f\u0932\u093e *",
        lbl_zip: "\u092a\u093f\u0928 \u0915\u094b\u0921 *",
        drag_drop: "\u092b\u093e\u0907\u0932 \u092f\u0939\u093e\u0902 \u0916\u0940\u0902\u091a\u0947\u0902",
        or_browse: "\u092f\u093e \u0916\u094b\u091c\u0947\u0902",
        max_size: "\u0905\u0927\u093f\u0915\u0924\u092e \u0938\u093e\u0907\u091c\u094d\u091e: 5MB (\u092a\u0939\u091a\u093e\u0928 \u092a\u0924\u094d\u0930 / \u0930\u0947\u0902\u091f \u0910\u0917\u094d\u0930\u0940\u092e\u0947\u0902\u091f)",
        agree_terms: "\u092e\u0948\u0902 \u0918\u094b\u0937\u0923\u093e \u0915\u0930\u0924\u093e \u0939\u0942\u0902 \u0915\u0940 \u0926\u0940 \u0917\u0908 \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u0938\u0939\u0940 \u0939\u0948\u0965",
        btn_back: "\u092a\u0940\u091b\u0947",
        btn_continue: "\u0906\u0917\u0947 \u092c\u0922\u0947\u0902",
        btn_submit: "\u091c\u092e\u093e \u0915\u0930\u0947\u0902",
        report_title: "\u0938\u093e\u0930\u094d\u0935\u091c\u0928\u093f\u0915 \u0938\u092e\u0938\u094d\u092f\u093e \u0926\u0930\u094d\u091c \u0915\u0930\u0947\u0902",
        report_subtitle: "\u0938\u0921\u0915, \u0932\u093e\u0907\u091f \u092f\u093e \u0915\u0942\u0921\u0947 \u0915\u0940 \u0938\u092e\u0938\u094d\u092f\u093e\u0965 \u090f\u0906\u0908 \u0938\u094d\u0935\u092f\u0902 \u0936\u094d\u0930\u0947\u0923\u0940\u092c\u0926\u094d\u0927 \u0915\u0930 \u091f\u0940\u092e \u092d\u0947\u091c\u0947\u0917\u0940\u0965",
        issue_type_lbl: "\u0938\u092e\u0938\u094d\u092f\u093e \u0915\u093e \u092a\u094d\u0930\u0915\u093e\u0930 *",
        select_issue_type: "\u092a\u094d\u0930\u0915\u093e\u0930 \u091a\u0941\u0928\u0947\u0902",
        issue_pothole: "\u0938\u0921\u0915 \u092a\u0930 \u0917\u0922\u094d\u0922\u093e \u092f\u093e \u0928\u0941\u0915\u0938\u093e\u0928",
        issue_streetlight: "\u0938\u094d\u091f\u094d\u0930\u0940\u091f \u0932\u093e\u0907\u091f \u0916\u0930\u093e\u092c \u0939\u0948",
        issue_graffiti: "\u0926\u0940\u0935\u093e\u0930 \u0916\u0930\u093e\u092c \u0915\u0930\u0928\u093e (Graffiti)",
        issue_dumping: "\u0915\u0942\u0921\u093e \u092f\u093e \u0905\u0935\u0948\u0927 \u0915\u091a\u0930\u093e",
        issue_water: "\u092a\u093e\u0928\u0940 \u0932\u0940\u0915\u0947\u091c / \u092a\u093e\u0907\u092a",
        issue_other: "\u0905\u0928\u094d\u092f \u0938\u092e\u0938\u094d\u092f\u093e\u090f\u0902",
        issue_desc_lbl: "\u0935\u093f\u0935\u0930\u0923 *",
        issue_urgency_lbl: "\u0924\u0940\u0935\u094d\u0930\u0924\u093e / \u092a\u094d\u0930\u093e\u0925\u092e\u093f\u0915\u0924\u093e",
        urg_low: "\u0915\u092e",
        urg_med: "\u092e\u0927\u094d\u092f\u092e",
        urg_high: "\u091c\u094d\u092f\u093e\u0926\u093e",
        issue_loc_lbl: "\u0928\u0915\u094d\u0936\u0947 \u092a\u0930 \u0938\u094d\u0925\u093f\u0924\u093f *",
        issue_photo: "\u092b\u094b\u091f\u094b \u091c\u094b\u0921\u0947\u0902",
        btn_submit_report: "\u0930\u093f\u092a\u094b\u0930\u094d\u091f \u092d\u0947\u091c\u0947\u0902",
        map_title: "\u0921\u093f\u0938\u094d\u091f\u094d\u0930\u093f\u0915\u094d\u091f \u0907\u0902\u091f\u0930\u094d\u0915\u094d\u091f\u093f\u0935 \u0928\u0915\u094d\u0936\u093e",
        map_desc: "\u0905\u092a\u0928\u0940 \u0938\u094d\u0925\u093f\u0924\u093f \u091a\u0941\u0928\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0915\u094d\u0937\u0947\u0924\u094d\u0930 \u092a\u0930 \u0915\u094d\u0932\u093f\u0915 \u0915\u0930\u0947\u0902\u0965",
        leg_resolved: "\u0938\u0941\u0932\u091d\u093e\u092f\u093e \u0917\u092f\u093e",
        leg_progress: "\u0915\u093e\u0930\u094d\u092f \u091c\u093e\u0930\u0940 \u0939\u0948",
        leg_review: "\u091c\u093e\u0902\u091a \u091a\u0932 \u0930\u0939\u0940 \u0939\u0948",
        leg_your_pin: "\u091a\u0941\u0928\u093e \u0917\u092f\u093e \u0915\u094d\u0937\u0947\u0924\u094d\u0930",
        tracker_title: "\u0936\u093f\u0915\u093e\u092f\u0924 \u091f\u094d\u0930\u0948\u0915\u0930",
        tracker_subtitle: "\u0905\u092a\u0928\u0940 \u0926\u0930\u094d\u091c \u0936\u093f\u0915\u093e\u092f\u0924\u094b\u0902 \u0915\u0940 \u0938\u094d\u0925\u093f\u0924\u093f \u0935\u093e\u0938\u094d\u0924\u0935\u093f\u0915 \u0938\u092e\u092f \u092e\u0947\u0902 \u0926\u0947\u0916\u0947\u0902\u0965",
        search_report_placeholder: "\u0930\u093f\u092a\u094b\u0930\u094d\u091f \u0906\u0908\u0921\u0940 \u0916\u094b\u091c\u0947\u0902 (e.g. CP-1234)...",
        btn_go: "\u091f\u094d\u0930\u0948\u0915",
        my_submissions: "\u092e\u0947\u0930\u0940 \u0926\u0930\u094d\u091c \u0936\u093f\u0915\u093e\u092f\u0924\u0947\u0902",
        tracker_empty_state: "\u0915\u0943\u092a\u092f\u093e \u092c\u093e\u0908\u0902 \u0913\u0930 \u0938\u0947 \u091f\u093f\u0915\u091f \u091a\u0941\u0928\u0947\u0902 \u092f\u093e \u0906\u0908\u0921\u0940 \u0926\u0930\u094d\u091c \u0915\u0930\u0947\u0902\u0965",
        ai_tools_title: "\u091c\u0947\u0928\u090f\u0906\u0908 \u0928\u093e\u0917\u0930\u093f\u0915 \u091f\u0942\u0932\u0915\u093f\u091f",
        ai_tools_subtitle: "\u091c\u091f\u093f\u0932 \u0938\u0930\u0915\u093e\u0930\u0940 \u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u094b\u0902 \u0915\u094b \u0906\u0938\u093e\u0928 \u092d\u093e\u0937\u093e \u092e\u0947\u0902 \u0938\u092e\u091d\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u090f\u0906\u0908 \u0915\u0940 \u092e\u0926\u0926 \u0932\u0947\u0902\u0965",
        simplifier_title: "\u090f\u0906\u0908 \u0915\u093e\u0928\u0942\u0928\u0940 \u092d\u093e\u0937\u093e \u0938\u0930\u0932\u0940\u0915\u0930\u0923",
        simplifier_desc: "\u091c\u091f\u093f\u0932 \u0928\u093f\u092f\u092e, \u0915\u093e\u0928\u0942\u0928 \u092f\u093e \u0928\u0940\u0924\u093f\u092f\u094b\u0902 \u0915\u094b \u092f\u0939\u093e\u0902 \u092a\u0947\u0938\u094d\u091f \u0915\u0930\u0947\u0902 \u0914\u0930 \u0938\u0930\u0932 \u0938\u093e\u0930\u093e\u0902\u0936 \u092a\u094d\u0930\u093e\u092a\u094d\u0924 \u0915\u0930\u0947\u0902\u0965",
        simplifier_input_lbl: "\u091c\u091f\u093f\u0932 \u0915\u093e\u0928\u0942\u0928\u0940 \u092a\u093e\u0920\u094d\u092f",
        btn_sample: "\u0909\u0926\u093e\u0939\u0930\u0923 \u0932\u094b\u0921 \u0915\u0930\u0947\u0902",
        btn_simplify: "\u0938\u0930\u0932 \u0915\u0930\u0947\u0902",
        simplified_explanation: "\u0938\u0930\u0932 \u0935\u094d\u092f\u093e\u0916\u094d\u092f\u093e",
        doc_guide_title: "\u090f\u0906\u0908 \u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u094d\u091c \u091a\u0947\u0915\u0932\u093f\u0938\u094d\u091f \u0917\u093e\u0907\u0921",
        doc_guide_desc: "\u0915\u093f\u0938\u0940 \u092d\u0940 \u092e\u094d\u092f\u0941\u0928\u093f\u0938\u093f\u092a\u0932 \u092f\u094b\u091c\u0928\u093e \u0915\u0947 \u0932\u093f\u090f \u091c\u0930\u0942\u0930\u0940 \u092b\u093e\u0907\u0932\u094b\u0902 \u0915\u0940 \u0938\u0942\u091a\u0940 \u0926\u0947\u0916\u0947\u0902\u0965",
        doc_guide_select_lbl: "\u092f\u094b\u091c\u0928\u093e \u092f\u093e \u0938\u0947\u0935\u093e \u091a\u0941\u0928\u0947\u0902",
        select_service_program: "\u0938\u0947\u0935\u093e \u091a\u0941\u0928\u0947\u0902...",
        service_business_title: "\u0935\u094d\u092f\u093e\u092a\u093e\u0930\u093f\u0915 \u0932\u093e\u0907\u0938\u0947\u0902\u0938 \u092a\u094d\u0930\u0915\u094d\u0930\u093f\u092f\u093e",
        service_construction_title: "\u0918\u0930\u0947\u0932\u0942 \u0928\u093f\u0930\u094d\u092e\u093e\u0923 \u092a\u0930\u092e\u093f\u091f",
        service_social_title: "\u092c\u093e\u0932 \u0935\u093f\u0915\u093e\u0938 \u0938\u0939\u093e\u092f\u0924\u093e \u092f\u094b\u091c\u0928\u093e",
        bot_status_text: "\u090f\u0906\u0908 \u0938\u0939\u093e\u092f\u0915 \u0911\u0928\u0932\u093e\u0907\u0928 \u0939\u0948",
        chat_welcome: "\u0928\u092e\u0938\u094d\u0915\u093e\u0930 \u091c\u0949\u0928, \u092e\u0948\u0902 \u0906\u092a\u0915\u093e CivicCompanion \u0939\u0942\u0902\u0965 \u092e\u0948\u0902 \u0928\u0917\u0930 \u0928\u093f\u0917\u092e \u0915\u0947 \u092a\u094d\u0930\u0936\u094d\u0928\u094b\u0902 \u0915\u0947 \u0909\u0924\u094d\u0924\u0930, \u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c \u0938\u0930\u0932\u0940\u0915\u0930\u0923, \u092f\u093e \u092b\u0949\u0930\u094d\u092e \u092e\u0947\u0902 \u092e\u0926\u0926 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0942\u0902\u0965 \u092e\u0948\u0902 \u0906\u091c \u0906\u092a\u0915\u0940 \u0915\u094d\u092f\u093e \u0938\u0947\u0935\u093e \u0915\u0930\u0942\u0902?",
        chat_input_placeholder: "\u0915\u0941\u091b \u092d\u0940 \u092a\u0942\u091b\u0947\u0902...",
        chip_pothole: "\u0917\u0928\u094d\u0924\u0935\u094d\u092f \u0926\u0930\u094d\u091c \u0915\u0930\u0947\u0902",
        chip_zoning: "\u0915\u093e\u0928\u0942\u0928\u0940 \u0928\u093f\u092f\u092e",
        chip_bizdocs: "\u0935\u094d\u092f\u093e\u092a\u093e\u0930 \u0932\u093e\u0907\u0938\u0947\u0902\u0938 \u0915\u093e\u0917\u091c"
    }
};

// Global State
let currentLang = 'en';
let mockIssues = [
    { id: 'CP-1024', type: 'Pothole', desc: 'Deep pothole in center lane dangerous for motorcycles.', status: 'resolved', severity: 'High', location: 'Sector [2, 3]', date: '2026-07-05 09:12', notes: 'Pothole patched and asphalt sealed by District 4 road works crew.' },
    { id: 'CP-1052', type: 'Streetlight', desc: 'Streetlight pole completely dark since thunderstorm.', status: 'progress', severity: 'Medium', location: 'Sector [4, 1]', date: '2026-07-06 14:30', notes: 'Electrical team dispatched. Bulb replaced; checking main underground line feed.' },
    { id: 'CP-1089', type: 'Dumping', desc: 'Illegal pile of construction waste dumped on side walk.', status: 'review', severity: 'Low', location: 'Sector [1, 5]', date: '2026-07-07 08:22', notes: 'AI Auto-categorized. Inspector assigned to capture evidence before disposal dispatch.' }
];
let activeWizardService = '';
let activeWizardStep = 1;

// Init Page
document.addEventListener("DOMContentLoaded", () => {
    // Check localStorage
    if (localStorage.getItem('civic_issues')) {
        mockIssues = JSON.parse(localStorage.getItem('civic_issues'));
    } else {
        saveIssuesToStorage();
    }

    // Load Services List
    renderServicesList();

    // Load User Submissions List
    renderSubmissionsList();

    // Render Recent Reports on Dashboard
    renderDashboardSubmissions();

    // Load Map Grid
    initializeMapGrid();

    // Animate Dashboard Stats Counters
    animateCounters();

    // Setup SPA Routing Event Listeners
    setupRouting();

    // Setup Accessibility & Language Listeners
    setupAccessibilityAndLanguage();

    // Setup Form Wizard UI Handlers
    setupFormWizard();

    // Setup CivicBot Chat Event Handlers
    setupCivicBot();

    // Setup Toolkit Handlers
    setupToolkit();

    // Setup Reporting Form
    setupReportingForm();

    // Set Date Time
    updateTime();
    setInterval(updateTime, 60000);
});

// Update Date-Time Ticker
function updateTime() {
    const timeDisplay = document.getElementById('live-time-display');
    if (timeDisplay) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        timeDisplay.textContent = new Date().toLocaleDateString(currentLang === 'hi' ? 'hi-IN' : (currentLang === 'es' ? 'es-ES' : (currentLang === 'fr' ? 'fr-FR' : 'en-US')), options);
    }
}

// Save issues helper
function saveIssuesToStorage() {
    localStorage.setItem('civic_issues', JSON.stringify(mockIssues));
}

// 2. SPA Tab Navigation
function setupRouting() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.getAttribute('data-tab');
            switchTab(targetTab);
        });
    });
}

function switchTab(tabId) {
    // Update active nav button
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab') === tabId) {
            btn.classList.add('active');
        }
    });

    // Fade out old, fade in new
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        if (section.id === tabId) {
            section.style.display = 'block';
            setTimeout(() => {
                section.classList.add('active');
            }, 50);
        } else {
            section.classList.remove('active');
            section.style.display = 'none';
        }
    });

    // Special handlers per tab
    if (tabId === 'dashboard') {
        animateCounters();
        renderDashboardSubmissions();
    }
}

// 3. Accessibility & Multi-lingual Logic
function setupAccessibilityAndLanguage() {
    // Theme switching
    const themeBtn = document.getElementById('btn-toggle-theme');
    const appBody = document.getElementById('app-body');
    themeBtn.addEventListener('click', () => {
        appBody.classList.toggle('dark-mode');
        appBody.classList.toggle('light-mode');
    });

    // High Contrast override
    const contrastBtn = document.getElementById('btn-toggle-contrast');
    contrastBtn.addEventListener('click', () => {
        appBody.classList.toggle('high-contrast');
    });

    // Font Sizing
    const decreaseBtn = document.getElementById('btn-text-decrease');
    const normalBtn = document.getElementById('btn-text-normal');
    const increaseBtn = document.getElementById('btn-text-increase');

    let textScale = 1;
    decreaseBtn.addEventListener('click', () => {
        if (textScale > 0.8) {
            textScale -= 0.1;
            document.documentElement.style.setProperty('--font-scale', textScale);
        }
    });
    normalBtn.addEventListener('click', () => {
        textScale = 1;
        document.documentElement.style.setProperty('--font-scale', textScale);
    });
    increaseBtn.addEventListener('click', () => {
        if (textScale < 1.4) {
            textScale += 0.1;
            document.documentElement.style.setProperty('--font-scale', textScale);
        }
    });

    // Language Dropdown Selector
    const langSelect = document.getElementById('app-lang-select');
    langSelect.addEventListener('change', (e) => {
        translateApp(e.target.value);
    });
}

function translateApp(langCode) {
    currentLang = langCode;
    const dictionary = translations[langCode] || translations['en'];

    // Select elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dictionary[key]) {
            el.textContent = dictionary[key];
        }
    });

    // Select inputs with placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dictionary[key]) {
            el.setAttribute('placeholder', dictionary[key]);
        }
    });

    // Update UI Dates
    updateTime();

    // Rerender lists to apply language dynamically
    renderServicesList();
    renderSubmissionsList();
    renderDashboardSubmissions();
}

// 4. Statistics counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        counter.textContent = '0';
        const target = parseFloat(counter.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        const speed = 1000; // time in ms
        const updateInterval = 20; // refresh interval in ms
        const step = target / (speed / updateInterval);

        let currentVal = 0;
        const timer = setInterval(() => {
            currentVal += step;
            if (currentVal >= target) {
                counter.textContent = isDecimal ? target.toFixed(1) : Math.floor(target).toLocaleString();
                clearInterval(timer);
            } else {
                counter.textContent = isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal).toLocaleString();
            }
        }, updateInterval);
    });
}

// 5. Government Services Directory List
const serviceData = [
    { id: 'parking', category: 'permits', name_key: 'rec1_title', desc_key: 'rec1_desc', duration: '24 Hours Approval', time_lbl: 'Instant Approval' },
    { id: 'business', category: 'permits', name_key: 'service_business_title', desc_key: 'service_business_desc', duration: '3-5 Business Days', time_lbl: 'AI Checked Documents' },
    { id: 'construction', category: 'permits', name_key: 'service_construction_title', desc_key: 'service_construction_desc', duration: '7-10 Business Days', time_lbl: 'Requires Site Plan' },
    { id: 'water', category: 'utilities', name_key: 'service_water_title', desc_key: 'service_water_desc', duration: 'Instant Connection', time_lbl: 'E-Bill Enabled' },
    { id: 'solar', category: 'utilities', name_key: 'rec2_title', desc_key: 'rec2_desc', duration: '14 Days Audit', time_lbl: 'Clean Energy Subsidy' },
    { id: 'social', category: 'taxes', name_key: 'service_social_title', desc_key: 'service_social_desc', duration: 'Monthly Grant Process', time_lbl: 'Income Based Assistance' }
];

// Extend translations for service names/descriptions if missing
Object.keys(translations).forEach(lang => {
    const dict = translations[lang];
    if (lang === 'en') {
        dict.service_business_desc = "Register a local business or commercial retail presence within municipal bounds securely.";
        dict.service_construction_desc = "Obtain city code validation and construction clearance certificates for minor building works.";
        dict.service_water_title = "Water Utility Account Setup";
        dict.service_water_desc = "Initiate municipal water line connections, smart meter setup, and link automatic electronic billings.";
        dict.service_social_desc = "Submit verified tax declarations to apply for civic childcare grants and preschool funding programs.";
    } else if (lang === 'es') {
        dict.service_business_desc = "Registre una empresa local de forma segura dentro de los l\u00edmites municipales.";
        dict.service_construction_desc = "Obtenga certificaci\u00f3n de zonificaci\u00f3n para ampliaciones menores y reformas.";
        dict.service_water_title = "Alta de Servicio de Agua";
        dict.service_water_desc = "Inicie conexiones de agua municipal, instalaci\u00f3n de medidores y facturaci\u00f3n electr\u00f3nica.";
        dict.service_social_desc = "Presente sus impuestos para subsidios familiares de cuidado infantil y guarder\u00edas.";
    } else if (lang === 'fr') {
        dict.service_business_desc = "Enregistrez votre entreprise de commerce ou activité commerciale locale au sein de la municipalité.";
        dict.service_construction_desc = "Obtenez une certification d'urbanisme pour des travaux de construction résidentiels mineurs.";
        dict.service_water_title = "Abonnement Service des Eaux";
        dict.service_water_desc = "Initiez votre branchement d'eau, pose de compteur intelligent et facturation dématérialisée.";
        dict.service_social_desc = "Soumettez vos avis d'imposition pour obtenir des aides publiques de crèches familiales.";
    } else if (lang === 'hi') {
        dict.service_business_desc = "\u0938\u094d\u0925\u093e\u0928\u0940\u092f \u0935\u094d\u092f\u093e\u092a\u093e\u0930 \u092f\u093e \u0935\u093e\u0923\u093f\u091c\u094d\u092f\u093f\u0915 \u0915\u093e\u092e\u0915\u093e\u091c \u0915\u094b \u0928\u0917\u0930 \u0928\u093f\u0917\u092e \u0915\u0947 \u0924\u0939\u0924 \u0926\u0930\u094d\u091c \u0915\u0930\u0947\u0902\u0965";
        dict.service_construction_desc = "\u0918\u0930\u0947\u0932\u0942 \u0928\u093f\u0930\u094d\u092e\u093e\u0923 \u092f\u093e \u0924\u094d\u0935\u0930\u093f\u0924 \u0938\u0941\u0927\u093e\u0930 \u0915\u0947 \u0932\u093f\u090f \u0938\u0930\u0915\u093e\u0930\u0940 \u0915\u094d\u0932\u0940\u092f\u0930\u0947\u0902\u0938 \u0938\u0930\u094d\u091f\u093f\u092b\u093f\u0915\u0947\u091f \u092a\u094d\u0930\u093e\u092a\u094d\u0924 \u0915\u0930\u0947\u0902\u0965";
        dict.service_water_title = "\u092a\u0940\u0928\u0947 \u0915\u0947 \u092a\u093e\u0928\u0940 \u0915\u093e \u0915\u0928\u0947\u0915\u094d\u0936\u0928";
        dict.service_water_desc = "\u092a\u093e\u0928\u0940 \u0915\u0947 \u0915\u0928\u0947\u0915\u094d\u0936\u0928, \u0938\u094d\u092e\u093e\u0930\u094d\u091f \u092e\u0940\u091f\u0930 \u0915\u0940 \u092e\u093e\u0902\u0917, \u0914\u0930 \u092c\u093f\u0932 \u0915\u093e \u0911\u0928\u0932\u093e\u0907\u0928 \u092d\u0941\u0917\u0924\u093e\u0928 \u0932\u093f\u0902\u0915 \u0915\u0930\u0947\u0902\u0965";
        dict.service_social_desc = "\u092c\u091a\u094d\u091a\u094b\u0902 \u0915\u0940 \u0926\u0947\u0916\u092d\u093e\u0932 \u0938\u0939\u093e\u092f\u0924\u093e \u0914\u0930 \u0938\u0930\u0915\u093e\u0930\u0940 \u092b\u0902\u0921\u093f\u0902\u0917 \u0915\u0947 \u0932\u093f\u090f \u090f\u0906\u0908 \u092a\u094d\u0930\u093e\u0930\u094d\u0925\u0928\u093e \u092a\u0924\u094d\u0930 \u091c\u092e\u093e \u0915\u0930\u0947\u0902\u0965";
    }
});

function renderServicesList() {
    const listContainer = document.getElementById('services-list-container');
    const searchVal = document.getElementById('services-search').value.toLowerCase();
    const activeCategory = document.querySelector('.category-filters .filter-btn.active').getAttribute('data-category');

    if (!listContainer) return;

    listContainer.innerHTML = '';
    const dict = translations[currentLang] || translations['en'];

    // Filter services
    const filtered = serviceData.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const name = dict[item.name_key] || '';
        const desc = dict[item.desc_key] || '';
        const matchesSearch = name.toLowerCase().includes(searchVal) || desc.toLowerCase().includes(searchVal);
        return matchesCategory && matchesSearch;
    });

    // Render cards
    filtered.forEach(srv => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <div class="srv-header">
                <div class="srv-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                </div>
                <span class="srv-category">${srv.category}</span>
            </div>
            <div class="srv-body">
                <h3 class="srv-title">${dict[srv.name_key] || srv.name_key}</h3>
                <p class="srv-desc">${dict[srv.desc_key] || srv.desc_key}</p>
            </div>
            <div class="srv-footer">
                <span class="srv-time">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    ${srv.duration}
                </span>
                <button class="btn btn-primary btn-small apply-service-btn" data-id="${srv.id}">
                    ${dict['rec_action_apply'] || 'Apply'}
                </button>
            </div>
        `;
        listContainer.appendChild(card);
    });

    // Add search listener & Category filters once
    if (!listContainer.dataset.listenersAttached) {
        document.getElementById('services-search').addEventListener('input', renderServicesList);
        
        document.querySelectorAll('.category-filters .filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.category-filters .filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderServicesList();
            });
        });
        listContainer.dataset.listenersAttached = true;
    }

    // Apply Buttons Event Handlers
    document.querySelectorAll('.apply-service-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const serviceId = btn.getAttribute('data-id');
            openServiceWizard(serviceId);
        });
    });
}

// 6. Multi-Step Form Wizard Dialog Setup
function openServiceWizard(serviceId) {
    const modal = document.getElementById('service-wizard-modal');
    if (!modal) return;

    activeWizardService = serviceId;
    activeWizardStep = 1;
    
    // Set wizard modal title
    const srv = serviceData.find(s => s.id === serviceId);
    const dict = translations[currentLang];
    document.getElementById('wizard-modal-title').textContent = dict[srv.name_key] || srv.name_key;
    document.getElementById('summary-service-name').textContent = `Service: ${dict[srv.name_key] || srv.name_key}`;

    // Reset Form Input files and feedback
    document.getElementById('wiz-file-input').value = '';
    document.getElementById('wizard-files-list').innerHTML = '';
    document.getElementById('wizard-ai-feedback').classList.add('hidden');
    document.getElementById('wiz-agree').checked = false;

    // Open Modal
    modal.classList.add('active');
    updateWizardDisplay();
}

function setupFormWizard() {
    const closeBtn = document.getElementById('close-wizard-btn');
    const prevBtn = document.getElementById('wizard-btn-prev');
    const nextBtn = document.getElementById('wizard-btn-next');
    const submitBtn = document.getElementById('wizard-btn-submit');
    const wizardForm = document.getElementById('service-application-form');

    closeBtn.addEventListener('click', () => {
        document.getElementById('service-wizard-modal').classList.remove('active');
    });

    prevBtn.addEventListener('click', () => {
        if (activeWizardStep > 1) {
            activeWizardStep--;
            updateWizardDisplay();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (validateWizardStep(activeWizardStep)) {
            if (activeWizardStep < 4) {
                activeWizardStep++;
                updateWizardDisplay();
            }
        }
    });

    // Handle drag and drop files
    const dropZone = document.getElementById('wizard-drop-zone');
    const fileInput = document.getElementById('wiz-file-input');

    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--accent-primary)';
    });
    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = 'var(--border-color)';
    });
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--border-color)';
        if (e.dataTransfer.files.length) {
            handleWizardFile(e.dataTransfer.files[0]);
        }
    });
    fileInput.addEventListener('change', () => {
        if (fileInput.files.length) {
            handleWizardFile(fileInput.files[0]);
        }
    });

    // Form Submission
    wizardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Generate mock application
        const srv = serviceData.find(s => s.id === activeWizardService);
        const name = document.getElementById('wiz-full-name').value;
        const street = document.getElementById('wiz-street').value;
        const district = document.getElementById('wiz-district').value;
        
        // Add to active requests
        const appTicket = {
            id: `CP-${Math.floor(1000 + Math.random() * 9000)}`,
            type: srv.category === 'permits' ? 'Permit Request' : 'Utility Request',
            desc: `Online application for ${translations[currentLang][srv.name_key] || srv.name_key}.`,
            status: 'submitted',
            severity: 'Low',
            location: `${street}, ${district}`,
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            notes: 'Application received. Documents are currently under AI review validation checklist compliance verification.'
        };

        mockIssues.unshift(appTicket);
        saveIssuesToStorage();

        // Increment active queries counter metric on UI
        const counterCard = document.querySelector('.stats-grid .stat-card:nth-child(4) .stat-value');
        if (counterCard) {
            const currentActive = parseInt(counterCard.textContent) + 1;
            counterCard.textContent = currentActive;
            counterCard.setAttribute('data-target', currentActive);
        }

        // Close wizard & switch page
        document.getElementById('service-wizard-modal').classList.remove('active');
        switchTab('tracker');
        
        // select newly submitted ticket
        renderSubmissionsList();
        selectSubmission(appTicket.id);
    });
}

function updateWizardDisplay() {
    // Show/hide step panes
    document.querySelectorAll('.wizard-step-pane').forEach((pane, idx) => {
        if (idx + 1 === activeWizardStep) {
            pane.classList.add('active');
        } else {
            pane.classList.remove('active');
        }
    });

    // Update steps timeline circles
    document.querySelectorAll('.wizard-progress-steps .step-indicator').forEach((ind, idx) => {
        ind.classList.remove('active', 'done');
        if (idx + 1 < activeWizardStep) {
            ind.classList.add('done');
        } else if (idx + 1 === activeWizardStep) {
            ind.classList.add('active');
        }
    });

    // Summary Page generation
    if (activeWizardStep === 4) {
        document.getElementById('summary-name').textContent = document.getElementById('wiz-full-name').value;
        document.getElementById('summary-address').textContent = `${document.getElementById('wiz-street').value}, ${document.getElementById('wiz-district').value}`;
        
        const uploadedEl = document.getElementById('wizard-files-list').querySelector('.uploaded-file-item');
        document.getElementById('summary-files').textContent = uploadedEl ? uploadedEl.querySelector('span').textContent : 'No document attached';
    }

    // Toggle nav buttons
    const prevBtn = document.getElementById('wizard-btn-prev');
    const nextBtn = document.getElementById('wizard-btn-next');
    const submitBtn = document.getElementById('wizard-btn-submit');

    if (activeWizardStep === 1) {
        prevBtn.classList.add('hidden');
    } else {
        prevBtn.classList.remove('hidden');
    }

    if (activeWizardStep === 4) {
        nextBtn.classList.add('hidden');
        submitBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        submitBtn.classList.add('hidden');
    }
}

function validateWizardStep(step) {
    if (step === 1) {
        return document.getElementById('wiz-full-name').reportValidity() && document.getElementById('wiz-email').reportValidity();
    } else if (step === 2) {
        return document.getElementById('wiz-street').reportValidity() && document.getElementById('wiz-postal').reportValidity();
    } else if (step === 3) {
        const fileAttached = document.getElementById('wizard-files-list').children.length > 0;
        if (!fileAttached) {
            const warningMessage = currentLang === 'hi' ? 'कृपया एक दस्तावेज़ संलग्न करें' : (currentLang === 'es' ? 'Por favor adjunte un documento' : (currentLang === 'fr' ? 'Veuillez joindre un document' : 'Please attach a document requirement to proceed'));
            alert(warningMessage);
            return false;
        }
        return true;
    }
    return true;
}

function handleWizardFile(file) {
    const list = document.getElementById('wizard-files-list');
    list.innerHTML = `
        <div class="uploaded-file-item">
            <div class="file-info">
                <span>📁</span>
                <span><strong>${file.name}</strong> (${(file.size / 1024 / 1024).toFixed(2)} MB)</span>
            </div>
            <button type="button" class="file-delete-btn" onclick="this.parentElement.remove()">&times;</button>
        </div>
    `;

    // AI Autoverification simulation
    const feedbackBox = document.getElementById('wizard-ai-feedback');
    const feedbackText = document.getElementById('wizard-ai-message');
    feedbackBox.classList.remove('hidden');
    feedbackText.innerHTML = currentLang === 'hi' ? 'दस्तावेज़ प्रारूप की पुष्टि हो रही है...' : (currentLang === 'es' ? 'Validando formato y datos...' : (currentLang === 'fr' ? 'Validation du format en cours...' : 'Running OCR text extraction and signature check...'));

    setTimeout(() => {
        feedbackText.innerHTML = `
            <strong>${currentLang === 'hi' ? 'सफल सत्यापन' : (currentLang === 'es' ? '\u00c9xito' : (currentLang === 'fr' ? 'Succ\u00e8s' : 'AI GenVerif Verified') || 'Success')}:</strong> 
            ${currentLang === 'hi' ? 'पहचान दस्तावेज मान्य है। John Doe का नाम मेल खाता है।' : (currentLang === 'es' ? 'Documento de identidad v\u00e1lido. Coincide con John Doe.' : (currentLang === 'fr' ? 'Pi\u00e8ce d\'identit\u00e9 valid\u00e9e. Le nom John Doe correspond.' : 'National ID Document fully extracted. Signatures and Name matches John Doe.'))}
        `;
    }, 1500);
}

// 7. Interactive Map and Issue Reporting Section
function initializeMapGrid() {
    const mapGrid = document.getElementById('map-grid');
    if (!mapGrid) return;

    mapGrid.innerHTML = '';
    
    // Create 6x6 Grid sectors
    for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
            const sector = document.createElement('div');
            sector.className = 'map-sector';
            sector.setAttribute('data-coord', `Sector [${r + 1}, ${c + 1}]`);
            
            // Check if coordinates match pre-existing reports
            mockIssues.forEach(iss => {
                if (iss.location === `Sector [${r + 1}, ${c + 1}]`) {
                    const pin = document.createElement('span');
                    pin.className = `map-pin ${iss.status === 'resolved' ? 'green' : (iss.status === 'progress' ? 'yellow' : 'orange')}`;
                    sector.appendChild(pin);
                }
            });

            // Click Sector Handler
            sector.addEventListener('click', () => {
                document.querySelectorAll('.map-sector').forEach(s => s.classList.remove('selected'));
                sector.classList.add('selected');
                
                // Autofill location input
                const locationInput = document.getElementById('issue-location');
                if (locationInput) {
                    locationInput.value = sector.getAttribute('data-coord');
                }
            });

            mapGrid.appendChild(sector);
        }
    }
}

function setupReportingForm() {
    const form = document.getElementById('public-issue-form');
    if (!form) return;

    // Handle drag and drop photos
    const dropZone = document.getElementById('issue-drop-zone');
    const fileInput = document.getElementById('issue-file-input');
    const list = document.getElementById('issue-files-list');

    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--accent-primary)';
    });
    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = 'var(--border-color)';
    });
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--border-color)';
        if (e.dataTransfer.files.length) {
            handleIssueFile(e.dataTransfer.files[0]);
        }
    });
    fileInput.addEventListener('change', () => {
        if (fileInput.files.length) {
            handleIssueFile(fileInput.files[0]);
        }
    });

    // Form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const type = document.getElementById('issue-type').value;
        const desc = document.getElementById('issue-desc').value;
        const priority = document.querySelector('input[name="urgency"]:checked').value;
        const location = document.getElementById('issue-location').value;
        
        const newTicket = {
            id: `CP-${Math.floor(1000 + Math.random() * 9000)}`,
            type: type,
            desc: desc,
            status: 'review',
            severity: priority,
            location: location,
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            notes: 'AI auto-validation complete. Maintenance crews scheduled for dispatch.'
        };

        mockIssues.unshift(newTicket);
        saveIssuesToStorage();

        // Increment stats queries
        const activeToday = document.querySelector('.stats-grid .stat-card:nth-child(3) .stat-value');
        if (activeToday) {
            activeToday.textContent = parseInt(activeToday.textContent) + 1;
        }

        // Reset
        form.reset();
        list.innerHTML = '';
        document.querySelectorAll('.map-sector').forEach(s => s.classList.remove('selected'));

        // Refresh Map pins
        initializeMapGrid();

        // Switch to tracker tab and select item
        switchTab('tracker');
        renderSubmissionsList();
        selectSubmission(newTicket.id);
    });
}

function handleIssueFile(file) {
    const list = document.getElementById('issue-files-list');
    list.innerHTML = `
        <div class="uploaded-file-item">
            <div class="file-info">
                <span>📸</span>
                <span><strong>${file.name}</strong> (${(file.size / 1024 / 1024).toFixed(2)} MB)</span>
            </div>
            <button type="button" class="file-delete-btn" onclick="this.parentElement.remove()">&times;</button>
        </div>
    `;
}

// 8. Complaint Tracking Panel & Submissions Rendering
function renderDashboardSubmissions() {
    const container = document.getElementById('dashboard-reports-container');
    if (!container) return;

    container.innerHTML = '';

    // Take top 3 submissions
    const recent = mockIssues.slice(0, 3);
    recent.forEach(iss => {
        const item = document.createElement('div');
        item.className = 'dash-rep-item';
        item.addEventListener('click', () => {
            switchTab('tracker');
            selectSubmission(iss.id);
        });

        item.innerHTML = `
            <div class="rep-left">
                <div class="rep-title-row">
                    <span class="rep-id">${iss.id}</span>
                    <span class="rep-type">${iss.type}</span>
                </div>
                <span class="rep-loc">${iss.location}</span>
            </div>
            <div class="rep-right">
                <span class="status-badge ${iss.status}">${iss.status}</span>
                <span class="right-arrow">&rarr;</span>
            </div>
        `;
        container.appendChild(item);
    });
}

function renderSubmissionsList() {
    const container = document.getElementById('tracker-submissions-list');
    if (!container) return;

    container.innerHTML = '';
    
    // Sort issues by date
    mockIssues.forEach(iss => {
        const item = document.createElement('div');
        item.className = 'tracker-item';
        item.setAttribute('id', `track-item-${iss.id}`);
        item.addEventListener('click', () => selectSubmission(iss.id));

        item.innerHTML = `
            <div class="tr-header">
                <span class="tr-id">${iss.id}</span>
                <span class="tr-date">${iss.date.split(' ')[0]}</span>
            </div>
            <div class="tr-title">${iss.type}</div>
            <div class="tr-footer">
                <span class="tr-loc">${iss.location}</span>
                <span class="status-badge ${iss.status}">${iss.status}</span>
            </div>
        `;
        container.appendChild(item);
    });

    // Input tracker-id-input listener
    const searchInput = document.getElementById('tracker-id-input');
    const searchBtn = document.getElementById('btn-search-tracker');
    
    if (!container.dataset.listenersAttached) {
        searchBtn.addEventListener('click', () => {
            const term = searchInput.value.toUpperCase();
            if (term) selectSubmission(term);
        });
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const term = searchInput.value.toUpperCase();
                if (term) selectSubmission(term);
            }
        });
        container.dataset.listenersAttached = true;
    }
}

function selectSubmission(id) {
    const iss = mockIssues.find(item => item.id === id);
    const container = document.getElementById('tracker-details-container');
    if (!container) return;

    // Deactivate all list item active states
    document.querySelectorAll('.tracker-item').forEach(item => item.classList.remove('active'));
    
    // Activate clicked item
    const listItem = document.getElementById(`track-item-${id}`);
    if (listItem) {
        listItem.classList.add('active');
        listItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    if (!iss) {
        container.innerHTML = `
            <div class="empty-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                <p>Report ID <strong>${id}</strong> not found. Please verify the code.</p>
            </div>
        `;
        return;
    }

    // Build timeline node check
    const steps = [
        { label: 'Submitted', key: 'submitted', desc: 'Complaint registered and assigned ticket ID.' },
        { label: 'AI Validation', key: 'validation', desc: 'GenAI categorized coordinates & assessed severity.' },
        { label: 'Reviewing / Assigned', key: 'review', desc: 'Dispatched to local district operations center.' },
        { label: 'In Progress', key: 'progress', desc: 'Service crews actively addressing maintenance works.' },
        { label: 'Resolved', key: 'resolved', desc: 'Works finalized and photo confirmation uploaded.' }
    ];

    let currentStepIdx = 0;
    if (iss.status === 'submitted') currentStepIdx = 0;
    else if (iss.status === 'review') currentStepIdx = 2;
    else if (iss.status === 'progress') currentStepIdx = 3;
    else if (iss.status === 'resolved') currentStepIdx = 4;

    let timelineHtml = '';
    steps.forEach((st, idx) => {
        let nodeClass = 'timeline-node';
        let dateVal = '';

        if (idx < currentStepIdx) {
            nodeClass += ' completed';
            dateVal = 'Done';
        } else if (idx === currentStepIdx) {
            nodeClass += ' current';
            dateVal = 'Active';
        } else {
            nodeClass += ' pending';
        }

        timelineHtml += `
            <div class="${nodeClass}">
                <div class="node-header">
                    <span class="node-title">${st.label}</span>
                    <span class="node-date">${dateVal}</span>
                </div>
                <p class="node-desc">${st.desc}</p>
            </div>
        `;
    });

    // Detail markup
    container.innerHTML = `
        <div class="tracker-details-header">
            <div>
                <div class="tr-det-id-row">
                    <span class="tr-det-id">${iss.id}</span>
                    <span class="status-badge ${iss.status}">${iss.status}</span>
                </div>
                <h2 class="tr-det-title">${iss.type}</h2>
                <div class="tr-det-meta">Filed on ${iss.date} | Location: ${iss.location}</div>
            </div>
        </div>

        <div class="tracker-timeline-section">
            <div class="timeline-container">
                ${timelineHtml}
            </div>

            <div class="tracker-details-card">
                <div>
                    <h4 class="det-card-label">Detailed Description</h4>
                    <p class="det-card-text">${iss.desc}</p>
                </div>
                
                <div>
                    <h4 class="det-card-label">AI Dispatch Notes</h4>
                    <p class="det-card-text">${iss.notes}</p>
                </div>

                <div>
                    <h4 class="det-card-label">Location Graphic Reference</h4>
                    <div class="img-preview-container">
                        <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:rgba(0,242,254,0.03);color:var(--accent-primary);font-family:var(--font-secondary);font-weight:700;">
                            🗺️ Map coordinates verified: ${iss.location}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 9. AI Toolkit Operations (Simplifier & Document checklists)
function setupToolkit() {
    const btnSimplify = document.getElementById('btn-simplify');
    const btnSample = document.getElementById('btn-quick-sample');
    const simplifierInput = document.getElementById('simplifier-input');
    const simplifierOutput = document.getElementById('simplifier-output-area');
    const simplifierOutputText = document.getElementById('simplifier-output-text');

    const sampleBylawText = `No owner of real property within the municipal limits of District 4 shall construct, erect, install, or cause to be constructed or installed any residential decking assembly exceeding an elevated finished height of 0.6 meters above median baseline grade level without first obtaining zoning authorization code 40-B, filing architectural structural plans, and providing verified proof of structural stability by a certified civil engineer. Failure to do so will result in penalties under section 12.`;

    btnSample.addEventListener('click', () => {
        simplifierInput.value = sampleBylawText;
    });

    btnSimplify.addEventListener('click', () => {
        const txt = simplifierInput.value.trim();
        if (!txt) return;

        // Show loading state
        btnSimplify.disabled = true;
        btnSimplify.textContent = currentLang === 'hi' ? 'समीक्षा हो रही है...' : (currentLang === 'es' ? 'Simplificando...' : (currentLang === 'fr' ? 'Simplification...' : 'AI Simplifying...'));

        setTimeout(() => {
            simplifierOutput.classList.remove('hidden');
            
            // Build translated simplified contents
            if (currentLang === 'hi') {
                simplifierOutputText.innerHTML = `
                    <p><strong>मुख्य निष्कर्ष:</strong></p>
                    <ul>
                        <li>यदि आप जिला 4 में 0.6 मीटर (लगभग 2 फीट) से अधिक ऊंचा डेक (deck) बना रहे हैं, तो आपको अनुमति चाहिए।</li>
                        <li><strong>आवश्यकताएँ:</strong> ज़ोनिंग प्राधिकरण कोड 40-B, डिज़ाइन नक्शा और सिविल इंजीनियर से स्थिरता प्रमाण पत्र।</li>
                        <li><strong>दंड:</strong> बिना अनुमति के निर्माण करने पर जुर्माना लगाया जाएगा।</li>
                    </ul>
                `;
            } else if (currentLang === 'es') {
                simplifierOutputText.innerHTML = `
                    <p><strong>Conclusiones Clave:</strong></p>
                    <ul>
                        <li>Si construye una terraza de más de 0.6 metros de altura en el Distrito 4, necesita un permiso.</li>
                        <li><strong>Requisitos:</strong> Código de zonificación 40-B, planos de arquitectura y firma de ingeniero civil.</li>
                        <li><strong>Multa:</strong> Construir sin aprobación violará la sección 12 y tendrá penalización.</li>
                    </ul>
                `;
            } else if (currentLang === 'fr') {
                simplifierOutputText.innerHTML = `
                    <p><strong>Points clés simplifiés :</strong></p>
                    <ul>
                        <li>Si vous construisez une terrasse de plus de 0,6 mètre de hauteur dans le District 4, un permis est obligatoire.</li>
                        <li><strong>Requis :</strong> Code d'urbanisme 40-B, plans d'architecte et attestation de stabilité par ingénieur.</li>
                        <li><strong>Amende :</strong> Risque de sanctions selon la section 12 si construit sans autorisation.</li>
                    </ul>
                `;
            } else {
                simplifierOutputText.innerHTML = `
                    <p><strong>Simplified Key Takeaways:</strong></p>
                    <ul>
                        <li>If building a deck higher than 0.6 meters (~2 feet) in District 4, you MUST have permission.</li>
                        <li><strong>Requirements:</strong> Obtain Zoning code 40-B, file structural designs, and submit a civil engineer's certificate.</li>
                        <li><strong>Penalties:</strong> Proceeding without permits violates municipal section 12 resulting in fines.</li>
                    </ul>
                `;
            }

            btnSimplify.disabled = false;
            btnSimplify.textContent = translations[currentLang]['btn_simplify'] || 'Simplify Text';
        }, 1200);
    });

    // Document Checklist Guide selector
    const guideSelect = document.getElementById('doc-guide-select');
    const guideArea = document.getElementById('guide-output-area');
    const guideTitleName = document.getElementById('guide-title-name');
    const guideContent = document.getElementById('guide-checklist-content');

    const checklistDatabase = {
        parking: {
            title: 'Residential Parking Permit Checklist',
            items: [
                { title: 'Proof of Address (Lease or Utility Bill)', desc: 'Must show your name and match the District 4 residential zone.' },
                { title: 'Vehicle Registry Certification', desc: 'Valid state vehicle license document registered under applicant\'s name.' },
                { title: 'Personal Identity Document', desc: 'National ID card, Driver License or Passport scan.' }
            ]
        },
        business: {
            title: 'Business Operating License Checklist',
            items: [
                { title: 'Corporate Registration Documents', desc: 'Articles of incorporation and registration certificate.' },
                { title: 'Zoning Approval Clearance', desc: 'Municipal zone verification proving commercial land use compliance.' },
                { title: 'Fire & Safety Audit Certificate', desc: 'Local fire department safety compliance certificate.' }
            ]
        },
        construction: {
            title: 'Deck Construction Permit Checklist',
            items: [
                { title: 'Zoning Authorization Code 40-B form', desc: 'Municipal planning clearance form filled.' },
                { title: 'Architectural Blueprint Layouts', desc: 'Top-down and side cross-sections of the planned deck structure.' },
                { title: 'Engineer Structural Stability Sign-off', desc: 'Stamped letter from a licensed civil engineer validating construction integrity.' }
            ]
        },
        social: {
            title: 'Family Childcare Care Subsidy Checklist',
            items: [
                { title: 'Latest Tax Assessment Declaration', desc: 'Proof of annual income levels for eligibility.' },
                { title: 'Employment Certificate', desc: 'Stamped letter of employment or last 3 months pay-stubs.' },
                { title: 'Child Birth Registration', desc: 'Birth certificate photocopy confirming age and legal guardianship.' }
            ]
        }
    };

    guideSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        const data = checklistDatabase[val];
        if (!data) return;

        guideArea.classList.remove('hidden');
        guideTitleName.textContent = data.title;
        
        guideContent.innerHTML = '';
        data.items.forEach(it => {
            const row = document.createElement('div');
            row.className = 'checklist-item';
            row.innerHTML = `
                <span class="check-icon">&#9745;</span>
                <div>
                    <h4 class="check-title">${it.title}</h4>
                    <p class="check-desc">${it.desc}</p>
                </div>
            `;
            guideContent.appendChild(row);
        });
    });
}

// 10. Floating CivicCompanion Chat Widget Logic
function setupCivicBot() {
    const trigger = document.getElementById('bot-trigger');
    const pane = document.getElementById('bot-chat-pane');
    const closeBtn = document.getElementById('close-chat-btn');
    const form = document.getElementById('chat-input-form');
    const input = document.getElementById('chat-user-input');
    const messagesContainer = document.getElementById('chat-messages-container');
    const badge = document.getElementById('bot-badge');

    // Toggle Chat
    trigger.addEventListener('click', () => {
        pane.classList.toggle('hidden');
        badge.classList.add('hidden');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    });

    closeBtn.addEventListener('click', () => {
        pane.classList.add('hidden');
    });

    // Chat submit query
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = input.value.trim();
        if (!query) return;

        // Render User message
        appendChatMessage(query, 'user-msg');
        input.value = '';

        // AI Response trigger
        triggerAIResponse(query);
    });

    // Suggestion chips handler
    document.querySelectorAll('.suggest-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const query = chip.getAttribute('data-query');
            appendChatMessage(chip.textContent, 'user-msg');
            triggerAIResponse(query);
        });
    });
}

function appendChatMessage(text, className) {
    const container = document.getElementById('chat-messages-container');
    if (!container) return;

    const msg = document.createElement('div');
    msg.className = `message ${className}`;
    msg.innerHTML = `<p>${text}</p>`;
    container.appendChild(msg);

    // scroll
    container.scrollTop = container.scrollHeight;
    return msg;
}

function triggerAIResponse(query) {
    const container = document.getElementById('chat-messages-container');
    
    // Add typing indicator
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;

    // Increments today's metrics
    const aiInqMetric = document.querySelector('.stats-grid .stat-card:nth-child(3) .stat-value');
    if (aiInqMetric) {
        aiInqMetric.textContent = parseInt(aiInqMetric.textContent) + 1;
    }

    setTimeout(() => {
        // remove typing indicator
        typing.remove();

        const responseText = parseQueryAndGenerateAI(query);
        appendChatMessage(responseText, 'bot-msg');
    }, 1200);
}

function parseQueryAndGenerateAI(query) {
    const q = query.toLowerCase();
    
    // Multilingual AI handler responses
    if (currentLang === 'hi') {
        if (q.includes('pothole') || q.includes('गड्ढा') || q.includes('गड्ढे')) {
            return `गड्ढों की रिपोर्ट करने के लिए, आप हमारे <a onclick="switchTab('report')">समस्या रिपोर्ट करें</a> टैब पर जा सकते हैं। वहां आप स्थान चुनने के लिए सीधे हमारे जिला ग्रिड मानचित्र पर क्लिक कर सकते हैं और मरम्मत दल को त्वरित प्रेषण के लिए एक तस्वीर संलग्न कर सकते हैं।`;
        }
        if (q.includes('zoning') || q.includes('कानून') || q.includes('नियम')) {
            return `आप जटिल नगर पालिका नियमों को सरल बनाने के लिए हमारे <a onclick="switchTab('ai-tools')">एआई उपकरण (AI Tools)</a> टैब का उपयोग कर सकते हैं। बस दस्तावेज पेस्ट करें और त्वरित सारांश प्राप्त करें।`;
        }
        if (q.includes('license') || q.includes('दस्तावेज़') || q.includes('परमिट')) {
            return `बिजनेस लाइसेंस या रेसिडेंशियल पार्किंग परमिट के लिए आवेदन हमारे <a onclick="switchTab('services')">सेवाएं (Services)</a> निर्देशिका के माध्यम से किया जा सकता है। आप दस्तावेज़ आवश्यकताओं की जांच करने के लिए एआई चेकलिस्ट गाइड का भी उपयोग कर सकते हैं।`;
        }
        return `मुझे आपकी बात समझ आ गई है। नगर निगम सेवाओं, शिकायत स्थिति या दस्तावेज़ों से संबंधित किसी अन्य प्रश्न के लिए आप मुझसे पूछ सकते हैं!`;
    }
    
    if (currentLang === 'es') {
        if (q.includes('pothole') || q.includes('bache') || q.includes('calle')) {
            return `Para reportar baches, dir\u00edjase al panel de <a onclick="switchTab('report')">Reportar Problema</a>. Puede hacer clic en el mapa del distrito para fijar la ubicaci\u00f3n y adjuntar una foto del da\u00f1o vial.`;
        }
        if (q.includes('zoning') || q.includes('zonificacion') || q.includes('ley')) {
            return `Puede utilizar nuestro <a onclick="switchTab('ai-tools')">Simplificador de Textos IA</a> en la pesta\u00f1a de Herramientas IA para traducir la jerga municipal en explicaciones sencillas.`;
        }
        if (q.includes('license') || q.includes('licencia') || q.includes('document') || q.includes('permiso')) {
            return `Para iniciar solicitudes o renovar permisos, visite nuestro <a onclick="switchTab('services')">Directorio de Servicios</a>. All\u00ed contar\u00e1 con formularios guiados por IA paso a paso.`;
        }
        return `He comprendido su consulta. No dude en hacerme preguntas sobre los permisos municipales, el seguimiento de denuncias o las normativas locales.`;
    }

    if (currentLang === 'fr') {
        if (q.includes('pothole') || q.includes('nid-de-poule') || q.includes('route')) {
            return `Pour signaler des nids-de-poule, veuillez aller sur <a onclick="switchTab('report')">Signaler Probl\u00e8me</a>. Cliquez sur la carte pour localiser l'emplacement précis et déposez une photo.`;
        }
        if (q.includes('zoning') || q.includes('zonage') || q.includes('loi')) {
            return `Utilisez notre <a onclick="switchTab('ai-tools')">Simplificateur de Textes IA</a> pour obtenir un résumé synthétique des délibérations et des lois de zonage municipales.`;
        }
        if (q.includes('license') || q.includes('licence') || q.includes('permis') || q.includes('document')) {
            return `Pour demander des licences ou des permis de stationnement, visitez notre <a onclick="switchTab('services')">Annuaire des Services</a> avec validation de fichiers.`;
        }
        return `J'ai bien noté votre demande. Je suis à votre disposition pour toute question relative aux démarches, documents ou suivi de plaintes.`;
    }

    // Default English Responses
    if (q.includes('pothole') || q.includes('road') || q.includes('maintenance')) {
        return `To report physical issues like potholes, streetlights or illegal dumpings, please use our interactive <a onclick="switchTab('report')">Report Issue</a> form. Select the sector on the grid map to automatically pinpoint coordinates and attach a photo.`;
    }
    if (q.includes('zoning') || q.includes('law') || q.includes('legal') || q.includes('code')) {
        return `I can help simplify zoning laws or municipal rules. Head over to our <a onclick="switchTab('ai-tools')">GenAI Legalese Simplifier</a>, paste the text clause, and I will generate a simple bulleted breakdown instantly!`;
    }
    if (q.includes('license') || q.includes('permit') || q.includes('document') || q.includes('docs')) {
        return `You can apply for residential parking permits, business operating licenses, and childcare subsidies in the <a onclick="switchTab('services')">Services Center</a>. To check exact file requirements before applying, select the service in our <a onclick="switchTab('ai-tools')">GenAI Document Checklist Guide</a>.`;
    }
    if (q.includes('complaint') || q.includes('track') || q.includes('ticket')) {
        return `To monitor reports, check the <a onclick="switchTab('tracker')">Complaint Tracker</a>. Enter a ticket ID (like CP-1024) or select a ticket from your history to view its step-by-step progress timeline.`;
    }

    return `I received your query. I am trained on local municipal bylaws, document checklists, and application routes. Ask me about permits, reporting city hazards, tracking complaints, or simplifying legal forms!`;
}
