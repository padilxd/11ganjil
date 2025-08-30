"use client";
import Image from "next/image";
import { useState } from "react";

const menuItems = ["home", "about", "skills", "contact"];
const tags = ["Futsal", "Pakis", "Freelance"];
const skills = [
  { label: "Figma / UI Design", value: "30%" },
  { label: "HTML / CSS", value: "40%" },
  { label: "JavaScript", value: "25%" },
  { label: "Editing Video", value: "50%" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0a0f1f] text-gray-100">
      <header className="sticky top-0 bg-[#0d1528] shadow-md border-b border-blue-500 z-50">
        <nav className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Image
              src="/img/padilxd4.jpg"
              alt="PadilXD"
              width={45}
              height={45}
              className="rounded-xl shadow shadow-blue-500"
              priority
            />
            <h1 className="text-lg font-bold text-blue-400">PadilXD</h1>
          </div>

          <ul className="hidden md:flex gap-5 text-sm font-medium">
            {menuItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  className="hover:text-blue-400 transition-colors"
                >
                  {item[0].toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-blue-400 text-2xl"
            aria-label="Toggle menu"
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </nav>

        {menuOpen && (
          <div className="md:hidden bg-[#0d1528] border-t border-blue-500">
            <ul className="flex flex-col items-center gap-3 py-3 text-sm font-medium">
              {menuItems.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    onClick={() => setMenuOpen(false)}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {item[0].toUpperCase() + item.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <section
        id="home"
        className="max-w-4xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">
            Hi! I'm <span className="text-blue-400">Fadhil Hilmi M.P</span>
          </h1>
          <p className="mt-3 text-gray-300">
            Editor Video | Frontend Dev | Fun Creator ✨
          </p>
          <div className="flex gap-3 mt-5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm border border-blue-400 rounded-full text-blue-300 hover:bg-blue-500 hover:text-white transition"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-4 mt-6">
            <a
              href="#skills"
              className="bg-blue-500 text-white px-5 py-2 rounded-full hover:bg-blue-600 transition"
            >
              View Skills
            </a>
            <a
              href="#contact"
              className="border border-blue-400 text-blue-300 px-5 py-2 rounded-full hover:bg-blue-500 hover:text-white transition"
            >
              Contact
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <Image
            src="/img/padilxd.jpg"
            alt="PadilXD"
            width={300}
            height={400}
            className="rounded-2xl shadow-xl shadow-blue-500 hover:scale-105 transition-transform duration-500"
            priority
          />
        </div>
      </section>

      <section
        id="about"
        className="max-w-4xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center"
      >
        <Image
          src="/img/padilxdsong.png"
          alt="Hi There"
          width={350}
          height={250}
          className="rounded-xl shadow-lg shadow-blue-400 hover:scale-105 transition-transform"
        />
        <div>
          <h2 className="text-2xl font-bold mb-3 text-blue-400">Hi There! 👋</h2>
          <p className="text-gray-300 mb-4">
            Aku seorang Frontend Dev yang fokus di pembuatan page, editing video,
            dan konten digital. Suka bikin yang simple tapi impactful.
          </p>
          <a href="#" className="text-blue-400 hover:underline font-medium">
            Download CV 📄
          </a>
        </div>
      </section>

      <section id="skills" className="bg-[#101a33] py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-bold mb-6 text-center text-blue-400">
            My Skills 🚀
          </h3>
          <div className="grid md:grid-cols-2 gap-5">
            {skills.map(({ label, value }) => (
              <Skill key={label} label={label} value={value} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="max-w-4xl mx-auto px-4 py-16 text-center"
      >
        <h4 className="text-2xl font-bold text-blue-400">
          Let’s Work Together 🤝
        </h4>
        <p className="text-gray-300 mt-2">Hubungi aku untuk kolaborasi!</p>
        <a
          href="https://wa.me/6285174070837"
          className="inline-block mt-5 bg-blue-500 px-6 py-3 rounded-full hover:bg-blue-600 transition"
        >
          💬 Chat via WhatsApp
        </a>
      </section>

      <footer className="py-5 text-center text-gray-500 text-sm border-t border-blue-500">
        © {new Date().getFullYear()} PadilXD — All rights reserved.
      </footer>
    </main>
  );
}

function Skill({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span>{label}</span>
        <span className="text-gray-400">{value}</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-3">
        <div
          className="bg-blue-500 h-3 rounded-full"
          style={{ width: value }}
        />
      </div>
    </div>
  );
}
