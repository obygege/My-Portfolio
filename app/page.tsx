'use client';

import React, { useState, useEffect, useRef } from 'react';
// IMPORT PENTING: Tambahkan tipe 'Variants' dan 'Transition'
import { motion, Variants, Transition } from 'framer-motion';
import { Briefcase, Mail, Github, Linkedin, Instagram, ChevronDown, ExternalLink, MapPin, Phone, Terminal, Code, Layers } from 'lucide-react';

// --- DATA DEFINITIONS (Tidak Berubah) ---

const projects = [
  {
    id: 1,
    title: "Aplikasi Web Kasir",
    category: "Web Dev",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    tech: ["PHP", "Tailwind", "Javascript"]
  },
  {
    id: 2,
    title: "Crypto Wallet App",
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=2555&auto=format&fit=crop",
    tech: ["Figma", "React", "Prototyping"]
  },
  {
    id: 3,
    title: "Luxury Brand Identity",
    category: "Design",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2500&auto=format&fit=crop",
    tech: ["Illustrator", "Photoshop", "Blender"]
  },
  {
    id: 4,
    title: "Aplikasi Pemesanan Online Cafe & Resto",
    category: "Web Dev",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    tech: ["React", "Tailwinds", "Node.js", "Midtrans"]
  }
];

const experiences = [
  {
    role: "PHL IT SUPPORT",
    company: "Satreskrim Polres Musi Banyuasin",
    period: "2022 - 2025",
    desc: "Menangani semua permsalahan terkait IT di Satreskrim Polres Muba"
  },
  {
    role: "FREELANCE WEB DEV & DESIGNER",
    company: "Futura Link",
    period: "2022 - Sekarang",
    desc: "Melayani pembuatan website, Design Grafis dan Mobile Apps untuk perusahaan serta instansi pemerintah"
  },
  {
    role: "TENAGA HARIAN LEPAS",
    company: "PLN ULP SEKAYU",
    period: "2025 - Sekarang",
    desc: "Membantu proses administasi pada Frontliner Kantor PLN ULP Sekayu"
  }
];

const skills = [
  { name: "Next.js / React", level: 90 },
  { name: "PHP", level: 95 },
  { name: "SQL", level: 90 },
  { name: "C++", level: 75 },
  { name: "DART", level: 85 },
  { name: "UI/UX Design", level: 90 },
  { name: "Graphic Design", level: 96 },
  { name: "Ms Office", level: 98 },
];

// --- COMPONENTS (Tidak Berubah) ---

const LivingBackground = () => (
  <div className="fixed inset-0 w-full h-full -z-50 bg-[#0a0a0a] overflow-hidden">
    <div className="absolute top-0 -left-4 w-96 h-96 bg-yellow-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
    <div className="absolute top-0 -right-4 w-96 h-96 bg-purple-900/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
    <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-900/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
    <div className="absolute inset-0 bg-grid-pattern opacity-[0.2]"></div>
    <div className="absolute inset-0 bg-vignette opacity-60"></div>
  </div>
);

// --- PERBAIKAN UTAMA DI SINI ---

const AnimatedTitle = () => {
  // Terapkan tipe 'Variants' untuk memastikan struktur dan pengetikan yang benar
  const container: Variants = {
    hidden: { opacity: 0 },
    // Menggunakan Function Variant tidak menyebabkan masalah.
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 * i },
    }),
  };

  // Terapkan tipe 'Variants' untuk memastikan struktur dan pengetikan yang benar
  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      // Transisi di sini sudah diketik dengan benar karena 'type' adalah literal string "spring"
      transition: { type: "spring", damping: 12, stiffness: 100 } as Transition,
    },
    hidden: {
      opacity: 0,
      y: 50,
      // Tambahkan transisi di hidden untuk konsistensi, atau jika hanya untuk tipe:
      transition: { type: "spring", damping: 12, stiffness: 100 } as Transition,
    },
  };

  const word1 = "ROBY".split("");
  const word2 = "AKSHAY".split("");

  return (
    <div className="flex flex-col items-center justify-center overflow-hidden">
      <motion.div variants={container} initial="hidden" animate="visible" className="flex text-6xl md:text-9xl font-extrabold text-white tracking-tight leading-none drop-shadow-2xl">
        {word1.map((letter, index) => (
          // Line 105 yang bermasalah kini menggunakan variant 'child' yang sudah diketik dengan Variants
          <motion.span key={index} variants={child}>{letter}</motion.span>
        ))}
      </motion.div>
      <motion.div variants={container} initial="hidden" animate="visible" className="flex text-6xl md:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-700 tracking-tight leading-none drop-shadow-2xl">
        {word2.map((letter, index) => (
          <motion.span key={index} variants={child}>{letter}</motion.span>
        ))}
      </motion.div>
    </div>
  );
};

// --- MAIN COMPONENT (Tambahan perbaikan fadeInUp) ---

