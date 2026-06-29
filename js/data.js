/**
 * GrowUp v2 — data.js
 * Central data layer. Replace with API calls / database reads in production.
 */

"use strict";

/* ================================================================
   USER PROFILE (single source of truth)
   ================================================================ */
const user = {
  id: "u_001",
  firstName: "Jorg",
  lastName: "van Eck",
  fullName: "Jorg van Eck",
  initials: "JE",
  age: 23,
  gender: null,
  city: "Nijmegen",
  searchRadius: "50km",
  developmentScore: 78,
  competenceScore: 71,
  profileCompleteness: 74,
  recommendationQuality: 82,
  growthThisQuarter: 12,

  education: [
    {
      id: "edu_1",
      level: "HBO",
      name: "Technische Bedrijfskunde",
      institution: "HAN Hogeschool",
      startYear: 2019,
      endYear: 2023,
      diploma: true,
      description: "Brede opleiding gericht op technische en bedrijfskundige vraagstukken, met focus op procesoptimalisatie en logistiek.",
    },
    {
      id: "edu_2",
      level: "Certificaat",
      name: "HIT-E Fundamentals",
      institution: "HIT",
      startYear: 2024,
      endYear: 2024,
      diploma: true,
      description: "Fundamentele kennis van elektrische installaties en technische systemen.",
    },
  ],

  workExperience: [
    {
      id: "work_1",
      company: "Hoppenbrouwers Techniek",
      title: "Commercieel Werkvoorbereider",
      startDate: "2023-07",
      endDate: null,
      current: true,
      description: "Verantwoordelijk voor calculaties, offertes, klantcontact en projectplanning binnen de panelenbouw-divisie.",
      skills: ["Calculaties", "Offertes opstellen", "Klantcontact", "Procesoptimalisatie", "Projectplanning"],
    },
  ],

  internships: [
    {
      id: "int_1",
      company: "CEVA Logistics",
      period: "2022",
      description: "Procesoptimalisatie in een internationale logistieke omgeving.",
      skills: ["Logistiek", "Procesverbetering", "Analyse"],
    },
    {
      id: "int_2",
      company: "Hyster-Yale",
      period: "2021",
      description: "Logistiek management en warehouse operations.",
      skills: ["Logistiek management", "Warehouse operations"],
    },
  ],

  interests: [
    "Verbeterprojecten",
    "Data-analyse",
    "Onderzoek",
    "Zelfstandig werken",
    "Menselijk contact",
    "Projectmanagement",
    "Lean Management",
    "Procesverbetering",
    "Duurzaamheid",
    "Innovatie",
  ],

  goals: [
    {
      id: "goal_1",
      title: "Business Analist",
      readiness: 72,
      color: "indigo",
      missing: ["SQL", "Power BI", "Agile ervaring"],
    },
    {
      id: "goal_2",
      title: "Consultant",
      readiness: 58,
      color: "mint",
      missing: ["Adviesvaardigheden", "Netwerk", "Presentatievaardigheid"],
    },
    {
      id: "goal_3",
      title: "Projectmanager",
      readiness: 45,
      color: "amber",
      missing: ["Prince2", "Stakeholdermanagement", "Budgetbeheer"],
    },
  ],

  competencies: [
    { id: "c1",  name: "Communicatie",                current: 8, desired: 9 },
    { id: "c2",  name: "Procesverbetering",           current: 7, desired: 9 },
    { id: "c3",  name: "Probleemoplossend vermogen",  current: 7, desired: 8 },
    { id: "c4",  name: "Data-analyse",                current: 4, desired: 9 },
    { id: "c5",  name: "Projectmanagement",           current: 5, desired: 8 },
    { id: "c6",  name: "Leiderschap",                 current: 4, desired: 8 },
    { id: "c7",  name: "Financieel inzicht",          current: 4, desired: 7 },
    { id: "c8",  name: "Stakeholdermanagement",       current: 5, desired: 8 },
    { id: "c9",  name: "Lean denken",                 current: 6, desired: 8 },
  ],

  savedJobs: [],
};

/* ================================================================
   VACATURES
   ================================================================ */
