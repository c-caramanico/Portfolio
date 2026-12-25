// Everything you can read on the site lives here. Edit this file to change the wording.

export const EMAIL = 'ccaramaw@gmail.com';
export const GITHUB = 'https://github.com/c-caramanico';

export const NAV = [
  ['projects', 'Projects'],
  ['models', 'Models'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];

export const INTRO =
  'I study Mechatronics and Artificial Intelligence Systems Engineering at Western University. I design robots in CAD, print the parts, and write the firmware and machine learning behind them.';

export const FEATURES = [
  {
    id: 'robots',
    title: 'Autonomous eraser scavenger robots',
    text: 'A team project with two robots. One collects erasers and delivers them, the other sorts them by colour and keeps only the green ones. Frames were designed in SolidWorks, then 3D printed and laser cut.',
    facts: [
      ['120 s', 'to collect, deliver and sort'],
      ['90%', 'colour detection accuracy, up from 60%'],
      ['7 of 10', 'full test runs succeeded'],
    ],
    tools: 'C++, Arduino, ESP32, TCS34725 colour sensor, SolidWorks',
    links: [['View on GitHub', 'https://github.com/c-caramanico/Sorter-Rover']],
  },
  {
    id: 'arm',
    title: 'WiFi-controlled servo arm',
    text: 'A 3-axis arm with a gripper, driven from any phone or laptop on the network. The control page lives inside the firmware, and the arm remembers its joint positions after a power cycle.',
    facts: [
      ['4', 'servos, gripper included'],
      ['100%', 'of the structure 3D printed'],
      ['3', 'axes of movement'],
    ],
    tools: 'C++, Arduino, ESP32, PCA9685 servo driver, Fusion 360',
    links: [
      ['View on GitHub', 'https://github.com/c-caramanico/Starter-RA'],
      ['Watch the demo', 'https://www.youtube.com/watch?v=KVW7hQpscas'],
    ],
  },
];

export const SOFTWARE = [
  {
    title: 'Electricity load forecasting',
    text: 'A team project that forecasts Germany’s electricity demand a day ahead. I built the Transformer, which had the lowest validation error, 18.5% below the best baseline. On unseen test data the lead was 2.3%.',
    tools: 'Python, PyTorch, Transformers, time series',
    url: 'https://github.com/shicks44/AISE-4010-Section3-Group1',
  },
  {
    title: 'AI image classification',
    text: 'A team model that tells real photos from AI-generated ones. I helped choose the parameters and rerun the model.',
    tools: 'Python, PyTorch, ResNet-18',
    url: 'https://github.com/shicks44/DS3000-Group-8',
  },
  {
    // No link yet: the team notebook on GitHub still lists student numbers.
    title: 'Rock paper scissors by hand gesture',
    text: 'A team project that reads hand landmarks from a photo and names each gesture with a random forest classifier.',
    tools: 'Python, MediaPipe, OpenCV, scikit-learn',
  },
];

// Each model has two files in public/models: <id>-36.webp (36 turntable frames, 6 by 6)
// and <id>-thumb.webp.
export const MODELS = [
  { id: 'axis5', name: '5-axis robot arm', caption: 'Five-axis arm on a boxed base' },
  { id: 'v1', name: 'Robot arm v1', caption: 'The WiFi-controlled servo arm, with a rack-driven gripper' },
  { id: 'sewing', name: 'Sewing machine', caption: 'The drive mechanism, from handwheel to needle' },
  { id: 'boat', name: 'Boat clip', caption: 'Holder with a swinging handle and a through pin', apart: 'boat-open' },
];

export const JOBS = [
  {
    when: 'September 2026 to present',
    role: '3D Printing Lab Supervisor',
    org: '3D Western Makerspace',
    text: 'Keeps the printers running and print quality high for students and faculty. Teaches beginners to design, slice and print their own parts.',
  },
  {
    when: 'September to December 2025',
    role: 'Machine learning, phishing and social engineering detection',
    org: 'Western Cyber-Security',
    text: 'Built a DistilBERT text classifier in PyTorch to catch AI-written social engineering, from data cleaning and tokenization to tuning for fewer false positives.',
  },
  {
    when: 'July 2024 to present',
    role: 'Off-Site Sales Representative',
    org: 'SPY Ciderhouse & Distillery',
    text: 'Sole representative for the Muskoka region. Runs farmers market sales, stock and distribution independently.',
  },
  {
    when: 'June 2022 to August 2024',
    role: 'Boat Detailer and Maintenance Technician',
    org: 'MPW Enterprises',
    text: 'Detailed and maintained client boats, and was trusted to deliver them between locations alone.',
  },
];

export const BACKGROUND = [
  {
    title: 'Western University',
    when: 'Graduating May 2028',
    text: 'Mechatronics and Artificial Intelligence Systems Engineering. GPA 3.6. Machine learning, algorithms, databases, signal processing and cyber-physical systems.',
  },
  {
    title: 'Rosseau Horticultural Society',
    when: 'Volunteer, April 2024 to present',
    text: 'Installs and maintains the village flower displays, and helps run the annual Pumpkin Fest.',
  },
  {
    title: 'Georgian Nordic Outdoor Community',
    when: 'Volunteer, January 2022 to March 2024',
    text: 'Taught weekly ski sessions for young skiers and guided groups on the trails.',
  },
];

export const SKILLS = [
  {
    title: 'Design and making',
    items: ['Fusion 360', 'SolidWorks', 'finite element analysis', '3D printing', 'Bambu Studio', 'slicing', 'laser cutting'],
    seen: 'See the servo arm, the eraser robots and the 3D Western Makerspace',
  },
  {
    title: 'Embedded, controls and simulation',
    items: ['C++', 'C', 'Arduino', 'ESP32', 'UART', 'servo control', 'colour sensing', 'MATLAB', 'Simulink'],
    seen: 'See the servo arm and the eraser robots',
  },
  {
    title: 'Machine learning',
    items: ['Python', 'PyTorch', 'Hugging Face', 'DistilBERT', 'Transformers', 'time-series forecasting', 'ResNet', 'transfer learning', 'VAEs', 'GANs', 'scikit-learn', 'OpenCV', 'MediaPipe', 'CUDA', 'nvprof'],
    seen: 'See load forecasting, Western Cyber-Security and the image and gesture classifiers',
  },
  {
    title: 'Data',
    items: ['SQL', 'MySQL', 'BigQuery', 'pandas', 'NumPy', 'Matplotlib', 'Kaggle', 'Jupyter'],
    seen: 'See the electricity load forecasting model and coursework',
  },
  {
    title: 'Software',
    items: ['Java', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Framer Motion', 'Flask', 'FastAPI', 'WordPress'],
    seen: 'See this site',
  },
  {
    title: 'Tools and testing',
    items: ['Git', 'Docker', 'Google Cloud', 'JUnit', 'pytest', 'VS Code', 'IntelliJ'],
    seen: 'Used across projects and coursework',
  },
];

export const SOCIALS = [
  ['YouTube', 'https://www.youtube.com/@TC3Builds'],
  ['LinkedIn', 'https://www.linkedin.com/in/ccaramanico'],
  ['GitHub', GITHUB],
  ['Instagram', 'https://www.instagram.com/c.caramanico_/'],
];
