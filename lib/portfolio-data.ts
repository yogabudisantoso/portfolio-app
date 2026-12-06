export type L = { US: string; ID: string };
export type T = string | L;

/** Plain strings are shared by both languages (proper nouns, tech names). */
export const tx = (v: T, lang: keyof L) => (typeof v === "string" ? v : v[lang]);

export const profile = {
  name: "Yoga Budi Santoso",
  role: {
    US: "AI Researcher & Software Engineer | Master's Student",
    ID: "Peneliti AI & Software Engineer | Mahasiswa Magister",
  } as L,
  photo: "/foto-saya.jpg",
  email: "yogabudisantoso25@gmail.com",
  github: "https://github.com/yogabudisantoso",
  linkedin: "https://www.linkedin.com/in/yoga-santoso/",
  cv: "/cv-yoga-budi-santoso.pdf",
};

export const navItems = [
  { id: "about", label: { US: "About", ID: "Tentang" } as L },
  { id: "projects", label: { US: "Projects", ID: "Proyek" } as L },
  { id: "research", label: { US: "Research", ID: "Riset" } as L },
  { id: "hki", label: { US: "Copyrights (HKI)", ID: "Hak Cipta (HKI)" } as L },
  { id: "experience", label: { US: "Experience", ID: "Pengalaman" } as L },
  { id: "skills", label: { US: "Skills", ID: "Keahlian" } as L },
  { id: "contact", label: { US: "Contact", ID: "Kontak" } as L },
];

export const navLabel = (id: string, lang: keyof L) =>
  navItems.find((n) => n.id === id)?.label[lang] ?? id;

export const expertiseTags: T[] = [
  "AI",
  "LLM",
  "Machine Learning",
  "Information Retrieval",
  "Python",
  { US: "Backend Development", ID: "Pengembangan Backend" },
  "Laravel",
];

/** Text blocks. **bold** and [[bold link|url]] markup is supported. */
export const copy = {
  heroLead: {
    US: "Hi, I'm Yoga Budi Santoso.",
    ID: "Halo, saya Yoga Budi Santoso.",
  } as L,
  heroSub: {
    US: "An AI researcher and software engineer exploring how LLMs can help organize knowledge.",
    ID: "Seorang peneliti AI dan software engineer yang mengeksplorasi bagaimana LLM dapat membantu mengorganisasi pengetahuan.",
  } as L,
  about: [
    {
      US: "I am a Master's student at [[Universitas Esa Unggul|https://www.esaunggul.ac.id/]] and an AI researcher working on **AI Framework for Dewey Decimal Classification**: using large language models and information retrieval to help libraries classify books faster and more consistently.",
      ID: "Saya mahasiswa Magister di [[Universitas Esa Unggul|https://www.esaunggul.ac.id/]] dan peneliti AI yang meneliti **Framework AI klasifikasi Dewey Decimal**: memanfaatkan large language model dan information retrieval agar perpustakaan dapat mengklasifikasikan buku lebih cepat dan konsisten.",
    },
    {
      US: "I am a graduate of [[Universitas Muhammadiyah Prof. Dr. Hamka|https://uhamka.ac.id/]] (B.Eng. in Computer Science, 2022 – 2026, GPA 3.68 / 4.00). I currently work as an AI Research Assistant at UHAMKA, supporting the research lifecycle from literature reviews to dataset preparation, and I hold copyrights on LLM-based classification and computer vision work.",
      ID: "Saya lulusan [[Universitas Muhammadiyah Prof. Dr. Hamka|https://uhamka.ac.id/]] (S.T. Ilmu Komputer, 2022 – 2026, IPK 3.68 / 4.00). Saat ini saya bekerja sebagai Asisten Riset AI di UHAMKA, mendukung siklus riset dari tinjauan literatur hingga penyiapan dataset, serta memegang hak cipta atas karya klasifikasi berbasis LLM dan computer vision.",
    },
    {
      US: "My engineering background shapes how I do research: I build the systems behind it, including a research-management platform, a conference site and a digital library, with **Python, Laravel, MySQL and Google Cloud**. I also mentor students and facilitate cloud-computing communities.",
      ID: "Latar belakang engineering membentuk cara saya meneliti: saya membangun sistem di baliknya, termasuk platform manajemen riset, situs konferensi, dan perpustakaan digital, dengan **Python, Laravel, MySQL, dan Google Cloud**. Saya juga membimbing mahasiswa dan memfasilitasi komunitas cloud computing.",
    },
  ] as L[],
  moreGithub: { US: "More on GitHub", ID: "Lainnya di GitHub" } as L,
  publication: { US: "Publication", ID: "Publikasi" } as L,
  paper: { US: "Paper", ID: "Makalah" } as L,
  researchPapers: { US: "Research Papers", ID: "Makalah Penelitian" } as L,
  hkiIntro: {
    US: "Registered copyright certificates (Hak Kekayaan Intelektual) for my digital works.",
    ID: "Sertifikat hak cipta (Hak Kekayaan Intelektual) yang terdaftar untuk karya digital saya.",
  } as L,
  openDoc: { US: "View certificate", ID: "Lihat sertifikat" } as L,
  copyright: { US: "Copyright", ID: "Hak Cipta" } as L,
  demo: { US: "Demo", ID: "Demo" } as L,
  contactIntro: {
    US: "Interested in research collaboration or backend work? Send a message or reach out directly.",
    ID: "Tertarik berkolaborasi riset atau pekerjaan backend? Kirim pesan atau hubungi langsung.",
  } as L,
  emailMe: { US: "Email me", ID: "Kirim email" } as L,
  formName: { US: "Name", ID: "Nama" } as L,
  formEmail: { US: "Email", ID: "Email" } as L,
  formMessage: { US: "Message", ID: "Pesan" } as L,
  formSend: { US: "Send message", ID: "Kirim pesan" } as L,
  formSubject: { US: "Portfolio message from", ID: "Pesan dari portofolio:" } as L,
};

