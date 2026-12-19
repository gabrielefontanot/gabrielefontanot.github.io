// All the site's content lives here, in English and Italian.
// To change a text, edit it in both languages. Links left empty are not shown.

export type Lang = 'en' | 'it';

export const site = {
  url: 'https://gabrielefontanot.github.io',
  name: 'Gabriele Fontanot',
  // Photo in public/ shown next to the name. Empty = no photo.
  photo: '/foto.jpg',
  // Image shown when the link is shared (LinkedIn, WhatsApp, ...).
  ogImage: '/og.png',
  // Google Search Console: paste here the code of the "HTML tag" method
  // (only the content="..." value). Empty = no tag.
  googleVerification: '',
  links: {
    email: 'fontanotgabriele@gmail.com',
    github: 'https://github.com/gabrielefontanot',
    linkedin: 'https://www.linkedin.com/in/gabriele-fontanot-289a3b24b',
    scholar: '',
    orcid: 'https://orcid.org/0009-0003-1387-7901',
    // Path of a CV PDF in public/ (e.g. '/cv.pdf'). Empty = no download button.
    cv: '/cv-gabriele-fontanot.pdf',
  },
};

type T = Record<Lang, string>;

export const ui = {
  title: { en: 'M.Sc. in Computer Science', it: 'Dottore Magistrale in Informatica' } as T,
  description: {
    en: 'Personal page of Gabriele Fontanot: data analysis, AI, large language models and knowledge graphs.',
    it: 'Pagina personale di Gabriele Fontanot: analisi dei dati, IA, large language model e knowledge graph.',
  } as T,
  nav: {
    research: { en: 'Research', it: 'Ricerca' } as T,
    publications: { en: 'Publications', it: 'Pubblicazioni' } as T,
    projects: { en: 'Projects', it: 'Progetti' } as T,
    cv: { en: 'CV', it: 'CV' } as T,
  },
  about: {
    en: 'I obtained an M.Sc. in Computer Science from the University of Udine, with a final grade of 110/110 cum laude. In my thesis I built an LLM-based pipeline that extracts information from scientific papers and turns it into knowledge graphs. I am interested in data analysis and applied artificial intelligence.',
    it: "Ho ottenuto una Laurea Magistrale in Informatica presso l'Università di Udine, con la votazione di 110 e lode. Nella tesi ho sviluppato una pipeline basata su LLM che estrae informazioni dagli articoli scientifici e le trasforma in knowledge graph. Mi interessano l'analisi dei dati e l'intelligenza artificiale applicata.",
  } as T,
  interests: {
    en: ['LLMs & agentic pipelines', 'Generative AI', 'Knowledge graphs & ontologies', 'Data analysis', 'Machine learning'],
    it: ['LLM e pipeline agentiche', 'IA generativa', 'Knowledge graph e ontologie', 'Analisi dei dati', 'Machine learning'],
  },
  headings: {
    news: { en: 'News', it: 'Novità' } as T,
    research: { en: 'Research', it: 'Ricerca' } as T,
    publications: { en: 'Publications', it: 'Pubblicazioni' } as T,
    projects: { en: 'Projects', it: 'Progetti' } as T,
    experience: { en: 'Experience', it: 'Esperienze' } as T,
    education: { en: 'Education', it: 'Istruzione' } as T,
    skills: { en: 'Skills', it: 'Competenze' } as T,
    beyond: { en: 'In my free time', it: 'Nel tempo libero' } as T,
  },
  with: { en: 'with', it: 'con' } as T,
  thesis: { en: 'Thesis', it: 'Tesi' } as T,
  downloadCv: { en: 'Download CV (PDF)', it: 'Scarica il CV (PDF)' } as T,
  status: {
    published: { en: 'Published', it: 'Pubblicato' } as T,
    presented: { en: 'Presented', it: 'Presentato' } as T,
    review: { en: 'Under review', it: 'In revisione' } as T,
  },
  switchLang: { en: 'Italiano', it: 'English' } as T,
  footer: { en: 'Built with Astro, hosted on GitHub Pages.', it: 'Fatto con Astro, ospitato su GitHub Pages.' } as T,
};

export const news: { date: string; text: T }[] = [
  {
    date: '2026-12',
    text: {
      en: 'I obtained an M.Sc. in Computer Science from the University of Udine, with a final grade of 110/110 cum laude.',
      it: "Ho ottenuto una Laurea Magistrale in Informatica presso l'Università di Udine, con la votazione di 110 e lode.",
    },
  },
  {
    date: '2026-10',
    text: {
      en: 'A paper I co-authored on LLM-supported conversational microlearning was presented at MIS4TEL 2026 in Naples.',
      it: "Un articolo di cui sono coautore, sul microlearning conversazionale supportato da LLM, è stato presentato a MIS4TEL 2026, a Napoli.",
    },
  },
];