const jobsData = [
  {
    id: "j1",
    title: "Business Analist",
    company: "Capgemini",
    location: "Nijmegen",
    type: "consultancy",
    match: 82,
    posted: "2 dagen geleden",
    salary: "€3.200 – €4.500 / mnd",
    description: "Als Business Analist bij Capgemini analyseer je bedrijfsprocessen en vertaal je klantbehoeften naar concrete oplossingen. Je werkt in een multidisciplinair team aan digitale transformaties voor grote opdrachtgevers.",
    requirements: ["HBO/WO werk- en denkniveau", "Kennis van procesmodellering", "SQL basiskennis", "Agile/Scrum ervaring", "Sterke communicatieve vaardigheden"],
    skills_have: ["HBO niveau", "Procesverbetering", "Onderzoekservaring", "Communicatie"],
    skills_miss: ["SQL", "Power BI", "Agile ervaring"],
    tags: ["Hybride", "Fulltime", "Startend"],
  },
  {
    id: "j2",
    title: "Continuous Improvement Specialist",
    company: "Philips",
    location: "Eindhoven",
    type: "operations",
    match: 76,
    posted: "5 dagen geleden",
    salary: "€3.000 – €4.000 / mnd",
    description: "Je bent verantwoordelijk voor het identificeren en implementeren van verbeterinitiatieven binnen de productieomgeving van Philips. Lean Six Sigma methodieken staan centraal.",
    requirements: ["Lean Six Sigma certificaat (min. Yellow Belt)", "HBO niveau", "Kaizen ervaring", "Analytisch denkvermogen", "Projectmatig werken"],
    skills_have: ["Lean interesse", "Analytisch denken", "HBO niveau", "Procesverbetering"],
    skills_miss: ["Lean Six Sigma certificaat", "Kaizen ervaring"],
    tags: ["Onsite", "Fulltime"],
  },
  {
    id: "j3",
    title: "Junior Consultant",
    company: "KPMG",
    location: "Remote / Amsterdam",
    type: "consultancy",
    match: 69,
    posted: "1 week geleden",
    salary: "€2.800 – €3.800 / mnd",
    description: "Help onze klanten bij strategische en operationele vraagstukken. Als junior consultant leer je het consultancy-vak terwijl je werkt aan uitdagende opdrachten bij grote organisaties.",
    requirements: ["HBO/WO", "Sterke analytische vaardigheden", "Presentatievaardigheden", "Consulting-mindset", "Flexibiliteit"],
    skills_have: ["Analytisch", "HBO niveau", "Communicatie", "Klantgerichtheid"],
    skills_miss: ["Consulting ervaring", "Adviesvaardigheden", "Presentatievaardigheden"],
    tags: ["Hybride", "Fulltime", "Reizen vereist"],
  },
  {
    id: "j4",
    title: "Operationeel Planner",
    company: "DHL Logistics",
    location: "Arnhem",
    type: "operations",
    match: 74,
    posted: "3 dagen geleden",
    salary: "€2.800 – €3.600 / mnd",
    description: "Coördineer en optimaliseer logistieke processen voor een van de grootste logistieke dienstverleners ter wereld. Je bewaakt capaciteit, plant transport en lost dagelijkse operationele knelpunten op.",
    requirements: ["HBO logistiek of bedrijfskunde", "ERP systeemkennis (SAP)", "Planningservaring", "Probleemoplossend vermogen"],
    skills_have: ["Planningservaring", "Logistiek achtergrond", "Procesverbetering", "HBO niveau"],
    skills_miss: ["ERP systemen (SAP)"],
    tags: ["Onsite", "Fulltime"],
  },
  {
    id: "j5",
    title: "Junior Data Analist",
    company: "Alliander",
    location: "Arnhem",
    type: "it",
    match: 61,
    posted: "1 week geleden",
    salary: "€2.800 – €3.600 / mnd",
    description: "Analyseer grote datasets rondom energienetwerken en maak inzichten visueel voor stakeholders. Je werkt mee aan de digitalisering van onze data-infrastructure.",
    requirements: ["SQL (gevorderd)", "Python basis", "Tableau of Power BI", "HBO of WO", "Datamodellering kennis"],
    skills_have: ["HBO niveau", "Analytisch denken", "Procesverbetering"],
    skills_miss: ["SQL", "Python", "Tableau", "Datamodellering"],
    tags: ["Hybride", "Fulltime"],
  },
  {
    id: "j6",
    title: "Process Improvement Coordinator",
    company: "ING Bank",
    location: "Amsterdam / Remote",
    type: "operations",
    match: 71,
    posted: "4 dagen geleden",
    salary: "€3.200 – €4.200 / mnd",
    description: "Identificeer en stuur verbeterprojecten binnen de operations van ING. Je begeleidt proceswijzigingen van analyse tot implementatie en rapporteert aan het management.",
    requirements: ["BPMN kennis", "Prince2 of AGILE", "Financiële sector kennis", "HBO", "Stakeholdermanagement"],
    skills_have: ["Procesverbetering", "Analyse", "Communicatie", "HBO niveau"],
    skills_miss: ["BPMN modellering", "Prince2", "Financiële sector kennis"],
    tags: ["Hybride", "Fulltime"],
  },
];