export const projects = [
  {
    title: "SIMAKIP UHAMKA",
    image: "/simakip-project.png",
    description: {
      US: "Research, community service and publication management system with real-time proposal tracking, objective reviewer assessment and an integrated publication catalog.",
      ID: "Sistem manajemen penelitian, pengabdian masyarakat, dan publikasi dengan pelacakan proposal real-time, penilaian reviewer yang objektif, dan katalog publikasi terintegrasi.",
    } as L,
    stack: ["Laravel", "Livewire", "MySQL", "Agile/Scrum"] as T[],
    demo: "https://simakip.uhamka.ac.id",
  },
  {
    title: "TEKNOKA 10 UHAMKA",
    image: "/teknoka-project.png",
    description: {
      US: "Conference platform for the 10th national seminar: participant registration, paper submission and review tracking, tuned for high-traffic spikes.",
      ID: "Platform konferensi Seminar Nasional ke-10: pendaftaran peserta, pengumpulan paper, dan pelacakan review, dioptimalkan untuk lonjakan trafik tinggi.",
    } as L,
    stack: ["Laravel", "MySQL", { US: "Performance Tuning", ID: "Penyetelan Performa" }] as T[],
    demo: "https://teknoka.uhamka.ac.id",
  },
  {
    title: "Library UHAMKA",
    image: "/library-project.png",
    description: {
      US: "Modular digital library system managing book inventory, student borrowing records and automated return tracking.",
      ID: "Sistem perpustakaan digital modular untuk mengelola inventaris buku, catatan peminjaman mahasiswa, dan pelacakan pengembalian otomatis.",
    } as L,
    stack: ["Laravel", { US: "Modular Architecture", ID: "Arsitektur Modular" }, "MySQL"] as T[],
    demo: "https://library.uhamka.ac.id",
  },
];