export const research: { title: T; text: T; tags: string[]; links: { label: string; href: string }[] }[] = [
  {
    title: {
      en: 'From literature to knowledge graphs',
      it: 'Dalla letteratura ai knowledge graph',
    },
    text: {
      en: 'My M.Sc. thesis: an agentic pipeline built on LangGraph that reads scientific PDFs and extracts questionnaires, constructs, response scales and polarity for HEAT-KG, a knowledge graph of human evaluation and assessment tools. Every extracted item is anchored to its source page, reviewed by a human in a web interface, and then converted to RDF. I compared the agentic pipeline with a sequential pipeline and a single-call baseline on the manually curated HEAT-KG gold standard.',
      it: "La mia tesi magistrale: una pipeline agentica basata su LangGraph che legge PDF scientifici ed estrae questionari, costrutti, scale di risposta e polarità per HEAT-KG, un knowledge graph di strumenti di valutazione umana. Ogni elemento estratto è ancorato alla pagina di origine, revisionato da una persona in un'interfaccia web e poi convertito in RDF. Ho confrontato la pipeline agentica con una pipeline sequenziale e una baseline a chiamata singola sul gold standard di HEAT-KG, curato a mano.",
    },
    tags: ['LLM', 'LangGraph', 'Knowledge Graph', 'RDF', 'OCR'],
    links: [{ label: 'HEAT-KG', href: 'https://github.com/cefriel/heat-kg' }],
  },
  {
    title: { en: 'Data donation', it: 'Data donation' },
    text: {
      en: 'In my B.Sc. thesis I studied how well known data donation is in Italy, that is, donating your own data to research, and how it works. The work continued with a study on how volunteers and crowdworkers see it.',
      it: 'Nella tesi triennale ho studiato quanto è conosciuta la data donation in Italia, cioè la donazione dei propri dati alla ricerca, e come funziona. Il lavoro è continuato con uno studio su come la vedono volontari e crowdworker.',
    },
    tags: ['Survey', 'Data analysis', 'R'],
    links: [],
  },
];

export const publications: {
  status: 'published' | 'presented' | 'review';
  authors: string;
  title: string;
  venue: string;
  links: { label: string; href: string }[];
}[] = [
  {
    status: 'presented',
    authors: 'A. Azzini, I. Celino, A. Pamio, G. Fontanot',
    title: 'Instructor assessment of LLM-supported design of conversational microlearning',
    venue: 'MIS4TEL 2026, Naples, Italy',
    links: [],
  },
  {
    status: 'review',
    authors: 'G. Fontanot, E. Maddalena, A. Bressan, I. Celino',
    title: 'From Literature to Knowledge Graphs: Extracting and Tracing Questionnaires with an Agentic LLM Pipeline',
    venue: 'EACL 2027 Student Research Workshop',
    links: [],
  },
  {
    status: 'review',
    authors: 'E. Maddalena, G. Fontanot, G. Simeoni, M. E. Zuliani, A. Checco',
    title: 'Beyond Awareness: How Volunteers and Crowdworkers Perceive Data Donation',
    venue: 'Human Behavior and Emerging Technologies (Wiley)',
    links: [],
  },
];

export const projects: { title: T; text: T; tags: string[]; href: string; with?: { name: string; href: string } }[] = [
  {
    title: { en: 'Redundant constraints on GPU', it: 'Vincoli ridondanti su GPU' },
    text: {
      en: 'Finding redundant constraints in systems of linear inequalities with CUDA, using parallel reductions and tiling, benchmarked against serial C and OpenMP.',
      it: 'Rilevamento in CUDA dei vincoli ridondanti in sistemi di disuguaglianze lineari, con riduzioni parallele e tiling, confrontato con C seriale e OpenMP.',
    },
    tags: ['CUDA', 'C', 'GPU', 'OpenMP'],
    href: 'https://github.com/g4ix/cuda-redundancy-elimination',
    with: { name: 'g4ix', href: 'https://github.com/g4ix' },
  },
  {
    title: { en: 'Generative AI in computer science teaching', it: "IA generativa nella didattica dell'informatica" },
    text: {
      en: 'A report on the GenAI-Ped framework and a proposed 3-hour lab, "The Code Judge", where students constrain the AI and stress-test its code. The proposal has not been tried in class yet. Report in Italian.',
      it: 'Relazione sul framework GenAI-Ped e proposta di un laboratorio di 3 ore, «Il Giudice del Codice», in cui gli studenti vincolano l\'IA e ne mettono alla prova il codice. La proposta non è ancora stata provata in classe.',
    },
    tags: ['Generative AI', 'Education', 'UDL'],
    href: '/ia-generativa-didattica-informatica.pdf',
  },
  {
    title: { en: 'Generative AI card game', it: 'Gioco di carte con IA generativa' },
    text: {
      en: 'A complete card game, with story, rulebook, three factions and all the artwork, designed with generative AI. The repository also includes the prompts used.',
      it: 'Un gioco di carte completo, con trama, regolamento, tre fazioni e tutta la grafica, progettato con l\'IA generativa. Nel repository ci sono anche i prompt usati.',
    },
    tags: ['Generative AI', 'Prompt engineering'],
    href: 'https://github.com/gabrielefontanot/GenerativeAICardGame',
  },
  {
    title: { en: 'Exploring data with the R package DataVisualizations', it: 'Esplorare i dati con il pacchetto R DataVisualizations' },
    text: {
      en: 'A report that tries the plots of the DataVisualizations package on the Gapminder dataset: MD-plots, density scatter plots, distances, maps and k-means clustering, with a small MacQueen vs Lloyd benchmark. Report in Italian.',
      it: 'Una relazione che prova i grafici del pacchetto DataVisualizations sul dataset Gapminder: MD-plot, scatter con densità, distanze, mappe e clustering k-means, con un piccolo confronto tra MacQueen e Lloyd.',
    },
    tags: ['R', 'Data visualization', 'Clustering'],
    href: '/pacchetto-r-datavisualizations.pdf',
  },
  {
    title: { en: 'US political blogs, 2004', it: 'Blog politici USA, 2004' },
    text: {
      en: 'Network analysis of the links between US political blogs during the 2004 election, with report and slides in R Markdown.',
      it: 'Analisi di rete dei collegamenti tra blog politici statunitensi durante le elezioni del 2004, con relazione e slide in R Markdown.',
    },
    tags: ['R', 'Network analysis'],
    href: 'https://github.com/gabrielefontanot/PoliticalUSABlogsNetworkAnalysis',
  },
  {
    title: { en: 'Video game sales', it: 'Vendite di videogiochi' },
    text: {
      en: 'Exploratory analysis of worldwide video game sales in R.',
      it: 'Analisi esplorativa delle vendite mondiali di videogiochi in R.',
    },
    tags: ['R', 'Data analysis'],
    href: 'https://github.com/gabrielefontanot/analisi_vendite_videogame',
  },
];

