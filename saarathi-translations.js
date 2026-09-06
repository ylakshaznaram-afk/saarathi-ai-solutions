/* ============================================================
   Saarathi AI — translations.

   Keyed by the English sentence exactly as it appears in the rendered
   page, because that is what saarathi-i18n.js matches against. Two
   consequences worth knowing before editing:

     - HTML entities are already decoded here. The markup says
       "Data Analytics &amp; BI"; the key says "Data Analytics & BI".
       The four stage tabs carry a real non-breaking space, written as
         so it stays visible in this file.

     - Anything absent is intentionally left in English: product and
       platform names (Saarathi AI, BigQuery, Vertex AI, Terraform,
       ArgoCD, dbt …), function names in the architecture diagram,
       figures, and the email address and phone number.

   To add a language: add its object here and one entry to LANGS in
   saarathi-i18n.js. Nothing else needs to change.
   ============================================================ */
window.SAARATHI_TRANSLATIONS = {

  /* ================================ GERMAN ============================= */
  de: {
    /* ---- navigation, banner, mega menu ---- */
    "New": "Neu",
    "Agentic workflow audits — we map one process end to end in two weeks.":
      "Agentic-Workflow-Audits — wir kartieren einen Prozess in zwei Wochen von Anfang bis Ende.",
    "Ask for one": "Jetzt anfragen",
    "Platform": "Plattform",
    "Services": "Leistungen",
    "Case studies": "Fallstudien",
    "About": "Über uns",
    "Estimate": "Kalkulation",
    "Get in touch": "Kontakt aufnehmen",
    "Start here": "Hier beginnen",
    "A two-week audit of one workflow, ending in a readiness score.":
      "Ein zweiwöchiges Audit eines Workflows, das mit einem Reifegrad-Score endet.",
    "Including the honest answer when AI is not the right tool for it yet.":
      "Einschließlich der ehrlichen Antwort, wenn KI dafür noch nicht das richtige Werkzeug ist.",
    "Ask for an audit →": "Audit anfragen →",
    "Ask for an audit": "Audit anfragen",

    /* ---- the eight capability pillars ---- */
    "Generative AI & LLM Solutions": "Generative KI & LLM-Lösungen",
    "Retrieval, chat and document intelligence on your own content":
      "Retrieval, Chat und Dokumentenintelligenz auf Ihren eigenen Inhalten",
    "Agentic AI Systems": "Agentische KI-Systeme",
    "Agents that plan, call tools and hand off to people":
      "Agenten, die planen, Werkzeuge aufrufen und an Menschen übergeben",
    "Data Analytics & BI": "Datenanalyse & BI",
    "Data Analytics & BI Dashboards": "Datenanalyse & BI-Dashboards",
    "Warehouses, semantic layers and self-serve reporting":
      "Warehouses, semantische Schichten und Self-Service-Reporting",
    "AI Media Solutions": "KI-Medienlösungen",
    "AI media solutions": "KI-Medienlösungen",
    "Generated video, image and audio inside real pipelines":
      "Generiertes Video, Bild und Audio in echten Pipelines",
    "Predictive ML & Forecasting": "Predictive ML & Forecasting",
    "Predictive ML": "Predictive ML",
    "Demand, risk and anomaly models in daily operation":
      "Bedarfs-, Risiko- und Anomaliemodelle im täglichen Betrieb",
    "Computer Vision & Document AI": "Computer Vision & Dokumenten-KI",
    "Reading documents and images at operational scale":
      "Dokumente und Bilder im operativen Maßstab lesen",
    "Cloud & Platform Engineering": "Cloud & Platform Engineering",
    "Multi-cloud architecture, migration, CI/CD and MLOps":
      "Multi-Cloud-Architektur, Migration, CI/CD und MLOps",
    "AI Consulting & Enablement": "KI-Beratung & Enablement",
    "Consulting & enablement": "Beratung & Enablement",
    "Readiness, PoC-to-production and team training":
      "Reifegrad, PoC-zu-Produktion und Team-Schulung",

    /* ---- hero ---- */
    "Enterprise AI · Generative · Agentic · Analytics":
      "Enterprise-KI · Generativ · Agentisch · Analytics",
    "Ship AI that runs": "KI, die die Arbeit",
    "the work, not demos.": "erledigt — keine Demos.",
    "Generative, agentic, media and analytics systems built for production — from the data layer underneath to the interface your people actually use. We build it, harden it, ship it into your cloud, and hand it over working.":
      "Generative, agentische, Medien- und Analytics-Systeme für den Produktivbetrieb — von der Datenschicht darunter bis zur Oberfläche, die Ihre Leute tatsächlich benutzen. Wir bauen es, härten es, bringen es in Ihre Cloud und übergeben es funktionsfähig.",
    "See how we work →": "So arbeiten wir →",

    /* ---- proof bar ---- */
    "Exam sheets scored per week by one agentic workflow":
      "Prüfungsbögen pro Woche, bewertet von einem agentischen Workflow",
    "Research invites sent per quarter without a coordinator":
      "Studieneinladungen pro Quartal, versendet ohne Koordination",
    "Faster preparation for operational decisions":
      "Schnellere Vorbereitung operativer Entscheidungen",
    "Layers owned by one team: data, model, app, cloud":
      "Schichten in einer Hand: Daten, Modell, Anwendung, Cloud",

    /* ---- the system we build ---- */
    "The system we build": "Das System, das wir bauen",
    "An agent that holds the whole workflow, not one step of it.":
      "Ein Agent, der den ganzen Workflow trägt, nicht einen einzelnen Schritt.",
    "One instruction goes in. The planner decomposes it, calls the tools it is allowed to call, writes to every stakeholder and logs each action to an audit trail. When confidence drops below the threshold it stops and asks a person — by design, not by accident.":
      "Eine Anweisung geht hinein. Der Planner zerlegt sie, ruft die Werkzeuge auf, die er aufrufen darf, schreibt an jeden Beteiligten und protokolliert jede Aktion im Audit-Trail. Fällt die Konfidenz unter den Schwellenwert, hält er an und fragt einen Menschen — bewusst so gebaut, nicht zufällig.",
    "The console on the right is the shape of the thing we hand over: readable to an operator, evaluated on cases, running in your cloud account.":
      "Die Konsole rechts zeigt die Form dessen, was wir übergeben: für Operatoren lesbar, an Testfällen evaluiert, laufend in Ihrem Cloud-Konto.",
    "Explore agentic systems →": "Agentische Systeme ansehen →",
    "Agent console · exam analytics workflow": "Agenten-Konsole · Prüfungsanalyse-Workflow",
    "live": "live",
    "Instruction": "Anweisung",
    "Read 412 OMR sheets from the scanner drop": "412 OMR-Bögen aus dem Scanner-Ordner lesen",
    "queued": "in Warteschlange",
    "Score, flag anomalies, rank by centre":
      "Bewerten, Anomalien markieren, nach Zentrum sortieren",
    "Write parent, faculty and director reports":
      "Berichte für Eltern, Lehrkräfte und Leitung schreiben",
    "Log every send to the audit trail": "Jeden Versand im Audit-Trail protokollieren",
    /* ---- console step badges (set as whole textContent) ---- */
    "412 read": "412 gelesen",
    "scored": "bewertet",
    "3 reports": "3 Berichte",
    "logged": "protokolliert",
    "done": "fertig",
    "Sheets processed · 12 weeks": "Verarbeitete Bögen · 12 Wochen",
    "6 min": "6 Min.",
    "Readiness scorecard · anonymised": "Reifegrad-Scorecard · anonymisiert",
    "Open menu": "Menü öffnen",
    "Close menu": "Menü schließen",
    "Steps with no human hand-off": "Schritte ohne menschliche Übergabe",
    "Scanner drop to reports sent": "Vom Scanner-Ordner bis zum Berichtsversand",

    /* ---- case study slider ---- */
    "AI that works in action": "KI, die tatsächlich arbeitet",
    "Workflows that used to need people to carry them.":
      "Workflows, die früher von Menschen getragen werden mussten.",
    "01 · UX research operations": "01 · UX-Research-Operations",
    "A five-touchpoint invite process, run from a chat box":
      "Ein Einladungsprozess mit fünf Kontaktpunkten, gesteuert aus einem Chatfenster",
    "Eligibility checks, list building, invites, confirmations and reminders were five manual steps per study. One agent now runs all five and logs every send to an audit trail.":
      "Eignungsprüfung, Listenaufbau, Einladungen, Bestätigungen und Erinnerungen waren fünf manuelle Schritte pro Studie. Ein Agent erledigt jetzt alle fünf und protokolliert jeden Versand im Audit-Trail.",
    "Invites per quarter": "Einladungen pro Quartal",
    "Global technology enterprise": "Globales Technologieunternehmen",
    "Read the case →": "Fallstudie lesen →",
    "02 · EdTech exam analytics": "02 · EdTech-Prüfungsanalyse",
    "Five disconnected tools, three teams, one pipeline":
      "Fünf getrennte Werkzeuge, drei Teams, eine Pipeline",
    "OMR results crossed CSV exports, spreadsheets, WhatsApp groups and printouts before anyone could act. A planner agent now scores, evaluates and writes to each stakeholder.":
      "OMR-Ergebnisse liefen über CSV-Exporte, Tabellen, WhatsApp-Gruppen und Ausdrucke, bevor jemand handeln konnte. Ein Planner-Agent bewertet, prüft und schreibt heute an jeden Beteiligten.",
    "Sheets per week": "Bögen pro Woche",
    "Coaching institute network, India": "Netzwerk von Nachhilfeinstituten, Indien",
    "03 · Sales performance analytics": "03 · Vertriebs-Performance-Analyse",
    "Forty-five minutes of dashboard work, asked as a question":
      "Fünfundvierzig Minuten Dashboard-Arbeit, gestellt als eine Frage",
    "Six agents behind one chat interface answer performance questions from BigQuery, with row-level security deciding what each persona is allowed to see.":
      "Sechs Agenten hinter einer Chat-Oberfläche beantworten Performance-Fragen aus BigQuery; Row-Level-Security entscheidet, was jede Rolle sehen darf.",
    "Faster decision prep": "Schnellere Entscheidungsvorbereitung",
    "04 · Where a project starts": "04 · Wo ein Projekt beginnt",
    "A two-week audit, and the honest answer at the end of it":
      "Ein zweiwöchiges Audit — und am Ende die ehrliche Antwort",
    "Interviews, data access and a readiness score per dimension — data availability, process clarity, risk, team readiness, value at stake. Sometimes the recommendation is to wait.":
      "Interviews, Datenzugang und ein Reifegrad-Score je Dimension — Datenverfügbarkeit, Prozessklarheit, Risiko, Team-Reife, Wertbeitrag. Manchmal lautet die Empfehlung: warten.",
    "2 weeks": "2 Wochen",
    "Interviews to scorecard": "Von den Interviews zur Scorecard",
    "One workflow, end to end": "Ein Workflow, von Anfang bis Ende",
    "Previous story": "Vorherige Fallstudie",
    "Next story": "Nächste Fallstudie",
    "Story 1": "Fallstudie 1",
    "Story 2": "Fallstudie 2",
    "Story 3": "Fallstudie 3",
    "Story 4": "Fallstudie 4",

    /* ---- how we work ---- */
    "How we work": "So arbeiten wir",
    "Four stages. Every one of them has an artefact you can hold.":
      "Vier Phasen. Jede davon liefert ein Ergebnis, das Sie in der Hand halten.",
    "Click a stage to see what comes out of it. Nothing here is a slide — these are the working documents of a delivery.":
      "Klicken Sie auf eine Phase, um zu sehen, was dabei herauskommt. Nichts davon ist eine Folie — das sind die Arbeitsdokumente einer Lieferung.",
    "01  Discovery": "01  Discovery",
    "02  Design & PoC": "02  Design & PoC",
    "03  Build & harden": "03  Bauen & härten",
    "04  Deploy & enable": "04  Ausrollen & befähigen",
    "We score the workflow before we quote it":
      "Wir bewerten den Workflow, bevor wir ein Angebot machen",
    "Two weeks of interviews and data access, ending in a readiness score per dimension and a written recommendation — including the honest answer when AI is not the right tool for it yet.":
      "Zwei Wochen Interviews und Datenzugang, am Ende ein Reifegrad-Score je Dimension und eine schriftliche Empfehlung — einschließlich der ehrlichen Antwort, wenn KI dafür noch nicht das richtige Werkzeug ist.",
    "You get · Readiness scorecard, use-case shortlist, success criteria":
      "Sie erhalten · Reifegrad-Scorecard, Use-Case-Shortlist, Erfolgskriterien",
    "Architecture first, then the narrowest proof of it":
      "Erst die Architektur, dann der schmalste mögliche Nachweis",
    "We draw the whole path — sources, retrieval, the planner, the tools it may call, the interface — then build only the slice that can prove it on your real data.":
      "Wir zeichnen den ganzen Weg — Quellen, Retrieval, den Planner, die erlaubten Werkzeuge, die Oberfläche — und bauen dann nur den Ausschnitt, der es an Ihren echten Daten belegen kann.",
    "You get · Architecture, tool contracts, a PoC on live data":
      "Sie erhalten · Architektur, Tool-Verträge, einen PoC auf Live-Daten",
    "Evaluated on cases, not on vibes": "An Testfällen bewertet, nicht nach Gefühl",
    "Every agent ships with a test suite, a pass threshold and guardrails that decide when it must stop and ask a person. Access control is written at the same time as the feature.":
      "Jeder Agent wird mit einer Testsuite, einer Bestehensschwelle und Leitplanken ausgeliefert, die festlegen, wann er anhalten und einen Menschen fragen muss. Die Zugriffskontrolle entsteht zeitgleich mit der Funktion.",
    "You get · Eval suite, guardrail policy, CI/CD, access matrix":
      "Sie erhalten · Eval-Suite, Leitplanken-Richtlinie, CI/CD, Zugriffsmatrix",
    "It runs in your cloud, owned by your team":
      "Es läuft in Ihrer Cloud, verantwortet von Ihrem Team",
    "Deployment into your accounts, dashboards your operators read without us, runbooks for the failure modes, and training for the people who will keep it running.":
      "Deployment in Ihre Konten, Dashboards, die Ihre Operatoren ohne uns lesen, Runbooks für die Fehlerfälle und Schulung für die Menschen, die es am Laufen halten.",
    "You get · Rollout, monitoring, runbooks, team training":
      "Sie erhalten · Rollout, Monitoring, Runbooks, Team-Schulung",

    /* ---- scorecard / architecture artefacts ---- */
    "Dimension": "Dimension",
    "Finding": "Befund",
    "Score": "Score",
    "Data availability": "Datenverfügbarkeit",
    "Scanner exports complete, 14 months of history":
      "Scanner-Exporte vollständig, 14 Monate Historie",
    "Process clarity": "Prozessklarheit",
    "Five manual steps, two undocumented": "Fünf manuelle Schritte, zwei undokumentiert",
    "Risk & access": "Risiko & Zugriff",
    "Student data — row-level policy required":
      "Schülerdaten — Row-Level-Richtlinie erforderlich",
    "Team readiness": "Team-Reife",
    "One owner identified, no ML staff":
      "Ein Verantwortlicher benannt, kein ML-Personal",
    "Value at stake": "Wertbeitrag",
    "~38 staff hours per week": "~38 Personenstunden pro Woche",
    "Recommendation: build the scoring and reporting agent first; hold the parent-facing chat until the access policy is signed off.":
      "Empfehlung: zuerst den Bewertungs- und Reporting-Agenten bauen; den Eltern-Chat zurückstellen, bis die Zugriffsrichtlinie freigegeben ist.",
    "Sources": "Quellen",
    "Scanner drop": "Scanner-Ordner",
    "Retrieval": "Retrieval",
    "Chunking": "Chunking",
    "Vector index": "Vektorindex",
    "Row-level policy": "Row-Level-Richtlinie",
    "Planner": "Planner",
    "Task decomposition": "Aufgabenzerlegung",
    "Retry & escalation": "Wiederholung & Eskalation",
    "Tools": "Werkzeuge",
    "Interface": "Oberfläche",
    "Operator console": "Operator-Konsole",
    "Looker dashboard": "Looker-Dashboard",
    "The PoC covers one centre and one exam cycle. If it holds, the same contracts scale to all of them.":
      "Der PoC deckt ein Zentrum und einen Prüfungszyklus ab. Hält er stand, skalieren dieselben Verträge auf alle.",
    "Test suite": "Testsuite",
    "Cases": "Fälle",
    "Pass": "Bestanden",
    "Scoring accuracy vs. human marker": "Bewertungsgenauigkeit vs. menschliche Korrektur",
    "Anomaly flags (smudges, double marks)": "Anomalie-Marker (Flecken, Doppelmarkierungen)",
    "Report tone & factual grounding": "Berichtston & faktische Fundierung",
    "Refuses out-of-policy data requests":
      "Weist Datenanfragen außerhalb der Richtlinie ab",
    "Stops and asks below 95%": "Hält unter 95 % an und fragt nach",
    "Row-level security": "Row-Level-Security",
    "Prompt-injection tests": "Prompt-Injection-Tests",
    "Full audit trail": "Vollständiger Audit-Trail",
    "Terraform apply · your GCP project": "Terraform apply · Ihr GCP-Projekt",
    "Complete": "Abgeschlossen",
    "Pipelines in your repo · ArgoCD sync": "Pipelines in Ihrem Repo · ArgoCD-Sync",
    "Monitoring & cost alerts to your channel":
      "Monitoring- & Kosten-Alerts in Ihren Kanal",
    "Runbooks for six failure modes": "Runbooks für sechs Fehlerfälle",
    "Handed over": "Übergeben",
    "Two training sessions · 9 operators": "Zwei Schulungen · 9 Operatoren",
    "Done": "Erledigt",
    "Support after handover is a choice, not a dependency. The system belongs to you.":
      "Support nach der Übergabe ist eine Wahl, keine Abhängigkeit. Das System gehört Ihnen.",

    /* ---- pillars overview, foundations ---- */
    "What we do": "Was wir tun",
    "Eight capability pillars": "Acht Leistungssäulen",
    "Read all eight in detail →": "Alle acht im Detail lesen →",
    "Retrieval, chat and document intelligence on your own content.":
      "Retrieval, Chat und Dokumentenintelligenz auf Ihren eigenen Inhalten.",
    "Our differentiator": "Unser Unterschied",
    "Agents that plan, call tools and hand off to people.":
      "Agenten, die planen, Werkzeuge aufrufen und an Menschen übergeben.",
    "Warehouses, semantic layers and self-serve reporting.":
      "Warehouses, semantische Schichten und Self-Service-Reporting.",
    "Generated video, image and audio inside real pipelines.":
      "Generiertes Video, Bild und Audio in echten Pipelines.",
    "Demand, risk and anomaly models in daily operation.":
      "Bedarfs-, Risiko- und Anomaliemodelle im täglichen Betrieb.",
    "Reading documents and images at operational scale.":
      "Dokumente und Bilder im operativen Maßstab lesen.",
    "Multi-cloud architecture, migration, CI/CD and MLOps.":
      "Multi-Cloud-Architektur, Migration, CI/CD und MLOps.",
    "Readiness, PoC-to-production and team training.":
      "Reifegrad, PoC-zu-Produktion und Team-Schulung.",
    "Foundations": "Fundament",
    "Built on the clouds and frameworks you already run.":
      "Aufgebaut auf den Clouds und Frameworks, die Sie bereits betreiben.",
    "Nothing here asks you to move platform. We architect, migrate and deliver inside your accounts — GCP, Azure or AWS — and leave the pipelines in your repository.":
      "Nichts davon verlangt einen Plattformwechsel. Wir konzipieren, migrieren und liefern innerhalb Ihrer Konten — GCP, Azure oder AWS — und lassen die Pipelines in Ihrem Repository.",
    "Cloud & platform engineering →": "Cloud & Platform Engineering →",

    /* ---- estimate calculator ---- */
    "What is one manual workflow costing you a year?":
      "Was kostet Sie ein manueller Workflow pro Jahr?",
    "Hours a week spent on it, per person":
      "Stunden pro Woche dafür, je Person",
    "People doing it": "Beteiligte Personen",
    "Blended cost per hour (₹)": "Mischkostensatz pro Stunde (₹)",
    "Share a well-scoped agent can absorb":
      "Anteil, den ein gut zugeschnittener Agent übernehmen kann",
    "Hours returned per year": "Zurückgewonnene Stunden pro Jahr",
    "Cost of those hours": "Kosten dieser Stunden",
    "Equivalent full-time roles": "Entspricht Vollzeitstellen",
    "Weeks to a working PoC": "Wochen bis zum funktionierenden PoC",
    "A rough figure from your own numbers, not a quote. Send us the workflow and we will put a real one against it.":
      "Ein Richtwert aus Ihren eigenen Zahlen, kein Angebot. Schicken Sie uns den Workflow, und wir setzen eine belastbare Zahl dagegen.",
    "Send us the workflow": "Schicken Sie uns den Workflow",

    /* ---- why saarathi ---- */
    "Why Saarathi": "Warum Saarathi",
    "Four reasons teams keep us past the first project":
      "Vier Gründe, warum Teams über das erste Projekt hinaus mit uns arbeiten",
    "Agentic-first engineering": "Agentic-First-Engineering",
    "Orchestration, tool use and evaluation are core practice here, not a feature bolted on late.":
      "Orchestrierung, Werkzeugnutzung und Evaluation sind hier Kernpraxis, kein spät angeschraubtes Feature.",
    "Full-stack ownership": "Verantwortung über den ganzen Stack",
    "One team from the data layer to the interface, so nothing falls in the gap between vendors.":
      "Ein Team von der Datenschicht bis zur Oberfläche, damit nichts in die Lücke zwischen Dienstleistern fällt.",
    "Multi-cloud fluent": "Multi-Cloud-sicher",
    "GCP, Azure and AWS architecture, migration and delivery — in your cloud accounts, not ours.":
      "Architektur, Migration und Lieferung für GCP, Azure und AWS — in Ihren Cloud-Konten, nicht in unseren.",
    "Production discipline": "Produktionsdisziplin",
    "Security, access control and CI/CD from the first commit through to handover.":
      "Sicherheit, Zugriffskontrolle und CI/CD vom ersten Commit bis zur Übergabe.",

    /* ---- closing band + footer ---- */
    "Let's build it.": "Bauen wir es.",
    "Tell us the workflow that costs your team the most hours. We will tell you honestly whether AI is the right answer for it, and what proving that would take.":
      "Nennen Sie uns den Workflow, der Ihr Team die meisten Stunden kostet. Wir sagen Ihnen ehrlich, ob KI die richtige Antwort darauf ist und was der Nachweis dafür bräuchte.",
    "Start a conversation": "Gespräch beginnen",
    "Read the case studies": "Fallstudien lesen",
    "Enterprise AI, steered end to end. Generative, agentic, media and analytics systems built for production.":
      "Enterprise-KI, durchgängig gesteuert. Generative, agentische, Medien- und Analytics-Systeme für den Produktivbetrieb.",
    "Capabilities": "Leistungen",
    "Generative AI & LLM": "Generative KI & LLM",
    "Agentic AI systems": "Agentische KI-Systeme",
    "Analytics & BI": "Analytics & BI",
    "Vision & document AI": "Vision & Dokumenten-KI",
    "Cloud & platform": "Cloud & Plattform",
    "Company": "Unternehmen",
    "Workflow estimate": "Workflow-Kalkulation",
    "All services": "Alle Leistungen",
    "Contact": "Kontakt",
    "P Bharath Kumar · Founder": "P Bharath Kumar · Gründer",
    "© 2026 Saarathi AI Solutions": "© 2026 Saarathi AI Solutions",
    "India · working in your cloud accounts":
      "Indien · tätig in Ihren Cloud-Konten",

    /* ---- scene descriptions (screen-reader labels) ---- */
    "Saarathi AI ecosystem": "Saarathi-AI-Ökosystem",
    "Agentic lattice": "Agentisches Gitter",
    "A five-step research invite chain — eligibility, list, invites, confirmation, audit trail — run from one prompt.":
      "Eine fünfstufige Einladungskette für Studien — Eignung, Liste, Einladungen, Bestätigung, Audit-Trail — gesteuert aus einem einzigen Prompt.",
    "Five disconnected tools converging into one pipeline, then fanning out to students, teachers and directors.":
      "Fünf getrennte Werkzeuge, die in einer Pipeline zusammenlaufen und sich dann zu Schülern, Lehrkräften und Leitung verzweigen.",
    "One question fanning out to six agents, through a row-level-secured warehouse, returning a single answer.":
      "Eine Frage, die sich auf sechs Agenten verzweigt, durch ein Row-Level-gesichertes Warehouse läuft und eine einzige Antwort zurückgibt.",
    "A five-dimension readiness scorecard being filled in over a two-week audit.":
      "Eine Reifegrad-Scorecard mit fünf Dimensionen, die im Lauf eines zweiwöchigen Audits gefüllt wird.",
    "A workflow passing from build to run, still turning after handover.":
      "Ein Workflow, der vom Bauen ins Betreiben übergeht und sich nach der Übergabe weiterdreht.",
    "One source asset passing a review gate and coming out as voice, subtitle and copy variants.":
      "Ein Quell-Asset, das ein Freigabe-Gate passiert und als Sprach-, Untertitel- und Textvariante herauskommt.",
    "A course held through the turn: the work moving along a path, reins arcing out from the core.":
      "Ein Kurs, der durch die Kurve gehalten wird: die Arbeit bewegt sich entlang eines Pfades, die Zügel spannen sich vom Kern aus.",
    "A gold aperture around the monogram P B K.":
      "Eine goldene Blende um das Monogramm P B K.",

    /* ---- scene labels drawn inside the visuals ---- */
    "Eligibility": "Eignung",
    "List": "Liste",
    "Invites": "Einladungen",
    "Confirm": "Bestätigen",
    "Audit": "Audit",
    "Audit trail": "Audit-Trail",
    "Run research invites": "Studieneinladungen ausführen",
    "One pipeline": "Eine Pipeline",
    "Students": "Schüler",
    "Teachers": "Lehrkräfte",
    "Directors": "Leitung",
    "Why did West miss target?": "Warum verfehlte West das Ziel?",
    "Six agents": "Sechs Agenten",
    "Answer": "Antwort",
    "Two-week audit": "Zweiwöchiges Audit",
    "Data": "Daten",
    "Process": "Prozess",
    "Risk": "Risiko",
    "Team": "Team",
    "Value": "Wert",
    "Scorecard": "Scorecard",
    "We build it": "Wir bauen es",
    "You run it": "Sie betreiben es",
    "Handover": "Übergabe",
    "One source": "Eine Quelle",
    "Review gate": "Freigabe-Gate",
    "Voice": "Sprache",
    "Subtitle": "Untertitel",
    "Copy": "Text",
    "Saarathi": "Saarathi",
    "Production": "Produktion",
    "Founder": "Gründer",
    "Language": "Sprache",

    /* ---- typed demo prompts (home page) ---- */
    "Score this week’s OMR sheets and notify every centre.":
      "Bewerte die OMR-Bögen dieser Woche und benachrichtige jedes Zentrum.",
    "Invite 400 eligible participants and confirm the sessions.":
      "Lade 400 geeignete Teilnehmende ein und bestätige die Termine.",
    "Why did the West region miss target last quarter?":
      "Warum hat die Region West das Ziel im letzten Quartal verfehlt?",

    /* ================= services.html ================= */
    "Eight capability pillars, in detail.": "Acht Leistungssäulen, im Detail.",
    "Most engagements use two or three of these together. Each pillar below lists what is actually delivered, so you can tell the difference between a capability we run in production and one we would be learning on your budget.":
      "Die meisten Projekte nutzen zwei oder drei davon gemeinsam. Jede Säule unten führt auf, was tatsächlich geliefert wird — damit Sie den Unterschied erkennen zwischen einer Leistung, die wir produktiv betreiben, und einer, die wir auf Ihr Budget hin erst lernen würden.",
    "01 · Capability": "01 · Leistung",
    "02 · Capability": "02 · Leistung",
    "03 · Capability": "03 · Leistung",
    "04 · Capability": "04 · Leistung",
    "05 · Capability": "05 · Leistung",
    "06 · Capability": "06 · Leistung",
    "07 · Capability": "07 · Leistung",
    "08 · Capability": "08 · Leistung",
    "Retrieval, chat and document intelligence built on your own content, with grounding and access rules settled before anything reaches a user.":
      "Retrieval, Chat und Dokumentenintelligenz auf Ihren eigenen Inhalten — mit Grounding und Zugriffsregeln, die geklärt sind, bevor irgendetwas einen Nutzer erreicht.",
    "Hybrid search": "Hybride Suche",
    "Re-ranking": "Re-Ranking",
    "Grounding": "Grounding",
    "Eval suite": "Eval-Suite",
    "Retrieval architecture": "Retrieval-Architektur",
    "Chunking, embeddings, hybrid search and re-ranking tuned against your corpus rather than a demo set.":
      "Chunking, Embeddings, hybride Suche und Re-Ranking — abgestimmt auf Ihren Korpus statt auf einen Demo-Datensatz.",
    "Grounded chat": "Fundierter Chat",
    "Answers that cite the passage they came from, and decline when the corpus does not contain one.":
      "Antworten, die die Passage zitieren, aus der sie stammen — und ablehnen, wenn der Korpus keine enthält.",
    "Document intelligence": "Dokumentenintelligenz",
    "Extraction, summarisation and comparison across contracts, reports, policies and forms.":
      "Extraktion, Zusammenfassung und Vergleich über Verträge, Berichte, Richtlinien und Formulare hinweg.",
    "Evaluation suite": "Evaluations-Suite",
    "A fixed test set scoring accuracy, grounding and refusal, run on every release before it ships.":
      "Ein fester Testsatz, der Genauigkeit, Fundierung und Verweigerung bewertet — ausgeführt vor jedem Release.",
    "Agents that plan a task, call the tools they need, and hand back to a person at the point where a person should be deciding.":
      "Agenten, die eine Aufgabe planen, die nötigen Werkzeuge aufrufen und dort an einen Menschen zurückgeben, wo ein Mensch entscheiden sollte.",
    "Tool contracts": "Tool-Verträge",
    "Hand-off policy": "Übergaberichtlinie",
    "Traces": "Traces",
    "Multi-agent routing": "Multi-Agenten-Routing",
    "See this in production →": "In Produktion ansehen →",
    "Planner and tool contracts": "Planner und Tool-Verträge",
    "Every tool an agent can reach is a typed contract with its own permissions and its own failure behaviour.":
      "Jedes Werkzeug, das ein Agent erreichen kann, ist ein typisierter Vertrag mit eigenen Berechtigungen und eigenem Fehlerverhalten.",
    "Human hand-off": "Übergabe an Menschen",
    "Confidence thresholds you own, and a review queue for everything that falls below them.":
      "Konfidenzschwellen, die Ihnen gehören, und eine Prüf-Warteschlange für alles, was darunter fällt.",
    "A router that picks the specialist agent, so one interface can cover a dozen different jobs.":
      "Ein Router, der den Spezialagenten auswählt, sodass eine Oberfläche ein Dutzend verschiedener Aufgaben abdeckt.",
    "Full trace": "Vollständiger Trace",
    "Every step, tool call and decision written to an audit trail you can query later.":
      "Jeder Schritt, Werkzeugaufruf und jede Entscheidung landen in einem Audit-Trail, den Sie später abfragen können.",
    "Warehouses, semantic layers and self-serve reporting, built so the same question asked twice returns the same number.":
      "Warehouses, semantische Schichten und Self-Service-Reporting — so gebaut, dass dieselbe Frage zweimal gestellt dieselbe Zahl liefert.",
    "Semantic layer": "Semantische Schicht",
    "Dashboards": "Dashboards",
    "Warehouse modelling": "Warehouse-Modellierung",
    "Ingestion, transformation and tested models on BigQuery, Snowflake or Databricks.":
      "Ingestion, Transformation und getestete Modelle auf BigQuery, Snowflake oder Databricks.",
    "Metrics defined once, in version control, so finance and operations quote the same figure.":
      "Kennzahlen einmal definiert, unter Versionskontrolle, damit Finanzen und Betrieb dieselbe Zahl nennen.",
    "What each persona is allowed to see, decided before a query runs rather than after.":
      "Was jede Rolle sehen darf, wird entschieden, bevor eine Abfrage läuft — nicht danach.",
    "Natural-language BI": "BI in natürlicher Sprache",
    "Asking in words, over the same governed layer the dashboards read from.":
      "In Worten fragen — über dieselbe geregelte Schicht, aus der auch die Dashboards lesen.",
    "Generated video, image and audio placed inside a real production pipeline, with brand rules and review steps attached to it.":
      "Generiertes Video, Bild und Audio in einer echten Produktionspipeline, mit angehängten Markenregeln und Freigabeschritten.",
    "Video": "Video",
    "Image": "Bild",
    "Review gates": "Freigabe-Gates",
    "Localisation": "Lokalisierung",
    "Asset pipelines": "Asset-Pipelines",
    "Generation, versioning and delivery into the systems your team already publishes from.":
      "Generierung, Versionierung und Auslieferung in die Systeme, aus denen Ihr Team ohnehin publiziert.",
    "Brand constraints": "Markenvorgaben",
    "Prompt and model settings held to a defined look, instead of left to each operator's taste.":
      "Prompt- und Modelleinstellungen auf einen definierten Look festgelegt, statt dem Geschmack jedes Bearbeiters überlassen.",
    "Nothing publishes without the approval step you specify, and every version stays retrievable.":
      "Nichts wird veröffentlicht ohne den von Ihnen festgelegten Freigabeschritt, und jede Version bleibt abrufbar.",
    "Voice, subtitle and copy variants produced from one source asset rather than reshot.":
      "Sprach-, Untertitel- und Textvarianten aus einem Quell-Asset erzeugt statt neu produziert.",
    "Demand, risk and anomaly models that stay in daily operation after the pilot ends — monitored, retrained and owned by your team.":
      "Bedarfs-, Risiko- und Anomaliemodelle, die nach dem Pilotprojekt im täglichen Betrieb bleiben — überwacht, nachtrainiert und von Ihrem Team verantwortet.",
    "Forecasting": "Forecasting",
    "Risk scoring": "Risiko-Scoring",
    "Anomaly detection": "Anomalieerkennung",
    "Drift monitoring": "Drift-Monitoring",
    "Retraining": "Nachtraining",
    "Demand, capacity and revenue models delivered with confidence bands, not single-point guesses.":
      "Bedarfs-, Kapazitäts- und Umsatzmodelle mit Konfidenzbändern statt Punktschätzungen.",
    "Risk and churn scoring": "Risiko- und Abwanderungs-Scoring",
    "Scores surfaced where the decision is actually made, not in a report someone has to open.":
      "Scores dort sichtbar, wo die Entscheidung tatsächlich fällt — nicht in einem Bericht, den erst jemand öffnen muss.",
    "Thresholds tuned to your tolerance for false positives, which is a business call and not ours.":
      "Schwellenwerte abgestimmt auf Ihre Toleranz für Fehlalarme — das ist eine Geschäftsentscheidung, nicht unsere.",
    "Retraining triggered by measured drift, with a rollback path to the last good model.":
      "Nachtraining ausgelöst durch gemessene Drift, mit Rückfallweg zum letzten guten Modell.",
    "Reading documents and images at operational scale, including the messy ones: smudges, skew, handwriting and scans made on a phone.":
      "Dokumente und Bilder im operativen Maßstab lesen — auch die unsauberen: Flecken, Schieflagen, Handschrift und Scans vom Telefon.",
    "Layout parsing": "Layout-Parsing",
    "Field extraction": "Feldextraktion",
    "Quality flags": "Qualitätsmarker",
    "Inspection": "Inspektion",
    "18,000 sheets a week →": "18.000 Bögen pro Woche →",
    "OCR and layout parsing": "OCR und Layout-Parsing",
    "Tables, forms and multi-column documents kept structurally intact instead of flattened to text.":
      "Tabellen, Formulare und mehrspaltige Dokumente bleiben strukturell intakt, statt zu Text plattgedrückt zu werden.",
    "Classification and extraction": "Klassifikation und Extraktion",
    "Routing by document type, then pulling only the fields the downstream system needs.":
      "Routing nach Dokumenttyp, dann werden nur die Felder gezogen, die das nachgelagerte System braucht.",
    "The pipeline marks what it is unsure about and stops, rather than guessing quietly.":
      "Die Pipeline markiert, wobei sie unsicher ist, und hält an — statt still zu raten.",
    "Inspection and counting": "Inspektion und Zählung",
    "Vision models on production lines, shelves and site footage, with the same review gates.":
      "Vision-Modelle an Fertigungslinien, Regalen und Baustellenaufnahmen — mit denselben Freigabe-Gates.",
    "Multi-cloud architecture, migration, CI/CD and MLOps — in your accounts, under your billing, with no platform to rent from us.":
      "Multi-Cloud-Architektur, Migration, CI/CD und MLOps — in Ihren Konten, unter Ihrer Abrechnung, ohne Plattform, die Sie bei uns mieten müssten.",
    "Architecture and migration": "Architektur und Migration",
    "AWS, GCP and Azure, with a landing zone and a cost model agreed before the first move.":
      "AWS, GCP und Azure, mit Landing Zone und Kostenmodell, vereinbart vor dem ersten Schritt.",
    "Build, test and deploy pipelines that a team who did not write them can still run.":
      "Build-, Test- und Deploy-Pipelines, die auch ein Team betreiben kann, das sie nicht geschrieben hat.",
    "Model registry, deployment, monitoring and rollback as one standard path, not per project.":
      "Model Registry, Deployment, Monitoring und Rollback als ein Standardweg, nicht je Projekt neu.",
    "Cost and observability": "Kosten und Observability",
    "Spend, latency and error budgets visible from the first week, to you and not only to us.":
      "Ausgaben, Latenz und Fehlerbudgets ab der ersten Woche sichtbar — für Sie, nicht nur für uns.",
    "Readiness assessment, PoC-to-production work and team training. This is the part that decides whether any of the above still holds a year after we leave.":
      "Reifegradbewertung, PoC-zu-Produktion und Team-Schulung. Dieser Teil entscheidet, ob das Übrige ein Jahr nach unserem Weggang noch trägt.",
    "Workflow audit": "Workflow-Audit",
    "Readiness score": "Reifegrad-Score",
    "Enablement": "Enablement",
    "Governance": "Governance",
    "One process mapped end to end in two weeks, ending in a readiness score you can act on either way.":
      "Ein Prozess in zwei Wochen von Anfang bis Ende kartiert, am Ende ein Reifegrad-Score, auf den Sie so oder so reagieren können.",
    "PoC to production": "PoC zu Produktion",
    "Taking a prototype that works through evaluation, security review and deployment.":
      "Einen funktionierenden Prototyp durch Evaluation, Sicherheitsprüfung und Deployment führen.",
    "Team enablement": "Team-Enablement",
    "Your engineers and analysts trained on the system they are going to inherit.":
      "Ihre Entwickler und Analysten geschult an dem System, das sie übernehmen werden.",
    "Policies for data access, model use and human oversight, written down and reviewable.":
      "Richtlinien für Datenzugriff, Modellnutzung und menschliche Aufsicht — schriftlich und überprüfbar.",
    "Which two or three apply to you?": "Welche zwei oder drei treffen auf Sie zu?",
    "Send one workflow. We will tell you which of these pillars it needs and which it does not, before anyone talks about scope.":
      "Schicken Sie einen Workflow. Wir sagen Ihnen, welche dieser Säulen er braucht und welche nicht — bevor jemand über den Umfang spricht.",

    /* ================= case-studies.html ================= */
    "Three systems, in the detail that matters.":
      "Drei Systeme, in dem Detail, auf das es ankommt.",
    "Client names are withheld; sectors, figures and architecture are not. Each of these replaced a workflow that used to need people to carry it from one tool to the next.":
      "Kundennamen nennen wir nicht; Branchen, Zahlen und Architektur schon. Jedes dieser Systeme ersetzte einen Workflow, den früher Menschen von einem Werkzeug zum nächsten tragen mussten.",
    "UX research operations": "UX-Research-Operations",
    "EdTech exam analytics": "EdTech-Prüfungsanalyse",
    "Sales performance analytics": "Vertriebs-Performance-Analyse",
    "01 · UX research operations · Global technology enterprise":
      "01 · UX-Research-Operations · Globales Technologieunternehmen",
    "Every study began the same way: a coordinator checked eligibility, built a list, sent invites, chased confirmations and then chased reminders. Five manual steps, repeated per study, with no single record of who had been contacted about what.":
      "Jede Studie begann gleich: Eine Koordinatorin prüfte die Eignung, baute eine Liste, verschickte Einladungen, hakte Bestätigungen nach und danach Erinnerungen. Fünf manuelle Schritte, je Studie wiederholt, ohne einen einzigen Nachweis darüber, wer wozu kontaktiert worden war.",
    "The problem": "Das Problem",
    "Recruitment was the bottleneck on every study, and the audit question — who did we contact, when, with what consent — could only be answered by reading inboxes.":
      "Die Rekrutierung war der Engpass jeder Studie, und die Audit-Frage — wen haben wir wann mit welcher Einwilligung kontaktiert — ließ sich nur durch Lesen von Postfächern beantworten.",
    "What we built": "Was wir gebaut haben",
    "One agent behind a chat interface. It reads the screener criteria, queries the participant pool, drafts and sends the invites, tracks confirmations, and schedules reminders on its own clock.":
      "Ein Agent hinter einer Chat-Oberfläche. Er liest die Screening-Kriterien, fragt den Teilnehmerpool ab, entwirft und versendet die Einladungen, verfolgt Bestätigungen und plant Erinnerungen nach eigenem Takt.",
    "The outcome": "Das Ergebnis",
    "Over 3,200 invites a quarter with no coordinator in the loop, and every send written to an audit trail that answers the consent question in one query.":
      "Über 3.200 Einladungen pro Quartal ohne Koordination dazwischen, und jeder Versand in einem Audit-Trail, der die Einwilligungsfrage mit einer Abfrage beantwortet.",
    "Manual steps per study": "Manuelle Schritte pro Studie",
    "Sends logged to the audit trail": "Im Audit-Trail protokollierte Versände",
    "Interface for the whole flow": "Eine Oberfläche für den ganzen Ablauf",
    "Agentic orchestration": "Agentische Orchestrierung",
    "Audit trail": "Audit-Trail",
    "Consent policy": "Einwilligungsrichtlinie",
    "Scheduling": "Terminplanung",
    "02 · EdTech exam analytics · Coaching institute network, India":
      "02 · EdTech-Prüfungsanalyse · Netzwerk von Nachhilfeinstituten, Indien",
    "OMR results left the scanner as CSV exports, went into spreadsheets, were discussed in WhatsApp groups and printed for faculty review. By the time anyone could act on a result, the next exam cycle had started.":
      "OMR-Ergebnisse verließen den Scanner als CSV-Exporte, wanderten in Tabellen, wurden in WhatsApp-Gruppen besprochen und für die Lehrkräfte ausgedruckt. Bis jemand auf ein Ergebnis reagieren konnte, hatte der nächste Prüfungszyklus begonnen.",
    "Scoring was fast; everything after it was not. Three teams re-entered the same numbers, and student data moved through channels no one could put an access policy around.":
      "Das Bewerten ging schnell; alles danach nicht. Drei Teams tippten dieselben Zahlen erneut ein, und Schülerdaten liefen durch Kanäle, um die niemand eine Zugriffsrichtlinie legen konnte.",
    "A planner agent over the scanner drop: it reads the sheets, scores them, flags anomalies such as smudges and double marks, ranks by centre, then writes a different report for parents, faculty and directors.":
      "Ein Planner-Agent über dem Scanner-Ordner: Er liest die Bögen, bewertet sie, markiert Anomalien wie Flecken und Doppelmarkierungen, sortiert nach Zentrum und schreibt dann je einen eigenen Bericht für Eltern, Lehrkräfte und Leitung.",
    "Over 18,000 sheets a week, six minutes from scanner drop to reports sent, and 94% of steps completing with no human hand-off. Row-level policy decides who sees what.":
      "Über 18.000 Bögen pro Woche, sechs Minuten vom Scanner-Ordner bis zum Berichtsversand, und 94 % der Schritte laufen ohne menschliche Übergabe durch. Eine Row-Level-Richtlinie entscheidet, wer was sieht.",
    "Evaluation run · release candidate": "Evaluationslauf · Release Candidate",
    "Below 95% confidence on a sheet, the agent stops and asks a person. That threshold is a policy the institute owns, not a constant we chose.":
      "Unter 95 % Konfidenz bei einem Bogen hält der Agent an und fragt einen Menschen. Diese Schwelle ist eine Richtlinie des Instituts, keine von uns gewählte Konstante.",
    "Document AI": "Dokumenten-KI",
    "Planner agent": "Planner-Agent",
    "Report generation": "Berichtserstellung",
    "03 · Sales performance analytics · Global technology enterprise":
      "03 · Vertriebs-Performance-Analyse · Globales Technologieunternehmen",
    "\"Why did the West region miss target last quarter?\" was a question with an answer, but reaching it meant crossing four dashboards and exporting two of them into a spreadsheet first.":
      "„Warum hat die Region West das Ziel im letzten Quartal verfehlt?“ war eine Frage mit einer Antwort — nur führte der Weg dorthin über vier Dashboards, von denen zwei erst in eine Tabelle exportiert werden mussten.",
    "Decision prep, not decisions, filled the calendar. And every self-serve attempt ran into the same wall: not everyone is allowed to see every row.":
      "Entscheidungsvorbereitung, nicht Entscheidungen, füllte den Kalender. Und jeder Self-Service-Versuch lief gegen dieselbe Wand: Nicht jeder darf jede Zeile sehen.",
    "Six specialised agents behind one chat interface, over BigQuery. A router picks the right one, and row-level security decides what each persona is allowed to see before a query runs.":
      "Sechs spezialisierte Agenten hinter einer Chat-Oberfläche, über BigQuery. Ein Router wählt den passenden aus, und Row-Level-Security entscheidet vor jeder Abfrage, was jede Rolle sehen darf.",
    "70% faster preparation for operational decisions, and one interface that a regional manager and a director can both use without seeing each other's numbers.":
      "70 % schnellere Vorbereitung operativer Entscheidungen, und eine Oberfläche, die Regionalleitung und Direktion beide nutzen können, ohne die Zahlen der anderen zu sehen.",
    "Your workflow, in this much detail.": "Ihr Workflow, in genau dieser Tiefe.",
    "The audit that starts every one of these takes two weeks and ends in a readiness score you can act on either way.":
      "Das Audit, mit dem jedes dieser Projekte beginnt, dauert zwei Wochen und endet mit einem Reifegrad-Score, auf den Sie so oder so reagieren können.",
    "See all capabilities": "Alle Leistungen ansehen",

    /* ================= about.html ================= */
    "Saarathi means the one who steers.": "Saarathi bedeutet: der, der lenkt.",
    "The chariot is yours. We take the reins for the part of the journey where AI has to stop being a demonstration and start carrying real work — then hand them back, with the system running in your own cloud and your own team able to keep it running.":
      "Der Wagen gehört Ihnen. Wir nehmen die Zügel für den Teil der Fahrt, in dem KI aufhören muss, eine Vorführung zu sein, und anfangen muss, echte Arbeit zu tragen — und geben sie dann zurück, mit dem System laufend in Ihrer eigenen Cloud und Ihrem eigenen Team in der Lage, es am Laufen zu halten.",
    "What we are": "Was wir sind",
    "A delivery team, not an advisory one.": "Ein Lieferteam, kein Beratungshaus.",
    "Most AI work stalls in the gap between a convincing prototype and something an operations team can depend on at nine on a Monday morning. That gap is where we work. We take one workflow, score whether it is ready, design the architecture around it, build the narrowest proof that can settle the question on real data, then harden it until it can be trusted without supervision.":
      "Die meiste KI-Arbeit bleibt in der Lücke zwischen einem überzeugenden Prototyp und etwas stecken, auf das sich ein Betriebsteam Montagmorgen um neun verlassen kann. In dieser Lücke arbeiten wir. Wir nehmen einen Workflow, bewerten seine Reife, entwerfen die Architektur darum herum, bauen den schmalsten Nachweis, der die Frage an echten Daten klären kann, und härten ihn dann, bis man ihm ohne Aufsicht vertrauen kann.",
    "One team owns all four layers — data, model, application, cloud — because the failures we were called in to fix almost always lived in the seams between vendors. And because the system runs in your accounts from the first deployment, there is no moment at the end where ownership has to be negotiated.":
      "Ein Team verantwortet alle vier Schichten — Daten, Modell, Anwendung, Cloud — weil die Fehler, zu deren Behebung man uns rief, fast immer in den Nähten zwischen Dienstleistern saßen. Und weil das System vom ersten Deployment an in Ihren Konten läuft, gibt es am Ende keinen Moment, in dem Eigentum verhandelt werden müsste.",
    "Four commitments we hold to on every engagement":
      "Vier Zusagen, an die wir uns in jedem Projekt halten",
    "We say when not to": "Wir sagen auch, wann nicht",
    "The readiness score can come back low. When it does, the recommendation is to wait or to fix the data first — before anyone has spent a build budget.":
      "Der Reifegrad-Score kann niedrig ausfallen. Dann lautet die Empfehlung, zu warten oder zuerst die Daten in Ordnung zu bringen — bevor jemand ein Baubudget ausgegeben hat.",
    "Evaluated, not demonstrated": "Bewertet, nicht vorgeführt",
    "Every agent ships with a test suite, a pass threshold and a documented point at which it must stop and ask a person.":
      "Jeder Agent wird mit einer Testsuite ausgeliefert, einer Bestehensschwelle und einem dokumentierten Punkt, an dem er anhalten und einen Menschen fragen muss.",
    "Your cloud, your repository": "Ihre Cloud, Ihr Repository",
    "Deployment goes into your accounts and the pipelines stay in your repository. Support after handover is a choice, not a dependency.":
      "Das Deployment geht in Ihre Konten, und die Pipelines bleiben in Ihrem Repository. Support nach der Übergabe ist eine Wahl, keine Abhängigkeit.",
    "Security from the first commit": "Sicherheit ab dem ersten Commit",
    "Access control is written at the same time as the feature it protects, not retrofitted before launch.":
      "Die Zugriffskontrolle entsteht zeitgleich mit der Funktion, die sie schützt — sie wird nicht vor dem Launch nachgerüstet.",
    "Who you work with": "Mit wem Sie arbeiten",
    "A small senior team, on your workflow directly.":
      "Ein kleines Senior-Team, direkt an Ihrem Workflow.",
    "There is no layer between the people you meet in the audit and the people who write the code. That is the deliberate shape of the practice: agentic orchestration, evaluation and cloud delivery are core skills here rather than a specialism we subcontract.":
      "Zwischen den Menschen, die Sie im Audit treffen, und denen, die den Code schreiben, liegt keine Schicht. Das ist die bewusste Form dieser Praxis: Agentische Orchestrierung, Evaluation und Cloud-Delivery sind hier Kernkompetenzen und keine Spezialisierung, die wir weitervergeben.",
    "Layers owned by one team": "Schichten in einer Hand",
    "Capability pillars": "Leistungssäulen",
    "Clouds delivered on": "Clouds, auf denen wir liefern",
    "2 wk": "2 Wo.",
    "Audit to scorecard": "Vom Audit zur Scorecard",
    "Where we build": "Wo wir bauen",
    "In your cloud accounts, not ours": "In Ihren Cloud-Konten, nicht in unseren",
    "Tell us the workflow.": "Nennen Sie uns den Workflow.",
    "Start with the one that costs your team the most hours. We will tell you honestly whether AI is the right answer for it.":
      "Beginnen Sie mit dem, der Ihr Team die meisten Stunden kostet. Wir sagen Ihnen ehrlich, ob KI die richtige Antwort darauf ist.",

    /* ================= contact.html ================= */
    "Start with one workflow.": "Beginnen Sie mit einem Workflow.",
    "Tell us the process that costs your team the most hours. You will get an honest read on whether AI is the right answer for it, and what proving that would take.":
      "Nennen Sie uns den Prozess, der Ihr Team die meisten Stunden kostet. Sie bekommen eine ehrliche Einschätzung, ob KI die richtige Antwort darauf ist und was der Nachweis dafür bräuchte.",
    "Four fields. The more concrete the description, the more useful the first reply will be.":
      "Vier Felder. Je konkreter die Beschreibung, desto nützlicher die erste Antwort.",
    "Your name": "Ihr Name",
    "Organisation": "Organisation",
    "Work email": "Geschäftliche E-Mail",
    "What you are looking for": "Was Sie suchen",
    "Build a system": "Ein System bauen",
    "The workflow": "Der Workflow",
    "Compose the email": "E-Mail verfassen",
    "Opens your mail client with this filled in — nothing is sent from the page.":
      "Öffnet Ihr E-Mail-Programm mit diesen Angaben — von der Seite wird nichts versendet.",
    "Ready to send": "Bereit zum Senden",
    "Your mail client should have opened.": "Ihr E-Mail-Programm sollte sich geöffnet haben.",
    "If it did not, the same message is one click away — or write to us directly and paste it in.":
      "Falls nicht, ist dieselbe Nachricht einen Klick entfernt — oder schreiben Sie uns direkt und fügen Sie sie ein.",
    "Open it again": "Erneut öffnen",
    "Edit the details": "Angaben bearbeiten",
    "Direct": "Direkt",
    "Email": "E-Mail",
    "Phone": "Telefon",
    "Based in": "Sitz",
    "India · delivering into your cloud accounts":
      "Indien · Lieferung in Ihre Cloud-Konten",
    "What happens next": "Wie es weitergeht",
    "A reply within two working days, from the person who would run the audit.":
      "Eine Antwort binnen zwei Werktagen, von der Person, die das Audit durchführen würde.",
    "A 30-minute call on the workflow itself — no deck.":
      "Ein 30-minütiges Gespräch über den Workflow selbst — ohne Foliensatz.",
    "If it looks viable, a two-week audit scoped in writing before it starts.":
      "Wenn es tragfähig aussieht, ein zweiwöchiges Audit, schriftlich abgegrenzt, bevor es beginnt.",
    "A readiness scorecard at the end of it, whichever way it points.":
      "Am Ende eine Reifegrad-Scorecard, in welche Richtung sie auch zeigt.",
    "Company or institute": "Unternehmen oder Institut",
    "Who does it, how often, which tools it crosses, and what makes it slow.":
      "Wer macht es, wie oft, welche Werkzeuge es durchläuft und was es langsam macht."
  },

  /* ================================ DUTCH ============================== */
  nl: {
    /* ---- navigation, banner, mega menu ---- */
    "New": "Nieuw",
    "Agentic workflow audits — we map one process end to end in two weeks.":
      "Agentic workflow-audits — we brengen één proces in twee weken volledig in kaart.",
    "Ask for one": "Vraag er een aan",
    "Platform": "Platform",
    "Services": "Diensten",
    "Case studies": "Praktijkcases",
    "About": "Over ons",
    "Estimate": "Calculatie",
    "Get in touch": "Neem contact op",
    "Start here": "Begin hier",
    "A two-week audit of one workflow, ending in a readiness score.":
      "Een audit van twee weken op één workflow, met een gereedheidsscore als resultaat.",
    "Including the honest answer when AI is not the right tool for it yet.":
      "Inclusief het eerlijke antwoord wanneer AI daar nog niet het juiste middel voor is.",
    "Ask for an audit →": "Vraag een audit aan →",
    "Ask for an audit": "Vraag een audit aan",

    /* ---- the eight capability pillars ---- */
    "Generative AI & LLM Solutions": "Generatieve AI- & LLM-oplossingen",
    "Retrieval, chat and document intelligence on your own content":
      "Retrieval, chat en documentintelligentie op uw eigen content",
    "Agentic AI Systems": "Agentic AI-systemen",
    "Agents that plan, call tools and hand off to people":
      "Agents die plannen, tools aanroepen en overdragen aan mensen",
    "Data Analytics & BI": "Data-analyse & BI",
    "Data Analytics & BI Dashboards": "Data-analyse & BI-dashboards",
    "Warehouses, semantic layers and self-serve reporting":
      "Warehouses, semantische lagen en self-service rapportage",
    "AI Media Solutions": "AI-mediaoplossingen",
    "AI media solutions": "AI-mediaoplossingen",
    "Generated video, image and audio inside real pipelines":
      "Gegenereerde video, beeld en audio in echte pipelines",
    "Predictive ML & Forecasting": "Predictive ML & forecasting",
    "Predictive ML": "Predictive ML",
    "Demand, risk and anomaly models in daily operation":
      "Vraag-, risico- en anomaliemodellen in dagelijks gebruik",
    "Computer Vision & Document AI": "Computer vision & document-AI",
    "Reading documents and images at operational scale":
      "Documenten en beelden lezen op operationele schaal",
    "Cloud & Platform Engineering": "Cloud & platform engineering",
    "Multi-cloud architecture, migration, CI/CD and MLOps":
      "Multi-cloud architectuur, migratie, CI/CD en MLOps",
    "AI Consulting & Enablement": "AI-advies & enablement",
    "Consulting & enablement": "Advies & enablement",
    "Readiness, PoC-to-production and team training":
      "Gereedheid, PoC-naar-productie en teamtraining",

    /* ---- hero ---- */
    "Enterprise AI · Generative · Agentic · Analytics":
      "Enterprise AI · Generatief · Agentic · Analytics",
    "Ship AI that runs": "AI die het werk draait,",
    "the work, not demos.": "geen demo's.",
    "Generative, agentic, media and analytics systems built for production — from the data layer underneath to the interface your people actually use. We build it, harden it, ship it into your cloud, and hand it over working.":
      "Generatieve, agentic, media- en analyticssystemen gebouwd voor productie — van de datalaag eronder tot de interface die uw mensen echt gebruiken. Wij bouwen het, harden het, zetten het in uw cloud en dragen het werkend over.",
    "See how we work →": "Zo werken wij →",

    /* ---- proof bar ---- */
    "Exam sheets scored per week by one agentic workflow":
      "Examenbladen per week beoordeeld door één agentic workflow",
    "Research invites sent per quarter without a coordinator":
      "Onderzoeksuitnodigingen per kwartaal verstuurd zonder coördinator",
    "Faster preparation for operational decisions":
      "Snellere voorbereiding van operationele beslissingen",
    "Layers owned by one team: data, model, app, cloud":
      "Lagen in één hand: data, model, applicatie, cloud",

    /* ---- the system we build ---- */
    "The system we build": "Het systeem dat wij bouwen",
    "An agent that holds the whole workflow, not one step of it.":
      "Een agent die de hele workflow draagt, niet één stap ervan.",
    "One instruction goes in. The planner decomposes it, calls the tools it is allowed to call, writes to every stakeholder and logs each action to an audit trail. When confidence drops below the threshold it stops and asks a person — by design, not by accident.":
      "Er gaat één instructie in. De planner ontleedt die, roept de tools aan die hij mag aanroepen, schrijft naar elke belanghebbende en logt elke actie in een audittrail. Zakt het vertrouwen onder de drempel, dan stopt hij en vraagt hij een mens — met opzet zo gebouwd, niet bij toeval.",
    "The console on the right is the shape of the thing we hand over: readable to an operator, evaluated on cases, running in your cloud account.":
      "De console rechts toont de vorm van wat we overdragen: leesbaar voor een operator, geëvalueerd op testgevallen, draaiend in uw eigen cloudaccount.",
    "Explore agentic systems →": "Bekijk agentic systemen →",
    "Agent console · exam analytics workflow": "Agentconsole · examenanalyse-workflow",
    "live": "live",
    "Instruction": "Instructie",
    "Read 412 OMR sheets from the scanner drop": "Lees 412 OMR-bladen uit de scannermap",
    "queued": "in wachtrij",
    "Score, flag anomalies, rank by centre":
      "Beoordelen, afwijkingen markeren, rangschikken per centrum",
    "Write parent, faculty and director reports":
      "Rapporten schrijven voor ouders, docenten en directie",
    "Log every send to the audit trail": "Elke verzending loggen in de audittrail",
    /* ---- console step badges (set as whole textContent) ---- */
    "412 read": "412 gelezen",
    "scored": "beoordeeld",
    "3 reports": "3 rapporten",
    "logged": "gelogd",
    "done": "klaar",
    "Sheets processed · 12 weeks": "Verwerkte bladen · 12 weken",
    "6 min": "6 min",
    "Readiness scorecard · anonymised": "Gereedheids-scorecard · geanonimiseerd",
    "Open menu": "Menu openen",
    "Close menu": "Menu sluiten",
    "Steps with no human hand-off": "Stappen zonder menselijke overdracht",
    "Scanner drop to reports sent": "Van scannermap tot verzonden rapporten",

    /* ---- case study slider ---- */
    "AI that works in action": "AI die daadwerkelijk werkt",
    "Workflows that used to need people to carry them.":
      "Workflows die vroeger door mensen gedragen moesten worden.",
    "01 · UX research operations": "01 · UX-onderzoeksoperaties",
    "A five-touchpoint invite process, run from a chat box":
      "Een uitnodigingsproces met vijf contactmomenten, aangestuurd vanuit een chatvenster",
    "Eligibility checks, list building, invites, confirmations and reminders were five manual steps per study. One agent now runs all five and logs every send to an audit trail.":
      "Geschiktheidscontrole, lijstopbouw, uitnodigingen, bevestigingen en herinneringen waren vijf handmatige stappen per studie. Eén agent doet nu alle vijf en logt elke verzending in een audittrail.",
    "Invites per quarter": "Uitnodigingen per kwartaal",
    "Global technology enterprise": "Wereldwijde technologieonderneming",
    "Read the case →": "Lees de case →",
    "02 · EdTech exam analytics": "02 · EdTech-examenanalyse",
    "Five disconnected tools, three teams, one pipeline":
      "Vijf losstaande tools, drie teams, één pipeline",
    "OMR results crossed CSV exports, spreadsheets, WhatsApp groups and printouts before anyone could act. A planner agent now scores, evaluates and writes to each stakeholder.":
      "OMR-resultaten liepen via CSV-exports, spreadsheets, WhatsApp-groepen en uitdraaien voordat iemand kon handelen. Een planneragent beoordeelt, evalueert en schrijft nu naar elke belanghebbende.",
    "Sheets per week": "Bladen per week",
    "Coaching institute network, India": "Netwerk van bijlesinstituten, India",
    "03 · Sales performance analytics": "03 · Sales performance-analyse",
    "Forty-five minutes of dashboard work, asked as a question":
      "Vijfenveertig minuten dashboardwerk, gesteld als één vraag",
    "Six agents behind one chat interface answer performance questions from BigQuery, with row-level security deciding what each persona is allowed to see.":
      "Zes agents achter één chatinterface beantwoorden performancevragen uit BigQuery, waarbij row-level security bepaalt wat elke rol mag zien.",
    "Faster decision prep": "Snellere besluitvoorbereiding",
    "04 · Where a project starts": "04 · Waar een project begint",
    "A two-week audit, and the honest answer at the end of it":
      "Een audit van twee weken, en aan het eind het eerlijke antwoord",
    "Interviews, data access and a readiness score per dimension — data availability, process clarity, risk, team readiness, value at stake. Sometimes the recommendation is to wait.":
      "Interviews, datatoegang en een gereedheidsscore per dimensie — databeschikbaarheid, procesduidelijkheid, risico, teamgereedheid, waarde die op het spel staat. Soms luidt het advies: wachten.",
    "2 weeks": "2 weken",
    "Interviews to scorecard": "Van interviews tot scorecard",
    "One workflow, end to end": "Eén workflow, van begin tot eind",
    "Previous story": "Vorige case",
    "Next story": "Volgende case",
    "Story 1": "Case 1",
    "Story 2": "Case 2",
    "Story 3": "Case 3",
    "Story 4": "Case 4",

    /* ---- how we work ---- */
    "How we work": "Hoe wij werken",
    "Four stages. Every one of them has an artefact you can hold.":
      "Vier fasen. Elke fase levert iets op dat u vast kunt houden.",
    "Click a stage to see what comes out of it. Nothing here is a slide — these are the working documents of a delivery.":
      "Klik op een fase om te zien wat die oplevert. Niets hiervan is een slide — dit zijn de werkdocumenten van een oplevering.",
    "01  Discovery": "01  Discovery",
    "02  Design & PoC": "02  Ontwerp & PoC",
    "03  Build & harden": "03  Bouwen & harden",
    "04  Deploy & enable": "04  Uitrollen & overdragen",
    "We score the workflow before we quote it":
      "We scoren de workflow voordat we offreren",
    "Two weeks of interviews and data access, ending in a readiness score per dimension and a written recommendation — including the honest answer when AI is not the right tool for it yet.":
      "Twee weken interviews en datatoegang, met als resultaat een gereedheidsscore per dimensie en een schriftelijk advies — inclusief het eerlijke antwoord wanneer AI daar nog niet het juiste middel voor is.",
    "You get · Readiness scorecard, use-case shortlist, success criteria":
      "U krijgt · Gereedheids-scorecard, shortlist van use-cases, succescriteria",
    "Architecture first, then the narrowest proof of it":
      "Eerst de architectuur, dan het smalst mogelijke bewijs ervan",
    "We draw the whole path — sources, retrieval, the planner, the tools it may call, the interface — then build only the slice that can prove it on your real data.":
      "We tekenen het hele pad — bronnen, retrieval, de planner, de tools die hij mag aanroepen, de interface — en bouwen dan alleen het deel dat het op uw echte data kan bewijzen.",
    "You get · Architecture, tool contracts, a PoC on live data":
      "U krijgt · Architectuur, toolcontracten, een PoC op live data",
    "Evaluated on cases, not on vibes": "Beoordeeld op testgevallen, niet op gevoel",
    "Every agent ships with a test suite, a pass threshold and guardrails that decide when it must stop and ask a person. Access control is written at the same time as the feature.":
      "Elke agent wordt geleverd met een testsuite, een slagingsdrempel en guardrails die bepalen wanneer hij moet stoppen en een mens moet vragen. Toegangsbeheer wordt tegelijk met de functie geschreven.",
    "You get · Eval suite, guardrail policy, CI/CD, access matrix":
      "U krijgt · Eval-suite, guardrailbeleid, CI/CD, toegangsmatrix",
    "It runs in your cloud, owned by your team":
      "Het draait in uw cloud, in beheer bij uw team",
    "Deployment into your accounts, dashboards your operators read without us, runbooks for the failure modes, and training for the people who will keep it running.":
      "Deployment in uw accounts, dashboards die uw operators zonder ons lezen, runbooks voor de storingsscenario's en training voor de mensen die het draaiend houden.",
    "You get · Rollout, monitoring, runbooks, team training":
      "U krijgt · Uitrol, monitoring, runbooks, teamtraining",

    /* ---- scorecard / architecture artefacts ---- */
    "Dimension": "Dimensie",
    "Finding": "Bevinding",
    "Score": "Score",
    "Data availability": "Databeschikbaarheid",
    "Scanner exports complete, 14 months of history":
      "Scannerexports compleet, 14 maanden historie",
    "Process clarity": "Procesduidelijkheid",
    "Five manual steps, two undocumented": "Vijf handmatige stappen, twee ongedocumenteerd",
    "Risk & access": "Risico & toegang",
    "Student data — row-level policy required":
      "Leerlinggegevens — row-level beleid vereist",
    "Team readiness": "Teamgereedheid",
    "One owner identified, no ML staff":
      "Eén eigenaar aangewezen, geen ML-personeel",
    "Value at stake": "Waarde die op het spel staat",
    "~38 staff hours per week": "~38 manuren per week",
    "Recommendation: build the scoring and reporting agent first; hold the parent-facing chat until the access policy is signed off.":
      "Advies: bouw eerst de beoordelings- en rapportageagent; stel de chat richting ouders uit tot het toegangsbeleid is goedgekeurd.",
    "Sources": "Bronnen",
    "Scanner drop": "Scannermap",
    "Retrieval": "Retrieval",
    "Chunking": "Chunking",
    "Vector index": "Vectorindex",
    "Row-level policy": "Row-level beleid",
    "Planner": "Planner",
    "Task decomposition": "Taakontleding",
    "Retry & escalation": "Herhaling & escalatie",
    "Tools": "Tools",
    "Interface": "Interface",
    "Operator console": "Operatorconsole",
    "Looker dashboard": "Looker-dashboard",
    "The PoC covers one centre and one exam cycle. If it holds, the same contracts scale to all of them.":
      "De PoC beslaat één centrum en één examencyclus. Houdt die stand, dan schalen dezelfde contracten naar alle andere.",
    "Test suite": "Testsuite",
    "Cases": "Gevallen",
    "Pass": "Geslaagd",
    "Scoring accuracy vs. human marker": "Beoordelingsnauwkeurigheid vs. menselijke corrector",
    "Anomaly flags (smudges, double marks)": "Afwijkingsmarkeringen (vlekken, dubbele markeringen)",
    "Report tone & factual grounding": "Rapporttoon & feitelijke onderbouwing",
    "Refuses out-of-policy data requests":
      "Weigert dataverzoeken buiten het beleid",
    "Stops and asks below 95%": "Stopt en vraagt na onder 95%",
    "Row-level security": "Row-level security",
    "Prompt-injection tests": "Prompt-injectietests",
    "Full audit trail": "Volledige audittrail",
    "Terraform apply · your GCP project": "Terraform apply · uw GCP-project",
    "Complete": "Voltooid",
    "Pipelines in your repo · ArgoCD sync": "Pipelines in uw repo · ArgoCD-sync",
    "Monitoring & cost alerts to your channel":
      "Monitoring- & kostenmeldingen naar uw kanaal",
    "Runbooks for six failure modes": "Runbooks voor zes storingsscenario's",
    "Handed over": "Overgedragen",
    "Two training sessions · 9 operators": "Twee trainingssessies · 9 operators",
    "Done": "Klaar",
    "Support after handover is a choice, not a dependency. The system belongs to you.":
      "Support na de overdracht is een keuze, geen afhankelijkheid. Het systeem is van u.",

    /* ---- pillars overview, foundations ---- */
    "What we do": "Wat wij doen",
    "Eight capability pillars": "Acht dienstenpijlers",
    "Read all eight in detail →": "Lees alle acht in detail →",
    "Retrieval, chat and document intelligence on your own content.":
      "Retrieval, chat en documentintelligentie op uw eigen content.",
    "Our differentiator": "Ons onderscheid",
    "Agents that plan, call tools and hand off to people.":
      "Agents die plannen, tools aanroepen en overdragen aan mensen.",
    "Warehouses, semantic layers and self-serve reporting.":
      "Warehouses, semantische lagen en self-service rapportage.",
    "Generated video, image and audio inside real pipelines.":
      "Gegenereerde video, beeld en audio in echte pipelines.",
    "Demand, risk and anomaly models in daily operation.":
      "Vraag-, risico- en anomaliemodellen in dagelijks gebruik.",
    "Reading documents and images at operational scale.":
      "Documenten en beelden lezen op operationele schaal.",
    "Multi-cloud architecture, migration, CI/CD and MLOps.":
      "Multi-cloud architectuur, migratie, CI/CD en MLOps.",
    "Readiness, PoC-to-production and team training.":
      "Gereedheid, PoC-naar-productie en teamtraining.",
    "Foundations": "Fundament",
    "Built on the clouds and frameworks you already run.":
      "Gebouwd op de clouds en frameworks die u al draait.",
    "Nothing here asks you to move platform. We architect, migrate and deliver inside your accounts — GCP, Azure or AWS — and leave the pipelines in your repository.":
      "Niets hiervan vraagt u van platform te wisselen. Wij ontwerpen, migreren en leveren binnen uw accounts — GCP, Azure of AWS — en laten de pipelines in uw repository achter.",
    "Cloud & platform engineering →": "Cloud & platform engineering →",

    /* ---- estimate calculator ---- */
    "What is one manual workflow costing you a year?":
      "Wat kost één handmatige workflow u per jaar?",
    "Hours a week spent on it, per person": "Uren per week eraan besteed, per persoon",
    "People doing it": "Aantal betrokken mensen",
    "Blended cost per hour (₹)": "Gemiddelde kosten per uur (₹)",
    "Share a well-scoped agent can absorb":
      "Aandeel dat een goed afgebakende agent kan overnemen",
    "Hours returned per year": "Teruggewonnen uren per jaar",
    "Cost of those hours": "Kosten van die uren",
    "Equivalent full-time roles": "Equivalent aan voltijdsbanen",
    "Weeks to a working PoC": "Weken tot een werkende PoC",
    "A rough figure from your own numbers, not a quote. Send us the workflow and we will put a real one against it.":
      "Een ruwe indicatie op basis van uw eigen cijfers, geen offerte. Stuur ons de workflow, dan zetten we er een echte tegenover.",
    "Send us the workflow": "Stuur ons de workflow",

    /* ---- why saarathi ---- */
    "Why Saarathi": "Waarom Saarathi",
    "Four reasons teams keep us past the first project":
      "Vier redenen waarom teams na het eerste project met ons doorgaan",
    "Agentic-first engineering": "Agentic-first engineering",
    "Orchestration, tool use and evaluation are core practice here, not a feature bolted on late.":
      "Orkestratie, toolgebruik en evaluatie zijn hier kernpraktijk, geen functie die er laat aan is geplakt.",
    "Full-stack ownership": "Eigenaarschap over de hele stack",
    "One team from the data layer to the interface, so nothing falls in the gap between vendors.":
      "Eén team van de datalaag tot de interface, zodat er niets tussen leveranciers in valt.",
    "Multi-cloud fluent": "Multi-cloud vaardig",
    "GCP, Azure and AWS architecture, migration and delivery — in your cloud accounts, not ours.":
      "Architectuur, migratie en oplevering voor GCP, Azure en AWS — in uw cloudaccounts, niet in de onze.",
    "Production discipline": "Productiediscipline",
    "Security, access control and CI/CD from the first commit through to handover.":
      "Beveiliging, toegangsbeheer en CI/CD vanaf de eerste commit tot aan de overdracht.",

    /* ---- closing band + footer ---- */
    "Let's build it.": "Laten we het bouwen.",
    "Tell us the workflow that costs your team the most hours. We will tell you honestly whether AI is the right answer for it, and what proving that would take.":
      "Noem ons de workflow die uw team de meeste uren kost. Wij zeggen u eerlijk of AI daar het juiste antwoord op is, en wat het bewijzen daarvan zou vergen.",
    "Start a conversation": "Begin een gesprek",
    "Read the case studies": "Lees de praktijkcases",
    "Enterprise AI, steered end to end. Generative, agentic, media and analytics systems built for production.":
      "Enterprise AI, van begin tot eind gestuurd. Generatieve, agentic, media- en analyticssystemen gebouwd voor productie.",
    "Capabilities": "Diensten",
    "Generative AI & LLM": "Generatieve AI & LLM",
    "Agentic AI systems": "Agentic AI-systemen",
    "Analytics & BI": "Analytics & BI",
    "Vision & document AI": "Vision & document-AI",
    "Cloud & platform": "Cloud & platform",
    "Company": "Bedrijf",
    "Workflow estimate": "Workflow-calculatie",
    "All services": "Alle diensten",
    "Contact": "Contact",
    "P Bharath Kumar · Founder": "P Bharath Kumar · Oprichter",
    "© 2026 Saarathi AI Solutions": "© 2026 Saarathi AI Solutions",
    "India · working in your cloud accounts": "India · werkend in uw cloudaccounts",

    /* ---- scene descriptions (screen-reader labels) ---- */
    "Saarathi AI ecosystem": "Saarathi AI-ecosysteem",
    "Agentic lattice": "Agentic raster",
    "A five-step research invite chain — eligibility, list, invites, confirmation, audit trail — run from one prompt.":
      "Een uitnodigingsketen voor onderzoek in vijf stappen — geschiktheid, lijst, uitnodigingen, bevestiging, audittrail — aangestuurd vanuit één prompt.",
    "Five disconnected tools converging into one pipeline, then fanning out to students, teachers and directors.":
      "Vijf losstaande tools die samenkomen in één pipeline en zich vervolgens vertakken naar leerlingen, docenten en directie.",
    "One question fanning out to six agents, through a row-level-secured warehouse, returning a single answer.":
      "Eén vraag die zich vertakt naar zes agents, door een row-level beveiligd warehouse loopt en één antwoord teruggeeft.",
    "A five-dimension readiness scorecard being filled in over a two-week audit.":
      "Een gereedheids-scorecard met vijf dimensies die tijdens een audit van twee weken wordt ingevuld.",
    "A workflow passing from build to run, still turning after handover.":
      "Een workflow die overgaat van bouwen naar draaien en na de overdracht blijft doordraaien.",
    "One source asset passing a review gate and coming out as voice, subtitle and copy variants.":
      "Eén bronbestand dat een reviewpoort passeert en eruit komt als stem-, ondertitel- en tekstvariant.",
    "A course held through the turn: the work moving along a path, reins arcing out from the core.":
      "Een koers die door de bocht wordt vastgehouden: het werk beweegt langs een pad, de teugels spannen vanuit de kern.",
    "A gold aperture around the monogram P B K.":
      "Een gouden diafragma rond het monogram P B K.",

    /* ---- scene labels drawn inside the visuals ---- */
    "Eligibility": "Geschiktheid",
    "List": "Lijst",
    "Invites": "Uitnodigingen",
    "Confirm": "Bevestigen",
    "Audit": "Audit",
    "Audit trail": "Audittrail",
    "Run research invites": "Onderzoeksuitnodigingen uitvoeren",
    "One pipeline": "Eén pipeline",
    "Students": "Leerlingen",
    "Teachers": "Docenten",
    "Directors": "Directie",
    "Why did West miss target?": "Waarom haalde West het doel niet?",
    "Six agents": "Zes agents",
    "Answer": "Antwoord",
    "Two-week audit": "Audit van twee weken",
    "Data": "Data",
    "Process": "Proces",
    "Risk": "Risico",
    "Team": "Team",
    "Value": "Waarde",
    "Scorecard": "Scorecard",
    "We build it": "Wij bouwen het",
    "You run it": "U draait het",
    "Handover": "Overdracht",
    "One source": "Eén bron",
    "Review gate": "Reviewpoort",
    "Voice": "Stem",
    "Subtitle": "Ondertitel",
    "Copy": "Tekst",
    "Saarathi": "Saarathi",
    "Production": "Productie",
    "Founder": "Oprichter",
    "Language": "Taal",

    /* ---- typed demo prompts (home page) ---- */
    "Score this week’s OMR sheets and notify every centre.":
      "Beoordeel de OMR-bladen van deze week en breng elk centrum op de hoogte.",
    "Invite 400 eligible participants and confirm the sessions.":
      "Nodig 400 geschikte deelnemers uit en bevestig de sessies.",
    "Why did the West region miss target last quarter?":
      "Waarom haalde de regio West vorig kwartaal het doel niet?",

    /* ================= services.html ================= */
    "Eight capability pillars, in detail.": "Acht dienstenpijlers, in detail.",
    "Most engagements use two or three of these together. Each pillar below lists what is actually delivered, so you can tell the difference between a capability we run in production and one we would be learning on your budget.":
      "De meeste opdrachten gebruiken er twee of drie samen. Elke pijler hieronder benoemt wat er daadwerkelijk wordt geleverd, zodat u het verschil ziet tussen een dienst die wij in productie draaien en een die wij op uw budget zouden leren.",
    "01 · Capability": "01 · Dienst",
    "02 · Capability": "02 · Dienst",
    "03 · Capability": "03 · Dienst",
    "04 · Capability": "04 · Dienst",
    "05 · Capability": "05 · Dienst",
    "06 · Capability": "06 · Dienst",
    "07 · Capability": "07 · Dienst",
    "08 · Capability": "08 · Dienst",
    "Retrieval, chat and document intelligence built on your own content, with grounding and access rules settled before anything reaches a user.":
      "Retrieval, chat en documentintelligentie op uw eigen content, met grounding en toegangsregels die geregeld zijn voordat er iets bij een gebruiker komt.",
    "Hybrid search": "Hybride zoeken",
    "Re-ranking": "Re-ranking",
    "Grounding": "Grounding",
    "Eval suite": "Eval-suite",
    "Retrieval architecture": "Retrieval-architectuur",
    "Chunking, embeddings, hybrid search and re-ranking tuned against your corpus rather than a demo set.":
      "Chunking, embeddings, hybride zoeken en re-ranking afgestemd op uw corpus in plaats van op een demoset.",
    "Grounded chat": "Onderbouwde chat",
    "Answers that cite the passage they came from, and decline when the corpus does not contain one.":
      "Antwoorden die de passage citeren waar ze vandaan komen, en weigeren wanneer het corpus die niet bevat.",
    "Document intelligence": "Documentintelligentie",
    "Extraction, summarisation and comparison across contracts, reports, policies and forms.":
      "Extractie, samenvatting en vergelijking over contracten, rapporten, beleidsstukken en formulieren heen.",
    "Evaluation suite": "Evaluatiesuite",
    "A fixed test set scoring accuracy, grounding and refusal, run on every release before it ships.":
      "Een vaste testset die nauwkeurigheid, onderbouwing en weigering scoort, uitgevoerd vóór elke release.",
    "Agents that plan a task, call the tools they need, and hand back to a person at the point where a person should be deciding.":
      "Agents die een taak plannen, de tools aanroepen die ze nodig hebben en teruggeven aan een mens op het punt waar een mens hoort te beslissen.",
    "Tool contracts": "Toolcontracten",
    "Hand-off policy": "Overdrachtsbeleid",
    "Traces": "Traces",
    "Multi-agent routing": "Multi-agent routing",
    "See this in production →": "Bekijk dit in productie →",
    "Planner and tool contracts": "Planner en toolcontracten",
    "Every tool an agent can reach is a typed contract with its own permissions and its own failure behaviour.":
      "Elke tool die een agent kan bereiken is een getypeerd contract met eigen rechten en eigen faalgedrag.",
    "Human hand-off": "Overdracht aan mensen",
    "Confidence thresholds you own, and a review queue for everything that falls below them.":
      "Vertrouwensdrempels die van u zijn, en een reviewwachtrij voor alles wat daaronder valt.",
    "A router that picks the specialist agent, so one interface can cover a dozen different jobs.":
      "Een router die de specialistische agent kiest, zodat één interface een tiental verschillende taken dekt.",
    "Full trace": "Volledige trace",
    "Every step, tool call and decision written to an audit trail you can query later.":
      "Elke stap, toolaanroep en beslissing wordt weggeschreven naar een audittrail die u later kunt bevragen.",
    "Warehouses, semantic layers and self-serve reporting, built so the same question asked twice returns the same number.":
      "Warehouses, semantische lagen en self-service rapportage, zo gebouwd dat dezelfde vraag twee keer gesteld hetzelfde getal oplevert.",
    "Semantic layer": "Semantische laag",
    "Dashboards": "Dashboards",
    "Warehouse modelling": "Warehouse-modellering",
    "Ingestion, transformation and tested models on BigQuery, Snowflake or Databricks.":
      "Ingestie, transformatie en geteste modellen op BigQuery, Snowflake of Databricks.",
    "Metrics defined once, in version control, so finance and operations quote the same figure.":
      "Metrics één keer gedefinieerd, onder versiebeheer, zodat finance en operations hetzelfde cijfer noemen.",
    "What each persona is allowed to see, decided before a query runs rather than after.":
      "Wat elke rol mag zien, wordt bepaald voordat een query draait in plaats van erna.",
    "Natural-language BI": "BI in natuurlijke taal",
    "Asking in words, over the same governed layer the dashboards read from.":
      "In woorden vragen, over dezelfde beheerde laag waar de dashboards uit lezen.",
    "Generated video, image and audio placed inside a real production pipeline, with brand rules and review steps attached to it.":
      "Gegenereerde video, beeld en audio geplaatst in een echte productiepipeline, met merkregels en reviewstappen eraan gekoppeld.",
    "Video": "Video",
    "Image": "Beeld",
    "Review gates": "Reviewpoorten",
    "Localisation": "Lokalisatie",
    "Asset pipelines": "Asset-pipelines",
    "Generation, versioning and delivery into the systems your team already publishes from.":
      "Generatie, versiebeheer en levering in de systemen waaruit uw team al publiceert.",
    "Brand constraints": "Merkkaders",
    "Prompt and model settings held to a defined look, instead of left to each operator's taste.":
      "Prompt- en modelinstellingen vastgehouden aan een gedefinieerde look, in plaats van overgelaten aan de smaak van elke gebruiker.",
    "Nothing publishes without the approval step you specify, and every version stays retrievable.":
      "Er wordt niets gepubliceerd zonder de goedkeuringsstap die u bepaalt, en elke versie blijft opvraagbaar.",
    "Voice, subtitle and copy variants produced from one source asset rather than reshot.":
      "Stem-, ondertitel- en tekstvarianten geproduceerd uit één bronbestand in plaats van opnieuw opgenomen.",
    "Demand, risk and anomaly models that stay in daily operation after the pilot ends — monitored, retrained and owned by your team.":
      "Vraag-, risico- en anomaliemodellen die na de pilot in dagelijks gebruik blijven — bewaakt, hertraind en in beheer bij uw team.",
    "Forecasting": "Forecasting",
    "Risk scoring": "Risicoscoring",
    "Anomaly detection": "Anomaliedetectie",
    "Drift monitoring": "Driftmonitoring",
    "Retraining": "Hertraining",
    "Demand, capacity and revenue models delivered with confidence bands, not single-point guesses.":
      "Vraag-, capaciteits- en omzetmodellen geleverd met betrouwbaarheidsmarges, niet als één enkele schatting.",
    "Risk and churn scoring": "Risico- en verloopscoring",
    "Scores surfaced where the decision is actually made, not in a report someone has to open.":
      "Scores zichtbaar waar de beslissing daadwerkelijk valt, niet in een rapport dat iemand moet openen.",
    "Thresholds tuned to your tolerance for false positives, which is a business call and not ours.":
      "Drempels afgestemd op uw tolerantie voor valse positieven — dat is een bedrijfskeuze en niet de onze.",
    "Retraining triggered by measured drift, with a rollback path to the last good model.":
      "Hertraining getriggerd door gemeten drift, met een terugweg naar het laatste goede model.",
    "Reading documents and images at operational scale, including the messy ones: smudges, skew, handwriting and scans made on a phone.":
      "Documenten en beelden lezen op operationele schaal, ook de rommelige: vlekken, scheefstand, handschrift en scans gemaakt met een telefoon.",
    "Layout parsing": "Layout parsing",
    "Field extraction": "Veldextractie",
    "Quality flags": "Kwaliteitsmarkeringen",
    "Inspection": "Inspectie",
    "18,000 sheets a week →": "18.000 bladen per week →",
    "OCR and layout parsing": "OCR en layout parsing",
    "Tables, forms and multi-column documents kept structurally intact instead of flattened to text.":
      "Tabellen, formulieren en meerkolomsdocumenten blijven structureel intact in plaats van platgeslagen tot tekst.",
    "Classification and extraction": "Classificatie en extractie",
    "Routing by document type, then pulling only the fields the downstream system needs.":
      "Routering op documenttype, waarna alleen de velden worden opgehaald die het vervolgsysteem nodig heeft.",
    "The pipeline marks what it is unsure about and stops, rather than guessing quietly.":
      "De pipeline markeert waar hij onzeker over is en stopt, in plaats van stilletjes te gokken.",
    "Inspection and counting": "Inspectie en telling",
    "Vision models on production lines, shelves and site footage, with the same review gates.":
      "Vision-modellen op productielijnen, schappen en terreinbeelden, met dezelfde reviewpoorten.",
    "Multi-cloud architecture, migration, CI/CD and MLOps — in your accounts, under your billing, with no platform to rent from us.":
      "Multi-cloud architectuur, migratie, CI/CD en MLOps — in uw accounts, op uw facturatie, zonder platform dat u van ons moet huren.",
    "Architecture and migration": "Architectuur en migratie",
    "AWS, GCP and Azure, with a landing zone and a cost model agreed before the first move.":
      "AWS, GCP en Azure, met een landing zone en een kostenmodel die vóór de eerste stap zijn afgesproken.",
    "Build, test and deploy pipelines that a team who did not write them can still run.":
      "Build-, test- en deploypipelines die ook draaibaar zijn voor een team dat ze niet geschreven heeft.",
    "Model registry, deployment, monitoring and rollback as one standard path, not per project.":
      "Modelregistratie, deployment, monitoring en rollback als één standaardpad, niet per project opnieuw.",
    "Cost and observability": "Kosten en observability",
    "Spend, latency and error budgets visible from the first week, to you and not only to us.":
      "Uitgaven, latency en foutbudgetten zichtbaar vanaf de eerste week — voor u, niet alleen voor ons.",
    "Readiness assessment, PoC-to-production work and team training. This is the part that decides whether any of the above still holds a year after we leave.":
      "Gereedheidsbeoordeling, PoC-naar-productie en teamtraining. Dit deel bepaalt of het bovenstaande een jaar na ons vertrek nog standhoudt.",
    "Workflow audit": "Workflow-audit",
    "Readiness score": "Gereedheidsscore",
    "Enablement": "Enablement",
    "Governance": "Governance",
    "One process mapped end to end in two weeks, ending in a readiness score you can act on either way.":
      "Eén proces in twee weken volledig in kaart gebracht, met als resultaat een gereedheidsscore waar u hoe dan ook op kunt handelen.",
    "PoC to production": "PoC naar productie",
    "Taking a prototype that works through evaluation, security review and deployment.":
      "Een werkend prototype door evaluatie, beveiligingsreview en deployment loodsen.",
    "Team enablement": "Teamenablement",
    "Your engineers and analysts trained on the system they are going to inherit.":
      "Uw engineers en analisten getraind op het systeem dat zij gaan overnemen.",
    "Policies for data access, model use and human oversight, written down and reviewable.":
      "Beleid voor datatoegang, modelgebruik en menselijk toezicht, vastgelegd en toetsbaar.",
    "Which two or three apply to you?": "Welke twee of drie zijn op u van toepassing?",
    "Send one workflow. We will tell you which of these pillars it needs and which it does not, before anyone talks about scope.":
      "Stuur één workflow. Wij vertellen u welke van deze pijlers hij nodig heeft en welke niet, voordat iemand over scope begint.",

    /* ================= case-studies.html ================= */
    "Three systems, in the detail that matters.":
      "Drie systemen, in het detail dat ertoe doet.",
    "Client names are withheld; sectors, figures and architecture are not. Each of these replaced a workflow that used to need people to carry it from one tool to the next.":
      "Klantnamen noemen we niet; sectoren, cijfers en architectuur wel. Elk van deze systemen verving een workflow die mensen vroeger van de ene tool naar de volgende moesten dragen.",
    "UX research operations": "UX-onderzoeksoperaties",
    "EdTech exam analytics": "EdTech-examenanalyse",
    "Sales performance analytics": "Sales performance-analyse",
    "01 · UX research operations · Global technology enterprise":
      "01 · UX-onderzoeksoperaties · Wereldwijde technologieonderneming",
    "Every study began the same way: a coordinator checked eligibility, built a list, sent invites, chased confirmations and then chased reminders. Five manual steps, repeated per study, with no single record of who had been contacted about what.":
      "Elke studie begon hetzelfde: een coördinator controleerde de geschiktheid, bouwde een lijst, verstuurde uitnodigingen, joeg bevestigingen na en daarna herinneringen. Vijf handmatige stappen, per studie herhaald, zonder één vastlegging van wie waarover benaderd was.",
    "The problem": "Het probleem",
    "Recruitment was the bottleneck on every study, and the audit question — who did we contact, when, with what consent — could only be answered by reading inboxes.":
      "Werving was bij elke studie het knelpunt, en de auditvraag — wie hebben we wanneer en met welke toestemming benaderd — was alleen te beantwoorden door postvakken door te lezen.",
    "What we built": "Wat we hebben gebouwd",
    "One agent behind a chat interface. It reads the screener criteria, queries the participant pool, drafts and sends the invites, tracks confirmations, and schedules reminders on its own clock.":
      "Eén agent achter een chatinterface. Hij leest de screeningcriteria, bevraagt de deelnemerspool, stelt de uitnodigingen op en verstuurt ze, volgt bevestigingen en plant herinneringen op zijn eigen klok.",
    "The outcome": "Het resultaat",
    "Over 3,200 invites a quarter with no coordinator in the loop, and every send written to an audit trail that answers the consent question in one query.":
      "Ruim 3.200 uitnodigingen per kwartaal zonder coördinator ertussen, en elke verzending vastgelegd in een audittrail die de toestemmingsvraag met één query beantwoordt.",
    "Manual steps per study": "Handmatige stappen per studie",
    "Sends logged to the audit trail": "In de audittrail gelogde verzendingen",
    "Interface for the whole flow": "Eén interface voor de hele flow",
    "Agentic orchestration": "Agentic orkestratie",
    "Audit trail": "Audittrail",
    "Consent policy": "Toestemmingsbeleid",
    "Scheduling": "Planning",
    "02 · EdTech exam analytics · Coaching institute network, India":
      "02 · EdTech-examenanalyse · Netwerk van bijlesinstituten, India",
    "OMR results left the scanner as CSV exports, went into spreadsheets, were discussed in WhatsApp groups and printed for faculty review. By the time anyone could act on a result, the next exam cycle had started.":
      "OMR-resultaten verlieten de scanner als CSV-exports, gingen in spreadsheets, werden besproken in WhatsApp-groepen en uitgeprint voor de docenten. Tegen de tijd dat iemand op een resultaat kon handelen, was de volgende examencyclus begonnen.",
    "Scoring was fast; everything after it was not. Three teams re-entered the same numbers, and student data moved through channels no one could put an access policy around.":
      "Het beoordelen ging snel; alles erna niet. Drie teams voerden dezelfde cijfers opnieuw in, en leerlinggegevens liepen door kanalen waar niemand een toegangsbeleid omheen kon leggen.",
    "A planner agent over the scanner drop: it reads the sheets, scores them, flags anomalies such as smudges and double marks, ranks by centre, then writes a different report for parents, faculty and directors.":
      "Een planneragent boven de scannermap: hij leest de bladen, beoordeelt ze, markeert afwijkingen zoals vlekken en dubbele markeringen, rangschikt per centrum en schrijft daarna een apart rapport voor ouders, docenten en directie.",
    "Over 18,000 sheets a week, six minutes from scanner drop to reports sent, and 94% of steps completing with no human hand-off. Row-level policy decides who sees what.":
      "Ruim 18.000 bladen per week, zes minuten van scannermap tot verzonden rapporten, en 94% van de stappen wordt afgerond zonder menselijke overdracht. Row-level beleid bepaalt wie wat ziet.",
    "Evaluation run · release candidate": "Evaluatierun · release candidate",
    "Below 95% confidence on a sheet, the agent stops and asks a person. That threshold is a policy the institute owns, not a constant we chose.":
      "Onder 95% zekerheid op een blad stopt de agent en vraagt hij een mens. Die drempel is beleid van het instituut, geen constante die wij hebben gekozen.",
    "Document AI": "Document-AI",
    "Planner agent": "Planneragent",
    "Report generation": "Rapportgeneratie",
    "03 · Sales performance analytics · Global technology enterprise":
      "03 · Sales performance-analyse · Wereldwijde technologieonderneming",
    "\"Why did the West region miss target last quarter?\" was a question with an answer, but reaching it meant crossing four dashboards and exporting two of them into a spreadsheet first.":
      "“Waarom haalde de regio West vorig kwartaal het doel niet?” was een vraag met een antwoord, maar om er te komen moest je vier dashboards door en er eerst twee van naar een spreadsheet exporteren.",
    "Decision prep, not decisions, filled the calendar. And every self-serve attempt ran into the same wall: not everyone is allowed to see every row.":
      "Besluitvoorbereiding, niet besluiten, vulde de agenda. En elke self-servicepoging liep tegen dezelfde muur: niet iedereen mag elke rij zien.",
    "Six specialised agents behind one chat interface, over BigQuery. A router picks the right one, and row-level security decides what each persona is allowed to see before a query runs.":
      "Zes gespecialiseerde agents achter één chatinterface, bovenop BigQuery. Een router kiest de juiste, en row-level security bepaalt vóór elke query wat elke rol mag zien.",
    "70% faster preparation for operational decisions, and one interface that a regional manager and a director can both use without seeing each other's numbers.":
      "70% snellere voorbereiding van operationele beslissingen, en één interface die een regiomanager en een directeur allebei kunnen gebruiken zonder elkaars cijfers te zien.",
    "Your workflow, in this much detail.": "Uw workflow, in precies dit detail.",
    "The audit that starts every one of these takes two weeks and ends in a readiness score you can act on either way.":
      "De audit waarmee elk van deze trajecten begint duurt twee weken en eindigt in een gereedheidsscore waar u hoe dan ook op kunt handelen.",
    "See all capabilities": "Bekijk alle diensten",

    /* ================= about.html ================= */
    "Saarathi means the one who steers.": "Saarathi betekent: degene die stuurt.",
    "The chariot is yours. We take the reins for the part of the journey where AI has to stop being a demonstration and start carrying real work — then hand them back, with the system running in your own cloud and your own team able to keep it running.":
      "De wagen is van u. Wij nemen de teugels voor het deel van de reis waarin AI moet ophouden een demonstratie te zijn en echt werk moet gaan dragen — en geven ze daarna terug, met het systeem draaiend in uw eigen cloud en uw eigen team in staat het draaiend te houden.",
    "What we are": "Wat wij zijn",
    "A delivery team, not an advisory one.": "Een uitvoerend team, geen adviesbureau.",
    "Most AI work stalls in the gap between a convincing prototype and something an operations team can depend on at nine on a Monday morning. That gap is where we work. We take one workflow, score whether it is ready, design the architecture around it, build the narrowest proof that can settle the question on real data, then harden it until it can be trusted without supervision.":
      "Het meeste AI-werk blijft steken in het gat tussen een overtuigend prototype en iets waar een operationeel team op maandagochtend om negen uur op kan bouwen. In dat gat werken wij. We nemen één workflow, scoren of die er klaar voor is, ontwerpen de architectuur eromheen, bouwen het smalste bewijs dat de vraag op echte data kan beslechten, en harden het dan tot het zonder toezicht te vertrouwen is.",
    "One team owns all four layers — data, model, application, cloud — because the failures we were called in to fix almost always lived in the seams between vendors. And because the system runs in your accounts from the first deployment, there is no moment at the end where ownership has to be negotiated.":
      "Eén team beheert alle vier de lagen — data, model, applicatie, cloud — omdat de storingen waarvoor wij werden gebeld vrijwel altijd in de naden tussen leveranciers zaten. En omdat het systeem vanaf de eerste deployment in uw accounts draait, is er aan het eind geen moment waarop over eigenaarschap onderhandeld moet worden.",
    "Four commitments we hold to on every engagement":
      "Vier toezeggingen waar wij ons in elke opdracht aan houden",
    "We say when not to": "Wij zeggen ook wanneer niet",
    "The readiness score can come back low. When it does, the recommendation is to wait or to fix the data first — before anyone has spent a build budget.":
      "De gereedheidsscore kan laag uitvallen. Dan luidt het advies om te wachten of eerst de data op orde te brengen — voordat iemand een bouwbudget heeft uitgegeven.",
    "Evaluated, not demonstrated": "Beoordeeld, niet gedemonstreerd",
    "Every agent ships with a test suite, a pass threshold and a documented point at which it must stop and ask a person.":
      "Elke agent wordt geleverd met een testsuite, een slagingsdrempel en een gedocumenteerd punt waarop hij moet stoppen en een mens moet vragen.",
    "Your cloud, your repository": "Uw cloud, uw repository",
    "Deployment goes into your accounts and the pipelines stay in your repository. Support after handover is a choice, not a dependency.":
      "De deployment gaat in uw accounts en de pipelines blijven in uw repository. Support na de overdracht is een keuze, geen afhankelijkheid.",
    "Security from the first commit": "Beveiliging vanaf de eerste commit",
    "Access control is written at the same time as the feature it protects, not retrofitted before launch.":
      "Toegangsbeheer wordt tegelijk geschreven met de functie die het beschermt, niet er vlak voor de lancering ingebouwd.",
    "Who you work with": "Met wie u werkt",
    "A small senior team, on your workflow directly.":
      "Een klein senior team, direct op uw workflow.",
    "There is no layer between the people you meet in the audit and the people who write the code. That is the deliberate shape of the practice: agentic orchestration, evaluation and cloud delivery are core skills here rather than a specialism we subcontract.":
      "Er zit geen laag tussen de mensen die u in de audit ontmoet en de mensen die de code schrijven. Dat is de bewuste vorm van deze praktijk: agentic orkestratie, evaluatie en cloudlevering zijn hier kernvaardigheden en geen specialisme dat we uitbesteden.",
    "Layers owned by one team": "Lagen in één hand",
    "Capability pillars": "Dienstenpijlers",
    "Clouds delivered on": "Clouds waarop we leveren",
    "2 wk": "2 wk",
    "Audit to scorecard": "Van audit tot scorecard",
    "Where we build": "Waar wij bouwen",
    "In your cloud accounts, not ours": "In uw cloudaccounts, niet in de onze",
    "Tell us the workflow.": "Vertel ons de workflow.",
    "Start with the one that costs your team the most hours. We will tell you honestly whether AI is the right answer for it.":
      "Begin met die uw team de meeste uren kost. Wij zeggen u eerlijk of AI daar het juiste antwoord op is.",

    /* ================= contact.html ================= */
    "Start with one workflow.": "Begin met één workflow.",
    "Tell us the process that costs your team the most hours. You will get an honest read on whether AI is the right answer for it, and what proving that would take.":
      "Vertel ons het proces dat uw team de meeste uren kost. U krijgt een eerlijke inschatting of AI daar het juiste antwoord op is, en wat het bewijzen daarvan zou vergen.",
    "Four fields. The more concrete the description, the more useful the first reply will be.":
      "Vier velden. Hoe concreter de beschrijving, hoe bruikbaarder het eerste antwoord.",
    "Your name": "Uw naam",
    "Organisation": "Organisatie",
    "Work email": "Zakelijk e-mailadres",
    "What you are looking for": "Waar u naar op zoek bent",
    "Build a system": "Een systeem bouwen",
    "The workflow": "De workflow",
    "Compose the email": "Stel de e-mail op",
    "Opens your mail client with this filled in — nothing is sent from the page.":
      "Opent uw e-mailprogramma met dit ingevuld — er wordt niets vanaf de pagina verstuurd.",
    "Ready to send": "Klaar om te versturen",
    "Your mail client should have opened.": "Uw e-mailprogramma zou nu geopend moeten zijn.",
    "If it did not, the same message is one click away — or write to us directly and paste it in.":
      "Zo niet, dan is hetzelfde bericht één klik verwijderd — of schrijf ons rechtstreeks en plak het erin.",
    "Open it again": "Opnieuw openen",
    "Edit the details": "Gegevens aanpassen",
    "Direct": "Direct",
    "Email": "E-mail",
    "Phone": "Telefoon",
    "Based in": "Gevestigd in",
    "India · delivering into your cloud accounts":
      "India · levering in uw cloudaccounts",
    "What happens next": "Hoe het verdergaat",
    "A reply within two working days, from the person who would run the audit.":
      "Een antwoord binnen twee werkdagen, van de persoon die de audit zou uitvoeren.",
    "A 30-minute call on the workflow itself — no deck.":
      "Een gesprek van 30 minuten over de workflow zelf — geen presentatie.",
    "If it looks viable, a two-week audit scoped in writing before it starts.":
      "Als het haalbaar lijkt, een audit van twee weken die schriftelijk is afgebakend voordat hij begint.",
    "A readiness scorecard at the end of it, whichever way it points.":
      "Aan het eind een gereedheids-scorecard, welke kant die ook op wijst.",
    "Company or institute": "Bedrijf of instituut",
    "Who does it, how often, which tools it crosses, and what makes it slow.":
      "Wie het doet, hoe vaak, welke tools het doorkruist en wat het traag maakt."
  }
};
