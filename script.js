const header = document.querySelector('.site-header');
const glow = document.querySelector('.cursor-glow');
const reveals = document.querySelectorAll('.reveal');
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
const languageButtons = document.querySelectorAll('.lang-btn');
const cvLink = document.querySelector('.cv-link');

document.getElementById('year').textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
});

window.addEventListener('pointermove', (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const delay = entry.target.dataset.delay || 0;
    setTimeout(() => entry.target.classList.add('visible'), Number(delay));
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

reveals.forEach((element) => observer.observe(element));

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;

    projects.forEach((project) => {
      const categories = project.dataset.category.split(' ');
      const show = filter === 'all' || categories.includes(filter);
      project.classList.toggle('hidden', !show);
    });
  });
});

const translations = {
  en: {
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'GRAPHIC DESIGN · CONTENT CREATION · VISUAL DIRECTION',
    'hero.title': 'Hi, I’m Emma Hare.',
    'hero.intro': 'A Vienna-based graphic designer and content creator focused on branding, social content, campaigns and visual storytelling — with a mix of creative and technical experience.',
    'hero.work': 'View selected work',
    'hero.about': 'About me',
    'hero.cv': 'CV',

    'work.title': 'Selected Work',
    'work.intro': 'A selection of branding, visual identity, social content and image-led work showing how I approach concept, design and execution.',
    'filter.all': 'All',
    'filter.design': 'Design',
    'filter.branding': 'Branding',
    'filter.content': 'Content',
    'filter.photo': 'Photo / Video',

    'tag.branding': 'BRANDING',
    'tag.content': 'CONTENT',
    'tag.design': 'DESIGN',
    'tag.video': 'VIDEO',

    'project.nolivra': 'Brand identity · Visual concept · 2026',
    'project.video': 'Video Content · Editing · 2026',
    'project.poster': 'Poster Design · Visual Concept · 2026',
    'project.socialpost': 'Social media post · Design · 2026',
    'project.socialdesign': 'Social Media Design · Visual Concept · 2026',
    'project.album': 'Album Cover Design · Visual Concept · 2026',
    'project.logo': 'Logo Design · Visual Concept · 2026',

    'about.title': 'About Me',
    'about.lead': 'I’m Emma, a multidisciplinary graphic designer and content creator working across branding, social media, image making, video content and visual storytelling.',
    'about.body': 'I like identities that have character, content that feels intentional, and visuals that are polished without looking sterile. Alongside design, I bring experience with customers, in marketing and a technical background in software development, which proves useful when combining creative work with digital products, web and content systems.',
    'about.basedLabel': 'BASED IN',
    'about.basedValue': 'Vienna, Austria',
    'about.languagesLabel': 'LANGUAGES',
    'about.languagesValue': 'English · German · Slovak · Czech',
    'about.toolsLabel': 'TOOLS',

    'experience.title': 'Work Experience',
    'experience.intro': 'Creative experience across graphic design, social content, music and marketing, supported by professional experience in communication and structured client-facing work.',
    'experience.current': 'CURRENT',
    'experience.freelanceTitle': 'Freelance Graphic Designer',
    'experience.freelanceCompany': 'Independent · Vienna, Austria',
    'experience.freelanceCopy': 'Create visual identities, logos, social media assets, posters and music-related artwork for independent clients. Manage projects from concept and visual direction through revisions, final artwork and delivery.',
    'experience.contentTitle': 'Content Creation & Social Media Design',
    'experience.contentCompany': 'Washpark Deutsch-Wagram · Vienna, Austria',
    'experience.contentCopy': 'Plan and create social media content for a car wash company, including event and sponsor posts, short-form video, photo editing and branded visuals. Focus on keeping the account visually consistent while making content feel current and engaging.',
    'experience.marketingDate': 'JAN 2022 — MAR 2024',
    'experience.marketingTitle': 'Marketing Promotion Executive',
    'experience.marketingCompany': 'CPM · Wales, UK',
    'experience.marketingCopy': 'Worked in promotional marketing and customer-facing campaigns, building practical experience in brand communication, audience engagement and representing brands consistently in real-world settings.',
    'experience.adminDate': 'SEP 2024 — SEP 2025',
    'experience.adminTitle': 'Customer Administration Executive',
    'experience.adminCompany': 'spusu · Vienna, Austria',
    'experience.adminCopy': 'Handled account-related processes, customer communication and structured day-to-day administration in a fast-paced environment — strengthening organisation, accuracy and professional communication.',

    'skills.title': 'Skills & Focus',
    'skills.brandingTitle': 'Branding & Identity',
    'skills.brandingCopy': 'Logos, identity systems, art direction, typography, color and brand assets.',
    'skills.socialTitle': 'Social Content',
    'skills.socialCopy': 'Campaign visuals, social posts, reels, stories and content systems that stay cohesive.',
    'skills.photoTitle': 'Photo & Video',
    'skills.photoCopy': 'Concept development, shooting, editing, color, short-form video and image-led storytelling.',
    'skills.campaignTitle': 'Campaign Design',
    'skills.campaignCopy': 'Posters, launch visuals, digital assets and creative concepts built around a strong visual direction.',

    'approach.title': 'MY APPROACH',
    'approach.text': 'Make it <span>stick.</span> Make it <span>unique.</span><br/>Make people <em>feel something.</em>',

    'contact.title': 'Contact',
    'contact.body': 'I’m interested in graphic design, content creation and creative roles where I can contribute across branding, social media and visual storytelling. For opportunities, collaborations or questions, feel free to get in touch.',

    'footer.rights': 'All rights reserved.',
    'footer.top': 'Back to top'
  },

  de: {
    'nav.work': 'Arbeiten',
    'nav.about': 'Über mich',
    'nav.experience': 'Erfahrung',
    'nav.skills': 'Skills',
    'nav.contact': 'Kontakt',

    'hero.eyebrow': 'GRAFIKDESIGN · CONTENT CREATION · VISUELLE KONZEPTE',
    'hero.title': 'Hi, ich bin Emma Hare.',
    'hero.intro': 'Grafikdesignerin und Content Creator aus Wien mit Fokus auf Branding, Social Content, Kampagnen und visuelles Storytelling — mit kreativem und technischem Hintergrund.',
    'hero.work': 'Ausgewählte Arbeiten',
    'hero.about': 'Über mich',
    'hero.cv': 'Lebenslauf',

    'work.title': 'Ausgewählte Arbeiten',
    'work.intro': 'Eine Auswahl aus Branding, visueller Identität, Social Content und bildbasierten Projekten, die meinen Ansatz von Konzept bis Umsetzung zeigt.',
    'filter.all': 'Alle',
    'filter.design': 'Design',
    'filter.branding': 'Branding',
    'filter.content': 'Content',
    'filter.photo': 'Foto / Video',

    'tag.branding': 'BRANDING',
    'tag.content': 'CONTENT',
    'tag.design': 'DESIGN',
    'tag.video': 'VIDEO',

    'project.nolivra': 'Brand Identity · Visuelles Konzept · 2026',
    'project.video': 'Video Content · Editing · 2026',
    'project.poster': 'Posterdesign · Visuelles Konzept · 2026',
    'project.socialpost': 'Social-Media-Post · Design · 2026',
    'project.socialdesign': 'Social Media Design · Visuelles Konzept · 2026',
    'project.album': 'Albumcover-Design · Visuelles Konzept · 2026',
    'project.logo': 'Logodesign · Visuelles Konzept · 2026',

    'about.title': 'Über mich',
    'about.lead': 'Ich bin Emma, Grafikdesignerin und Content Creator mit Fokus auf Branding, Social Media, Bildgestaltung, Video Content und visuelles Storytelling.',
    'about.body': 'Ich mag Identitäten mit Charakter, Content mit klarer Absicht und Visuals, die hochwertig wirken, ohne steril zu sein. Zusätzlich bringe ich Erfahrung im Kundenkontakt, im Marketing und einen technischen Hintergrund in der Softwareentwicklung mit — besonders hilfreich, wenn kreative Arbeit auf digitale Produkte, Web und Content-Systeme trifft.',
    'about.basedLabel': 'STANDORT',
    'about.basedValue': 'Wien, Österreich',
    'about.languagesLabel': 'SPRACHEN',
    'about.languagesValue': 'Englisch · Deutsch · Slowakisch · Tschechisch',
    'about.toolsLabel': 'TOOLS',

    'experience.title': 'Berufserfahrung',
    'experience.intro': 'Kreative Erfahrung in Grafikdesign, Social Content und Marketing, ergänzt durch professionelle Erfahrung in Kommunikation und strukturierter Kundenarbeit.',
    'experience.current': 'AKTUELL',
    'experience.freelanceTitle': 'Freelance Grafikdesignerin',
    'experience.freelanceCompany': 'Selbstständig · Wien, Österreich',
    'experience.freelanceCopy': 'Erstellung von visuellen Identitäten, Logos, Social-Media-Assets, Postern und musikbezogenen Designs für unabhängige Kund:innen. Betreuung von Konzept und visueller Richtung bis zu Korrekturen und finaler Auslieferung.',
    'experience.contentTitle': 'Content Creation & Social Media Design',
    'experience.contentCompany': 'Washpark Deutsch-Wagram · Wien, Österreich',
    'experience.contentCopy': 'Planung und Erstellung von Social-Media-Content für einen Waschpark, darunter Event- und Sponsor-Posts, Kurzvideos, Bildbearbeitung und gebrandete Visuals.',
    'experience.marketingDate': 'JAN 2022 — MÄR 2024',
    'experience.marketingTitle': 'Marketing Promotion Executive',
    'experience.marketingCompany': 'CPM · Wales, UK',
    'experience.marketingCopy': 'Arbeit in Promotion-Kampagnen mit direkter Zielgruppenansprache sowie Erfahrung in Markenkommunikation, Audience Engagement und konsistenter Markenrepräsentation.',
    'experience.adminDate': 'SEP 2024 — SEP 2025',
    'experience.adminTitle': 'Customer Administration Executive',
    'experience.adminCompany': 'spusu · Wien, Österreich',
    'experience.adminCopy': 'Kundenkommunikation, interne Koordination und strukturierte administrative Abläufe in einem schnelllebigen Arbeitsumfeld auf Deutsch und Englisch.',

    'skills.title': 'Skills & Fokus',
    'skills.brandingTitle': 'Branding & Identity',
    'skills.brandingCopy': 'Logos, Identity-Systeme, Art Direction, Typografie, Farbe und Brand Assets.',
    'skills.socialTitle': 'Social Content',
    'skills.socialCopy': 'Kampagnenvisuals, Social Posts, Reels, Stories und konsistente Content-Systeme.',
    'skills.photoTitle': 'Foto & Video',
    'skills.photoCopy': 'Konzeptentwicklung, Aufnahme, Editing, Color, Kurzvideos und visuelles Storytelling.',
    'skills.campaignTitle': 'Campaign Design',
    'skills.campaignCopy': 'Poster, Launch Visuals, digitale Assets und kreative Konzepte mit klarer visueller Richtung.',

    'approach.title': 'MEIN ANSATZ',
    'approach.text': 'Bleib im <span>Kopf.</span> Sei <span>einzigartig.</span><br/>Lass Menschen <em>etwas fühlen.</em>',

    'contact.title': 'Kontakt',
    'contact.body': 'Ich interessiere mich für Rollen in Grafikdesign, Content Creation und kreativen Bereichen, in denen ich Branding, Social Media und visuelles Storytelling verbinden kann. Für Jobmöglichkeiten, Kooperationen oder Fragen freue ich mich über eine Nachricht.',

    'footer.rights': 'Alle Rechte vorbehalten.',
    'footer.top': 'Nach oben'
  }
};

function setLanguage(lang) {
  const selected = translations[lang] ? lang : 'en';

  document.documentElement.lang = selected;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    const value = translations[selected][key];
    if (value !== undefined) element.textContent = value;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    const key = element.dataset.i18nHtml;
    const value = translations[selected][key];
    if (value !== undefined) element.innerHTML = value;
  });

  languageButtons.forEach((button) => {
    const active = button.dataset.lang === selected;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  if (cvLink) {
    cvLink.href = selected === 'de' ? cvLink.dataset.cvDe : cvLink.dataset.cvEn;
  }

  document.title = selected === 'de'
    ? 'Emma Hare — Grafikdesign & Content Creation'
    : 'Emma Hare — Graphic Design & Content Creation';

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content = selected === 'de'
      ? 'Emma Hare — Grafikdesign, Content Creation und visuelle Konzepte.'
      : 'Emma Hare — graphic design, content creation and visual direction.';
  }

  localStorage.setItem('portfolio-language', selected);
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

const savedLanguage = localStorage.getItem('portfolio-language');
const browserLanguage = navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en';
setLanguage(savedLanguage || browserLanguage);