export const experience: { when: string; role: T; where: string; text: T }[] = [
  {
    when: '03/2026 – 06/2026',
    role: { en: 'Junior Knowledge Researcher (intern)', it: 'Junior Knowledge Researcher (tirocinio)' },
    where: 'Cefriel, Milano',
    text: {
      en: 'Applied research on knowledge graphs and LLMs, with data analysis for European research projects.',
      it: "Ricerca applicata tra knowledge graph e LLM, con contributi di analisi dei dati a progetti di ricerca europei.",
    },
  },
  {
    when: '2021 – 2026',
    role: { en: 'STEM teacher', it: 'Docente di materie STEM' },
    where: 'Provincia di Udine',
    text: {
      en: 'Mathematics, physics and computer science in secondary schools and private lessons.',
      it: 'Matematica, fisica e informatica in scuole secondarie e lezioni private.',
    },
  },
];

export const education: { when: string; degree: T; where: string; note: T; thesis?: T }[] = [
  {
    when: '2024 – 12/2026',
    degree: { en: 'M.Sc. in Computer Science, Big Data Analytics', it: 'Laurea Magistrale in Informatica, Big Data Analytics' },
    where: 'Università degli Studi di Udine',
    note: { en: '110/110 cum laude', it: '110/110 e lode' },
    thesis: {
      en: 'From literature to knowledge graphs: extraction, characterisation and tracing of questionnaires with an LLM-based agentic pipeline',
      it: 'Dalla letteratura ai knowledge graph: estrazione, caratterizzazione e tracciamento di questionari mediante una pipeline agentica basata su LLM',
    },
  },
  {
    when: '2020 – 2024',
    degree: { en: 'B.Sc. in Computer Science', it: 'Laurea Triennale in Informatica' },
    where: 'Università degli Studi di Udine',
    note: { en: '91/110', it: '91/110' },
    thesis: {
      en: 'A study on the spread of data donation in Italy',
      it: 'Studio sulla diffusione della data donation in Italia',
    },
  },
];

export const skills: { group: T; items: T }[] = [
  { group: { en: 'Programming', it: 'Linguaggi' }, items: { en: 'Python, R, SQL, C/C++', it: 'Python, R, SQL, C/C++' } },
  { group: { en: 'AI & data', it: 'IA e dati' }, items: { en: 'LLMs, agentic pipelines, prompt engineering, machine learning', it: 'LLM, pipeline agentiche, prompt engineering, machine learning' } },
  { group: { en: 'Libraries', it: 'Librerie' }, items: { en: 'LangGraph, Pandas, NumPy, scikit-learn, PyMuPDF, Tesseract', it: 'LangGraph, Pandas, NumPy, scikit-learn, PyMuPDF, Tesseract' } },
  { group: { en: 'Semantic web', it: 'Web semantico' }, items: { en: 'Knowledge graphs, RDF, ontologies, data modelling', it: 'Knowledge graph, RDF, ontologie, modellazione dei dati' } },
  { group: { en: 'Tools', it: 'Strumenti' }, items: { en: 'Git, Docker, LaTeX', it: 'Git, Docker, LaTeX' } },
  { group: { en: 'Languages', it: 'Lingue' }, items: { en: 'Italian (native), English B2 (Cambridge FCE, 2019)', it: 'Italiano (madrelingua), inglese B2 (Cambridge FCE, 2019)' } },
];

export const beyond: T = {
  en: 'I play basketball with Danieli Sporting Club in Buttrio and the drums in the Palmanova town band.',
  it: 'Gioco a pallacanestro con il Danieli Sporting Club di Buttrio e suono la batteria nella Banda Cittadina di Palmanova.',
};
