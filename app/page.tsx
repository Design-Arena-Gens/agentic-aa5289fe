"use client";

import { ArrowRight, Building2, Cog, Gauge, ShieldCheck, Signal } from "lucide-react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "#vision", label: "Vision" },
  { href: "#plateforme", label: "Plateforme" },
  { href: "#solutions", label: "Solutions" },
  { href: "#fiabilite", label: "Fiabilité" },
  { href: "#contact", label: "Contact" }
];

const INDUSTRY_METRICS = [
  {
    label: "Réduction des arrêts imprévus",
    value: "-32%",
    description: "Grâce à la maintenance prédictive sur les parcs machines critiques."
  },
  {
    label: "Visibilité supply chain",
    value: "100%",
    description: "Traçabilité temps réel de bout en bout sur plusieurs sites."
  },
  {
    label: "ROI sur 18 mois",
    value: "3,2x",
    description: "Accéléré par l'automatisation des processus qualité et production."
  }
];

const SOLUTIONS = [
  {
    icon: Cog,
    title: "Pilotage industriel",
    points: [
      "Planification intelligente de la production",
      "Gestion des OF et suivi des cycles en temps réel",
      "Synchronisation avec vos ERP existants"
    ]
  },
  {
    icon: ShieldCheck,
    title: "Maintenance augmentée",
    points: [
      "Maintenance prédictive basée sur vos IoT",
      "Gemma, AMDEC, plans de maintenance digitalisés",
      "Gestion des interventions multi-sites"
    ]
  },
  {
    icon: Signal,
    title: "Performance énergétique",
    points: [
      "Monitoring fin granulé de vos consommations",
      "Détection automatique des dérives énergétiques",
      "Rapports réglementaires automatiques (SEQE, ISO 50001)"
    ]
  },
  {
    icon: Gauge,
    title: "Qualité & traçabilité",
    points: [
      "Circuit qualité digitalisé de la non-conformité à l'action corrective",
      "Pilotage SPC et indicateurs QSE temps réel",
      "Traçabilité complète matières et lots"
    ]
  }
];

const FEATURES = [
  {
    title: "Intégration accélérée",
    description:
      "Connecteurs natifs pour vos MES, ERP, SCADA et capteurs IoT. Mise en service de pilotes multi-sites en moins de 8 semaines."
  },
  {
    title: "Vue consolidée groupe",
    description:
      "Cockpit stratégique pour suivre vos KPIs industriels, comparer vos sites et piloter vos plans de performance."
  },
  {
    title: "Sécurité industrielle renforcée",
    description:
      "Zone démilitarisée, chiffrement de bout en bout, conformité NIS2 et double authentification pour les opérateurs."
  }
];

const FAQ = [
  {
    question: "Comment EazyLink s'intègre dans un environnement industriel existant ?",
    answer:
      "Nous proposons un catalogue de connecteurs standards (OPC-UA, Modbus, API REST, SAP, Microsoft Dynamics) et disposons d'une équipe d'intégration certifiée pour vos spécificités. Un data lake hybride permet de synchroniser vos historiques sans perturber la production."
  },
  {
    question: "La plateforme est-elle compatible avec nos exigences de cybersécurité ?",
    answer:
      "Oui. EazyLink s'appuie sur une architecture Zero Trust, une authentification multifacteur et un cloisonnement réseau segmenté OT/IT. Nous sommes conformes ISO 27001 et appliquons les recommandations de l'ANSSI."
  },
  {
    question: "Quel retour sur investissement peuvent espérer les industriels ?",
    answer:
      "Nos clients observent en moyenne un ROI de 3 à 5x en 24 mois avec une réduction des arrêts non planifiés, une meilleure performance énergétique et la rationalisation des processus de production."
  }
];

