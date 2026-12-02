// ไฟล์: src/data/portfolioData.js
// เก็บข้อมูลโปรเจกต์ทั้ง 4 ชิ้น และทักษะทั้งหมดแยกออกจาก UI Component

export const PROFILE = {
  name: "จิรพัส แก้วกระจ่าง (Jirapat Kaewkrajang)",
  avatar: "/images/profile.jpg",
  resumeUrl: "/Jirapat_Kaewkrajang_CV.pdf",
  githubUrl: "https://github.com/TotoJirapat"
};

export const PROJECTS = [
  {
    id: 1,
    rank: "01",
    title: "ระบบ RAG Chat เพื่อให้บริการข้อมูลนักศึกษา (WU Smart Assistant)",
    tech: ["Python", "Ollama (Gemma 3)", "Qdrant Vector DB", "MySQL", "PyThaiNLP", "Fast API"],
    layout: "desktop",
    images: [
      { src: "/images/rag-1.png", caption: "1. หน้าแรกแชตบอท WU SMART ASSISTANT" },
      { src: "/images/rag-2.png", caption: "2. หน้า Document Master Library (MySQL + Qdrant)" },
      { src: "/images/rag-3.png", caption: "3. หน้า Hybrid Search Lab (Hybrid / Semantic / BM25)" },
      { src: "/images/rag-4.png", caption: "4. หน้า Evaluation Lab (BLEU / ROUGE-L / METEOR)" },
      { src: "/images/rag-5.png", caption: "5. Diagram RAG Architecture" }
    ]
  },
  {
    id: 2,
    rank: "02",
    title: "ระบบสแกนใบหน้าเช็คชื่อ (โรงเรียนสาธิต ม.วลัยลักษณ์)",
    tech: ["Python", "OpenCV", "Image Upscaling", "Liveness Detection", "MySQL", "Web Dashboard"],
    layout: "desktop",
    images: [
      { src: "/images/face-1.png", caption: "1. หน้าโปรแกรม โมเดลตรวจสอบใบหน้า" },
      { src: "/images/face-2.png", caption: "2. ตอนสแกนหน้าจริง (สแกนหน้าสำเร็จ ยินดีต้อนรับ)" },
      { src: "/images/face-3.png", caption: "3. หน้าเว็บ Dashboard ระบบสแกนใบหน้า" }
    ]
  },
  {
    id: 3,
    rank: "03",
    title: "Application SmartSchool - Mobile & Web",
    tech: ["Flutter", "Dart", "PHP", "MySQL", "QR Code", "Fast API"],
    layout: "mobile",
    images: [
      { src: "/images/ss-1.png", caption: "1. หน้า Login เลือกบทบาท (นักเรียน / คุณครู)" },
      { src: "/images/ss-2.png", caption: "2. หน้า Dashboard นักเรียน (สถิติมาเรียน 100%)" },
      { src: "/images/ss-3.png", caption: "3. หน้า QR Code ประจำตัวนักเรียน" },
      { src: "/images/ss-4.png", caption: "4. หน้าสำหรับครู สแกน QR Code เช็กชื่อเข้า-ออก" }
    ]
  },
  {
    id: 4,
    rank: "04",
    title: "ระบบ E-Commerce ขายคีย์เกมออนไลน์ (GAMESTORE)",
    tech: ["PHP", "MySQL", "HTML/CSS/JS", "Shopping Cart"],
    layout: "desktop",
    images: [
      { src: "/images/game-1.png", caption: "1. หน้าแบนเนอร์โปรโมชัน + Countdown Timer" },
      { src: "/images/game-2.png", caption: "2. หน้าแสดงรายการเกม (Deals Grid)" },
      { src: "/images/game-4.png", caption: "3. หน้าตะกร้าสินค้าและสรุปคำสั่งซื้อ" }
    ]
  }
];

export const MARQUEE_SKILLS = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
  { name: "Ollama LLM", icon: "https://cdn.simpleicons.org/ollama/white" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
  { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
  { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
  { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "GitHub", icon: "https://cdn.simpleicons.org/github/white" },
  { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/white" },
  { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" }
];
