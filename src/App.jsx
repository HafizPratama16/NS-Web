import React from 'react';
import { motion } from 'framer-motion';
import './index.css';

const nav = [
  { id: 'about', label: 'Tentang' },
  { id: 'services', label: 'Layanan' },
  { id: 'projects', label: 'Proyek' },
  { id: 'team', label: 'Tim' },
  { id: 'contact', label: 'Kontak' },
];

const services = [
  { title: 'Konsultansi Keamanan', desc: 'Penilaian risiko, audit dan roadmap keamanan.' },
  { title: 'Integrasi SIEM', desc: 'Setup dan integrasi sistem monitoring log & alerting.' },
  { title: 'Pelatihan Tim', desc: 'Workshop, simulasi dan capacity building untuk staf.' },
];

const projects = [
  { title: 'Implementasi SIEM Nasional', subtitle: 'Monitoring terpusat untuk 120 node', image: 'https://source.unsplash.com/collection/190727/800x600' },
  { title: 'Audit Keamanan Aplikasi', subtitle: 'Testing & remediation', image: 'https://source.unsplash.com/collection/542909/800x600' },
  { title: 'Pelatihan SOC', subtitle: '2 batch, 40 peserta', image: 'https://source.unsplash.com/collection/888146/800x600' },
];

const team = [
  { name: 'Andi Pratama', role: 'Ketua Tim', photo: 'https://i.pravatar.cc/150?img=12' },
  { name: 'Siti Rahma', role: 'Analis Keamanan', photo: 'https://i.pravatar.cc/150?img=32' },
  { name: 'Budi Santoso', role: 'Engineer', photo: 'https://i.pravatar.cc/150?img=8' },
];

function Header() {
  return (
    <header className="bg-white/60 backdrop-blur sticky top-0 z-50 shadow-sm">
      <div className="mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-extrabold text-xl text-slate-900">Organisasi Kita</div>
        <nav className="hidden md:flex gap-6 items-center">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-slate-700 hover:text-slate-900">
              {n.label}
            </a>
          ))}
          <a href="#contact" className="ml-2 inline-block bg-slate-900 text-white px-4 py-2 rounded-lg text-sm">Hubungi</a>
        </nav>
        <div className="md:hidden">
          <button className="px-3 py-2 bg-slate-900 text-white rounded">Menu</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="bg-gradient-to-br from-sky-50 to-white">
      <div className="mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Solusi Keamanan & Monitoring untuk Organisasi Anda
          </motion.h1>
          <p className="mt-6 text-slate-600 max-w-xl">Kami membantu organisasi merancang, menerapkan, dan mengoperasikan solusi keamanan yang efektif — dari audit, integrasi SIEM, sampai pelatihan tim operasional.</p>
          <div className="mt-8 flex gap-4">
            <a href="#contact" className="inline-block bg-slate-900 text-white px-6 py-3 rounded-lg font-medium">Minta Konsultasi</a>
            <a href="#projects" className="inline-block border border-slate-300 px-6 py-3 rounded-lg text-slate-700">Lihat Proyek</a>
          </div>
        </div>
        <div className="flex-1">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src="../src/assets/sample-menu.png" alt="hero" className="w-full h-72 object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold">Tentang Kami</h2>
          <p className="mt-4 text-slate-600">Organisasi kami berfokus pada solusi keamanan siber praktis yang dapat diterapkan di lingkungan pemerintahan, perusahaan, dan infrastruktur kritikal. Kami menawarkan layanan end-to-end — assessment, implementasi, dan operasi.</p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <li className="bg-slate-50 p-4 rounded-lg shadow-sm">Berpengalaman 8 tahun</li>
            <li className="bg-slate-50 p-4 rounded-lg shadow-sm">Tim bersertifikat</li>
            <li className="bg-slate-50 p-4 rounded-lg shadow-sm">Pendekatan berbasis bukti</li>
            <li className="bg-slate-50 p-4 rounded-lg shadow-sm">Pelaporan & rekomendasi</li>
          </ul>
        </div>
        <div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src="https://source.unsplash.com/collection/190727/900x700" alt="about" className="w-full h-80 object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-slate-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-bold">Layanan Kami</h3>
        <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="p-6 bg-white rounded-2xl shadow">
              <h4 className="font-semibold">{s.title}</h4>
              <p className="mt-2 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
      <h3 className="text-2xl font-bold">Proyek Unggulan</h3>
      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article key={p.title} className="rounded-2xl overflow-hidden bg-white shadow-lg">
            <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />
            <div className="p-4">
              <h4 className="font-semibold">{p.title}</h4>
              <p className="mt-1 text-slate-600 text-sm">{p.subtitle}</p>
              <div className="mt-4 flex gap-2">
                <a href="#contact" className="text-sm inline-block px-3 py-2 border rounded">Tanya</a>
                <a href="#projects" className="text-sm inline-block px-3 py-2 border rounded">Detail</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" className="bg-slate-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-bold">Tim Kami</h3>
        <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {team.map((m) => (
            <div key={m.name} className="bg-white p-6 rounded-2xl shadow text-center">
              <img src={m.photo} alt={m.name} className="mx-auto rounded-full w-24 h-24 object-cover" />
              <h4 className="mt-4 font-semibold">{m.name}</h4>
              <p className="text-sm text-slate-600">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-16">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold">Kontak</h3>
        <p className="mt-2 text-slate-600">Isi formulir di bawah atau kirim email ke <span className="font-medium">contact@organisasi.id</span></p>
        <form className="mt-6 grid grid-cols-1 gap-4">
          <input className="border p-3 rounded" placeholder="Nama" />
          <input className="border p-3 rounded" placeholder="Email" />
          <textarea className="border p-3 rounded h-32" placeholder="Pesan" />
          <div className="flex justify-end">
            <button type="button" className="px-5 py-3 rounded bg-slate-900 text-white">Kirim</button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>© {new Date().getFullYear()} Organisasi Kita — Semua hak dilindungi</div>
        <div className="text-sm text-slate-300">Alamat kantor • email • telepon</div>
      </div>
    </footer>
  );
}

export default function PortfolioApp() {
  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