export const research = {
  title: {
    US: "AI Framework for Dewey Decimal Classification",
    ID: "Framework AI Klasifikasi Dewey Decimal",
  } as L,
  status: { US: "Ongoing — Master's Research", ID: "Berjalan — Riset Magister" } as L,
  abstract: {
    US: "This research investigates how large language models can assist librarians in assigning Dewey Decimal Classification numbers to books. It combines retrieval over DDC schedules with LLM reasoning to propose, justify and rank candidate classes, aiming to reduce cataloguing effort while keeping classification quality consistent.",
    ID: "Penelitian ini mengkaji bagaimana large language model dapat membantu pustakawan menentukan nomor klasifikasi Dewey Decimal pada buku. Pendekatannya menggabungkan pencarian pada tabel DDC dengan penalaran LLM untuk mengusulkan, menjustifikasi, dan meranking kelas kandidat, guna mengurangi beban katalogisasi dengan kualitas klasifikasi yang tetap konsisten.",
  } as L,
  tags: ["LLM", "Information Retrieval", { US: "Library Science", ID: "Ilmu Perpustakaan" }] as T[],
  links: [] as { label: L; href: string }[],
};

export const publications = [
  {
    title: {
      US: "Development of an Edu-Ecotourism Village through Integrated Mentoring of the Arca Domas Thematic Village, Bogor Regency",
      ID: "Pengembangan Desa Edueko Wisata Melalui Pendampingan Terpadu Kampung Tematik Arca Domas, Kabupaten Bogor",
    } as L,
    href: "https://journal.ummat.ac.id/index.php/jmm/article/view/27577",
  },
  {
    title: {
      US: "Programming Kinematic Angles in Robot Leg Joints to Stabilize Forward Motion of Quadruped Robots",
      ID: "Pemrograman Sudut Kinematik pada Sendi Kaki Robot untuk Menstabilkan Gerak Maju Robot Berkaki Empat",
    } as L,
    href: "https://journal.uhamka.ac.id/index.php/teknoka/article/view/13785",
  },
];

export const experience = [
  {
    org: "UHAMKA",
    role: { US: "AI Research Assistant", ID: "Asisten Riset AI" } as L,
    period: { US: "Jun 2026 – Present", ID: "Jun 2026 – Sekarang" } as L,
    description: {
      US: "Supporting the AI research lifecycle, from literature reviews to dataset preparation.",
      ID: "Mendukung siklus riset AI, dari tinjauan literatur hingga penyiapan dataset.",
    } as L,
  },
  {
    org: "Junge Leiter",
    role: { US: "Student Mentor", ID: "Mentor Mahasiswa" } as L,
    period: { US: "Sep 2025 – Present", ID: "Sep 2025 – Sekarang" } as L,
    description: {
      US: "Mentoring students on course completion and IT career roadmaps, with a 98% satisfaction rate.",
      ID: "Membimbing mahasiswa dalam strategi penyelesaian kuliah dan peta karir IT, dengan tingkat kepuasan 98%.",
    } as L,
  },
  {
    org: "SIMAKIP UHAMKA",
    role: { US: "Software Engineer", ID: "Software Engineer" } as L,
    period: { US: "Mar 2026 – Jun 2026", ID: "Mar 2026 – Jun 2026" } as L,
    description: {
      US: "Built the platform from scratch and designed an optimized MySQL schema for review workflows and proposal lifecycles.",
      ID: "Membangun platform dari nol dan merancang skema MySQL yang dioptimalkan untuk alur review dan siklus proposal.",
    } as L,
  },
  {
    org: "Google Cloud Arcade",
    role: { US: "Facilitator", ID: "Fasilitator" } as L,
    period: { US: "Oct 2025 – Apr 2026", ID: "Okt 2025 – Apr 2026" } as L,
    description: {
      US: "Led a learning community through Google Cloud Skills Boost labs and badge completion.",
      ID: "Memimpin komunitas belajar menyelesaikan lab Google Cloud Skills Boost dan memperoleh badge.",
    } as L,
  },
  {
    org: "TEKNOKA 10 UHAMKA",
    role: { US: "Software Engineer", ID: "Software Engineer" } as L,
    period: { US: "Feb 2025 – May 2025", ID: "Feb 2025 – Mei 2025" } as L,
    description: {
      US: "Engineered registration, paper submission and review tracking with zero downtime under traffic spikes.",
      ID: "Mengembangkan pendaftaran, pengumpulan paper, dan pelacakan review tanpa downtime saat lonjakan trafik.",
    } as L,
  },
  {
    org: "FTII UHAMKA",
    role: { US: "Library Assistant", ID: "Asisten Perpustakaan" } as L,
    period: { US: "Feb 2025 – Jun 2026", ID: "Feb 2025 – Jun 2026" } as L,
    description: {
      US: "Checked papers for plagiarism with Turnitin and guided students on academic citation.",
      ID: "Memeriksa plagiarisme makalah dengan Turnitin dan membimbing mahasiswa soal kutipan akademik.",
    } as L,
  },
  {
    org: "PKM Center FTII UHAMKA",
    role: { US: "Software Engineer", ID: "Software Engineer" } as L,
    period: { US: "Oct 2024 – Jun 2026", ID: "Okt 2024 – Jun 2026" } as L,
    description: {
      US: "Built responsive interfaces and integrated them with Laravel/MySQL backends.",
      ID: "Membangun antarmuka responsif dan mengintegrasikannya dengan backend Laravel/MySQL.",
    } as L,
  },
  {
    org: "Bangkit Academy",
    role: {
      US: "Cloud Computing Cohort & Capstone Project Manager",
      ID: "Kohor Cloud Computing & Manajer Proyek Capstone",
    } as L,
    period: { US: "Feb 2024 – Jul 2024", ID: "Feb 2024 – Jul 2024" } as L,
    description: {
      US: "Led a cross-functional team and architected secure REST APIs on Compute Engine, Cloud Run and Cloud Storage.",
      ID: "Memimpin tim lintas fungsi dan mengarsitektur REST API yang aman di Compute Engine, Cloud Run, dan Cloud Storage.",
    } as L,
  },
  {
    org: "GDSC UHAMKA",
    role: {
      US: "Head of Cloud Computing Department",
      ID: "Kepala Departemen Cloud Computing",
    } as L,
    period: { US: "Sep 2023 – Jun 2026", ID: "Sep 2023 – Jun 2026" } as L,
    description: {
      US: "Designed the cloud curriculum and organized hands-on workshops.",
      ID: "Merancang kurikulum cloud dan menyelenggarakan lokakarya praktik langsung.",
    } as L,
  },
];

