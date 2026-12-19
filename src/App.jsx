import { supabase } from './supabase';
import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  ArrowUp,
  ArrowUpRight, 
  Cpu, 
  Layers, 
  Database, 
  Mail, 
  ChevronRight, 
  Sparkles, 
  Menu, 
  X, 
  Code2, 
  User, 
  Wrench, 
  Briefcase, 
  Boxes, 
  Send,
  Award,
  Calendar,
  Building2,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Eye,
  MessageSquare,
  HelpCircle,
  XCircle,
  RotateCcw,
  Trophy,
  Play
} from 'lucide-react';

// Fisher-Yates Shuffle — untuk mengacak urutan soal & opsi jawaban kuis
function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Hook Reveal-on-Scroll — Animasi Muncul Halus Saat Elemen Masuk Viewport
function useReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

// Brand SVG Icons
const TechIcons = {
  JavaScript: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128" fill="none">
      <path d="M0 0h128v128H0z" fill="#F7DF1E"/>
      <path d="M67.312 102.106c1.35 2.146 3.123 3.82 5.344 5.02 2.221 1.2 4.908 1.802 8.062 1.802 3.123 0 5.617-.557 7.482-1.671 1.865-1.114 2.798-2.614 2.798-4.5 0-1.415-.558-2.614-1.672-3.597-1.115-.985-2.906-1.843-5.372-2.574l-6.852-2.023c-4.48-1.328-7.854-3.23-10.122-5.706-2.268-2.476-3.402-5.77-3.402-9.882 0-3.342.921-6.275 2.763-8.8 1.842-2.525 4.417-4.477 7.726-5.856 3.308-1.378 7.153-2.068 11.535-2.068 4.298 0 8.062.772 11.291 2.316 3.23 1.544 5.753 3.738 7.57 6.582l-9.155 5.885c-1.258-1.97-2.738-3.39-4.44-4.26-1.702-.87-3.694-1.306-5.976-1.306-2.525 0-4.52.473-5.986 1.418-1.465.945-2.198 2.23-2.198 3.855 0 1.287.525 2.37 1.576 3.25 1.05.88 2.748 1.684 5.093 2.41l6.765 2.11c5.093 1.545 8.878 3.666 11.354 6.365 2.476 2.7 3.714 6.177 3.714 10.432 0 3.77-.969 7.027-2.907 9.771-1.938 2.743-4.664 4.803-8.179 6.18-3.515 1.377-7.618 2.066-12.308 2.066-5.617 0-10.372-.98-14.265-2.94-3.893-1.96-6.852-4.87-8.877-8.73l9.803-5.748zM18.728 103.541l9.537-5.834c1.196 1.942 2.41 3.257 3.642 3.946 1.232.688 2.756 1.033 4.57 1.033 2.146 0 3.834-.64 5.064-1.92 1.23-1.28 1.845-3.69 1.845-7.23V61.127H55.43v32.684c0 6.643-1.637 11.724-4.912 15.244-3.275 3.52-8.03 5.28-14.265 5.28-4.717 0-8.835-1.045-12.355-3.136-3.52-2.091-5.244-4.641-5.17-7.658z" fill="#000"/>
    </svg>
  ),
  ReactJS: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6 animate-[spin_12s_linear_infinite]" viewBox="-11.5 -10.232 23 20.463" fill="none">
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
      <g stroke="#61DAFB" strokeWidth="1">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  ),
  PHP: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
      <path fill="#777BB4" d="M124.975 44.573c-3.08-9.083-9.52-13.626-19.324-13.626H71.493c-2.427 0-4.668 1.587-5.578 3.949l-19.418 50.41a4.939 4.939 0 0 0 .653 4.845c1.12 1.4 2.893 2.217 4.725 2.217h16.892a4.987 4.987 0 0 0 4.678-3.296l4.668-12.13h10.453c13.065 0 23.33-4.019 30.795-12.06 7.466-8.04 9.473-17.65 6.014-28.309zm-26.688 23.518c-3.733 4.019-9.146 6.014-16.238 6.014h-8.026l6.859-17.75h9.426c6.066 0 9.894 1.587 11.48 4.759 1.587 3.173.747 6.816-3.488 11.233zM53.483 44.573C50.403 35.49 43.963 30.947 34.16 30.947H0L.093 32.813l16.145 42.043H5.786a4.992 4.992 0 0 0-4.678 3.297L.093 80.916l19.418 50.41c.91 2.362 3.151 3.949 5.578 3.949h16.892a4.987 4.987 0 0 0 4.678-3.296l4.668-12.13h10.453c13.065 0 23.33-4.019 30.795-12.06 7.466-8.04 9.473-17.65 6.014-28.309-3.08-9.083-9.52-13.626-19.324-13.626H59.061l-5.578 14.629zm-7.606 23.518c-3.733 4.019-9.146 6.014-16.238 6.014h-8.026l6.859-17.75h9.426c6.066 0 9.894 1.587 11.48 4.759 1.587 3.173.747 6.816-3.488 11.233z"/>
    </svg>
  ),
  Python: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M63.086 0c-15.176 0-24.316 2.146-28.697 6.43-5.253 5.143-5.553 10.669-5.553 23.237v10.521h34.805v5.115H17.848C5.28 45.303 0 52.88 0 64.094c0 12.33 3.923 20.307 15.656 20.307h9.096V73.498c0-10.233 8.799-19.043 19.043-19.043h34.783c8.434 0 15.422-7.234 15.422-15.656V15.656C93.999 5.424 85.342 0 63.086 0zm-10.27 9.842a4.417 4.417 0 1 1 .004 8.835 4.417 4.417 0 0 1-.004-8.835z"/>
      <path fill="#FFD43B" d="M64.914 128c15.176 0 24.316-2.146 28.697-6.43 5.253-5.143 5.553-10.669 5.553-23.237V87.812H64.359v-5.115h45.793c12.568 0 17.848-7.577 17.848-18.791 0-12.33-3.923-20.307-15.656-20.307h-9.096v10.903c0 10.233-8.799 19.043-19.043 19.043H49.479c-8.434 0-15.422 7.234-15.422 15.656v23.146C34.057 122.576 42.714 128 64.914 128zm10.27-9.842a4.417 4.417 0 1 1-.004-8.835 4.417 4.417 0 0 1 .004 8.835z"/>
    </svg>
  ),
  Laravel: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
      <path fill="#FF2D20" d="M117.8 28.6L68.5 0.2c-2.8-1.6-6.2-1.6-9 0L10.2 28.6C7.4 30.2 5.7 33.2 5.7 36.4v56.8c0 3.2 1.7 6.2 4.5 7.8l49.3 28.4c2.8 1.6 6.2 1.6 9 0l49.3-28.4c2.8-1.6 4.5-4.6 4.5-7.8V36.4c0-3.2-1.7-6.2-4.5-7.8zm-53.8 89.2L16.2 90.6V39.9l47.8 27.2v50.7zm4.3-58.5L20.8 32.4 64 7.5l43.2 24.9-38.9 26.9zm43.5 31.3L68.3 117.8V67.1l43.5-27.2v50.7z"/>
    </svg>
  ),
  Java: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
      <path fill="#EA2D2E" d="M46.7 101.4s-9.4 1.5 6.7 2.1c19.6.8 30.4-1.3 30.4-1.3s-4.3 2.6-13.8 4.1c-13.9 2.2-31.5 2.1-41.5-.7-3.8-1.1 4.5-3.8 18.2-4.2zm-2.8-15.6s-10.9 2.3 4.6 2.8c18.5.6 36.3-1.6 36.3-1.6s-5.2 2.3-15.5 3.8c-15.2 2.2-38 2.6-47.5-.7-4.4-1.5 7-4.1 22.1-4.3zm21.4-23.7c4.6 5.3-1.2 10.3-1.2 10.3s11.5-5.9 6.2-13.2c-5.2-7.1-9.2-10.7 12.3-22.9 0 0-25 6.4-17.3 25.8zm27.4 34.6c-4.4 3.4-21.7 5.6-36.9 2.4-5.3-1.1-1.3-3.4 1.1-3.6 9.8-.7 19.3-.9 28.9.2 3.1.4 6.9.7 6.9 1z"/>
      <path fill="#5382A1" d="M84.4 79.5c12.2-6.3 6.6-17.8 6.6-17.8s-3.5 5.8-12.8 8.4c-9.9 2.8-16.7 1.4-29.2-2.1-9-2.5-18.4-1.6-18.4-1.6s3.8 2.6 13.9 4.3c15.7 2.6 26.6 4.7 39.9 8.8zm-11.8-49.3c5.3 6.1-3.6 15.6-3.6 15.6s9.7-7.7 4.7-14.7c-5.3-7.4-6.4-11.5 8.6-21.4 0 0-18.7 8.3-9.7 20.5z"/>
    </svg>
  ),
  C: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
      <path fill="#00599C" d="M116.4 89.2c-8.9 15.4-25.5 25.8-44.5 25.8-28.7 0-52-23.3-52-52s23.3-52 52-52c19 0 35.6 10.4 44.5 25.8l-19.1 11c-5.5-9.6-15.7-16-27.4-16-17.2 0-31.2 14-31.2 31.2s14 31.2 31.2 31.2c11.7 0 21.9-6.4 27.4-16l19.1 11z"/>
    </svg>
  ),
  CSharp: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
      <path fill="#239120" d="M116.4 89.2c-8.9 15.4-25.5 25.8-44.5 25.8-28.7 0-52-23.3-52-52s23.3-52 52-52c19 0 35.6 10.4 44.5 25.8l-19.1 11c-5.5-9.6-15.7-16-27.4-16-17.2 0-31.2 14-31.2 31.2s14 31.2 31.2 31.2c11.7 0 21.9-6.4 27.4-16l19.1 11z"/>
      <path fill="#239120" d="M103 44h5v12h12v5h-12v12h-5V61H91v-5h12V44zm-18 6h4v12h12v4H89v12h-4V66H73v-4h12V50z"/>
    </svg>
  ),
  HTML5: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
      <path fill="#E34F26" d="M13.5 0l10.4 116.6 40.1 11.4 40.1-11.4 10.4-116.6H13.5z"/>
      <path fill="#EF652A" d="M64 10.5v106.8l30.9-8.8 8.1-98H64z"/>
      <path fill="#ECECEC" d="M64 49.3H46.7l-1.2-13.6H64V22.2H31.1l3.5 40.7H64V49.3zm0 37.1l-15.3-4.1-.9-11.1H34.4l1.9 22.3 27.7 7.7V86.4z"/>
      <path fill="#FFF" d="M64 49.3h17.3l-1.6 18.5-15.7 4.2v14.4l27.7-7.7.3-3.6 2.9-32.9.6-6.5.6-6.4H64v13.6z"/>
    </svg>
  ),
  CSS3: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
      <path fill="#1572B6" d="M13.5 0l10.4 116.6 40.1 11.4 40.1-11.4 10.4-116.6H13.5z"/>
      <path fill="#33A9DC" d="M64 10.5v106.8l30.9-8.8 8.1-98H64z"/>
      <path fill="#ECECEC" d="M64 49.3H46.7l-1.2-13.6H64V22.2H31.1l3.5 40.7H64V49.3zm0 37.1l-15.3-4.1-.9-11.1H34.4l1.9 22.3 27.7 7.7V86.4z"/>
      <path fill="#FFF" d="M64 49.3h17.3l-1.6 18.5-15.7 4.2v14.4l27.7-7.7.3-3.6 2.9-32.9.6-6.5.6-6.4H64v13.6z"/>
    </svg>
  ),
  MySQL: () => (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
      <path fill="#00758F" d="M37.3 35.8c-2.3 3.9-3.9 9.3-4.2 14.5 5.6-3.8 11.8-6.1 18.1-6.7-3.9-3.8-9-6.3-13.9-7.8zm53.4 0c-4.9 1.5-10 4-13.9 7.8 6.3.6 12.5 2.9 18.1 6.7-.3-5.2-1.9-10.6-4.2-14.5zM64 53.4c-9.1 0-17.7 2.7-25 7.6 7.4 5 16 7.7 25 7.7s17.6-2.7 25-7.7c-7.3-4.9-15.9-7.6-25-7.6z"/>
    </svg>
  ),
  LinkedIn: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  ),
  Instagram: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="igGradientBtn" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEE411"/>
          <stop offset="25%" stopColor="#FB5B32"/>
          <stop offset="50%" stopColor="#E8354F"/>
          <stop offset="75%" stopColor="#C22F97"/>
          <stop offset="100%" stopColor="#7638D8"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#igGradientBtn)"/>
      <rect x="6" y="6" width="12" height="12" rx="4" stroke="#fff" strokeWidth="1.6" fill="none"/>
      <circle cx="12" cy="12" r="3.1" stroke="#fff" strokeWidth="1.6" fill="none"/>
      <circle cx="17" cy="7" r="1.1" fill="#fff"/>
    </svg>
  )
};

