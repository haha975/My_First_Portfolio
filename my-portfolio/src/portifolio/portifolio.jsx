/*
SETUP (Vite + React + Tailwind v4)
  npm i react-icons tailwindcss @tailwindcss/vite     (add tailwindcss() to vite.config plugins)
Use the supplied index.css as src/index.css and import it in main.jsx.
Put profile.png (transparent background), afya.png and educonnect.png in /public.
*/
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaGitAlt, FaHtml5, FaCss3Alt } from "react-icons/fa6";
import { SiPython, SiCplusplus, SiJavascript, SiTypescript, SiDart, SiReact, SiTailwindcss, SiFlutter } from "react-icons/si";
import { TbApi, TbMail, TbMoon, TbSun, TbMenu2, TbX, TbPlayerPlayFilled, TbExternalLink } from "react-icons/tb";
import pic from '../assets/pic.jpg'
import afyaVideo from "../assets/afyademo.mp4";
import afyaimage from "../assets/afy.image.jpg"
import edu from "../assets/edu.png"
// ---- EDIT YOUR DETAILS HERE ----
const ME = {
  name: "Yehabesha Freheiwot",
  brand: "habesh.dev",
  email: "yfreheiwot@gmail.com",
  github: "https://github.com/haha975",
  linkedin: "https://www.linkedin.com/in/yehabesha-wolde-a31651331/",
  photo: pic,
};

const PROJECTS = [
  {
    name: "Afya",
    type: "Healthcare mobile application",
    program: "A2SV G7 Mobile Development",
    role: "Mobile Developer and UI Designer",
    description: "Afya is a healthcare mobile application that helps patients manage their health information, track medical history, monitor vital signs, and keep their important health records organized in one place.",
    contribution: "Focused on developing the Patient Profile, Vital Signs, and Health Log features, building reusable UI components and integrating backend services to enable patients to manage their personal health information and record their vital health data.",
    tech: [["Flutter", SiFlutter], ["Dart", SiDart]],
    image: afyaimage,
    github: "https://github.com/A2SV-ASTU/Afya", // add repository URL
    live: "",   // button appears only when filled
    video: afyaVideo,  // .mp4 path or YouTube /embed/ URL
  },
  {
    name: "EduConnect",
    type: "Educational web application",
    program: "INSA Summer Camp, Group 19",
    role: "Project Lead and Frontend Developer",
    description: "An educational web application designed to support learning through an interactive and accessible online platform, developed as part of a collaborative team project.",
    contribution: "Led a five-person development team, coordinated frontend development, and built reusable user interface components using React to create a consistent and responsive user experience.",
    tech: [["React", SiReact]],
    image: edu,
    github: "https://github.com/sani7-0/INSA-Summer-Camp-Group-19",
    live: "",
    video: "",
  },
];

const SKILLS = {
  "Programming languages": [["Python", SiPython, "#3776AB"], ["C++", SiCplusplus, "#00599C"], ["JavaScript", SiJavascript, "#D9B800"],  ["Dart", SiDart, "#0175C2"]],
  "Frontend development": [["React", SiReact, "#149ECA"], ["HTML", FaHtml5, "#E34F26"], ["CSS", FaCss3Alt, "#1572B6"], ["Tailwind CSS", SiTailwindcss, "#06B6D4"]],
  "Mobile development": [["Flutter", SiFlutter, "#0468D7"]],
  "Tools and technologies": [["Git", FaGitAlt, "#F05032"], ["GitHub", FaGithub, "currentColor"], ["REST APIs", TbApi, "#2563EB"]],
};

const NAV = [["home", "Home"], ["projects", "Projects"], ["about", "About Me"], ["skills", "Skills"], ["contact", "Contact"]];

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const h2 = "text-3xl font-extrabold tracking-tight sm:text-4xl";
const muted = "text-slate-600 dark:text-slate-300";
const panel = "rounded-2xl border border-blue-100 bg-white dark:border-white/10 dark:bg-[#111d36]";
const primary = "inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-600/25";
const ghost = "inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 px-5 py-3 text-sm font-semibold transition hover:border-blue-600 hover:text-blue-600 dark:border-white/15";

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition duration-700 motion-reduce:transition-none ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"} ${className}`}>
      {children}
    </div>
  );
}