export const skills: { group: L; items: T[] }[] = [
  {
    group: { US: "Backend", ID: "Backend" },
    items: ["Laravel", "PHP", "Python", "Java Spring", "Golang", "Node.js", "Express", ".NET", "REST APIs"],
  },
  {
    group: { US: "AI / ML", ID: "AI / ML" },
    items: [
      "LLMs",
      "Ollama",
      "Information Retrieval",
      { US: "Dataset Preparation", ID: "Penyiapan Dataset" },
      { US: "Literature Review", ID: "Tinjauan Literatur" },
    ],
  },
  {
    group: { US: "Database", ID: "Basis Data" },
    items: [
      "MySQL",
      { US: "Schema Design", ID: "Perancangan Skema" },
      { US: "Query Optimization", ID: "Optimasi Query" },
    ],
  },
  {
    group: { US: "DevOps", ID: "DevOps" },
    items: ["Docker", "Google Cloud Platform", "AWS", "Linux", "GCP IAM"],
  },
  {
    group: { US: "Tools", ID: "Alat" },
    items: ["Git", "GitHub", "Postman", "Bash", "Agile / Scrum"],
  },
];

export const copyrights = [
  {
    title: {
      US: "Automatic Web-Based DDC Book Classification Using a Large Language Model (LLM)",
      ID: "Klasifikasi Otomatis Buku DDC Berbasis Web Menggunakan Large Language Model (LLM)",
    } as L,
    file: "/sertifikat_2026-06-25 (1)-2.pdf",
  },
  {
    title: {
      US: "Qossam-2: Computer Vision Function Teaching Aid for Colored Object Sensing on Moving Machines",
      ID: "Qossam-2: Alat Peraga Fungsi Computer Vision dalam Pengindraan Objek Berwarna pada Mesin Bergerak",
    } as L,
    file: "/sertifikat_EC00202465860-1.pdf",
  },
  {
    title: { US: "SIPADUWITMI", ID: "SIPADUWITMI" } as L,
    file: "/sertifikat_EC002024218461_SIPADUWITMI.pdf",
  },
];
