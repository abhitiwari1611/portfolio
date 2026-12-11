/**
 * Single source of truth for all portfolio content.
 *
 * Every fact here comes from the previous version of the site or from the
 * résumé in /public. Do not add metrics that cannot be backed up: each
 * number on the page is shown together with what it actually measures.
 */

export const profile = {
  name: 'Abhishek Tiwari',
  firstName: 'Abhishek',
  lastName: 'Tiwari',
  role: 'Software Engineer',
  location: 'Kanpur, India',
  timeZone: 'Asia/Kolkata',
  email: 'abhiofficial1611@gmail.com',
  resume: '/AbhishekTiwari_SoftwareEngineer.pdf',
  links: {
    github: 'https://github.com/abhitiwari1611',
    linkedin: 'https://www.linkedin.com/in/abhitiwari1611/',
  },
  handle: 'abhitiwari1611',
};

export const nav = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const heroFacts = [
  {
    term: 'Now',
    detail: 'Full Stack Engineer, SystemStar',
    note: 'Since December 2026',
  },
  {
    term: 'Focus',
    detail: 'Backend services, relational databases, data pipelines',
  },
  {
    term: 'Education',
    detail: 'B.Tech, Computer Engineering, PSIT Kanpur',
    note: '2022 – 2026',
  },
  {
    term: 'Core stack',
    detail: 'Python, JavaScript, SQL, React, Node.js, Django',
  },
];

export const experience = [
  {
    role: 'Full Stack Engineer',
    company: 'SystemStar',
    start: 'Dec 2026',
    end: 'Present',
    current: true,
    summary: 'Recently joined as a full stack engineer. So far I’ve been building and testing APIs.',
  },
  {
    role: 'Junior Developer (MIS)',
    company: 'South Point & Company',
    start: 'Jun 2026',
    end: 'Oct 2026',
    current: false,
    summary:
      'Joined to build and own the company’s internal MIS — the system that tracks business data, generates management reports, and gives department heads visibility into their operations without needing to ask someone to pull a spreadsheet.',
    highlights: [
      {
        title: 'Database work',
        text: 'Wrote and optimised SQL queries pulling business metrics from multiple tables, cutting report generation time by',
        metric: '35%',
      },
      {
        title: 'Report automation',
        text: 'Built weekly pipelines that prepare and distribute reports automatically, saving',
        metric: '~8 hours',
        after: 'of manual work per week.',
      },
      {
        title: 'Dashboards',
        text: 'Delivered clean, self-serve dashboards so department heads can track KPIs without routing every request through development.',
      },
    ],
    stack: ['SQL', 'Node.js', 'Relational schemas', 'MIS design'],
  },
];

export const featuredProjects = [
  {
    id: 'netflix',
    title: 'Netflix Recommendation System',
    kind: 'Recommender system · ML + full-stack',
    summary:
      'A movie recommendation engine built on a catalogue of 17,000+ Netflix titles. Content-based filtering over genre, cast and description is combined with collaborative filtering on user ratings, served through a Flask REST API to a React dashboard for browsing recommendations.',
    figureCaption: 'Recommendation pipeline',
    pipeline: [
      { stage: 'Ingest', title: 'Catalogue cleaning', detail: '17,000+ titles; missing values handled across 10+ feature columns' },
      { stage: 'Model', title: 'Content similarity', detail: 'TF-IDF over genre, cast and description' },
      { stage: 'Model', title: 'Collaborative filtering', detail: 'Predicts how users will rate titles' },
      { stage: 'Serve', title: 'Flask REST API', detail: 'Exposes both models to the client' },
      { stage: 'Interface', title: 'React dashboard', detail: 'Browse and explore recommendations' },
    ],
    results: [
      { value: '85%', label: 'Rating precision', context: 'Offline evaluation' },
      { value: '~200 ms', label: 'Recommendation latency', context: 'Content-similarity engine' },
      { value: '5,000+', label: 'Titles matched', context: 'Personalised results' },
    ],
    stack: ['Python', 'TensorFlow', 'Flask', 'React', 'REST API'],
    repo: 'https://github.com/abhitiwari1611/Netflix-Recommendation-System',
  },
  {
    id: 'fake-news',
    title: 'Fake News Detection',
    kind: 'Text classification · NLP',
    summary:
      'An NLP classifier trained on 10,000+ news articles to separate real headlines from fabricated ones. The pipeline cleans and tokenises text, builds a TF-IDF matrix, adds hand-engineered text features, then runs classification.',
    figureCaption: 'Classification pipeline',
    pipeline: [
      { stage: 'Ingest', title: 'Article corpus', detail: '10,000+ labelled news articles' },
      { stage: 'Prepare', title: 'Text preprocessing', detail: 'Tokenisation and stop-word removal' },
      { stage: 'Features', title: 'TF-IDF + engineered features', detail: 'Sentiment score, word count, n-gram frequency' },
      { stage: 'Model', title: 'Classifier', detail: 'Trained with TensorFlow and scikit-learn' },
    ],
    results: [
      { value: '95%', label: 'Accuracy', context: 'Validation set' },
      { value: '−60%', label: 'Feature dimensionality', context: 'Through preprocessing' },
      { value: '15+', label: 'Engineered features', context: 'Text-based signals' },
    ],
    stack: ['Python', 'TensorFlow', 'scikit-learn', 'NLP'],
    repo: 'https://github.com/abhitiwari1611/Fake-News-Detection',
  },
  {
    id: 'fabric',
    title: 'Fabric Classification CNN',
    kind: 'Computer vision · Explainable AI',
    summary:
      'A lightweight CNN, built on a modified MobileNet, that tells cotton from blended fabrics in photographs. It stays small enough to deploy while performing comparably to much larger models such as ResNet50 and VGG16, and ships as a Streamlit app with Grad-CAM heatmaps showing which regions drove each prediction.',
    figureCaption: 'Training and inference pipeline',
    pipeline: [
      { stage: 'Ingest', title: 'Fabric photographs', detail: 'Cotton and blended fabric classes' },
      { stage: 'Prepare', title: 'Augmentation', detail: 'Keras ImageDataGenerator expands the training set 63×' },
      { stage: 'Model', title: 'Modified MobileNet', detail: '1.09M parameters, ~5 MB on disk' },
      { stage: 'Explain', title: 'Grad-CAM', detail: 'Heatmaps of the regions behind each decision' },
      { stage: 'Interface', title: 'Streamlit app', detail: 'Real-time predictions with confidence' },
    ],
    results: [
      { value: '85.71%', label: 'Accuracy', context: 'Held-out test set' },
      { value: '~5 MB', label: 'Model size', context: '1.09M parameters' },
      { value: '63×', label: 'Training data', context: 'Via augmentation' },
    ],
    stack: ['Python', 'TensorFlow / Keras', 'MobileNet', 'OpenCV', 'Streamlit', 'Grad-CAM'],
    repo: 'https://github.com/abhitiwari1611/Fabric-Classification',
  },
];