/* ================================================================
   OPLEIDINGEN
   ================================================================ */
const coursesData = [
  {
    id: "co1",
    name: "SQL voor Beginners",
    provider: "Udemy",
    duration: "12 uur",
    cost: "€14,99",
    free: false,
    hasCert: true,
    level: "Basis",
    online: true,
    tag: "indigo",
    why: "SQL ontbreekt in je profiel — hoog effect op Business Analist matchscore",
    priority: true,
  },
  {
    id: "co2",
    name: "Power BI Essentials",
    provider: "Microsoft Learn",
    duration: "8 uur",
    cost: "Gratis",
    free: true,
    hasCert: true,
    level: "Basis",
    online: true,
    tag: "mint",
    why: "Sterk aanbevolen voor Business Analist en CI Specialist rol",
    priority: true,
  },
  {
    id: "co3",
    name: "Lean Six Sigma Yellow Belt",
    provider: "NCOI",
    duration: "6 weken",
    cost: "€395",
    free: false,
    hasCert: true,
    level: "Gevorderd",
    online: false,
    tag: "amber",
    why: "Versterkt Lean interesse en vergroot CI Specialist matchscore",
    priority: false,
  },
  {
    id: "co4",
    name: "Agile & Scrum Fundamentals",
    provider: "Coursera",
    duration: "4 weken",
    cost: "Gratis",
    free: true,
    hasCert: true,
    level: "Basis",
    online: true,
    tag: "mint",
    why: "Ontbreekt in meerdere vacature matches (Business Analist, ING)",
    priority: false,
  },
  {
    id: "co5",
    name: "Data-analyse met Excel",
    provider: "GoodHabitz",
    duration: "5 uur",
    cost: "Via werkgever",
    free: false,
    hasCert: false,
    level: "Basis",
    online: true,
    tag: "indigo",
    why: "Snelle winst voor data vaardigheden — beschikbaar via Hoppenbrouwers",
    priority: false,
  },
  {
    id: "co6",
    name: "Projectmanagement Basis",
    provider: "LOI",
    duration: "3 maanden",
    cost: "€695",
    free: false,
    hasCert: true,
    level: "Middel",
    online: true,
    tag: "amber",
    why: "Stap richting Projectmanager doel",
    priority: false,
  },
  {
    id: "co7",
    name: "Python voor Data Science",
    provider: "DataCamp",
    duration: "8 weken",
    cost: "€29/mnd",
    free: false,
    hasCert: true,
    level: "Gevorderd",
    online: true,
    tag: "indigo",
    why: "Vergroot kansen op data-georiënteerde functies",
    priority: false,
  },
  {
    id: "co8",
    name: "Stakeholdermanagement",
    provider: "Studytube",
    duration: "2 uur",
    cost: "Via werkgever",
    free: false,
    hasCert: false,
    level: "Basis",
    online: true,
    tag: "amber",
    why: "Ontbrekende skill voor Projectmanager en Consultant rollen",
    priority: false,
  },
];

/* ================================================================
   SKILL GAP
   ================================================================ */
