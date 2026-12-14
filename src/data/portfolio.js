// Portfolio content and destinations. Update the PDF in public/ when your resume changes.
export const portfolio = {
  "name": "Varvara Folimonova",
  "role": "Software Engineer",
  "skills": ["Python", "C++", "React", "TypeScript", "Django", "Express.js", "PostgreSQL", "Elasticsearch"],
  "intro": "Hi, I'm Varvara! I'm a software engineer and recent Computer Science graduate from the University of Florida. My path into tech started in a different field: I earned my first degree in chemistry and spent two years conducting biomedical research at the National Cancer Institute before discovering my interest in software development. Since then, I've gained experience building full-stack applications, working with backend systems, and exploring machine learning. I enjoy solving challenging problems, learning new technologies, and building things that are genuinely useful. Outside of coding, you can usually find me painting, making ceramics, or reading a good book.",
  "resume": "Folimonova_Resume.pdf",
  "links": [
    {
      "label": "GitHub",
      "url": "https://github.com/var-foli",
      "icon": "arrow"
    },
    {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/in/varvarafolimonova/",
      "icon": "arrow"
    }
  ],
  "experience": [
    {
      "role": "Software Engineering Intern",
      "organization": "Vobile Group",
      "dates": "MAY 2026 – PRESENT",
      "accomplishments": [
        "Built a RightsID review and claiming workflow in React and TypeScript for Vobile’s Chrome extension, enabling media-match creation and review across millions of items in one browser tab.",
        "Resolved production Conductor workflow failures by analyzing Kibana and Lens logs and tracing application code on AWS EKS.",
        "Developed a full-stack business intelligence dashboard with Django, Elasticsearch, and server-side caching, reducing data staleness from two hours to 30 minutes through scheduled refreshes."
      ]
    },
    {
      "role": "Undergraduate Research Assistant",
      "organization": "University of Florida Department of Physiological Sciences",
      "dates": "JUN 2025 – MAR 2026",
      "accomplishments": [
        "Developed Python scripts using parsing libraries and C++ bindings to convert simulation data into NeuronetExperimenter-compatible formats.",
        "Analyzed experimental and simulated neuron spike activity with Python, Pandas, NumPy, SciPy, and Matplotlib."
      ]
    },
    {
      "role": "Application Developer Intern",
      "organization": "University of Florida Information Technology",
      "dates": "JAN 2025 – MAY 2025",
      "accomplishments": [
        "Collaborated with developers to streamline legacy data-conversion integrations into a modern iPaaS.",
        "Researched and delivered a presentation on implementation of AWS Lambda to the development team.",
        "Built a tool with the OpenAI Python SDK to generate script summaries, reducing code review time from two hours to five minutes."
      ]
    },
    {
      "role": "Postbaccalaureate Research Fellow",
      "organization": "National Cancer Institute, National Institutes of Health",
      "dates": "JUN 2022 – MAY 2024",
      "accomplishments": [
        "Led a structural biology project and communicated findings through two publications and six presentations.",
        "Presented to more than 100 researchers at a Keystone Symposia conference in Vancouver in November 2022."
      ]
    }
  ],
  "projects": [
    {
      "name": "MuFu",
      "subtitle": "My senior project: Built a deep learning model from scratch with a team to predict molecular properties.",
      "preview": "mufu",
      "dates": "SEP 2026 – NOV 2026",
      "description": "",
      "accomplishments": [
        "Contributed to molecular preprocessing and tuned a GINE graph encoder for multimodal learning.",
        "Built three prediction heads and improved test toxicity ROC-AUC from 0.715 to 0.746 using mixed-task batching.",
        "Built a dataset explorer with precomputed distributions and ID/SMILES search over 27,011 molecules."
      ],
      "technologies": [
        "Python",
        "PyTorch",
        "PyTorch Geometric",
        "RDKit",
        "React",
        "TypeScript",
        "Express.js"
      ],
      "url": "https://github.com/IanRPage/CHM4930",
      "liveUrl": "https://chm4930.vercel.app/"
    },
    {
      "name": "Recipe Recommender",
      "subtitle": "Personalized recipe recommendation web app based on ingredients and cuisine preferences.",
      "preview": "recipes",
      "dates": "DEC 2024, JAN – APR 2026",
      "description": "",
      "accomplishments": [
        "Built recommendations over 596 scraped recipes stored in PostgreSQL, using spaCy to normalize ingredients.",
        "Fine-tuned DistilBERT with LoRA to predict cuisine from ingredients, reaching 75.5% test accuracy across 20 classes.",
        "Deployed on Supabase and Vercel, refactoring the backend to Express.js for serverless compatibility."
      ],
      "technologies": [
        "Python",
        "PostgreSQL",
        "Flask",
        "PyTorch",
        "spaCy",
        "JavaScript",
        "Node.js",
        "Express.js",
        "HTML",
        "CSS"
      ],
      "url": "https://github.com/var-foli/RecipeRecommender",
      "liveUrl": "https://reciperecommender.vercel.app/"
    },
    {
      "name": "WAD Archive Filesystem",
      "preview": "wad",
      "dates": "NOV 2025 – DEC 2025",
      "description": "A C++ FUSE filesystem that exposes binary WAD archives as writable Linux directories.",
      "accomplishments": [
        "Built a C++ FUSE filesystem daemon that mounts binary WAD archives as browsable, writable Linux directories.",
        "Wrote a library that parses archive descriptors into an in-memory directory tree with hash-map path lookups, using POSIX I/O to shift descriptor tables and update descriptor positions and header fields on each create and write so changes persist across remounts."
      ],
      "technologies": [
        "C++",
        "Linux",
        "FUSE",
        "POSIX",
        "GDB"
      ],
      "url": ""
    }
  ]
}