const marqueeList1 = [
  { name: "JavaScript", role: "Frontend & Node", Icon: TechIcons.JavaScript, border: "hover:border-yellow-500/60" },
  { name: "React JS", role: "SPA Architecture", Icon: TechIcons.ReactJS, border: "hover:border-cyan-500/60" },
  { name: "PHP", role: "API Backend", Icon: TechIcons.PHP, border: "hover:border-indigo-500/60" },
  { name: "Laravel", role: "MVC Framework", Icon: TechIcons.Laravel, border: "hover:border-red-500/60" },
  { name: "Python", role: "AI & Automation", Icon: TechIcons.Python, border: "hover:border-blue-500/60" }
];

const marqueeList2 = [
  { name: "MySQL", role: "Relational DB", Icon: TechIcons.MySQL, border: "hover:border-teal-500/60" },
  { name: "Java", role: "Enterprise OOP", Icon: TechIcons.Java, border: "hover:border-orange-500/60" },
  { name: "C#", role: ".NET Software", Icon: TechIcons.CSharp, border: "hover:border-emerald-500/60" },
  { name: "C", role: "Low-level Systems", Icon: TechIcons.C, border: "hover:border-sky-500/60" },
  { name: "HTML5 / CSS3", role: "Semantic Layout", Icon: TechIcons.HTML5, border: "hover:border-amber-500/60" }
];

// Penjelasan Detail Tiap Bahasa/Teknologi + Contoh Kode
const skillDetails = {
  "JavaScript": {
    fileName: "app.js",
    description: "Bahasa inti yang saya pakai untuk logika interaktif di browser maupun server (Node.js). Saya terbiasa memanipulasi DOM, memanggil fetch API, dan mengelola alur data asynchronous di berbagai proyek web.",
    descriptionEn: "I use JavaScript for interactive browser features and Node.js services, from DOM updates to API requests and asynchronous data flows.",
    code: `// Contoh async fetch data dari API
async function getData(url) {
  const res = await fetch(url);
  const data = await res.json();
  return data;
}`
  },
  "React JS": {
    fileName: "App.jsx",
    description: "Library favorit saya untuk membangun antarmuka SPA berbasis komponen. Saya terbiasa memakai hooks (useState, useEffect), state management, dan integrasi API secara real-time — termasuk website portofolio ini sendiri.",
    descriptionEn: "I build component-based interfaces with React. This portfolio uses hooks, state management and API integrations.",
    code: `// Komponen counter sederhana
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}`
  },
  "PHP": {
    fileName: "index.php",
    description: "Bahasa backend yang saya gunakan untuk membangun REST API dan logika sisi server, sering saya padukan dengan MySQL di lingkungan Laragon untuk proyek kampus maupun pribadi.",
    descriptionEn: "I use PHP for REST APIs and server-side logic, often with MySQL and Laragon for coursework and personal projects.",
    code: `<?php
// Endpoint API sederhana
function getUser($id) {
  $user = DB::table('users')->find($id);
  return json_encode($user);
}`
  },
  "Laravel": {
    fileName: "UserController.php",
    description: "Framework PHP favorit saya untuk backend terstruktur — routing, Eloquent ORM, migration, dan REST API dengan pola MVC yang rapi dan mudah dikembangkan.",
    descriptionEn: "I use Laravel for routing, Eloquent models, migrations and REST APIs built around MVC.",
    code: `class UserController extends Controller {
  public function index() {
    $users = User::where('active', 1)->get();
    return response()->json($users);
  }
}`
  },
  "Python": {
    fileName: "main.py",
    description: "Saya gunakan untuk automasi, pemrosesan data, dan computer vision (OpenCV, YOLO) — termasuk pipeline deteksi cacat produk berbasis AI di salah satu proyek industri saya.",
    descriptionEn: "I use Python for automation, data processing and computer vision, including an OpenCV and YOLO pipeline for detecting manufacturing defects.",
    code: `# Fungsi klasifikasi gambar sederhana
def classify(image):
    prediction = model.predict(image)
    return prediction.argmax()`
  },
  "MySQL": {
    fileName: "query.sql",
    description: "Database relasional utama yang saya pakai untuk merancang skema, optimasi query, dan integrasi data pada sistem berskala industri maupun akademik.",
    descriptionEn: "I design relational schemas, tune queries and integrate data for industrial systems and academic projects in MySQL.",
    code: `SELECT name, email FROM users
WHERE status = 'active'
ORDER BY created_at DESC
LIMIT 10;`
  },
  "Java": {
    fileName: "Main.java",
    description: "Saya pelajari untuk memahami pemrograman berorientasi objek (OOP) tingkat enterprise, struktur data, dan algoritma secara lebih mendalam.",
    descriptionEn: "Studying Java helped me explore object-oriented programming, data structures and algorithms.",
    code: `public class Main {
  public static void main(String[] args) {
    int total = 0;
    for (int i = 1; i <= 10; i++) total += i;
    System.out.println(total);
  }
}`
  },
  "C#": {
    fileName: "Program.cs",
    description: "Saya pakai untuk memahami ekosistem .NET dan pengembangan software berbasis OOP, termasuk struktur data dan logika aplikasi desktop/enterprise.",
    descriptionEn: "I use C# to explore .NET, object-oriented design and desktop application logic.",
    code: `public class Program {
  public static void Main() {
    var items = new List<int> {1, 2, 3};
    foreach (var item in items)
      Console.WriteLine(item);
  }
}`
  },
  "C": {
    fileName: "main.c",
    description: "Fondasi saya dalam memahami manajemen memori dan logika pemrograman tingkat rendah (low-level systems) — dasar penting sebelum mempelajari bahasa modern lainnya.",
    descriptionEn: "C taught me memory management and low-level programming fundamentals.",
    code: `#include <stdio.h>
int main() {
  int sum = 0;
  for (int i = 1; i <= 10; i++) sum += i;
  printf("Total: %d", sum);
  return 0;
}`
  },
  "HTML5 / CSS3": {
    fileName: "index.html",
    description: "Pondasi setiap antarmuka web yang saya bangun — struktur semantik dengan HTML5 dan styling modern menggunakan CSS3 (flexbox, grid, hingga animasi kustom).",
    descriptionEn: "I build semantic interfaces with HTML and style them with CSS Grid, Flexbox and custom animations.",
    code: `<div class="card">
  <h2>Hello World</h2>
</div>

<style>
.card { padding: 1rem; border-radius: 12px; }
</style>`
  }
};