function ProjectCard({ p, onPlay }) {
  const [broken, setBroken] = useState(false);
  return (
    <article className={`${panel} group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/15`}>
      <button onClick={onPlay} aria-label={`Watch ${p.name} demo`} className="relative aspect-video overflow-hidden bg-blue-100 dark:bg-[#1b2d52]">
        {broken ? (
          <span className="grid h-full place-items-start p-4 text-sm font-semibold">{p.name} screenshot</span>
        ) : (
          <img src={p.image} alt={`${p.name} screenshot`} onError={() => setBroken(true)} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        )}
        <span className="absolute inset-0 grid place-items-center bg-slate-900/10 transition group-hover:bg-slate-900/30">
          <span className="grid size-16 place-items-center rounded-full bg-white text-2xl text-blue-700 shadow-xl transition group-hover:scale-110"><TbPlayerPlayFilled /></span>
        </span>
      </button>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">{p.type}, {p.program}</p>
        <h3 className="mt-2 text-xl font-bold sm:text-2xl">{p.name}</h3>
        <p className="mt-2 w-fit rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-500/15 dark:text-blue-200">{p.role}</p>
        <p className={`mt-4 text-sm leading-6 ${muted}`}>{p.description}</p>
        <p className={`mt-2 text-sm leading-6 ${muted}`}>{p.contribution}</p>
        <ul className="my-5 flex flex-wrap gap-2">
          {p.tech.map(([n, Icon]) => (
            <li key={n} className="flex items-center gap-1.5 rounded-md border border-blue-100 px-2.5 py-1 text-xs dark:border-white/10"><Icon className="text-blue-500" />{n}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3">
          {p.github ? (
            <a href={p.github} target="_blank" rel="noreferrer" className={ghost}><FaGithub />GitHub</a>
          ) : (
            <span className={`${ghost} cursor-not-allowed opacity-50`}><FaGithub />GitHub link not added</span>
          )}
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className={primary}>Live demo<TbExternalLink /></a>}
        </div>
      </div>
    </article>
  );
}

function VideoModal({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  const { name, video } = project;
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={`${name} demo`} className="m-auto w-[min(92vw,56rem)] rounded-2xl bg-[#0b1428] p-0 text-white shadow-2xl backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm">
      <div className="flex items-center justify-between px-5 py-3">
        <h3 className="font-bold">{name} demo</h3>
        <button onClick={onClose} aria-label="Close video" className="rounded-lg p-2 hover:bg-white/10"><TbX /></button>
      </div>
      <div className="grid aspect-video place-items-center bg-black">
        {!video ? <p className="text-sm text-slate-300">The demo video hasn’t been added yet.</p>
          : video.includes("/embed/") ? <iframe src={video} title={`${name} demo`} allow="autoplay; fullscreen" allowFullScreen className="h-full w-full" />
          : <video src={video} controls autoPlay playsInline className="h-full w-full" />}
      </div>
    </dialog>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const [playing, setPlaying] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach(([id]) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);

  const links = NAV.map(([id, label]) => (
    <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className={`border-b-2 py-2 text-sm font-medium transition hover:text-blue-600 ${active === id ? "border-blue-600 text-blue-600 dark:text-blue-400" : "border-transparent"}`}>{label}</a>
  ));
  const [first, ...rest] = ME.name.split(" ");

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f8faff] text-slate-900 transition-colors dark:bg-[#0b1428] dark:text-white">
      <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-[#0b1428]/90">
        <nav className={`${wrap} flex h-16 items-center justify-between`}>
          <a href="#home" className="flex items-center gap-2 font-bold"><span className="grid size-8 place-items-center rounded-lg bg-blue-700 text-sm text-white">{ME.name[0].toLowerCase()}.</span>{ME.brand}</a>
          <div className="hidden gap-8 md:flex">{links}</div>
          <div className="flex items-center gap-2">
            <button onClick={() => setDark(!dark)} className="flex items-center gap-2 p-2 text-sm font-medium">{dark ? <TbSun /> : <TbMoon />}<span className="hidden sm:inline">{dark ? "Light mode" : "Dark mode"}</span></button>
            <button onClick={() => setMenu(!menu)} aria-label="Toggle menu" aria-expanded={menu} className="p-2 text-xl md:hidden">{menu ? <TbX /> : <TbMenu2 />}</button>
          </div>
        </nav>
        {menu && (
  <div className={`${wrap} flex flex-col items-stretch gap-2 pb-4 md:hidden`}>
    {links}
  </div>
)}
      </header>

      <main>
        <section id="home" className={`${wrap} scroll-mt-16 py-16 lg:py-24`}>
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div>
              <p className="mb-6 w-fit rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300">● Open to Work</p>
              <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">Hi, I’m<br /><span className="text-blue-700 dark:text-blue-400">{first} {rest.join(" ")}.</span></h1>
              <p className="mt-6 font-bold">Computer Science & Engineering Student | Software Developer</p>
              <p className={`mt-3 max-w-md leading-7 ${muted}`}>I build thoughtful software that makes complex things feel simple. Currently exploring distributed systems and building for the web.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className={primary}>View My Projects →</a>
                <a href="#contact" className={ghost}>Contact Me <TbMail /></a>
              </div>
            </div>
            <div className="relative mx-auto aspect-square w-[min(75vw,24rem)] sm:w-[min(65vw,24rem)] md:w-full md:max-w-sm">
              <div className="absolute -inset-5 rounded-full border border-dashed border-blue-300/60" />
              <div className="absolute inset-0 rounded-full border-8 border-white bg-blue-100 shadow-2xl shadow-blue-600/20 dark:border-[#1b2d52] dark:bg-blue-200" />
              <div className="absolute inset-x-0 bottom-0 h-[110%] overflow-hidden rounded-b-full">
                <img
  src={ME.photo}
  alt={ME.name}
  className="profile-image"
/>
              </div>
              <span className="absolute -right-4 top-6 text-3xl text-blue-500">✦</span>
              <span className="absolute -left-6 bottom-20 size-3 rounded-full bg-blue-500" />
              <div className={`${panel} absolute -bottom-4 right-0 px-4 py-3 shadow-lg`}>
                <p className={`text-xs ${muted}`}>Currently learning</p>
                <p className="text-sm font-bold">Distributed systems</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-16 bg-white py-16 dark:bg-[#0f1a30]">
          <Reveal className={wrap}>
            <h2 className={h2}>Selected work</h2>
            <p className={`mt-2 ${muted}`}>Two team and program projects in mobile and web development.</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {PROJECTS.map((p) => <ProjectCard key={p.name} p={p} onPlay={() => setPlaying(p)} />)}
            </div>
          </Reveal>
        </section>

        <section id="about" className="scroll-mt-16 py-16">
          <Reveal className={`${wrap} grid gap-10 lg:grid-cols-2`}>
            <div>
              <p className="mb-3 text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400">ABOUT ME</p>
              <h2 className={h2}>A little about who I am</h2>
              <p className={`mt-5 text-base leading-7 sm:text-lg sm:leading-8 ${muted}`}>I'm a fourth-year Computer Science and Engineering student passionate about software development and problem-solving. I have experience in frontend and mobile development using React, JavaScript, Python, Flutter, and Dart, alongside a strong foundation in Data Structures and Algorithms, having solved 400+ problems across LeetCode and Codeforces. Through projects and programs like A2SV, I've strengthened my technical, teamwork, and leadership skills. I enjoy tackling challenging problems, learning new technologies, and building software that makes a meaningful impact.</p>
            </div>
            <dl className="grid content-center gap-4 sm:grid-cols-2">
              {[["Education", "Adama Science and Technology University", "sm:col-span-2 border-l-4 !border-l-blue-600"], ["Degree", "Computer Science and Engineering", ""], ["Expected graduation", "2028", ""]].map(([k, v, c]) => (
                <div key={k} className={`${panel} p-5 ${c}`}><dt className={`text-sm ${muted}`}>{k}</dt><dd className="mt-1 text-lg font-bold">{v}</dd></div>
              ))}
              <div className={`${panel} p-5 sm:col-span-2`}>
                <dt className={`text-sm ${muted}`}>Interests</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {["Software Engineering", "Problem Solving", "Web Development", "Mobile Development"].map((i) => <span key={i} className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-800 dark:bg-blue-500/15 dark:text-blue-200">{i}</span>)}
                </dd>
              </div>
            </dl>
          </Reveal>
        </section>

        <section id="skills" className="scroll-mt-16 bg-white py-16 dark:bg-[#0f1a30]">
          <Reveal className={wrap}>
            <h2 className={h2}>Technical skills</h2>
            <div className="mt-8 space-y-8">
              {Object.entries(SKILLS).map(([group, items]) => (
                <div key={group} className="grid gap-4 border-t border-blue-100 pt-6 dark:border-white/10 lg:grid-cols-[14rem_1fr]">
                  <h3 className="font-bold">{group}</h3>
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                    {items.map(([n, Icon, color]) => (
                      <li key={n} className={`${panel} group flex h-28 flex-col items-center justify-center gap-3 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/25`}>
                        <Icon aria-hidden style={{ color }} className="text-4xl transition group-hover:scale-110" />
                        <span className="text-sm font-semibold">{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="contact" className="scroll-mt-16 py-16">
  <Reveal className={wrap}>
    <div className="text-center">
      <p className="mb-3 text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400">
        GET IN TOUCH
      </p>

      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
        Let's build something meaningful together.
      </h2>

      <p className={`mx-auto mt-4 max-w-lg leading-7 ${muted}`}>
        I'm always open to discussing software engineering opportunities,
        collaborating on interesting projects, or connecting with fellow developers.
        Feel free to reach out!
      </p>

      

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href={ME.github} target="_blank" rel="noreferrer" className={ghost}>
          <FaGithub className="text-lg" /> GitHub
        </a>

        <a href={ME.linkedin} target="_blank" rel="noreferrer" className={ghost}>
          <FaLinkedin className="text-lg" /> LinkedIn
        </a>

        <a href={`mailto:${ME.email}`} className={ghost}>
          <TbMail className="text-lg" /> Email
        </a>
      </div>
    </div>
  </Reveal>
</section>
      </main>

      <footer className={`${wrap} flex flex-wrap justify-between gap-3 border-t border-blue-100 py-6 text-sm dark:border-white/10`}>
        <p>© {new Date().getFullYear()} {ME.name}</p>
        <a href="#home" className="font-semibold text-blue-600 dark:text-blue-400">Back to top ↑</a>
      </footer>

      {playing && <VideoModal project={playing} onClose={() => setPlaying(null)} />}
    </div>
  );
}
