// ─────────────────────────────────────────────────────────────
//  Contenido bilingüe (ES por defecto / EN). Única fuente de verdad.
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
  name: 'Pablo Pérez García',
  email: 'perez.gcia+job@gmail.com',
  phone: '+34681279891',
  phoneDisplay: '+34 681 279 891',
  location: 'Madrid, España',
  github: 'https://github.com/papgar92',
  linkedin: 'https://linkedin.com/in/ppg92',
  cal: '', // 'https://cal.com/papgar92' — desactivado: sin búsqueda activa
  htb: 'https://profile.hackthebox.com/profile/019ec60b-5005-723b-99c8-80cf5f74d4f0',
  cyberdefenders: 'https://cyberdefenders.org/p/papgar92/',
  web: 'https://pabloperez-ciber.vercel.app/',
};

// Secuencia de arranque (boot). Los guiños anime viven aquí, con clase.
export const BOOT_LINES = [
  { t: 'KONOHA-SOC-01 · secure boot', cls: 'dim' },
  { t: '[ OK ] Mounting /var/log/auth.log', cls: 'ok' },
  { t: '[ OK ] Sharingan detection engine loaded', cls: 'ok' },
  { t: '[ OK ] Bankai modules unsealed', cls: 'ok' },
  { t: '[ INFO ] Correlating events · MITRE ATT&CK', cls: 'info' },
  { t: '[ WARN ] Titan signature on perimeter — triaging…', cls: 'warn' },
  { t: '[ OK ] Analyst profile decrypted', cls: 'ok' },
];

// Feed de alertas = pruebas reales presentadas como detecciones SOC.
// status: 'mitigated' | 'investigating' | 'logged'
export const ALERTS = [
  {
    id: 'A-1147',
    mitre: 'T1110',
    sev: 'crit',
    es: { title: 'Fuerza bruta SSH detectada', src: 'Detector-Fuerza-bruta-SSH', status: 'Mitigado' },
    en: { title: 'SSH brute force detected', src: 'Detector-Fuerza-bruta-SSH', status: 'Mitigated' },
  },
  {
    id: 'A-1148',
    mitre: 'T1046',
    sev: 'warn',
    es: { title: 'Escaneo de puertos en red', src: 'soc-monitoring-lab · Zeek', status: 'Investigado' },
    en: { title: 'Network port scan', src: 'soc-monitoring-lab · Zeek', status: 'Investigated' },
  },
  {
    id: 'A-1149',
    mitre: 'T1083',
    sev: 'warn',
    es: { title: 'Acceso a ficheros sensibles', src: 'soc-monitoring-lab · Wazuh', status: 'Investigado' },
    en: { title: 'Sensitive file access', src: 'soc-monitoring-lab · Wazuh', status: 'Investigated' },
  },
  {
    id: 'A-1150',
    mitre: 'DEF',
    sev: 'info',
    es: { title: 'Segmentación de red perimetral', src: 'TFG-ASIR · pfSense + Snort', status: 'Registrado' },
    en: { title: 'Perimeter network segmentation', src: 'TFG-ASIR · pfSense + Snort', status: 'Logged' },
  },
  {
    id: 'A-1151',
    mitre: 'T1078',
    sev: 'info',
    es: { title: 'Mínimo privilegio en el dominio', src: 'Bastionado · Active Directory', status: 'Registrado' },
    en: { title: 'Least privilege in the domain', src: 'Hardening · Active Directory', status: 'Logged' },
  },
  {
    id: 'A-1152',
    mitre: 'T1486',
    sev: 'info',
    es: { title: 'Restauración verificada del ERP', src: 'NAS cifrado · DBCC CHECKDB', status: 'Registrado' },
    en: { title: 'Verified ERP restore', src: 'Encrypted NAS · DBCC CHECKDB', status: 'Logged' },
  },
  {
    id: 'A-1153',
    mitre: 'T1078',
    sev: 'info',
    es: { title: 'Inicio de sesión M365 desde país inesperado', src: 'SIEM · Microsoft 365', status: 'Registrado' },
    en: { title: 'M365 sign-in from unexpected country', src: 'SIEM · Microsoft 365', status: 'Logged' },
  },
  {
    id: 'A-1154',
    mitre: 'T1649',
    sev: 'info',
    es: { title: 'PKI interna con raíz desconectada', src: 'Certificados · PKI de dos niveles', status: 'Registrado' },
    en: { title: 'Internal PKI with offline root', src: 'Certificates · Two-tier PKI', status: 'Logged' },
  },
];