// Highlighter Kode Ringan
function highlightCode(code) {
  let escaped = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  escaped = escaped.replace(/(\/\/.*|#(?!include).*)$/gm, '<span class="text-slate-500 italic">$1</span>');
  escaped = escaped.replace(/("(?:[^"\\]|\\.)*"|'.*?'|`[^`]*`)/g, '<span class="text-emerald-300">$1</span>');

  const keywords = [
    "function", "return", "const", "let", "var", "if", "else", "for", "while",
    "class", "public", "private", "static", "void", "int", "string", "def",
    "import", "from", "new", "extends", "using", "include", "printf", "echo",
    "SELECT", "FROM", "WHERE", "ORDER", "BY", "LIMIT", "async", "await", "foreach"
  ];
  const kwRegex = new RegExp(`\\b(${keywords.join("|")})\\b`, "g");
  escaped = escaped.replace(kwRegex, '<span class="text-purple-400 font-semibold">$1</span>');
  escaped = escaped.replace(/\b(\d+)\b/g, '<span class="text-orange-300">$1</span>');

  return escaped;
}

function CodeBlock({ code, fileName }) {
  return (
    <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-[#0a0e17] shadow-inner">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#11172a] border-b border-slate-700/60">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        <span className="ml-3 text-[11px] font-mono text-slate-400">{fileName}</span>
      </div>
      <pre className="p-4 sm:p-5 overflow-x-auto text-[13px] leading-relaxed">
        <code
          className="font-mono text-slate-300"
          dangerouslySetInnerHTML={{ __html: highlightCode(code) }}
        />
      </pre>
    </div>
  );
}

const orbitSkills = [
  { name: "JavaScript", Icon: TechIcons.JavaScript, glow: "shadow-yellow-500/40 border-yellow-500/50" },
  { name: "React JS", Icon: TechIcons.ReactJS, glow: "shadow-cyan-500/40 border-cyan-500/50" },
  { name: "PHP", Icon: TechIcons.PHP, glow: "shadow-indigo-500/40 border-indigo-500/50" },
  { name: "Laravel", Icon: TechIcons.Laravel, glow: "shadow-red-500/40 border-red-500/50" },
  { name: "Python", Icon: TechIcons.Python, glow: "shadow-blue-500/40 border-blue-500/50" },
  { name: "MySQL", Icon: TechIcons.MySQL, glow: "shadow-teal-500/40 border-teal-500/50" },
  { name: "Java", Icon: TechIcons.Java, glow: "shadow-orange-500/40 border-orange-500/50" },
  { name: "C#", Icon: TechIcons.CSharp, glow: "shadow-emerald-500/40 border-emerald-500/50" },
  { name: "C", Icon: TechIcons.C, glow: "shadow-sky-500/40 border-sky-500/50" },
  { name: "HTML5", Icon: TechIcons.HTML5, glow: "shadow-amber-500/40 border-amber-500/50" },
  { name: "CSS3", Icon: TechIcons.CSS3, glow: "shadow-blue-500/40 border-blue-500/50" }
];

function getBoxPerimeterPoint(progress, width, height, gapX, gapY) {
  const w = width + gapX * 2;
  const h = height + gapY * 2;
  const perimeter = 2 * (w + h);
  let d = ((progress % 1) + 1) % 1 * perimeter;

  const halfW = w / 2;
  const halfH = h / 2;

  if (d < w) return { x: -halfW + d, y: -halfH };
  d -= w;
  if (d < h) return { x: halfW, y: -halfH + d };
  d -= h;
  if (d < w) return { x: halfW - d, y: halfH };
  d -= w;
  return { x: -halfW, y: halfH - d };
}

function OrbitSkillsRing({ dims, viewportW }) {
  const itemRefs = useRef([]);
  const progressRef = useRef(0);

  const isMobile = viewportW < 640;
  const isTablet = viewportW < 1024;
  
  const gapX = isMobile ? 32 : isTablet ? 42 : 52;
  const gapY = isMobile ? 36 : isTablet ? 48 : 56;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      itemRefs.current.forEach((node, i) => {
        if (!node) return;
        const pos = getBoxPerimeterPoint(i / orbitSkills.length, dims.w, dims.h, gapX, gapY);
        node.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 20px) translate(-50%, -50%)`;
      });
      return;
    }
    let frame;
    let last = performance.now();
    const tick = (now) => {
      const dt = now - last;
      last = now;
      progressRef.current = (progressRef.current + dt * 0.000023) % 1;

      const n = orbitSkills.length;
      for (let i = 0; i < n; i++) {
        const node = itemRefs.current[i];
        if (!node) continue;
        const itemOffset = i / n;
        const pos = getBoxPerimeterPoint(progressRef.current + itemOffset, dims.w, dims.h, gapX, gapY);
        node.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 20px) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [dims.w, dims.h, gapX, gapY]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30 preserve-3d">
      <div className="relative w-0 h-0 preserve-3d">
        {orbitSkills.map((skill, i) => (
          <div
            key={skill.name}
            ref={(el) => (itemRefs.current[i] = el)}
            className="absolute top-1/2 left-1/2 pointer-events-auto"
          >
            <div
              className={`hover-shine flex items-center gap-1.5 px-2.5 py-2 sm:px-3 sm:py-2 rounded-2xl border bg-gradient-to-b from-[#131b2e]/95 to-[#0a0e18]/95 backdrop-blur-xl shadow-md ring-1 ring-white/5 ${skill.glow} hover:scale-105 hover:z-50 transition-transform cursor-pointer`}
              title={skill.name}
            >
              <skill.Icon />
              <span className="hidden md:inline text-[11px] font-bold text-white whitespace-nowrap">
                {skill.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const experienceData = [
  {
    role: "Full-Stack & Industrial Software Developer",
    organization: "Politeknik STMI Jakarta",
    period: "2024 - Sekarang",
    tag: "Academic & Systems",
    description: "Mengembangkan sistem Production Planning Control (PPC), integrasi presensi RFID, dan modul inferensi deteksi cacat manufaktur.",
    descriptionEn: "Developed production planning and control software, RFID attendance integration and a defect detection module for manufacturing.",
    skills: ["React", "Laravel", "MySQL", "Python", "FastAPI"]
  },
  {
    role: "Full-Stack Developer",
    organization: "PT Gemala Kempa Daya",
    period: "2026 - Sekarang",
    tag: "Internship",
    description: "Mengembangkan aplikasi web internal di Divisi IT menggunakan Laravel 8 dan Python serta mengintegrasikan basis data PostgreSQL dan Oracle.",
    descriptionEn: "Developed internal web applications in the IT division using Laravel 8 and Python and integrated PostgreSQL and Oracle databases.",
    skills: ["PostgreSQL", "Oracle", "Python", "Laravel 8"]
  },
  {
    role: "Core Technical & Committee Coordinator",
    organization: "HIMASIS STMI Jakarta",
    period: "2024 - 2026",
    tag: "Organization",
    description: "Mengkoordinasikan infrastruktur teknis, manajemen operasional event tahunan TWITER MAZE, dan publikasi program kerja.",
    descriptionEn: "Coordinated technical infrastructure, operations for the annual TWITER MAZE event and communications for committee programs.",
    skills: ["Team Leadership", "Project Coordination", "Web Management"]
  }
];

const experienceStyleMap = {
  "Academic & Systems": {
    Icon: Building2,
    dot: "border-emerald-400 shadow-emerald-500/50",
    tagPill: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    cardHover: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    titleHover: "group-hover:text-emerald-400",
    iconColor: "text-emerald-400"
  },
  "Internship": {
    Icon: Briefcase,
    dot: "border-cyan-400 shadow-cyan-500/50",
    tagPill: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    cardHover: "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    titleHover: "group-hover:text-cyan-400",
    iconColor: "text-cyan-400"
  },
  "Organization": {
    Icon: Award,
    dot: "border-pink-400 shadow-pink-500/50",
    tagPill: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    cardHover: "hover:border-pink-500/50 hover:shadow-pink-500/10",
    titleHover: "group-hover:text-pink-400",
    iconColor: "text-pink-400"
  }
};

function ExperienceItem({ t, exp, index }) {
  const isEven = index % 2 === 0;
  const [ref, visible] = useReveal(0.15);
  const style = experienceStyleMap[exp.tag] || experienceStyleMap["Academic & Systems"];
  const TagIcon = style.Icon;

  const card = (
    <div className={`p-6 sm:p-7 rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900/70 to-[#0b0f19] ${style.cardHover} hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 group text-left`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className={`text-xs font-mono px-3 py-1 rounded-full border ${style.tagPill}`}>
          {exp.tag}
        </span>
        <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
          <Calendar size={13} className={style.iconColor} /> {t(exp.period, exp.period.replace("Sekarang", "Present"))}
        </span>
      </div>
      <h3 className={`text-lg sm:text-xl font-bold text-white ${style.titleHover} transition-colors mb-1`}>
        {exp.role}
      </h3>
      <div className="text-sm font-medium text-slate-300 flex items-center gap-1.5 mb-3">
        <Building2 size={15} className={style.iconColor} /> {exp.organization}
      </div>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">
        {t(exp.description, exp.descriptionEn)}
      </p>
      <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/80">
        {exp.skills.map((s, i) => (
          <span key={i} className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/40">
            {s}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <div ref={ref} className="relative grid grid-cols-1 md:grid-cols-2 items-center">
      <div
        className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#07080d] border-2 ${style.dot} z-20 flex items-center justify-center shadow-lg transition-all duration-500 ${
          visible ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        <TagIcon size={14} className={style.iconColor} />
      </div>

      {!isEven ? (
        <div
          className={`pl-16 md:pl-0 md:pr-12 w-full transition-all duration-700 ease-out ${
            visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
          }`}
        >
          {card}
        </div>
      ) : (
        <div className="hidden md:block" />
      )}

      {isEven ? (
        <div
          className={`pl-16 md:pl-12 md:pr-0 w-full md:col-start-2 transition-all duration-700 ease-out ${
            visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          }`}
        >
          {card}
        </div>
      ) : (
        <div className="hidden md:block" />
      )}
    </div>
  );
}

const certificatesData = [
  {
    id: 1,
    title: "Juara 2 - Line Follower Close National Contest",
    titleEn: "Second Place – Line Follower Close National Contest",
    issuer: "COKRO APP / Politeknik APP Jakarta",
    year: "2024",
    code: "CERT-LF-APP-2024",
    tag: "Robotics & Competition",
    image: "/sertifikat/Sertif1.JPG"
  },
  {
    id: 2,
    title: "Peserta Line Follower Umum - Electronics Open Robotic",
    titleEn: "Line Follower Participant – Electronics Open Robotic",
    issuer: "Universitas Negeri Jakarta (UNJ)",
    year: "2024",
    code: "162/SRT/EOR/KU/BEMPTRO/XII/2024",
    tag: "Robotics & Hardware",
    image: "/sertifikat/Sertif2.JPG"
  },
  {
    id: 3,
    title: "Panitia Study Club: From Zero to be a Fullstack with Himasis",
    titleEn: "Study Club Organizer – From Zero to be a Fullstack with Himasis",
    issuer: "HIMASIS Politeknik STMI Jakarta",
    year: "2025",
    code: "CERT-SC-HMS-2025",
    tag: "Organization & Mentoring",
    image: "/sertifikat/Sertif3.JPG"
  },
  {
    id: 4,
    title: "Panitia TWITER (JURASSIC) HIMASIS STMI Jakarta",
    titleEn: "TWITER (JURASSIC) Committee – HIMASIS STMI Jakarta",
    issuer: "HIMASIS Politeknik STMI Jakarta",
    year: "2024",
    code: "CERT-TWITER-2024",
    tag: "Event & Organization",
    image: "/sertifikat/Sertif4.JPG"
  },
  {
    id: 5,
    title: "Peserta Pembuatan Sistem Database Perusahaan",
    titleEn: "Participant – Enterprise Database Development",
    issuer: "PT Gayu Pangestu Wicaksono",
    year: "2025",
    code: "CERT-DB-GPW-2025",
    tag: "Database & Industry",
    image: "/sertifikat/Sertif5.JPG"
  },
  {
    id: 6,
    title: "Panitia Kompetisi Nasional REACTOR STMI Jakarta",
    titleEn: "REACTOR National Competition Committee – STMI Jakarta",
    issuer: "Politeknik STMI Jakarta",
    year: "2025",
    code: "CERT-REACTOR-2025",
    tag: "National Event Committee",
    image: "/sertifikat/Sertif6.JPG"
  }
];

const quizQuestionsPool = [
  {
    id: 1,
    question: "Bahasa pemrograman apa yang logo-nya berbentuk dua ekor ular saling melilit?",
    questionEn: "Which programming language has two intertwined snakes in its logo?",
    options: [
      { text: "Java", correct: false },
      { text: "Python", correct: true },
      { text: "Ruby", correct: false },
      { text: "C++", correct: false },
      { text: "PHP", correct: false }
    ]
  },
  {
    id: 2,
    question: "Framework CSS utility-first yang dipakai untuk membangun tampilan website ini adalah?",
    questionEn: "Which utility-first CSS framework powers this portfolio?",
    options: [
      { text: "Bootstrap", correct: false },
      { text: "Bulma", correct: false },
      { text: "Tailwind CSS", correct: true },
      { text: "Foundation", correct: false },
      { text: "Material UI", correct: false }
    ]
  },
  {
    id: 3,
    question: "Apa kepanjangan yang tepat dari HTML?",
    questionEn: "What does HTML stand for?",
    options: [
      { text: "Hyper Trainer Marking Language", correct: false },
      { text: "High Text Markup Language", correct: false },
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyper Text Making Language", correct: false }
    ]
  },
  {
    id: 4,
    question: "Bahasa yang paling umum digunakan khusus untuk styling tampilan halaman web adalah?",
    questionEn: "Which language is used to style web pages?",
    options: [
      { text: "SQL", correct: false },
      { text: "JavaScript", correct: false },
      { text: "C#", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false }
    ]
  },
  {
    id: 5,
    question: "Apa nama package manager bawaan (default) untuk Node.js?",
    questionEn: "Which package manager comes with Node.js?",
    options: [
      { text: "pip", correct: false },
      { text: "composer", correct: false },
      { text: "cargo", correct: false },
      { text: "gem", correct: false },
      { text: "npm", correct: true }
    ]
  },
  {
    id: 6,
    question: "Apa nama sistem kontrol versi (version control) paling populer di kalangan programmer saat ini?",
    questionEn: "Which version control system is most widely used by developers?",
    options: [
      { text: "SVN", correct: false },
      { text: "Git", correct: true },
      { text: "Mercurial", correct: false },
      { text: "CVS", correct: false },
      { text: "Perforce", correct: false }
    ]
  },
  {
    id: 7,
    question: "Dari pilihan berikut, bahasa mana yang bertipe statis (statically typed)?",
    questionEn: "Which of these languages is statically typed?",
    options: [
      { text: "JavaScript", correct: false },
      { text: "Python", correct: false },
      { text: "Java", correct: true },
      { text: "PHP", correct: false },
      { text: "Ruby", correct: false }
    ]
  },
  {
    id: 8,
    question: "Apa fungsi utama dari 'API' dalam pengembangan software?",
    questionEn: "What is the main purpose of an API?",
    options: [
      { text: "Menyimpan data langsung di harddisk", textEn: "Store data directly on disk", correct: false },
      { text: "Menjembatani komunikasi antar aplikasi/sistem", textEn: "Enable communication between applications or systems", correct: true },
      { text: "Mendesain tampilan antarmuka pengguna", textEn: "Design user interfaces", correct: false },
      { text: "Mengelola cache pada browser", textEn: "Manage the browser cache", correct: false },
      { text: "Mengompilasi kode menjadi bahasa mesin", textEn: "Compile code into machine language", correct: false }
    ]
  },
  {
    id: 9,
    question: "Simbol apa yang umum dipakai untuk komentar satu baris di JavaScript?",
    questionEn: "Which symbol starts a single-line JavaScript comment?",
    options: [
      { text: "<!-- -->", correct: false },
      { text: "#", correct: false },
      { text: "//", correct: true },
      { text: "'''", correct: false },
      { text: "%%", correct: false }
    ]
  },
  {
    id: 10,
    question: "Apa yang dimaksud dengan 'looping' dalam pemrograman?",
    questionEn: "What does looping mean in programming?",
    options: [
      { text: "Menyimpan variabel secara permanen", textEn: "Store variables permanently", correct: false },
      { text: "Mengulang eksekusi blok kode secara berulang", textEn: "Execute a block of code repeatedly", correct: true },
      { text: "Menghapus baris kode secara otomatis", textEn: "Delete lines of code automatically", correct: false },
      { text: "Mengunci akses ke database", textEn: "Lock access to a database", correct: false },
      { text: "Mengonversi tipe data secara paksa", textEn: "Force a data type conversion", correct: false }
    ]
  },
  {
    id: 11,
    question: "Hook React mana yang menyimpan state lokal?",
    questionEn: "Which React hook stores local state?",
    options: [
      { text: "useState", correct: true },
      { text: "useEffect", correct: false },
      { text: "useRef", correct: false },
      { text: "useMemo", correct: false }
    ]
  },
  {
    id: 12,
    question: "Metode HTTP apa yang digunakan untuk membaca data?",
    questionEn: "Which HTTP method reads data?",
    options: [
      { text: "GET", correct: true },
      { text: "DELETE", correct: false },
      { text: "PATCH", correct: false },
      { text: "POST", correct: false }
    ]
  },
  {
    id: 13,
    question: "Properti CSS mana yang mengatur jarak antaritem dalam grid?",
    questionEn: "Which CSS property sets the space between grid items?",
    options: [
      { text: "gap", correct: true },
      { text: "padding", correct: false },
      { text: "width", correct: false },
      { text: "outline", correct: false }
    ]
  },
  {
    id: 14,
    question: "Perintah Git mana yang menampilkan perubahan yang belum di-stage?",
    questionEn: "Which Git command shows unstaged changes?",
    options: [
      { text: "git diff", correct: true },
      { text: "git log", correct: false },
      { text: "git clone", correct: false },
      { text: "git fetch", correct: false }
    ]
  },
  {
    id: 15,
    question: "Klausa SQL mana yang mengurutkan hasil kueri?",
    questionEn: "Which SQL clause sorts query results?",
    options: [
      { text: "ORDER BY", correct: true },
      { text: "WHERE", correct: false },
      { text: "GROUP BY", correct: false },
      { text: "LIMIT", correct: false }
    ]
  },
  {
    id: 16,
    question: "Kode status HTTP mana yang berarti sumber daya tidak ditemukan?",
    questionEn: "Which HTTP status means the resource was not found?",
    options: [
      { text: "404", correct: true },
      { text: "201", correct: false },
      { text: "301", correct: false },
      { text: "503", correct: false }
    ]
  },
  {
    id: 17,
    question: "Atribut HTML mana yang memberi deskripsi alternatif untuk gambar?",
    questionEn: "Which HTML attribute provides alternative text for an image?",
    options: [
      { text: "alt", correct: true },
      { text: "src", correct: false },
      { text: "href", correct: false },
      { text: "rel", correct: false }
    ]
  },
  {
    id: 18,
    question: "Format pertukaran data mana yang menggunakan pasangan kunci dan nilai serta mendukung array?",
    questionEn: "Which data format uses key-value pairs and supports arrays?",
    options: [
      { text: "JSON", correct: true },
      { text: "PNG", correct: false },
      { text: "MP3", correct: false },
      { text: "JPEG", correct: false }
    ]
  },
  {
    id: 19,
    question: "Operator JavaScript mana yang membandingkan nilai dan tipe sekaligus?",
    questionEn: "Which JavaScript operator compares both value and type?",
    options: [
      { text: "===", correct: true },
      { text: "==", correct: false },
      { text: "=", correct: false },
      { text: "!=", correct: false }
    ]
  },
  {
    id: 20,
    question: "Perintah SQL mana yang menambahkan baris baru ke tabel?",
    questionEn: "Which SQL command adds a new row to a table?",
    options: [
      { text: "INSERT", correct: true },
      { text: "UPDATE", correct: false },
      { text: "DELETE", correct: false },
      { text: "SELECT", correct: false }
    ]
  }
];

function QuizSection({ t }) {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const letters = ["A", "B", "C", "D", "E"];

  const startQuiz = () => {
    const shuffled = shuffleArray(quizQuestionsPool)
      .slice(0, 8)
      .map((q) => ({
        ...q,
        options: shuffleArray(q.options)
      }));
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
  };

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (questions[currentIndex].options[idx].correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const currentQuestion = questions[currentIndex];

  return (
    <section data-reveal-children id="quiz" className="py-16 sm:py-24 border-t border-slate-800/80 max-w-4xl mx-auto px-6">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
          <HelpCircle size={14} /> Interactive Quiz
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {t("Uji Wawasan Programming-mu", "Test your programming knowledge")}
        </h2>
        <p className="text-slate-400 text-sm mt-3 max-w-lg mx-auto leading-relaxed">
          {t("8 dari 20 soal seputar dunia programmer & bahasa pemrograman dipilih secara acak. Urutan soal dan pilihan jawabannya juga selalu berbeda setiap kali kamu mencoba!", "Each round draws 8 of 20 programming questions. Questions and answers are shuffled each time you play.")}
        </p>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-[#0e131f]/90 to-[#070910]/90 backdrop-blur-xl p-8 sm:p-10 shadow-2xl shadow-black/50 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
        <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500/10 via-transparent to-emerald-500/10 blur-2xl pointer-events-none" />

        {!started && (
          <div className="relative text-center py-8">
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
              <Play className="text-cyan-400" size={26} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{t("Siap Menguji Wawasanmu?", "Ready to test yourself?")}</h3>
            <p className="text-slate-400 text-sm mb-6">{t("8 dari 20 soal pilihan ganda, dipilih & diacak setiap kali dimulai.", "Answer 8 multiple-choice questions from a pool of 20.")}</p>
            <button
              onClick={startQuiz}
              className="hover-shine inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold px-7 py-3 rounded-xl transition-all shadow-lg shadow-cyan-500/25 hover:-translate-y-0.5 text-sm"
            >
              <Play size={16} /> {t("Mulai Kuis", "Start quiz")}
            </button>
          </div>
        )}

        {started && !finished && currentQuestion && (
          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
                {t("Soal", "Question")} {currentIndex + 1} / {questions.length}
              </span>
              <span className="text-xs font-mono text-slate-400">{t("Skor:", "Score:")} {score}</span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-6 leading-relaxed">
              {t(currentQuestion.question, currentQuestion.questionEn)}
            </h3>

            <div className="flex flex-col gap-3 mb-6">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selected === idx;
                const isCorrectOpt = opt.correct;
                let stateClass = "border-slate-700 bg-slate-800/50 hover:border-slate-600 hover:bg-slate-800 text-slate-200";
                if (selected !== null) {
                  if (isCorrectOpt) {
                    stateClass = "border-emerald-500 bg-emerald-500/15 text-emerald-300";
                  } else if (isSelected) {
                    stateClass = "border-red-500 bg-red-500/15 text-red-300";
                  } else {
                    stateClass = "border-slate-800 bg-slate-900/40 text-slate-500";
                  }
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    disabled={selected !== null}
                    className={`flex items-center gap-3 text-left px-4 py-3 rounded-xl border transition-all text-sm font-medium ${stateClass} ${selected === null ? "cursor-pointer" : "cursor-default"}`}
                  >
                    <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-slate-950/60 border border-slate-700 flex items-center justify-center text-xs font-mono font-bold">
                      {letters[idx]}
                    </span>
                    <span className="flex-1">{t(opt.text, opt.textEn)}</span>
                    {selected !== null && isCorrectOpt && (
                      <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" />
                    )}
                    {selected !== null && isSelected && !isCorrectOpt && (
                      <XCircle size={18} className="text-red-400 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <button
                onClick={handleNext}
                className="hover-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold px-6 py-3 rounded-xl transition-all text-sm shadow-lg shadow-cyan-500/20"
              >
                {currentIndex + 1 < questions.length ? t("Soal Berikutnya", "Next question") : t("Lihat Hasil", "See results")} <ChevronRight size={16} />
              </button>
            )}
          </div>
        )}

        {finished && (
          <div className="relative text-center py-6">
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <Trophy className="text-amber-400" size={26} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {t("Skor Kamu:", "Your score:")} {score} / {questions.length}
            </h3>
            <p className="text-slate-400 text-sm mb-6">
              {score === questions.length
                ? t("Sempurna! Wawasan programming-mu keren banget 🔥", "Perfect score! You know your programming 🔥")
                : score >= Math.ceil(questions.length / 2)
                ? t("Lumayan! Terus asah wawasanmu 💪", "Nice work! Keep practicing 💪")
                : t("Yuk belajar lagi, coba ulangi kuisnya!", "Keep learning and give the quiz another try!")}
            </p>
            <button
              onClick={startQuiz}
              className="hover-shine inline-flex items-center gap-2 border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 font-bold px-6 py-3 rounded-xl transition-all text-sm"
            >
              <RotateCcw size={16} /> {t("Ulangi Kuis", "Play again")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function MotorBeltDemoModal({ t, onClose, fullAppUrl }) {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || result) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImage(ev.target.result);
      setAnalyzing(true);
      setTimeout(() => {
        const isGood = Math.random() > 0.45;
        setResult({
          status: isGood ? "good" : "bad",
          label: isGood ? "GOOD CONDITION" : "DEFECT / BAD",
          confidence: (Math.random() * 15 + 82).toFixed(1)
        });
        setAnalyzing(false);
      }, 1600);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-[fadeIn_0.2s_ease-out]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-3xl border border-slate-700 bg-[#0d121d] p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
              <Cpu className="text-indigo-400" size={20} />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-indigo-400 mb-0.5">
                {t("Mode Demo / Simulasi", "Demo / Simulation")}
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug">
                {t("Motor Belt AI — Coba Deteksi", "Motor Belt AI — Try detection")}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="hover-shine p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors flex-shrink-0"
            title={t("Tutup (Esc)", "Close (Esc)")}
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-slate-400 text-xs leading-relaxed mb-5">
          {t("Ini pratinjau ringan langsung di portofolio (bukan model YOLOv8 asli) — dibatasi", "This portfolio preview simulates detection and allows")} <span className="text-slate-200 font-semibold">{t("1x scan per percobaan", "one scan per session")}</span>{t(". Untuk analisis penuh & tanpa batas memakai model asli, buka aplikasi lengkapnya.", ". Open the full app for unlimited analysis with the actual YOLOv8 model.")}
        </p>

        {!image && (
          <div className="grid grid-cols-2 gap-3 mb-2">
            <button
              onClick={() => cameraInputRef.current && cameraInputRef.current.click()}
              className="hover-shine flex flex-col items-center justify-center gap-2 py-7 rounded-2xl border-2 border-dashed border-slate-700 hover:border-indigo-500/60 hover:bg-indigo-500/5 transition-all text-slate-300"
            >
              <Eye size={26} className="text-indigo-400" />
              <span className="text-xs font-semibold">{t("Ambil Foto (Kamera)", "Take a photo")}</span>
            </button>
            <button
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
              className="hover-shine flex flex-col items-center justify-center gap-2 py-7 rounded-2xl border-2 border-dashed border-slate-700 hover:border-indigo-500/60 hover:bg-indigo-500/5 transition-all text-slate-300"
            >
              <ExternalLink size={26} className="text-indigo-400" />
              <span className="text-xs font-semibold">{t("Upload dari File", "Upload a file")}</span>
            </button>
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFile}
              className="hidden"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
          </div>
        )}

        {image && (
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-900">
              <img src={image} alt="Preview belt" className="w-full max-h-64 object-contain" />
            </div>

            {analyzing && (
              <div className="flex items-center justify-center gap-3 py-4 text-sm text-slate-300">
                <div className="w-5 h-5 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                {t("Menganalisis gambar...", "Analyzing image...")}
              </div>
            )}

            {result && !analyzing && (
              <div
                className={`flex items-center justify-between p-4 rounded-xl border ${
                  result.status === "good"
                    ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
                    : "bg-red-500/10 border-red-500/40 text-red-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  {result.status === "good" ? (
                    <CheckCircle2 size={22} className="flex-shrink-0" />
                  ) : (
                    <XCircle size={22} className="flex-shrink-0" />
                  )}
                  <div>
                    <p className="font-bold text-sm">{result.label}</p>
                    <p className="text-xs opacity-80">{t("Akurasi simulasi:", "Simulated accuracy:")} {result.confidence}%</p>
                  </div>
                </div>
              </div>
            )}

            {result && !analyzing && (
              <div className="rounded-xl border border-slate-700 bg-slate-800/40 p-3.5 text-xs text-slate-400 leading-relaxed">
                {t("Kamu sudah memakai jatah 1x scan pada demo ini. Buka aplikasi lengkap untuk mencoba gambar lain secara bebas dengan model YOLOv8 asli.", "You’ve used your demo scan. Open the full app to try more images with the YOLOv8 model.")}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-5 border-t border-slate-800">
          <a
            href={fullAppUrl}
            target="_blank"
            rel="noreferrer"
            className="hover-shine flex-1 inline-flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white font-bold px-5 py-3 rounded-xl transition-all text-sm shadow-lg shadow-indigo-500/25"
          >
            <ArrowUpRight size={16} /> {t("Buka Aplikasi Lengkap", "Open full app")}
          </a>
          <button
            onClick={onClose}
            className="hover-shine flex-1 sm:flex-none inline-flex items-center justify-center gap-2 border border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-300 px-5 py-3 rounded-xl transition-all text-sm"
          >
            {t("Tutup", "Close")}
          </button>
        </div>
      </div>
    </div>
  );
}

function BackToTop({ label }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.65);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <a href="#hero" aria-label={label} title={label} aria-hidden={!visible}
      tabIndex={visible ? 0 : -1} data-visible={visible}
      className="back-to-top fixed right-4 sm:right-7 z-30 grid h-11 w-11 place-items-center rounded-full border border-emerald-400/50 bg-slate-950/95 text-emerald-300 shadow-lg hover:bg-emerald-400 hover:text-slate-950">
      <ArrowUp size={19} />
    </a>
  );
}
const featuredProject = {
  id: "finance-preview",
  title: "Rupiah Finance Tracker",
  category: "Personal Finance / Web App",
  description: "Aplikasi pencatatan pemasukan dan pengeluaran serta pemantauan keuangan pribadi.",
  descriptionEn: "A personal finance application for tracking income and expenses.",
  tech_stack: ["Next.js", "React", "Tailwind CSS", "Supabase"],
  demo_url: "https://pyyynxt212.my.id/",
  preview: true
};

function withFeaturedProject(items) {
  const activityJournalProject = {
    id: "activity-journal",
    title: "Jurnal Aktivitas",
    titleEn: "Activity Journal",
    category: "Personal Journal / Web App",
    description:
      "Jurnal pribadi untuk mendokumentasikan kegiatan kerja, belajar, dan komunitas melalui catatan dan galeri foto.",
    descriptionEn:
      "A personal journal documenting work, learning, and community activities through notes and photo galleries.",
    tech_stack: ["Next.js", "TypeScript", "Supabase", "Google Drive API"],
    demo_url: "https://photospyyy.cv/"
  };

  const normalizeUrl = (url) => url?.trim().replace(/\/$/, "");
  const journalUrl = normalizeUrl(activityJournalProject.demo_url);
  const financeUrl = normalizeUrl(featuredProject.demo_url);
  const isJournalSlot = (item) =>
    item.title?.trim() === "Industrial PPC & Telemetry Dashboard" ||
    normalizeUrl(item.demo_url) === journalUrl;

  // Prefer the original Industrial PPC position if both projects already exist.
  const oldIndex = items.findIndex(
    (item) => item.title?.trim() === "Industrial PPC & Telemetry Dashboard"
  );
  const journalIndex = oldIndex < 0 ? items.findIndex(isJournalSlot) : oldIndex;
  const remainingProjects = items.filter(
    (item) => !isJournalSlot(item) && normalizeUrl(item.demo_url) !== financeUrl
  );

  const journalPosition = items
    .slice(0, Math.max(journalIndex, 0))
    .filter((item) => remainingProjects.includes(item)).length;

  remainingProjects.splice(journalPosition, 0, activityJournalProject);

  const rfidIndex = remainingProjects.findIndex((item) => /RFID/i.test(item.title));
  const financePosition = rfidIndex < 0 ? remainingProjects.length : rfidIndex + 1;
  remainingProjects.splice(financePosition, 0, featuredProject);

  return remainingProjects;
}

function ProjectPreviewModal({ t, onClose }) {
  const [isLoading, setIsLoading] = useState(true);
  const [frameKey, setFrameKey] = useState(0);
  const closeRef = useRef(null);

  const websiteUrl = featuredProject.demo_url;

  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  const handleRefresh = () => {
    setIsLoading(true);
    setFrameKey((prev) => prev + 1);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-[fadeIn_0.2s_ease-out]"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-preview-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl max-h-[94dvh] overflow-y-auto rounded-2xl sm:rounded-3xl border border-slate-700 bg-[#0d121d] p-4 sm:p-6 shadow-2xl space-y-4"
      >
        {/* Header Popup */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>

              <p className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-emerald-400">
                Web Application / Live Preview
              </p>
            </div>

            <h3
              id="project-preview-title"
              className="text-xl sm:text-2xl font-bold text-white"
            >
              {featuredProject.title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
              {t(
                featuredProject.description,
                featuredProject.descriptionEn
              )}
            </p>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t("Tutup", "Close")}
            className="shrink-0 p-2.5 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 active:scale-90 transition-all duration-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Mini Browser */}
        <div className="rounded-xl sm:rounded-2xl border border-slate-700 bg-[#080c14] overflow-hidden shadow-xl">

          {/* Browser Toolbar */}
          <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-4 py-3 bg-[#151c2b] border-b border-slate-700/70">

            {/* Browser Indicators */}
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>

            {/* Address Bar */}
            <div className="flex-1 min-w-0 flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0b101b] px-3 py-2">
              <CheckCircle2
                size={13}
                className="text-emerald-400 shrink-0"
              />

              <span className="text-[10px] sm:text-xs font-mono text-slate-400 truncate">
                {websiteUrl}
              </span>
            </div>

            {/* Refresh Button */}
            <button
              type="button"
              onClick={handleRefresh}
              title={t("Muat ulang", "Refresh")}
              aria-label={t("Muat ulang preview", "Refresh preview")}
              className="shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 active:scale-90 transition-all duration-200"
            >
              <RotateCcw
                size={16}
                className={isLoading ? "animate-spin" : ""}
              />
            </button>

            {/* Open New Tab */}
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={t("Buka tab baru", "Open new tab")}
              aria-label={t("Buka tab baru", "Open new tab")}
              className="shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 active:scale-90 transition-all duration-200"
            >
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Website Preview */}
          <div className="relative w-full h-[55dvh] sm:h-[60dvh] bg-[#0b101b]">

            {/* Loading Animation */}
            {isLoading && (
              <div
                role="status"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#0b101b]"
              >
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-500/20" />

                  <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-emerald-400 animate-spin" />
                </div>

                <div className="text-center">
                  <p className="text-sm font-semibold text-white">
                    {t(
                      "Memuat aplikasi...",
                      "Loading application..."
                    )}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    {t(
                      "Menghubungkan ke website",
                      "Connecting to website"
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* Live Website Iframe */}
            <iframe
              key={frameKey}
              src={websiteUrl}
              title="Rupiah Finance Tracker Live Preview"
              onLoad={() => setIsLoading(false)}
              loading="eager"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="block w-full h-full border-0 bg-white"
            />
          </div>
        </div>

        {/* Technology Stack */}
        <div className="flex flex-wrap items-center gap-2">
          {featuredProject.tech_stack.map((tech) => (
            <span
              key={tech}
              className="text-[10px] sm:text-xs font-mono rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-slate-300 hover:border-emerald-500/40 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Popup Footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-3 border-t border-slate-800">

          <div className="flex flex-col gap-1">
            <span className="text-xs text-emerald-400 flex items-center gap-2">
              <Eye size={15} />

              {t(
                "Live Website Preview",
                "Live Website Preview"
              )}
            </span>

            <span className="text-[10px] sm:text-xs text-slate-500">
              {t(
                "Jika preview tidak muncul, buka aplikasi lengkap.",
                "If the preview is unavailable, open the full app."
              )}
            </span>
          </div>

          <div className="flex w-full sm:w-auto gap-2">

            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-shine flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-700 active:scale-95 transition-all duration-200"
            >
              <ExternalLink size={14} />

              {t(
                "Buka Aplikasi Lengkap",
                "Open full app"
              )}
            </a>

            <button
              type="button"
              onClick={onClose}
              className="hover-shine rounded-xl bg-emerald-400 text-slate-950 px-5 py-2.5 text-xs font-bold hover:bg-emerald-300 active:scale-95 transition-all duration-200 shadow-lg shadow-emerald-500/10"
            >
              {t("Tutup", "Close")}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem("portfolio-language") === "en" ? "en" : "id"; }
    catch { return "id"; }
  });
  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem("portfolio-language", language); } catch { /* Storage may be unavailable. */ }
  }, [language]);
  const t = (id, en) => language === "en" ? en ?? id : id;
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [motorBeltDemoOpen, setMotorBeltDemoOpen] = useState(false);
  const [projectPreviewOpen, setProjectPreviewOpen] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const greetingVideo = useRef(null);
  const showGreeting = isWaving && videoReady;

  useEffect(() => {
    const video = greetingVideo.current;
    if (!isWaving) {
      video.pause();
      return;
    }
    let active = true;
    video.play().catch(() => {
      if (active) setIsWaving(false);
    });
    return () => { active = false; };
  }, [isWaving]);

  const [visitorMessages, setVisitorMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(true);
  const [messagesError, setMessagesError] = useState(false);
  const [messageForm, setMessageForm] = useState({ name: "", email: "", message: "" });
  const [messageStatus, setMessageStatus] = useState("idle");

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroCardRef = useRef(null);
  const [heroDims, setHeroDims] = useState({ w: 700, h: 460 });
  const [viewportW, setViewportW] = useState(typeof window !== 'undefined' ? window.innerWidth : 1280);

  useEffect(() => {
    if (!heroCardRef.current) return undefined;
    const el = heroCardRef.current;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        const { width, height } = entry.contentRect;
        setHeroDims({ w: width, h: height });
      }
    });
    ro.observe(el);
    const onResize = () => setViewportW(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const heroMinHeight = Math.max(heroDims.h + 160, 560);
  const githubUrl = "https://github.com/Pyyy12";
  const linkedinUrl = "https://www.linkedin.com/in/zulfan-lutfiansyah-b1152128b?utm_source=share_via&utm_content=profile&utm_medium=member_android";
  const instagramUrl = "https://www.instagram.com/lutfiansyahz_?igsh=MWRia3ZidnBxb3l0Ng==";
  const motorBeltAppUrl = "http://localhost:5000";
  const contactEmail = "zulfanlutfiansyah212@gmail.com";
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=${encodeURIComponent(
    "Halo Zulfan, Saya Ingin Berdiskusi"
  )}&body=${encodeURIComponent("Halo Zulfan,\n\nSaya menghubungi lewat portofolio kamu untuk membicarakan...\n\n")}`;

  const maskName = (name) => {
    const trimmed = (name || "").trim();
    if (!trimmed) return "Anonim";
    return trimmed
      .split(/\s+/)
      .map((w) => (w.length > 1 ? `${w[0]}***${w[w.length - 1]}` : `${w[0]}***`))
      .join(" ");
  };

  const loadMessages = async () => {
    setMessagesLoading(true);
    setMessagesError(false);
    try {
      const { data, error } = await supabase.from('messages')
        .select('id,name:masked_name,message,created_at')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setVisitorMessages(data ?? []);
    } catch (err) {
      console.error('Supabase messages:', err);
      setMessagesError(true);
    } finally {
      setMessagesLoading(false);
    }
  };

  useEffect(() => { loadMessages(); }, []);

  const handleMessageSubmit = async (e) => {
    e.preventDefault();
    if (messageStatus === 'sending' || !messageForm.name.trim() || !messageForm.email.trim() || !messageForm.message.trim()) return;
    setMessageStatus('sending');
    try {
      const { error } = await supabase.from('messages').insert({
        name: maskName(messageForm.name),
        email: messageForm.email.trim(),
        message: messageForm.message.trim()
      });
      if (error) throw error;
      setMessageForm({ name: '', email: '', message: '' });
      setMessageStatus('success');
      await loadMessages();
    } catch (err) {
      console.error('Supabase insert:', err);
      setMessageStatus('error');
    }
  };

  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 7;
    const y = (clientY / innerHeight - 0.5) * -7;
    setMousePos({ x, y });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
        setSelectedSkill(null);
        setMotorBeltDemoOpen(false);
        setProjectPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const { data, error } = await supabase.from('projects').select('*').order('id', { ascending: true });
        if (error) throw error;
        setProjects(withFeaturedProject((data ?? []).map(item => ({
          ...item,
          tech_stack: Array.isArray(item.tech_stack) ? item.tech_stack : typeof item.tech_stack === 'string' ? item.tech_stack.split(',').map(tech => tech.trim()).filter(Boolean) : [],
          hasLiveDemo: item.has_live_demo ?? item.hasLiveDemo ?? false
        }))));
      } catch (err) {
        console.warn('Supabase projects unavailable; using fallback:', err);
        setProjects(withFeaturedProject([
          {
            id: 2,
            title: "Defect Detection Vision System",
            category: "Computer Vision / AI",
            description: "Pipeline inspeksi otomatis komponen otomotif menggunakan integrasi model YOLO dan web dashboard.",
            descriptionEn: "An automated inspection pipeline for automotive components using YOLO and a web dashboard.",
            tech_stack: ["Python", "FastAPI", "React", "OpenCV"],
            github_url: githubUrl,
            demo_url: "",
            hasLiveDemo: true
          },
          {
            id: 3,
            title: "RFID Attendance & Academic System",
            category: "Web App",
            description: "Sistem absensi berbasis sensor RFID terintegrasi komputasi data presensi dan analitik presisi.",
            descriptionEn: "An RFID attendance system with integrated reporting and analytics.",
            tech_stack: ["React", "PHP", "MySQL", "TailwindCSS"],
            github_url: githubUrl,
            demo_url: "#"
          }
        ]));
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.entered = "true";
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -12px" });

    const targets = document.querySelectorAll("[data-reveal], [data-reveal-children] > :not(.absolute)");
    targets.forEach(element => {
      if (!element.dataset.entered) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [projects]);
  return (
    <div 
      onMouseMove={handleMouseMove}
      className="portfolio-shell min-h-screen bg-[#07080d] text-slate-100 selection:bg-emerald-400 selection:text-black font-sans relative overflow-x-hidden"
    >
      <style>{`
        .portfolio-shell section[id] { scroll-margin-top: 100px; }
        .portfolio-shell nav a { white-space: nowrap; }
        .portfolio-shell nav svg { flex-shrink: 0; }
        .portfolio-shell a:focus-visible, .portfolio-shell button:focus-visible { outline: 2px solid #5eead4; outline-offset: 4px; }
        .portfolio-shell #hero a { justify-content: center; white-space: nowrap; }
        .portfolio-shell #projects .group, .portfolio-shell #certificates .group { background: linear-gradient(145deg,#111827,#0b1019); border-color: #253244; }
        .portfolio-shell #certificates .group > div:last-child { flex-wrap: wrap; gap: 8px; overflow-wrap: anywhere; }
        @media (max-width: 639px) {
          .portfolio-shell #hero a { flex: 1 1 42%; padding: 12px 8px; font-size: 12px; }
          .portfolio-shell #hero h1 { font-size: clamp(28px, 9vw, 40px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .portfolio-shell *, .portfolio-shell *::before, .portfolio-shell *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
        }
      `}</style>
      {/* Starfield & Space Glows */}
      <div className="fixed inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:28px_28px] opacity-30 pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-indigo-500/15 via-emerald-500/10 to-transparent blur-[160px] pointer-events-none rounded-full" />
      <div className="fixed top-1/2 -right-40 w-[500px] h-[500px] bg-cyan-500/10 blur-[170px] pointer-events-none rounded-full" />

      {/* Shooting Star */}
      <div className="fixed top-12 left-10 w-28 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400 to-white -rotate-45 opacity-60 animate-[shootingStar_9s_infinite_linear] pointer-events-none" />

      {/* Floating Island Navigation Header */}
      <header className="fixed top-5 left-0 w-full z-50 px-4 sm:px-6 pointer-events-none flex justify-center">
        <nav className="pointer-events-auto grid grid-cols-[1fr_auto] min-[1152px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4 px-3 sm:px-5 py-3 rounded-full border border-slate-700/70 bg-[#0b0e17]/85 backdrop-blur-2xl shadow-lg shadow-black/30 max-w-[1280px] w-full min-w-0 transition-all duration-300">
          <a href="#hero" className="justify-self-start flex items-center gap-2.5 pl-1 group shrink-0 whitespace-nowrap">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="font-heading text-sm font-bold text-white tracking-wide">
              Pyyy12<span className="text-emerald-400 font-mono">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden min-[1152px]:flex items-center gap-0.5 shrink-0 whitespace-nowrap bg-slate-900/70 p-1 rounded-full border border-slate-800">
            <a href="#about" className="hover-shine flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all">
              <User size={13} className="text-emerald-400" />
              <span>Profile</span>
            </a>
            <a href="#skills" className="hover-shine flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all">
              <Wrench size={13} className="text-cyan-400" />
              <span>Skills 3D</span>
            </a>
            <a href="#experience" className="hover-shine flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all">
              <Briefcase size={13} className="text-indigo-400" />
              <span>Journey</span>
            </a>
            <a href="#projects" className="hover-shine flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all">
              <Boxes size={13} className="text-amber-400" />
              <span>Projects</span>
            </a>
            <a href="#certificates" className="hover-shine flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all">
              <Award size={13} className="text-pink-400" />
              <span>Certificates</span>
            </a>
            <a href="#quiz" className="hover-shine flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all">
              <HelpCircle size={13} className="text-cyan-300" />
              <span>Quiz</span>
            </a>
            <a href="#contact" className="hover-shine flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all">
              <Send size={13} className="text-rose-400" />
              <span>Contact</span>
            </a>
          </div>

          <div className="flex items-center justify-self-end gap-2 sm:gap-3">
            {/* Social Links */}
            <div className="hidden sm:flex items-center gap-1.5">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-shine inline-flex items-center justify-center w-9 h-9 rounded-full bg-pink-600/20 hover:bg-gradient-to-tr hover:from-amber-400 hover:via-pink-600 hover:to-purple-600 text-pink-400 hover:text-white text-xs font-semibold border border-pink-500/40 transition-all shadow-sm"
                title="Instagram Profile"
              >
                <TechIcons.Instagram />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-shine inline-flex items-center justify-center w-9 h-9 rounded-full bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white text-xs font-semibold border border-blue-500/40 transition-all shadow-sm"
                title="LinkedIn Profile"
              >
                <TechIcons.LinkedIn />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-shine inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-800/90 hover:bg-emerald-500 hover:text-black text-slate-200 text-xs font-semibold border border-slate-700 transition-all shadow-sm"
                title="GitHub Profile"
              >
                <Code2 size={14} />
                <span className="sr-only">GitHub</span>
              </a>
            </div>
  
            <div className="flex shrink-0 items-center rounded-full border border-slate-700 bg-slate-950/60 p-1" role="group" aria-label={t("Bahasa", "Language")}>
              {["id", "en"].map(code => (
                <button key={code} type="button" lang={code} aria-label={code === "id" ? "Bahasa Indonesia" : "English"}
                  aria-pressed={language === code} onClick={() => setLanguage(code)}
                  className={`rounded-full px-2.5 py-1.5 text-xs font-bold uppercase ${language === code ? "bg-emerald-400 text-slate-950" : "text-slate-300 hover:text-white"}`}>
                  {code}
                </button>
              ))}
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="hover-shine min-[1152px]:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              aria-label={t("Menu navigasi", "Navigation menu")} aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed top-24 left-4 right-4 max-h-[75vh] overflow-y-auto z-40 p-5 rounded-2xl border border-slate-800 bg-[#0c1017]/95 backdrop-blur-2xl min-[1152px]:hidden shadow-2xl flex flex-col gap-2.5">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover-shine flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-slate-200 hover:bg-slate-800">
            <User size={15} className="text-emerald-400" /> Profile & Bio
          </a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover-shine flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-slate-200 hover:bg-slate-800">
            <Wrench size={15} className="text-cyan-400" /> Skills 3D Orbit
          </a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="hover-shine flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-slate-200 hover:bg-slate-800">
            <Briefcase size={15} className="text-indigo-400" /> Experience Tree
          </a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover-shine flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-slate-200 hover:bg-slate-800">
            <Boxes size={15} className="text-amber-400" /> Selected Works
          </a>
          <a href="#certificates" onClick={() => setMobileMenuOpen(false)} className="hover-shine flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-slate-200 hover:bg-slate-800">
            <Award size={15} className="text-pink-400" /> Certificates
          </a>
          <a href="#quiz" onClick={() => setMobileMenuOpen(false)} className="hover-shine flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-slate-200 hover:bg-slate-800">
            <HelpCircle size={15} className="text-cyan-300" /> Quiz
          </a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover-shine flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-slate-200 hover:bg-slate-800">
            <Send size={15} className="text-rose-400" /> Contact
          </a>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover-shine flex items-center justify-center gap-1.5 py-2 rounded-xl bg-pink-600/30 border border-pink-500/40 text-pink-300 text-xs font-bold"
            >
              <TechIcons.Instagram />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover-shine flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-600/30 border border-blue-500/40 text-blue-300 text-xs font-bold"
            >
              <TechIcons.LinkedIn />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover-shine flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-500 text-black text-xs font-bold"
            >
              <Code2 size={15} />
            </a>
          </div>
        </div>
      )}

      {/* 3D Cyber-Space Hero Section */}
      <section 
        id="hero" tabIndex={-1}
        style={{ minHeight: `${heroMinHeight}px` }}
        className="pt-32 sm:pt-40 pb-24 max-w-6xl mx-auto px-5 sm:px-16 lg:px-24 relative perspective-1000 flex flex-col items-center justify-center"
      >
        <div 
          style={{
            transform: `rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
            transition: 'transform 0.15s ease-out'
          }}
          className="relative z-10 w-full max-w-4xl preserve-3d flex items-center justify-center"
        >
          {viewportW >= 1024 && <OrbitSkillsRing dims={heroDims} viewportW={viewportW} />}

          <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-500 rounded-3xl blur-2xl opacity-15" />
          <div className="absolute -inset-px bg-gradient-to-b from-white/15 via-transparent to-transparent rounded-3xl pointer-events-none" />

          <div data-reveal-children ref={heroCardRef} className="relative w-full p-6 sm:p-12 lg:p-16 rounded-[32px] border border-slate-700/80 bg-gradient-to-b from-[#0e131f]/95 via-[#0a0d17]/95 to-[#070910]/95 backdrop-blur-2xl shadow-2xl shadow-black/60 text-center overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-amber-300/40 to-transparent" />
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono mb-6 shadow-inner">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Full-Stack Engineer & Industrial IoT</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 mb-3">
              MY PORTFOLIO
            </h1>
            
            <div className="text-lg sm:text-2xl font-semibold text-emerald-300 tracking-tight mb-4">
              Software Engineer & AI Enthusiast
            </div>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed mb-8">
              {t("Membangun sistem web modular, pipeline integrasi database performa tinggi, dan inferensi visi komputer industri.", "I build modular web systems, high-performance database integrations and computer vision applications for industry.")}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href="#about"
                className="hover-shine inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold px-6 py-3 rounded-xl transition-all shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 text-sm"
              >
                {t("Tentang Saya", "About me")} <ChevronRight size={16} />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-shine inline-flex items-center gap-2 border border-pink-500/40 bg-pink-600/10 hover:bg-gradient-to-tr hover:from-amber-400 hover:via-pink-600 hover:to-purple-600 text-pink-300 hover:text-white px-5 py-3 rounded-xl transition-all text-sm font-semibold hover:-translate-y-0.5"
              >
                <TechIcons.Instagram /> Instagram
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-shine inline-flex items-center gap-2 border border-blue-500/40 bg-blue-600/10 hover:bg-blue-600 text-blue-300 hover:text-white px-5 py-3 rounded-xl transition-all text-sm font-semibold hover:-translate-y-0.5"
              >
                <TechIcons.LinkedIn /> LinkedIn
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-shine inline-flex items-center gap-2 border border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200 px-5 py-3 rounded-xl transition-all text-sm font-semibold hover:-translate-y-0.5"
              >
                <Code2 size={16} className="text-emerald-400" /> GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About & Profile Section */}
      <section id="about" className="py-16 sm:py-24 border-t border-slate-800/80 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Avatar Profile Card */}
          <div data-reveal className="lg:col-span-5 flex flex-col items-center justify-center">
            <div 
              onPointerEnter={event => { if (event.pointerType === "mouse") setIsWaving(true); }}
              onPointerLeave={event => { if (event.pointerType === "mouse") setIsWaving(false); }}
              onClick={() => setIsWaving(active => !active)}
              className="relative group cursor-pointer"
            >
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-yellow-400 via-pink-500 via-purple-600 to-cyan-400 rounded-3xl blur-md opacity-30 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500" />
              

                <div aria-hidden={!showGreeting} className={`pointer-events-none absolute inset-x-0 bottom-full z-10 mb-2 flex justify-center transition-all duration-500 ease-out ${showGreeting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}>
                  <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-pink-600 to-purple-700 px-3.5 py-2 text-xs font-semibold text-white shadow-lg motion-safe:animate-bounce">
                    <MessageSquare size={13} /> {t("Hai! Senang Bertemu Kamu 👋", "Hi! Nice to meet you 👋")}
                  </span>
                </div>
              <div className="relative w-64 sm:w-72 sm:h-96 rounded-3xl bg-[#0b0e17] border-2 border-slate-700/80 p-3 overflow-hidden flex flex-col items-center justify-between shadow-2xl">
                <button type="button" aria-label={t("Animasi sapaan Zulfan", "Zulfan’s animated greeting")} aria-pressed={isWaving}
                  className={`relative block w-full aspect-square sm:aspect-auto sm:h-5/6 overflow-hidden rounded-2xl border bg-[#0f1422] transition-colors duration-500 ${showGreeting ? 'border-pink-500/70' : 'border-slate-700/50'}`}>
                  <img src="/zulfanlutfi.png" alt="Zulfan Lutfiansyah" className="absolute inset-0 w-full h-full object-cover" />
                  <video ref={greetingVideo} src="/Animasi.mp4" preload="metadata" loop muted playsInline disablePictureInPicture
                    onPlaying={() => setVideoReady(true)}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${showGreeting ? 'opacity-100' : 'opacity-0'}`} />
                  <span aria-hidden={showGreeting} className={`absolute inset-0 flex items-end gap-1.5 bg-gradient-to-t from-[#0b0e17] via-transparent to-transparent p-3 text-[11px] font-mono text-emerald-400 transition-opacity duration-500 ${showGreeting ? 'opacity-0' : 'opacity-100'}`}>
                    <Sparkles size={12} /> {t("Arahkan Kursor / Sentuh Foto", "Hover over or tap the photo")}
                  </span>
                </button>
                {/* Card Footer Bar */}
                <div className="w-full py-2 flex items-center justify-between px-2 text-xs font-mono">
                  <span className="text-white font-bold flex items-center gap-1">
                    Zulfan Lutfiansyah <CheckCircle2 size={13} className="text-cyan-400 inline" />
                  </span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
                  </span>
                </div>
              </div>
            </div>
            <span className="text-[11px] font-mono text-slate-500 mt-3">
              {t("💡 Arahkan kursor atau sentuh foto untuk animasi sapaan", "💡 Hover over or tap the photo for a greeting")}
            </span>
          </div>

          {/* Bio & Intro Details */}
            <div data-reveal-children className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
                <Sparkles size={13} /> Introduction
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-5 leading-tight">
                {t("Halo, Saya Zulfan Lutfiansyah.", "Hi, I’m Zulfan Lutfiansyah.")}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                {t("Mahasiswa Sistem Informasi Industri Otomotif di Politeknik STMI Jakarta yang saat ini sedang menjalani", "I study Automotive Industrial Information Systems at Politeknik STMI Jakarta and am completing an")} <em>{t("Internship", "internship")}</em> {t("di PT Gemala Kempa Daya pada Divisi IT sebagai", "in the IT division at PT Gemala Kempa Daya as a")} <em>Full-Stack Developer</em>{t(". Memiliki minat mendalam pada rekayasa perangkat lunak skala penuh, integrasi database industri, serta pengembangan sistem berbasis", ". My interests include full-stack engineering, industrial database integration and systems built with")} <em>Computer Vision</em> {t("dan IoT.", "and IoT.")}
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                {t("Terbiasa membangun antarmuka web modern dengan React JS & Tailwind, backend andal dengan Laravel/PHP dan MySQL di Laragon, serta implementasi automasi alur kerja industri.", "I build web interfaces with React and Tailwind, develop backends with Laravel, PHP and MySQL on Laragon, and automate industrial workflows.")}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs mb-6">
                <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60">
                  <div className="text-slate-400 text-[10px] uppercase">{t("Domisili", "Based in")}</div>
                  <div className="text-white font-semibold flex items-center gap-1 mt-0.5"><MapPin size={12} className="text-emerald-400" /> Jakarta, ID</div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60">
                  <div className="text-slate-400 text-[10px] uppercase">{t("Fokus Bidang", "Focus")}</div>
                  <div className="text-white font-semibold mt-0.5">Full-Stack & AI</div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60 col-span-2 sm:col-span-1">
                  <div className="text-slate-400 text-[10px] uppercase">Database Engine</div>
                  <div className="text-emerald-400 font-semibold mt-0.5">MySQL / Laragon</div>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-shine inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pink-600/20 border border-pink-500/40 text-pink-300 hover:bg-gradient-to-tr hover:from-amber-400 hover:via-pink-600 hover:to-purple-600 hover:text-white transition-all text-xs font-semibold"
                >
                  <TechIcons.Instagram /> Instagram
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-shine inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-300 hover:bg-blue-600 hover:text-white transition-all text-xs font-semibold"
                >
                  <TechIcons.LinkedIn /> {t("Profil LinkedIn", "LinkedIn profile")}
                </a>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-shine inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white transition-all text-xs font-mono"
                >
                  <Code2 size={14} /> {t("Profil GitHub", "GitHub profile")}
                </a>
              </div>
            </div>
        </div>
      </section>

      {/* Infinite Marquee Tech Stack */}
      <section id="skills" className="py-16 border-y border-slate-800/80 bg-slate-950/60 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-[#07080d] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-[#07080d] to-transparent z-20 pointer-events-none" />

        <div data-reveal className="max-w-6xl mx-auto px-6 mb-8 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400">
            <Sparkles size={14} /> Full Active Stack
          </div>
          <span className="text-xs font-mono text-slate-500 hidden sm:inline">{t("Klik kartu untuk lihat detail & contoh kode", "Select a card for details and code samples")}</span>
        </div>

        <div data-reveal className="flex overflow-hidden py-2">
          <div className="animate-marquee gap-4 pr-4">
            {[...marqueeList1, ...marqueeList1, ...marqueeList1].map((item, idx) => {
              const Icon = item.Icon;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedSkill(item.name)}
                  className={`hover-shine flex items-center gap-3.5 px-4 py-3 rounded-xl border border-slate-800/90 bg-[#0d121c] ${item.border} hover:-translate-y-1 hover:shadow-lg transition-all duration-300 shadow-md min-w-[210px] cursor-pointer text-left`}
                >
                  <div className="p-2 rounded-lg bg-slate-800/90 flex items-center justify-center">
                    <Icon />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{item.name}</h3>
                    <p className="text-[11px] font-mono text-slate-400">{item.role}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div data-reveal className="flex overflow-hidden py-2 mt-2">
          <div className="animate-marquee-reverse gap-4 pr-4">
            {[...marqueeList2, ...marqueeList2, ...marqueeList2].map((item, idx) => {
              const Icon = item.Icon;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedSkill(item.name)}
                  className={`hover-shine flex items-center gap-3.5 px-4 py-3 rounded-xl border border-slate-800/90 bg-[#0d121c] ${item.border} hover:-translate-y-1 hover:shadow-lg transition-all duration-300 shadow-md min-w-[210px] cursor-pointer text-left`}
                >
                  <div className="p-2 rounded-lg bg-slate-800/90 flex items-center justify-center">
                    <Icon />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{item.name}</h3>
                    <p className="text-[11px] font-mono text-slate-400">{item.role}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Tree */}
      <section id="experience" className="py-24 max-w-6xl mx-auto px-6 relative">
        <div data-reveal className="text-center max-w-xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
            <Briefcase size={13} /> Career & Journey
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Experience Tree</h2>
          <p className="text-slate-400 text-sm mt-2">{t("Rekam jejak pengalaman profesional, riset, dan organisasi.", "My work, research and student organization experience.")}</p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-cyan-500 to-slate-800 -translate-x-1/2 overflow-hidden rounded-full">
            <div className="absolute left-0 w-full h-32 bg-gradient-to-b from-transparent via-white/80 to-transparent animate-timeline-glow" />
          </div>

          <div className="space-y-12 md:space-y-16">
            {experienceData.map((exp, index) => (
              <ExperienceItem t={t} key={index} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-16 sm:py-24 border-t border-slate-800/80 max-w-6xl mx-auto px-6">
        <div data-reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-pink-400 mb-2">
              <Award size={13} /> Credentials & Licenses
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">{t("Sertifikat Kompetensi", "Certifications")}</h2>
            <p className="text-xs font-mono text-slate-400 mt-1">{t("Klik salah satu sertifikat untuk melihat pratinjau dokumen", "Select a certificate to preview the document")}</p>
          </div>
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg w-fit">
            <CheckCircle2 size={14} /> {t("Terverifikasi Resmi", "Officially verified")}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificatesData.map((cert) => (
            <div
              data-reveal key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="p-6 rounded-2xl border border-slate-800 bg-[#0c1018] hover:border-pink-500/50 hover:shadow-xl hover:shadow-pink-500/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="flex items-center gap-1 text-[11px] font-mono text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded-lg border border-pink-500/20">
                  <Eye size={12} /> {t("Buka Pratinjau", "Preview certificate")}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-4">
                  <span className="px-2.5 py-1 rounded bg-pink-500/10 text-pink-400 border border-pink-500/20">
                    {cert.tag}
                  </span>
                  <span>{cert.year}</span>
                </div>

                <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-pink-400 mb-4 group-hover:scale-110 group-hover:bg-pink-500/10 transition-all">
                  <Award size={24} />
                </div>

                <h3 className="text-base font-bold text-white mb-2 leading-snug group-hover:text-pink-300 transition-colors">
                  {t(cert.title, cert.titleEn)}
                </h3>
                <p className="text-xs text-slate-400 font-mono mb-4">
                  {t("Penerbit:", "Issued by:")} {cert.issuer}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>ID: {cert.code}</span>
                <span className="text-emerald-400 flex items-center gap-1"><CheckCircle2 size={12} /> Valid</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certificate Modal Lightbox */}
      {selectedCert && (
        <div 
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-[fadeIn_0.2s_ease-out]"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-3xl border border-slate-700 bg-[#0d121d] p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col gap-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-pink-400 mb-1">
                  <Award size={13} /> {selectedCert.tag} • {selectedCert.year}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  {t(selectedCert.title, selectedCert.titleEn)}
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  {t("Penerbit:", "Issued by:")} {selectedCert.issuer} {t("| ID Kredensial:", "| Credential ID:")} {selectedCert.code}
                </p>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="hover-shine p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                title={t("Tutup (Esc)", "Close (Esc)")}
              >
                <X size={20} />
              </button>
            </div>

            <div className="w-full h-64 sm:h-96 rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 relative flex items-center justify-center group">
              <img
                src={selectedCert.image}
                alt={t(selectedCert.title, selectedCert.titleEn)}
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 size={15} /> {t("Kredensial Terotentikasi Resmi", "Verified credential")}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={selectedCert.image}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-shine inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
                >
                  <ExternalLink size={14} /> {t("Buka Tab Baru", "Open in new tab")}
                </a>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="hover-shine px-5 py-2 rounded-xl bg-pink-500 hover:bg-pink-400 text-black text-xs font-bold transition-colors"
                >
                  {t("Tutup", "Close")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skill Detail Modal */}
      {selectedSkill && skillDetails[selectedSkill] && (
        <div
          onClick={() => setSelectedSkill(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-[fadeIn_0.2s_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl border border-slate-700 bg-[#0d121d] p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col gap-6 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-800/90 border border-slate-700/60 flex items-center justify-center">
                  {(() => {
                    const allSkills = [...marqueeList1, ...marqueeList2];
                    const found = allSkills.find((s) => s.name === selectedSkill);
                    const Icon = found ? found.Icon : null;
                    return Icon ? <Icon /> : null;
                  })()}
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-0.5">
                    <Code2 size={13} /> Tech Insight
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug">
                    {selectedSkill}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedSkill(null)}
                className="hover-shine p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors flex-shrink-0"
                title={t("Tutup (Esc)", "Close (Esc)")}
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              {t(skillDetails[selectedSkill].description, skillDetails[selectedSkill].descriptionEn)}
            </p>

            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2.5">
                <Terminal size={13} /> {t("Contoh Implementasi", "Code example")}
              </div>
              <CodeBlock
                code={skillDetails[selectedSkill].code}
                fileName={skillDetails[selectedSkill].fileName}
              />
            </div>
          </div>
        </div>
      )}

      {/* Quiz Interaktif */}
      <QuizSection t={t} />

      {/* Demo Motor Belt AI */}
      {motorBeltDemoOpen && (
        <MotorBeltDemoModal t={t} onClose={() => setMotorBeltDemoOpen(false)} fullAppUrl={motorBeltAppUrl} />
      )}

      {projectPreviewOpen && <ProjectPreviewModal t={t} onClose={() => setProjectPreviewOpen(false)} />}

      {/* Projects Showcase */}
      <section id="projects" className="py-16 sm:py-24 border-t border-slate-800/80 max-w-6xl mx-auto px-6">
        <div data-reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">Showcase</div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">{t("Katalog Proyek Terpilih", "Selected projects")}</h2>
          </div>
          <span className="text-xs font-mono text-slate-400 bg-slate-800/50 border border-slate-700/60 px-3 py-1.5 rounded-lg w-fit">
            {t("Katalog Proyek", "Project catalog")}
          </span>
        </div>

        {loading ? (
          <div className="py-20 text-center text-slate-500 font-mono text-sm">
            {t("Memuat data proyek dari Supabase...", "Loading projects from Supabase...")}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((item) => (
              <div
                data-reveal key={item.id}
                className="group p-7 rounded-2xl border border-slate-800 bg-[#0c1017] hover:border-slate-600 hover:shadow-2xl hover:shadow-black/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                    <span className="text-emerald-400 font-semibold px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-3">
                      {item.github_url && (
                        <a
                          href={item.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-white transition-colors p-1"
                          title={t("Lihat Source Code di GitHub", "View source code on GitHub")}
                        >
                          <Code2 size={18} />
                        </a>
                      )}
                      {item.demo_url && (
                        <a
                          href={item.demo_url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-white transition-colors p-1"
                          title={t("Lihat Demo Langsung", "View live demo")}
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                    {t(item.title, item.titleEn ?? item.title_en)}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {t(item.description, item.descriptionEn ?? item.description_en)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-5 border-t border-slate-800 mb-4">
                  {item.tech_stack?.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-md bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {item.preview && (
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <button type="button" onClick={() => setProjectPreviewOpen(true)} className="hover-shine flex-1 inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl transition-all text-xs active:scale-95">
                      <Eye size={15}/> {t("Lihat Preview Sistem", "View system preview")}
                    </button>
                    <a href={item.demo_url} target="_blank" rel="noopener noreferrer" className="hover-shine flex-1 inline-flex items-center justify-center gap-2 border border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200 px-4 py-2.5 rounded-xl transition-all text-xs font-semibold">
                      <ArrowUpRight size={15}/> {t("Buka Aplikasi Lengkap", "Open full app")}
                    </a>
                  </div>
                )}
                {item.hasLiveDemo && !item.preview && (
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <button
                      onClick={() => setMotorBeltDemoOpen(true)}
                      className="hover-shine flex-1 inline-flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white font-bold px-4 py-2.5 rounded-xl transition-all text-xs shadow-md shadow-indigo-500/25"
                    >
                      <Cpu size={15} /> {t("Coba Demo Interaktif", "Try the interactive demo")}
                    </button>
                    <a
                      href={motorBeltAppUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover-shine flex-1 inline-flex items-center justify-center gap-2 border border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200 px-4 py-2.5 rounded-xl transition-all text-xs font-semibold"
                    >
                      <ArrowUpRight size={15} /> {t("Buka Aplikasi Lengkap", "Open full app")}
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24 border-t border-slate-800/80 max-w-6xl mx-auto px-6">
        <div data-reveal className="p-8 sm:p-12 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/60 to-slate-950/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden">
          <div className="max-w-xl">
            <h3 className="font-heading text-2xl sm:text-3xl font-black text-white mb-3">{t("Siap berkolaborasi dalam proyek baru?", "Have a project in mind?")}</h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              {t("Terbuka untuk kolaborasi pengembangan full-stack web, integrasi database, dan sistem cerdas otomasi.", "I’m open to collaborations on full-stack web development, database integration and intelligent automation.")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover-shine inline-flex items-center gap-2 border border-pink-500/40 bg-pink-600/20 hover:bg-gradient-to-tr hover:from-amber-400 hover:via-pink-600 hover:to-purple-600 text-pink-200 hover:text-white font-medium px-5 py-3 rounded-xl transition-all text-sm"
            >
              <TechIcons.Instagram /> Instagram
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover-shine inline-flex items-center gap-2 border border-blue-500/40 bg-blue-600/20 hover:bg-blue-600 text-blue-200 hover:text-white font-medium px-5 py-3 rounded-xl transition-all text-sm"
            >
              <TechIcons.LinkedIn /> LinkedIn
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover-shine inline-flex items-center gap-2 border border-slate-700 bg-slate-800 text-slate-200 font-medium px-5 py-3 rounded-xl hover:bg-slate-700 transition-all text-sm font-mono"
            >
              <Code2 size={16} /> GitHub
            </a>
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="hover-shine inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold px-6 py-3 rounded-xl transition-all text-sm shadow-md shadow-emerald-500/20"
            >
              <Mail size={16} /> {t("Hubungi Langsung", "Email me")}
            </a>
          </div>
        </div>

        {/* Form Kirim Pesan + Wall Pesan Pengunjung */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div data-reveal className="p-6 sm:p-8 rounded-3xl border border-slate-800 bg-[#0c1017]">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              <MessageSquare size={13} /> {t("Tinggalkan Pesan", "Leave a message")}
            </div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">{t("Kirim Pesan ke Saya", "Send me a message")}</h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-5">
              {t("Pesan kamu akan tersimpan", "Your message will appear in the guestbook. Your name is masked for privacy.")}
            </p>

            <form onSubmit={handleMessageSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  placeholder={t("Nama kamu", "Your name")}
                  value={messageForm.name}
                  onChange={(e) => setMessageForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 transition-colors"
                />
                <input
                  type="email"
                  required
                  placeholder={t("Email kamu", "Your email")}
                  value={messageForm.email}
                  onChange={(e) => setMessageForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 transition-colors"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder={t("Tulis pesan, pertanyaan, atau ajakan kolaborasi...", "Write a message, ask a question or suggest a collaboration...")}
                value={messageForm.message}
                onChange={(e) => setMessageForm((f) => ({ ...f, message: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 transition-colors resize-none"
              />
              <button
                type="submit"
                disabled={messageStatus === "sending"}
                className="hover-shine w-full inline-flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-60 text-slate-950 font-bold px-6 py-3 rounded-xl transition-all text-sm shadow-lg shadow-cyan-500/20"
              >
                <Send size={15} />
                {messageStatus === "sending" ? t("Mengirim...", "Sending...") : t("Kirim Pesan", "Send message")}
              </button>
              {messageStatus === "error" && (
                <p role="alert" className="text-red-400 text-xs">{t("Pesan gagal dikirim. Silakan coba lagi.", "Message failed to send. Please try again.")}</p>
              )}
              {messageStatus === "success" && (
                <p className="text-emerald-400 text-xs font-medium flex items-center gap-1.5">
                  <CheckCircle2 size={14} /> {t("Pesan terkirim! Terima kasih sudah mampir 🙌", "Message sent! Thanks for stopping by 🙌")}
                </p>
              )}
            </form>
          </div>

          <div data-reveal className="p-6 sm:p-8 rounded-3xl border border-slate-800 bg-[#0c1017] flex flex-col">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-pink-400 mb-2">
              <Eye size={13} /> {t("Pesan dari Pengunjung", "Visitor messages")}
            </div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">{t("Terimakasih Yang Sudah Kunjung", "Guestbook")}</h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-5">
              
            </p>

            <div className="flex flex-col gap-3 max-h-[360px] overflow-y-auto pr-1">
              {messagesLoading ? (
                <div className="py-10 text-center text-slate-500 font-mono text-xs">{t("Memuat pesan...", "Loading messages...")}</div>
              ) : messagesError ? (
                <button type="button" onClick={loadMessages} className="text-red-400 text-xs py-4">{t("Gagal memuat pesan. Coba lagi", "Failed to load messages. Retry")}</button>
              ) : visitorMessages.length === 0 ? (
                <div className="py-10 text-center text-slate-500 font-mono text-xs">{t("Belum ada pesan masuk. Jadilah yang pertama!", "No messages yet. Be the first to leave one!")}</div>
              ) : (
                visitorMessages.map((msg) => (
                  <div key={msg.id} className="p-4 rounded-xl border border-slate-800 bg-slate-900/50">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-bold text-cyan-300 font-mono">{msg.name?.includes("***") ? msg.name : maskName(msg.name)}</span>
                      <span className="text-[10px] font-mono text-slate-500">
                        {new Date(msg.created_at).toLocaleDateString(t("id-ID", "en-US"), { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">{msg.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <BackToTop label={t("Kembali ke atas", "Back to top")} />
      <footer data-reveal className="py-8 border-t border-slate-800/80 text-center font-mono text-xs text-slate-500">
        © {new Date().getFullYear()} Zulfan Lutfiansyah (Pyyy12)
      </footer>
    </div>
  );
}