/** Smaller analysis projects. No public repositories exist for these, so none are linked. */
export const moreProjects = [
  {
    title: 'Aadhaar Stress Analysis',
    summary:
      'District-level analysis of Aadhaar enrolment and update data, using a custom stress index to flag the regions under the most operational pressure.',
    stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'Employee Attrition — IBM HR',
    summary:
      'Analysis of IBM’s HR dataset (1,470 employee records) examining overtime, tenure and work-life balance to surface the highest-risk employee groups.',
    stack: ['SQL', 'Python', 'Pandas', 'Excel'],
  },
  {
    title: 'Business Analytics Dashboard',
    summary:
      'Power BI dashboards for month-over-month performance tracking and revenue forecasting, fed by automated data-cleaning pipelines — reporting roughly 70% faster.',
    stack: ['Power BI', 'Python', 'Power Query', 'Regression'],
  },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'Python', 'SQL', 'C++'] },
  { group: 'Frontend', items: ['React', 'HTML', 'CSS', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'NestJS', 'Django', 'Flask', 'REST APIs', 'JWT authentication'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Schema design'] },
  { group: 'Data & ML', items: ['Pandas', 'scikit-learn', 'TensorFlow', 'Keras', 'Streamlit', 'Power BI'] },
  { group: 'Tools & practice', items: ['Git & GitHub', 'Postman', 'Jira', 'Jupyter', 'VS Code', 'IntelliJ IDEA', 'Agile / Scrum'] },
];

export const about = {
  paragraphs: [
    'I studied Computer Engineering at PSIT Kanpur and now work as a full stack engineer at SystemStar, after building MIS and reporting systems at South Point & Company. Most of my time goes into writing backend services, designing databases and building web apps end to end. I care a lot about code that’s clean, well-structured and easy for someone else to pick up.',
    'Whether it’s a REST API, a relational schema or a frontend dashboard, I try to keep things simple and well organised. I’m comfortable across the stack and enjoy problems that have a real impact on how people work.',
  ],
  education: {
    degree: 'B.Tech in Computer Engineering',
    institution: 'Pranveer Singh Institute of Technology (PSIT)',
    location: 'Kanpur, India',
    period: 'Dec 2022 – Aug 2026',
    grade: 'CGPA 7.1',
  },
  certifications: [
    { name: 'CS50: Introduction to Computer Science', issuer: 'Harvard University · edX' },
    { name: 'Machine Learning Specialization', issuer: 'Stanford University · Coursera' },
    { name: 'SQL', issuer: 'DataCamp' },
  ],
  outside: [
    { name: 'Sports & team leadership', detail: 'Interhouse football captain and school karate representative — DPS Kalyanpur' },
    { name: 'Festival coordinator — Panorama', detail: 'Organised and ran DPS Kalyanpur’s main cultural festival' },
    { name: 'Performing arts', detail: 'Interhouse solo singing (DPS) and college dance events (PSIT)' },
  ],
};