export const PROJECTS = [
  {
    repo: 'soc-monitoring-lab',
    url: 'https://github.com/papgar92/soc-monitoring-lab',
    stack: ['Wazuh', 'Zeek', 'Proxmox', 'LXC'],
    mitre: ['T1110', 'T1046', 'T1083'],
    es: {
      tag: 'Home Lab SOC · Blue Team',
      desc: 'SOC desplegado en contenedores LXC sobre Proxmox. Ingesta y correlación de logs, análisis de tráfico de red (NTA) y detección de amenazas en tiempo real con reglas propias.',
    },
    en: {
      tag: 'Home Lab SOC · Blue Team',
      desc: 'SOC deployed on LXC containers over Proxmox. Log ingestion and correlation, network traffic analysis (NTA) and real-time threat detection with custom rules.',
    },
  },
  {
    repo: 'Detector-Fuerza-bruta-SSH',
    url: 'https://github.com/papgar92/Detector-Fuerza-bruta-SSH',
    stack: ['Python', 'auth.log', 'MITRE T1110'],
    mitre: ['T1110'],
    es: {
      tag: 'Detección · Python',
      desc: 'Herramienta en Python que analiza registros de autenticación SSH para detectar ataques de fuerza bruta, identificar cuentas objetivo y generar informes — sin necesidad de un SIEM.',
    },
    en: {
      tag: 'Detection · Python',
      desc: 'Python tool that parses SSH authentication logs to detect brute-force attacks, identify targeted accounts and generate reports — without needing a SIEM.',
    },
  },
  {
    repo: 'TFG-ASIR',
    url: 'https://github.com/papgar92/TFG-ASIR',
    stack: ['pfSense', 'Snort', 'Nagios', 'AD'],
    mitre: ['DEF'],
    es: {
      tag: 'Infraestructura segura · TFG',
      desc: 'Diseño e implementación de red segura para PYME: firewall perimetral, IDS Snort, monitorización con Nagios y segmentación. Proyecto final del ciclo ASIR.',
    },
    en: {
      tag: 'Secure infrastructure · Final project',
      desc: 'Design and implementation of a secure SME network: perimeter firewall, Snort IDS, Nagios monitoring and segmentation. ASIR final degree project.',
    },
  },
];

export const SKILLS = [
  { es: 'SIEM / Monitorización', en: 'SIEM / Monitoring', items: ['Wazuh', 'Microsoft Defender', 'Uptime Kuma', 'LibreNMS', 'Nagios', 'Zabbix'] },
  { es: 'Red / Tráfico', en: 'Network / Traffic', items: ['Zeek', 'Snort', 'Wireshark', 'pfSense', 'MikroTik', 'Spamhaus DROP'] },
  { es: 'Identidad / Bastionado', en: 'Identity / Hardening', items: ['Active Directory', 'Entra ID', 'PingCastle', 'PKI', 'Windows LAPS', 'BitLocker', 'Acceso condicional', 'LUKS2', 'fail2ban'] },
  { es: 'Detección / ATT&CK', en: 'Detection / ATT&CK', items: ['MITRE ATT&CK', 'Log analysis', 'IOC'] },
  { es: 'Scripting', en: 'Scripting', items: ['PowerShell', 'Bash'] },
  { es: 'Cumplimiento', en: 'Compliance', items: ['ENS', 'ISO 27001', 'NIST CSF', 'NIST SP 800-88'] },
];