export default function Home() {
  const [activeTab, setActiveTab] = useState("All");
  const [isMounted, setIsMounted] = useState(false);

  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();

  useEffect(() => {
    setIsMounted(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const animateRing = () => {
      const ease = 0.15;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      requestRef.current = requestAnimationFrame(animateRing);
    };

    const handleMouseDown = () => {
      if (cursorRingRef.current) {
        cursorRingRef.current.style.width = '20px';
        cursorRingRef.current.style.height = '20px';
        cursorRingRef.current.style.backgroundColor = 'rgba(234, 179, 8, 0.5)';
      }
    };

    const handleMouseUp = () => {
      if (cursorRingRef.current) {
        cursorRingRef.current.style.width = '40px';
        cursorRingRef.current.style.height = '40px';
        cursorRingRef.current.style.backgroundColor = 'transparent';
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    requestRef.current = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  const filteredProjects = activeTab === "All" ? projects : projects.filter(p => p.category.includes(activeTab));

  // Terapkan tipe 'Variants' untuk memastikan pengetikan yang benar
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  if (!isMounted) return null;

  return (
    <main suppressHydrationWarning={true} className="min-h-screen text-zinc-200 selection:bg-yellow-500 selection:text-black font-sans relative overflow-hidden cursor-none">

      <LivingBackground />

      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-10 h-10 border border-yellow-500 rounded-full pointer-events-none z-[9998] hidden md:block transition-[width,height,background-color] duration-150 ease-out"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-yellow-500 rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{ willChange: 'transform' }}
      />

      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tighter text-white flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center bg-yellow-600 text-black font-black text-sm rounded-sm tracking-tighter shadow-lg shadow-yellow-600/20">
              RA
            </div>
            PORTFOLIO
          </h1>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
            {['About', 'Projects', 'Experience', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-yellow-500 hover:scale-105 transition-all cursor-none">{item}</a>
            ))}
          </div>
        </div>
      </nav>

      <section className="relative h-screen w-full flex items-center justify-center z-10 pt-32">
        <div className="text-center px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-yellow-500/20 rounded-full bg-yellow-500/5 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
              <span className="text-yellow-500 text-xs font-bold tracking-widest uppercase">Portfolio</span>
            </div>

            <AnimatedTitle />

            <p className="max-w-xl mx-auto text-zinc-300 text-lg mb-10 font-light border-t border-b border-white/10 py-6 mt-6">
              Seorang Pekerja Profesional yang berdedikasi tinggi dalam <br />perkembangan perusahaan anda
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#projects" className="px-8 py-4 bg-white text-black font-bold rounded-sm hover:bg-yellow-400 transition-all hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] cursor-none">
                PENGALAMAN KERJA
              </a>
              <a href="#contact" className="px-8 py-4 border border-zinc-600 bg-transparent font-bold rounded-sm hover:border-yellow-500 hover:text-yellow-500 transition-all cursor-none">
                KONTAK SAYA
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </section>

      <section id="about" className="py-32 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <div className="relative group z-10">
              <div className="absolute -inset-10 bg-yellow-600/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>
              <div className="absolute -inset-1 bg-gradient-to-tr from-yellow-500 via-yellow-600 to-transparent opacity-30 group-hover:opacity-100 blur-md transition-all duration-500"></div>

              <div className="relative aspect-square bg-zinc-900 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ring-1 ring-white/10 group-hover:ring-yellow-500 shadow-2xl shadow-black">
                {/* Asumsi: Pastikan gambar ini ada di folder /public/images/profile/me.jpg */}
                <img src="/images/profile/me.jpg" alt="Profile" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700" />
                <div className="absolute inset-0 bg-grid-pattern opacity-20 mix-blend-overlay"></div>
                <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.9)] group-hover:shadow-[inset_0_0_20px_rgba(234,179,8,0.2)] transition-all duration-700"></div>
              </div>
            </div>
            <div>
              <h3 className="text-yellow-500 font-bold mb-2 tracking-widest uppercase text-sm flex items-center gap-2">
                <span className="w-8 h-[1px] bg-yellow-500"></span> Perkenalkan
              </h3>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">SAYA <br />ROBY AKSHAY</h2>
              <p className="text-zinc-400 mb-8 leading-relaxed text-lg">
                Saya bukan cuma seorang penulis kode, tapi saya merupakan seorang creative selain membuat sesuatu yang berkualitas saya juga mendahulukan experience pengguna
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                <div>
                  <h4 className="text-4xl font-bold text-white">3+</h4>
                  <p className="text-zinc-500 uppercase text-xs tracking-wider mt-1">Tahun Pengalaman</p>
                </div>
                <div>
                  <h4 className="text-4xl font-bold text-white">50+</h4>
                  <p className="text-zinc-500 uppercase text-xs tracking-wider mt-1">Proyek Selesai</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">PROYEK SAYA</h2>
              <p className="text-zinc-500">Digital Creative dan Administrasi</p>
            </div>
            <div className="flex gap-2 mt-6 md:mt-0 bg-black/40 p-1 border border-white/10">
              {["All", "Web Dev", "UI/UX", "Design"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 text-xs font-bold tracking-wider uppercase transition-all cursor-none ${activeTab === tab ? "bg-yellow-600 text-black" : "text-zinc-500 hover:text-white"
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-zinc-900/20 border border-white/5 hover:border-yellow-600/50 transition-all duration-500 cursor-none"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>
                </div>

                <div className="p-8 relative">
                  <div className="absolute top-0 right-0 w-10 h-10 border-t border-r border-yellow-500/0 group-hover:border-yellow-500 transition-all duration-500"></div>
                  <span className="text-yellow-500 text-xs font-bold tracking-widest uppercase mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-500 transition-colors flex items-center gap-2">
                    {project.title} <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="text-[10px] text-zinc-400 border border-white/10 px-3 py-1 uppercase tracking-wider hover:border-yellow-500/50 transition-colors">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-32 relative z-10 bg-black/20 backdrop-blur-sm border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
                <Briefcase className="text-yellow-600" /> Pengalaman Kerja
              </h2>
              <div className="space-y-0">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative pl-8 pb-12 border-l border-zinc-800 last:border-0"
                  >
                    <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-zinc-800 border border-zinc-600 rotate-45 group-hover:bg-yellow-500 transition-colors"></div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-zinc-500 text-xs uppercase tracking-widest mb-3 mt-1">{exp.company} <span className="text-yellow-600 mx-2">|</span> {exp.period}</p>
                    <p className="text-zinc-400 leading-relaxed">{exp.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
                <Terminal className="text-yellow-600" /> Skill Saya
              </h2>
              <div className="space-y-8">
                {skills.map((skill, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                    <div className="flex justify-between mb-2">
                      <span className="text-white font-bold tracking-wide">{skill.name}</span>
                      <span className="text-yellow-600 font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1 w-full bg-zinc-900 border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className="h-full bg-yellow-600 shadow-[0_0_10px_rgba(202,138,4,0.5)]"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-white mb-4">Hubungi <span className="text-yellow-600">Saya</span>.</h2>
              <p className="text-zinc-400">
                Siap berdiskusi untuk proyek atau kerjasama? Silakan datang atau hubungi kontak di bawah.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 bg-zinc-900/30 border border-white/10 p-2 rounded-3xl backdrop-blur-sm cursor-auto">

              <div className="relative w-full h-[400px] md:h-full rounded-2xl overflow-hidden border border-white/5 grayscale hover:grayscale-0 transition-all duration-500 group">
                {/* Perhatian: Anda menggunakan iframe src yang tidak valid, ini akan menyebabkan error pada maps.
                Ganti dengan URL embed Google Maps yang benar jika Anda ingin peta berfungsi. 
                Saya biarkan seperti aslinya, namun perlu diperbaiki jika ingin memuat peta. */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127496.96868289844!2d103.7550858609997!3d-2.895776190705932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e30894b5b3217a3%3A0x4039d80b220d130!2sSekayu%2C%20Musi%20Banyuasin%20Regency%2C%20South%20Sumatra!5e0!3m2!1sen!2sid!4v1708765432100!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>

                <div className="absolute inset-0 bg-yellow-600/10 pointer-events-none group-hover:bg-transparent transition-colors"></div>
              </div>

              <div className="p-8 flex flex-col justify-center space-y-8">

                <div>
                  <h3 className="text-yellow-600 font-bold tracking-widest uppercase text-xs mb-4 flex items-center gap-2">
                    <MapPin size={16} /> Alamat Lengkap
                  </h3>
                  <p className="text-2xl font-bold text-white leading-relaxed">
                    Sekayu, Musi Banyuasin,<br />
                    Sumatera Selatan, Indonesia.
                  </p>
                  <p className="text-zinc-500 text-sm mt-2">
                    (Silakan hubungi sebelum berkunjung)
                  </p>
                </div>

                <div className="w-full h-[1px] bg-white/10"></div>

                <a
                  href="https://wa.me/6282178172201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-6 bg-black border border-zinc-800 hover:border-green-500/50 rounded-xl transition-all hover:bg-green-900/10 cursor-none"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-zinc-900 rounded-full text-green-500 group-hover:scale-110 transition-transform">
                        <Phone size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 uppercase tracking-wider">WhatsApp</p>
                        <p className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">0821-7817-2201</p>
                      </div>
                    </div>
                    <ExternalLink size={20} className="text-zinc-600 group-hover:text-white" />
                  </div>
                </a>

                <a
                  href="mailto:robyakshay144@gmail.com"
                  className="group block p-6 bg-black border border-zinc-800 hover:border-yellow-500/50 rounded-xl transition-all hover:bg-yellow-900/10 cursor-none"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-zinc-900 rounded-full text-yellow-500 group-hover:scale-110 transition-transform">
                        <Mail size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 uppercase tracking-wider">Email</p>
                        <p className="text-lg font-bold text-white group-hover:text-yellow-400 transition-colors break-all">robyakshay144@gmail.com</p>
                      </div>
                    </div>
                    <ExternalLink size={20} className="text-zinc-600 group-hover:text-white" />
                  </div>
                </a>

              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-8 bg-black text-center text-zinc-700 text-xs border-t border-zinc-900 relative z-10">
        <p>© 2025 Roby Akshay Portfolio. All Rights Reserved.</p>
      </footer>

    </main>
  );
}