const gapData = {
  "Business Analist": {
    pct: 72,
    have: ["Procesverbetering", "HBO niveau", "Analytisch denken", "Onderzoekservaring", "Communicatie", "Klantgerichtheid"],
    miss: ["SQL", "Power BI", "Agile / Scrum", "Datamodellering", "UML basiskennis"],
    actions: [
      { label: "SQL basis cursus (Udemy · €14,99)",              icon: "ti-database",           tag: "indigo" },
      { label: "Power BI training (Microsoft Learn · Gratis)",    icon: "ti-chart-bar",          tag: "mint"   },
      { label: "Agile/Scrum certificering (Coursera · Gratis)",   icon: "ti-layers-intersect",   tag: "mint"   },
      { label: "Praktijkproject data-analyse opbouwen",           icon: "ti-code",               tag: "amber"  },
    ],
  },
  "Projectmanager": {
    pct: 51,
    have: ["Planningservaring", "Communicatie", "HBO niveau", "Klantcontact"],
    miss: ["Prince2 certificering", "Stakeholdermanagement", "Budgetbeheer", "Leiderschap", "BPMN"],
    actions: [
      { label: "Prince2 Foundation (NCOI · €795)",                icon: "ti-certificate",        tag: "amber"  },
      { label: "Stakeholdermanagement workshop",                   icon: "ti-users",              tag: "indigo" },
      { label: "Leiderschapstraining (GoodHabitz)",                icon: "ti-crown",              tag: "amber"  },
      { label: "Coördinatorrol in huidig project oppakken",        icon: "ti-briefcase",          tag: "mint"   },
    ],
  },
  "Operations Manager": {
    pct: 38,
    have: ["Procesverbetering", "Logistiek achtergrond", "HBO niveau"],
    miss: ["Strategisch management", "Financieel management (P&L)", "Coachingervaring", "HR-kennis", "LSS Green Belt"],
    actions: [
      { label: "MBA oriëntatie (Open Universiteit)",               icon: "ti-school",             tag: "indigo" },
      { label: "Financieel management cursus (NCOI)",              icon: "ti-chart-pie",          tag: "amber"  },
      { label: "Interne coachingsrol oppakken",                    icon: "ti-heart-handshake",    tag: "mint"   },
      { label: "Lean Six Sigma Green Belt halen",                  icon: "ti-certificate",        tag: "amber"  },
    ],
  },
  "Consultant": {
    pct: 58,
    have: ["Analytisch denken", "Communicatie", "HBO niveau", "Klantcontact", "Procesverbetering"],
    miss: ["Consultancy methodieken", "Netwerk opbouwen", "Presentatievaardigheid", "Sector specialisme", "Acquisitie"],
    actions: [
      { label: "Consultancy masterclass (Krauthammer)",             icon: "ti-award",              tag: "indigo" },
      { label: "Toastmasters of presentatietraining",               icon: "ti-microphone",         tag: "mint"   },
      { label: "Netwerkevent bezoeken in jouw sector",              icon: "ti-building-community", tag: "amber"  },
      { label: "Intern project als interne consultant afronden",    icon: "ti-briefcase",          tag: "indigo" },
    ],
  },
};

/* ================================================================
   AI COACH RESPONSES (mock — vervang door echte API-call)
   ================================================================ */
const aiResponses = {
  cursus: "Begin met de gratis <strong>Power BI training van Microsoft</strong> — snel te doen en verhoogt direct je matchscore voor Business Analist. Daarna de SQL cursus op Udemy (€14,99). Die combinatie overbrugt je twee grootste skill gaps en brengt je match van 72% naar ~88%.",
  matchscore: "Je matchscore voor Business Analist staat op <strong>72%</strong>. SQL en Power BI afronden brengt dat naar ~88%. Voeg ook Agile/Scrum toe (gratis via Coursera) en je bent sollicitatie-klaar.",
  sterke: "Je sterkste punten zijn <strong>analytisch denkvermogen</strong>, procesverbetering en klantgerichtheid — precies wat business analisten en CI specialisten zoeken. Sterk fundament, nu de technische tools nog toevoegen.",
  tijdlijn: "Op basis van je profiel schat ik <strong>6–9 maanden</strong> bij 3 uur/week studie. SQL (2 weken) + Power BI (2 weken) + eigen data-project (1–2 maanden). Daarna klaar om te solliciteren als Junior Business Analist.",
  default: "Op basis van je profiel adviseer ik SQL en Power BI als eerste stap — dat overbrugt de grootste gap naar je doelrollen. Heb je een specifieke vraag over een cursus, rol of tijdlijn?",
};

/* ================================================================
   NEXT STEPS (gegenereerd o.b.v. skill gaps)
   ================================================================ */
const nextSteps = [
  { label: "Volg Power BI Essentials (Microsoft Learn · Gratis)", icon: "ti-chart-bar", color: "mint", section: "opleidingen" },
  { label: "Rond de SQL basiscursus af (Udemy · €14,99)",         icon: "ti-database",  color: "indigo", section: "opleidingen" },
  { label: "Solliciteer op Business Analist bij Capgemini (82% match)", icon: "ti-briefcase", color: "amber", section: "vacatures" },
];