export const PRACTICE = [
  {
    platform: 'Hack The Box',
    urlKey: 'htb',
    es: { label: 'Fundamentos ofensivos', note: 'Práctica continua — entender el ataque para defender mejor' },
    en: { label: 'Offensive fundamentals', note: 'Ongoing practice — understand the attack to defend better' },
  },
  {
    platform: 'CyberDefenders',
    urlKey: 'cyberdefenders',
    labs: ['PsExecHunt', 'Web Investigation', 'Oski', 'Yellow RAT'],
    es: { label: 'DFIR · Análisis forense', note: '4 labs completados' },
    en: { label: 'DFIR · Forensic analysis', note: '4 labs completed' },
  },
];

export const CERTS = [
  { name: 'IFCT0050 · Ciberseguridad OT', state: 'done' },
  { name: 'IFCT0410 · Redes', state: 'done' },
  { name: 'IFCT095PO · Python', state: 'done' },
  { name: 'FP Superior · ASIR', state: 'done' },
  { name: 'Máster Ciberseguridad & IA · Evolve', state: 'progress' },
];

export const T = {
  es: {
    skip: 'saltar',
    role: 'Sistemas y Ciberseguridad · Blue Team',
    feedTitle: 'Cola de alertas',
    feedSub: 'Triaje en vivo',
    hookLabel: '// el músculo',
    hook:
      'Casi 9 años haciendo triaje de incidencias técnicas en servicio 24/7 bajo SLA. La herramienta cambia —de un panel de alarmas a un SIEM— pero el método es el mismo: priorizar señales, descartar falsos positivos y escalar lo crítico. Hoy lo aplico a la defensa de una empresa del sector Defensa.',
    sectionProjects: 'Pruebas',
    sectionProjectsSub: 'Código real, no diapositivas',
    sectionExp: 'Trayectoria',
    sectionGoal: 'Hacia dónde voy',
    goalText:
      'Mi meta es el análisis forense digital (DFIR). Quiero entender cómo un sistema fue atacado, reconstruir el incidente y encontrar lo que el atacante explotó — para proteger mejor a las personas detrás de los sistemas.',
    sectionSkills: 'Stack Blue Team',
    sectionPractice: 'Práctica activa',
    sectionCerts: 'Formación y ruta',
    expItems: [
      {
        role: 'Administrador de Sistemas y Ciberseguridad',
        org: 'Empresa confidencial · sector Defensa',
        period: '2026 – act.',
        desc: 'Impulso la ciberseguridad defensiva junto a la administración de sistemas: SIEM (Wazuh) con agente en todos los servidores Windows, registros de Microsoft 365 integrados con reglas propias de detección y auditoría avanzada en los controladores de dominio; monitorización sobre servidores Linux cifrados y bastionados; bastionado de Active Directory y de los controladores de dominio con mínimo privilegio, cuenta de emergencia y auditoría periódica con PingCastle; PKI interna de dos niveles con la raíz desconectada; acceso de proveedores con mínimo privilegio; bloqueo perimetral automático de redes maliciosas conocidas (Spamhaus DROP); copias del ERP cifradas, verificadas y fuera de sede; análisis de riesgos de toda la infraestructura con plan de remediación orientado al ENS y borrado seguro según NIST SP 800-88.',
      },
      {
        role: 'Técnico de Soporte IT & Desarrollo SAP B1/HANA',
        org: 'Cartronic Group',
        period: '2025 – 2026',
        desc: 'Administración de infraestructura corporativa: Active Directory (50+ usuarios), GPOs, firewall WatchGuard, virtualización (Proxmox, VMware) y monitorización (Nagios, Zabbix). Soporte N1-N2 y entorno SAP HANA on-premise.',
      },
      {
        role: 'Atención técnica 24/7 · Servicio de seguridad electrónica',
        org: 'Movistar Prosegur Alarmas',
        period: '2017 – 2025',
        desc: 'Gestión de incidencias de sistemas de alarma y videovigilancia bajo SLA. Verificación de saltos de alarma, coordinación con inspección y notificación de eventos en plataformas de monitorización.',
      },
      {
        role: 'Técnico de Soporte IT (Prácticas)',
        org: 'Prosegur Activa',
        period: '2025',
        desc: 'Administración de identidades y dispositivos (Active Directory, Entra ID, Intune). Migración On-Premise a Azure AD, despliegue vía PXE y gestión de tickets bajo SLA en Helix ITSM.',
      },
    ],
    save: 'Guardar contacto',
    schedule: 'Agendar',
    consoleHint: 'Abrir consola',
    consoleClose: 'Cerrar consola',
    statusReady: 'sistema operativo · listo para triaje',
  },
  en: {
    skip: 'skip',
    role: 'Systems & Cybersecurity · Blue Team',
    feedTitle: 'Alert queue',
    feedSub: 'Live triage',
    hookLabel: '// the muscle',
    hook:
      'Almost 9 years triaging technical incidents in a 24/7 SLA-bound service. The tool changes —from an alarm panel to a SIEM— but the method is the same: prioritise signals, rule out false positives and escalate what matters. Today I apply it to defending a company in the Defence sector.',
    sectionProjects: 'Proof',
    sectionProjectsSub: 'Real code, not slides',
    sectionExp: 'Track record',
    sectionGoal: 'Where I am heading',
    goalText:
      'My goal is digital forensics (DFIR). I want to understand how a system was attacked, reconstruct the incident and find what the attacker exploited — to better protect the people behind the systems.',
    sectionSkills: 'Blue Team stack',
    sectionPractice: 'Active practice',
    sectionCerts: 'Training & path',
    expItems: [
      {
        role: 'Systems & Cybersecurity Administrator',
        org: 'Confidential company · Defence sector',
        period: '2026 – now',
        desc: 'Driving defensive security alongside systems administration: SIEM (Wazuh) with an agent on every Windows server, Microsoft 365 logs integrated with custom detection rules and advanced auditing on the domain controllers; monitoring on encrypted, hardened Linux servers; least-privilege hardening of Active Directory and the domain controllers, with an emergency access account and periodic PingCastle audits; two-tier internal PKI with an offline root; least-privilege vendor access; automatic perimeter blocking of known malicious networks (Spamhaus DROP); encrypted, verified off-site ERP backups; risk analysis of the whole infrastructure with an ENS-oriented remediation plan and secure media sanitization per NIST SP 800-88.',
      },
      {
        role: 'IT Support Technician & SAP B1/HANA Developer',
        org: 'Cartronic Group',
        period: '2025 – 2026',
        desc: 'Corporate infrastructure administration: Active Directory (50+ users), GPOs, WatchGuard firewall, virtualization (Proxmox, VMware) and monitoring (Nagios, Zabbix). N1-N2 support and on-premise SAP HANA environment.',
      },
      {
        role: '24/7 technical support · Electronic security service',
        org: 'Movistar Prosegur Alarmas',
        period: '2017 – 2025',
        desc: 'Incident management for alarm and video-surveillance systems under SLA. Alarm verification, coordination with inspection and event notification on monitoring platforms.',
      },
      {
        role: 'IT Support Technician (Internship)',
        org: 'Prosegur Activa',
        period: '2025',
        desc: 'Identity and device administration (Active Directory, Entra ID, Intune). On-Premise to Azure AD migration, PXE deployment and SLA-based ticket management in Helix ITSM.',
      },
    ],
    save: 'Save contact',
    schedule: 'Schedule',
    consoleHint: 'Open console',
    consoleClose: 'Close console',
    statusReady: 'system operational · ready to triage',
  },
};

export const SEV_LABEL = {
  crit: { es: 'CRÍTICO', en: 'CRITICAL' },
  warn: { es: 'MEDIO', en: 'MEDIUM' },
  info: { es: 'INFO', en: 'INFO' },
};