const CASE_STUDIES = [
  {
    company: "Aérostructures Europe",
    sector: "Aéronautique",
    impact: "Synchronisation de 4 usines, -27% d'arrêts machines, +18% de TRS en 12 mois."
  },
  {
    company: "Alchimie Peintures",
    sector: "Chimie",
    impact:
      "Pilotage énergie et traçabilité matières en temps réel. Économie de 1,2 M€ sur la facture énergétique annuelle."
  },
  {
    company: "Forge Atlantique",
    sector: "Métallurgie lourde",
    impact:
      "Digitalisation complète du plan de maintenance GEMMA et réduction de 45% du temps d'intervention moyen."
  }
];

export default function Page() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#1d4ed8,transparent_55%)]" />
      <Header />
      <Hero />
      <Vision />
      <DataHub />
      <Solutions />
      <Differenciation />
      <CaseStudies />
      <Testimonials />
      <FAQSection />
      <CallToAction />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold font-display">
          <span className="rounded-md bg-primary-dark px-3 py-1 text-sm uppercase text-white/90 tracking-[0.3em]">
            EZ
          </span>
          EazyLink
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-white/70 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#contact"
          className="hidden rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-primary hover:text-white lg:inline-flex"
        >
          Démonstration
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 -z-10 bg-grid bg-[length:32px_32px] opacity-20" />
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 lg:flex-row lg:items-center">
        <div className="flex-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-widest text-white/70">
            <Building2 className="h-4 w-4 text-primary" />
            Conçu pour les ETI et groupes industriels
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
            La plateforme qui connecte vos opérations industrielles à l&apos;innovation.
          </h1>
          <p className="mt-6 text-lg text-white/70 md:max-w-xl">
            EazyLink unifie vos chaînes de production, vos équipes maintenance, vos responsables énergie et vos
            partenaires pour accélérer la performance opérationnelle de votre industrie.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-primary-light"
            >
              Planifier un diagnostic
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#plateforme"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 hover:border-white hover:text-white"
            >
              Découvrir la plateforme
            </Link>
          </div>
          <div className="mt-10 grid gap-6 text-sm text-white/60 sm:grid-cols-3">
            {INDUSTRY_METRICS.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <div className="text-3xl font-semibold text-white">{metric.value}</div>
                <div className="mt-2 text-white/70">{metric.label}</div>
                <p className="mt-2 text-xs text-white/50">{metric.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex-1">
          <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/40 blur-3xl" />
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 shadow-xl backdrop-blur">
            <h3 className="font-display text-sm uppercase tracking-widest text-white/70">Cockpit exécutif</h3>
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <div className="flex items-center justify-between text-xs text-white/35">
                  <span>Sites connectés</span>
                  <span>12</span>
                </div>
                <div className="mt-2 flex items-end gap-2">
                  <div className="flex-1 rounded-lg bg-primary/60 p-3">
                    <span className="text-sm text-white/70">TRS moyen</span>
                    <div className="mt-1 text-2xl font-semibold">84%</div>
                  </div>
                  <div className="flex-1 rounded-lg bg-white/10 p-3">
                    <span className="text-sm text-white/70">CO₂ évités</span>
                    <div className="mt-1 text-2xl font-semibold">-18%</div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <div className="flex items-center justify-between text-xs text-white/35">
                  <span>Maintenance prédictive</span>
                  <span>Capteurs actifs</span>
                </div>
                <div className="mt-3 flex items-center gap-4">
                  <div className="text-3xl font-semibold text-primary">318</div>
                  <div className="space-y-1 text-xs text-white/50">
                    <p>Vibrations critiques : 6 alertes</p>
                    <p>Température : 3 alertes</p>
                    <p>Niveau d&apos;huile : 1 alerte</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <div className="flex items-center justify-between text-xs text-white/35">
                  <span>Énergie</span>
                  <span>Tendance 30 jours</span>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <div>
                    <div className="text-3xl font-semibold text-white">-12%</div>
                    <p className="text-xs text-white/50">vs budget annuel</p>
                  </div>
                  <div className="flex gap-1">
                    {[60, 80, 40, 90, 70, 100, 55].map((value, index) => (
                      <span
                        key={index}
                        className="w-2 rounded-full bg-gradient-to-t from-primary/30 to-primary"
                        style={{ height: `${value}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Vision() {
  return (
    <section id="vision" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-3xl text-white md:text-4xl">
              Une vision unifiée pour les industriels qui pilotent des opérations complexes.
            </h2>
            <p className="mt-6 text-lg text-white/70">
              EazyLink a été pensée pour les directions industrielles qui orchestrent plusieurs sites, jonglent avec des
              systèmes hétérogènes et doivent répondre à des exigences accrues de compétitivité et de durabilité.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <h3 className="font-display text-lg text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm text-white/60">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="self-center rounded-3xl border border-primary/30 bg-primary/10 p-8">
            <h3 className="font-display text-sm uppercase tracking-widest text-primary-light">
              Gouvernance industrielle
            </h3>
            <p className="mt-4 text-sm text-white/70">
              EazyLink accompagne vos directeurs de site, responsables QHSE, maintenance et supply chain avec un
              langage commun et des processus alignés sur vos standards industriels.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/60">
              <li>• Gouvernance multi-niveaux alignée sur vos comités de pilotage</li>
              <li>• Workflows configurables et auditables pour chaque processus</li>
              <li>• Rapports exécutifs automatisés pour COMEX et COMOP</li>
              <li>• Bibliothèque de modèles basée sur les meilleures pratiques de l&apos;industrie</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function DataHub() {
  return (
    <section id="plateforme" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-display text-3xl text-white md:text-4xl">
              Une plateforme pour connecter vos flux industriels, du capteur au COMEX.
            </h2>
            <p className="mt-6 text-lg text-white/70">
              Notre data hub industriel consolide données IoT, MES, ERP, qualité et énergie pour créer un référentiel
              unique. Visualisez vos indicateurs clés temps réel, déclenchez des actions automatisées et partagez une
              source de vérité commune.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <FeatureBadge title="Connexion IoT & OT" description="OPC-UA, MQTT, LoRaWAN, Modbus, Edge Gateway sécurisé." />
              <FeatureBadge
                title="Workflow no-code"
                description="Automatisation visuelle de scénarios : maintenance, qualité, énergie."
              />
              <FeatureBadge
                title="Data lake industriel"
                description="Historisation haute fréquence et gouvernance granulaire des accès."
              />
              <FeatureBadge
                title="IA embarquée"
                description="Détection d'anomalies, prévision de dérives et recommandations d'actions."
              />
            </div>
          </div>
          <div className="relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="absolute right-6 top-6 rounded-full bg-primary/20 px-4 py-1 text-xs uppercase text-primary-light">
              Stack EazyLink
            </div>
            <div className="mt-8 space-y-6">
              <StackLayer
                title="Experience layer"
                content="Cockpits exécutifs, applications opérateurs, analytics avancées en temps réel."
              />
              <StackLayer
                title="Process layer"
                content="Orchestration des workflows, jumeaux numériques, règles métiers adaptatives."
              />
              <StackLayer
                title="Data layer"
                content="Data lake industriel, MDM, synchronisation temps réel, gouvernance multi-tenant."
              />
              <StackLayer
                title="Integration layer"
                content="Connecteurs MES/ERP, API REST, SDK partenaires, edge gateway sécurisé."
              />
              <StackLayer title="Security layer" content="Zero Trust, SOC 24/7, conformité NIS2 & ISO 27001." />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section id="solutions" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl text-white md:text-4xl">Des solutions modulaires pour vos métiers</h2>
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              Choisissez les modules adaptés à vos priorités. EazyLink s&apos;adapte à votre feuille de route et
              accompagne vos équipes dans une transformation progressive.
            </p>
          </div>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white/80 hover:border-white hover:text-white"
          >
            Explorer les cas d&apos;usage
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {SOLUTIONS.map((solution) => (
            <div
              key={solution.title}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-transform hover:-translate-y-1"
            >
              <solution.icon className="h-10 w-10 text-primary" />
              <h3 className="mt-6 font-display text-xl text-white">{solution.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/60">
                {solution.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/10 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Differenciation() {
  return (
    <section id="fiabilite" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-display text-3xl text-white md:text-4xl">Fiabilité éprouvée pour l&apos;industrie</h2>
            <p className="mt-6 text-lg text-white/70">
              EazyLink accompagne des acteurs industriels majeurs sur des opérations critiques. Notre modèle de service
              associe accompagnement stratégique, expertise terrain et support 24/7.
            </p>
            <div className="mt-8 space-y-6">
              <Differentiator
                title="Customer Success dédié"
                description="Un binôme directeur de programme & expert métier suit votre roadmap, vos indicateurs et l'adoption par vos équipes."
              />
              <Differentiator
                title="Services managés"
                description="Surveillance temps réel de vos flux IoT, gestion proactive des alertes critiques et astreinte 24/7."
              />
              <Differentiator
                title="Innovation continue"
                description="Accès à notre lab d'innovation co-construit avec vos équipes pour accélérer vos POC IA et digital twins."
              />
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-primary/10 via-white/5 to-transparent p-10 backdrop-blur">
            <h3 className="font-display text-sm uppercase tracking-[0.4em] text-white/60">Roadmap 12 mois</h3>
            <ol className="mt-6 space-y-6 text-sm text-white/70">
              <li>
                <span className="font-semibold text-primary">01. Cadrage stratégique</span>
                <p className="mt-2 text-white/60">
                  Audit de vos flux, définition de vos objectifs industriels et alignement avec vos macro-processus.
                </p>
              </li>
              <li>
                <span className="font-semibold text-primary">02. Déploiement pilote</span>
                <p className="mt-2 text-white/60">
                  Connexion progressive de vos équipements et systèmes, accompagnement change management.
                </p>
              </li>
              <li>
                <span className="font-semibold text-primary">03. Industrialisation</span>
                <p className="mt-2 text-white/60">
                  Déploiement multi-sites, alignement des standards, diffusion des bonnes pratiques et formation.
                </p>
              </li>
              <li>
                <span className="font-semibold text-primary">04. Excellence opérationnelle</span>
                <p className="mt-2 text-white/60">
                  Optimisation continue, co-innovation et introduction de nouveaux leviers d&apos;automatisation.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  return (
    <section className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl text-white md:text-4xl">Références sectorielles</h2>
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              Des leaders industriels nous font confiance pour sécuriser leur transformation. Chaque programme est
              coconstruit selon vos enjeux de production, de conformité et de durabilité.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CASE_STUDIES.map((item) => (
            <div key={item.company} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="text-sm uppercase tracking-widest text-primary">{item.sector}</div>
              <h3 className="mt-3 font-display text-xl text-white">{item.company}</h3>
              <p className="mt-4 text-sm text-white/60">{item.impact}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="border-b border-white/10 bg-white/5 py-24 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-3xl text-white md:text-4xl">
              Paroles de directions industrielles partenaires
            </h2>
            <p className="mt-4 text-lg text-white/70">
              EazyLink s&apos;intègre comme un prolongement naturel de vos équipes opérationnelles. Notre approche
              pragmatique favorise l&apos;adoption terrain et la création de valeur mesurable.
            </p>
          </div>
          <div className="space-y-6">
            <Testimonial
              quote="La plateforme nous permet de piloter nos 7 sites avec une granularité inédite. Nous avons aligné nos comités de performance autour d'indicateurs partagés."
              author="Claire Delorme"
              role="Directrice industrielle, Groupe Mecalyx"
            />
            <Testimonial
              quote="EazyLink a transformé notre maintenance préventive en maintenance prédictive. Les équipes terrain sont autonomes et les arrêts non planifiés chutent."
              author="Yann Ribault"
              role="Responsable maintenance, Forgebec"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section id="faq" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-center font-display text-3xl text-white md:text-4xl">Questions fréquentes</h2>
        <div className="mt-12 space-y-6">
          {FAQ.map((item) => (
            <details
              key={item.question}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/70 backdrop-blur"
            >
              <summary className="cursor-pointer list-none font-semibold text-white outline-none transition group-open:text-primary">
                {item.question}
              </summary>
              <p className="mt-4 leading-relaxed text-white/60">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-dark via-primary to-primary-light opacity-80" />
      <div className="mx-auto max-w-4xl px-6 text-center text-white">
        <span className="text-xs uppercase tracking-[0.4em] text-white/70">Prêt à accélérer</span>
        <h2 className="mt-6 font-display text-3xl md:text-4xl">
          Construisons ensemble la feuille de route digitale de votre industrie.
        </h2>
        <p className="mt-4 text-lg text-white/80">
          Contactez-nous pour une immersion dans la plateforme, un diagnostic de vos flux et un plan d&apos;action
          concret sous 15 jours.
        </p>
        <div className="mt-10 grid gap-6 text-left md:grid-cols-3">
          <div className="rounded-2xl border border-white/30 bg-white/10 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/70">Diagnostic</h3>
            <p className="mt-2 text-sm text-white/80">Audit flash de vos processus et recommandations rapides.</p>
          </div>
          <div className="rounded-2xl border border-white/30 bg-white/10 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/70">Prototype</h3>
            <p className="mt-2 text-sm text-white/80">Pilote fonctionnel sur un site ou une ligne critique.</p>
          </div>
          <div className="rounded-2xl border border-white/30 bg-white/10 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/70">Industrialisation</h3>
            <p className="mt-2 text-sm text-white/80">Déploiement multi-sites avec gouvernance et support 24/7.</p>
          </div>
        </div>
        <form
          action="https://formspree.io/f/mqkrkzww"
          method="POST"
          className="mt-10 grid gap-4 rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur md:grid-cols-2"
        >
          <input
            name="company"
            placeholder="Entreprise"
            required
            className="rounded-full border border-white/20 bg-white/15 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
          />
          <input
            name="email"
            type="email"
            placeholder="Email professionnel"
            required
            className="rounded-full border border-white/20 bg-white/15 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
          />
          <input
            name="role"
            placeholder="Fonction"
            className="rounded-full border border-white/20 bg-white/15 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none md:col-span-2"
          />
          <textarea
            name="project"
            placeholder="Décrivez vos enjeux industriels"
            rows={3}
            className="rounded-3xl border border-white/20 bg-white/15 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none md:col-span-2"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-slate-100 md:col-span-2"
          >
            Organiser une session avec un expert
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="text-lg font-semibold text-white">
            EazyLink
          </Link>
          <p className="mt-2 text-xs text-white/50">
            © {new Date().getFullYear()} EazyLink. Accélérez la performance de vos opérations industrielles.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-white/50">
          <Link href="#vision" className="hover:text-white">
            Vision
          </Link>
          <Link href="#solutions" className="hover:text-white">
            Solutions
          </Link>
          <Link href="#fiabilite" className="hover:text-white">
            Fiabilité
          </Link>
          <Link href="#faq" className="hover:text-white">
            FAQ
          </Link>
          <Link href="#contact" className="hover:text-white">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FeatureBadge({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70 backdrop-blur">
      <h3 className="font-display text-lg text-white">{title}</h3>
      <p className="mt-2 text-white/60">{description}</p>
    </div>
  );
}

function StackLayer({ title, content }: { title: string; content: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
      <h4 className="font-display text-sm uppercase tracking-widest text-primary">{title}</h4>
      <p className="mt-2 text-xs text-white/60">{content}</p>
    </div>
  );
}

function Differentiator({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70 backdrop-blur">
      <h3 className="font-display text-lg text-white">{title}</h3>
      <p className="mt-2 text-white/60">{description}</p>
    </div>
  );
}

function Testimonial({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <blockquote className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/70 backdrop-blur">
      <p className="text-white/80">&ldquo;{quote}&rdquo;</p>
      <footer className="mt-4 text-xs uppercase tracking-widest text-primary">{author}</footer>
      <div className="text-xs text-white/50">{role}</div>
    </blockquote>
  );
}
