export function mountPortfolio({
  React,
  jsx,
  jsxs,
  Fragment,
  ReactDOM,
  icons,
  portraitUrl,
}) {
  const { useState, useEffect, useRef, useMemo } = React;
  const {
    X: IconX,
    Menu: IconMenu,
    ArrowUpRight: IconArrowUpRight,
    FileText: IconFileText,
    ChevronDown: IconChevronDown,
    AlertCircle: IconAlertCircle,
    Cpu: IconCpu,
    ShieldCheck: IconShieldCheck,
    Check: IconCheck,
    Copy: IconCopy,
    ArrowUp: IconArrowUp,
    Printer: IconPrinter,
  } = icons;

  /* --------------------------------------------------------------------------
     Authentic Portfolio Data (ID & EN)
     -------------------------------------------------------------------------- */
  const PROFILE = {
    name: "Iqbal Maulana",
    headline: "IT SUPPORT | TEKNISI IT | PENGEMBANGAN APLIKASI",
    location: "DKI Jakarta, Indonesia",
    phone: "+62 858-1740-8349",
    whatsappNumber: "6285817408349",
    email: "bnhedrahiqbal@gmail.com",
    portfolioUrl: "hedrah12.github.io/bnhedrah.github.io",
    manifestoHeadline: "I fix things. I build things. I create things.",
    manifestoStory: [
      "IT Support sejak 2019 di Universitas Asa Indonesia (DKI Jakarta) yang menangani infrastruktur operasional kampus, mulai dari puluhan PC laboratorium, printer, Smart TV, LED videotron, hingga jaringan MikroTik, OpenWrt, VLAN, VPN, dan Cloudflare Tunnel.",
      "Terbiasa menangani masalah dari level komponen fisik (perakitan PC, penggantian hardware, soldering, dan pengukuran multimeter) hingga pengelolaan jaringan dan siaran resmi kampus dengan downtime mendekati 0%.",
      "Di sisi pengembangan perangkat lunak, saya membangun aplikasi web dan mobile produksi (Laravel, React, React Native, Node.js, MySQL) dengan bantuan AI untuk pemrograman, guna mendigitalisasi audit mutu, presensi anti-Fake GPS, dan layanan informasi kampus. Saat ini terbuka untuk posisi IT Support, Network Technician, atau Full-Stack Developer.",
    ],
    manifestoStoryEn: [
      "IT Support specialist since 2019 at Universitas Asa Indonesia (DKI Jakarta), keeping campus infrastructure reliable across lab PCs, printers, Smart TVs, LED videotrons, MikroTik, OpenWrt, VLANs, VPNs, and Cloudflare Tunnel.",
      "Experienced across hardware and network layers: component-level electronics (soldering, multimeter diagnostics, PC assembly), Windows and Linux provisioning, plus campus network QoS with near-zero downtime.",
      "On the software side, I build production web and mobile applications (Laravel, React, React Native, Node.js, MySQL) with AI-assisted development. Open to full-time IT Support, Infrastructure, or Full-Stack Developer roles.",
    ],
    contacts: {
      email: "bnhedrahiqbal@gmail.com",
      whatsapp: "+62 858-1740-8349",
      linkedin: "https://www.linkedin.com/in/iqbal-maulana-it",
      github: "https://github.com/hedrah12",
    },
  };

  const PROJECTS = [
    {
      id: "aplikasi-spmi",
      index: "01",
      title: "Aplikasi SPMI (Sistem Penjaminan Mutu Internal)",
      titleEn: "SPMI App (Internal Quality Assurance System)",
      category: "Web Application • Full-Stack",
      filterGroup: "web",
      client: "Universitas Asa Indonesia",
      year: "2025",
      impact: "Rekapitulasi audit lebih cepat dan dokumen mutu terpusat",
      impactEn: "Faster audit recapitulation with centralized quality documents",
      cvBadge: "Implementasi Produksi di Kampus",
      cvBadgeEn: "Production Deployment on Campus",
      tagline:
        "Sistem berbasis web untuk digitalisasi dan otomasi proses audit mutu internal perguruan tinggi.",
      taglineEn:
        "Web-based platform digitalizing and automating university internal quality assurance audits.",
      overview:
        "Aplikasi berbasis web yang dirancang khusus untuk mendukung operasional Sistem Penjaminan Mutu Internal (SPMI). Menggantikan proses pengumpulan berkas dan evaluasi manual dengan platform terpusat yang aman, transparan, dan terstruktur.",
      overviewEn:
        "A dedicated web platform built for university Internal Quality Assurance (SPMI) operations, replacing manual spreadsheets and physical folders with a secure, centralized audit workflow.",
      problem:
        "Pengelolaan dokumen akreditasi dan audit mutu internal tersebar di berbagai spreadsheet dan berkas fisik, sehingga memperlambat pemantauan capaian standar mutu universitas.",
      problemEn:
        "Accreditation documents and internal quality audit records were scattered across spreadsheets and paper files, slowing down compliance tracking.",
      solution:
        "Mengembangkan aplikasi web modern dengan arsitektur terpisah (decoupled): Laravel sebagai backend RESTful API yang menangani otorisasi dan relasi data kompleks, dipadukan dengan React di sisi frontend untuk pengalaman pengguna yang cepat dan responsif.",
      solutionEn:
        "Built a decoupled architecture pairing a Laravel RESTful API backend for authorization and relational audit models with a fast, responsive React frontend.",
      results:
        "Mempercepat rekapitulasi data audit SPMI, memudahkan pemantauan kepatuhan standar mutu antarfakultas, dan mengurangi penggunaan dokumen fisik secara signifikan.",
      resultsEn:
        "Accelerated SPMI audit reporting across faculties and significantly reduced physical paperwork.",
      technologies: [
        "Laravel",
        "React.js",
        "Tailwind CSS",
        "MySQL",
        "RESTful API",
        "AI-Assisted Development",
      ],
      role: "Full-Stack Developer",
      featured: true,
      url: "https://spmi.asaindo.ac.id",
      image: "./assets/spmi-preview.jpg",
    },
    {
      id: "aplikasi-absensi-mobile",
      index: "02",
      title: "Aplikasi Absensi Mobile Berbasis Geolokasi",
      titleEn: "Geolocation Mobile Attendance App",
      category: "Mobile Application • Geolocation",
      filterGroup: "mobile",
      client: "Sistem Kehadiran Pegawai & Dosen",
      year: "2026",
      impact: "Proteksi Fake GPS dan check-in pegawai kurang dari 3 detik",
      impactEn: "Anti-Fake GPS protection with sub-3-second employee check-in",
      cvBadge: "Dirilis di Google Play dan App Store",
      cvBadgeEn: "Published on Google Play & App Store",
      tagline:
        "Aplikasi presensi mobile berbasis validasi radius GPS dengan proteksi anti-manipulasi lokasi.",
      taglineEn:
        "Mobile attendance application enforcing GPS geofence radius validation and anti-spoofing checks.",
      overview:
        "Aplikasi mobile presensi berbasis React Native yang terintegrasi dengan backend Laravel. Memastikan pencatatan kehadiran yang akurat dengan memeriksa koordinat GPS pengguna secara real-time dan mengamankan data dari upaya pemalsuan.",
      overviewEn:
        "A React Native mobile attendance app integrated with a Laravel backend, verifying real-time GPS coordinates and securing payloads against location tampering.",
      problem:
        "Dibutuhkan pencatatan presensi yang fleksibel namun tetap disiplin, dengan tantangan utama mencegah kecurangan melalui aplikasi Fake GPS atau mock location.",
      problemEn:
        "Staff needed flexible check-ins without compromising accountability, requiring strict protection against Fake GPS and mock location apps.",
      solution:
        "Menerapkan algoritma validasi radius geofencing yang presisi, mendeteksi parameter mock location pada perangkat pengguna, dan mengenkripsi payload data koordinat yang dikirim ke endpoint Laravel.",
      solutionEn:
        "Implemented precise geofencing radius validation, device mock-location detection flags, and encrypted coordinate payloads sent to Laravel endpoints.",
      results:
        "Mengurangi kecurangan absensi secara signifikan, mempermudah pelaporan kehadiran otomatis, dan mempercepat proses check-in pegawai hingga kurang dari 3 detik.",
      resultsEn:
        "Significantly reduced attendance spoofing, automated reporting, and achieved sub-3-second check-ins.",
      technologies: [
        "React Native",
        "Laravel",
        "Geolocation API",
        "Anti-Mock Location Logic",
        "MySQL",
      ],
      role: "Mobile dan Backend Developer",
      featured: true,
      availability:
        "Sudah dirilis dan dapat diunduh di Google Play dan App Store",
      availabilityEn: "Released and available on Google Play and App Store",
      image: "", // Opsional: isi path screenshot misal "./assets/absensi-preview.png"
    },
    {
      id: "website-aplikasi-internal",
      index: "03",
      title: "Portal Kampus dengan Asisten AI Interaktif dan Avatar 3D",
      titleEn: "Campus Portal with Interactive AI Assistant & 3D Avatar",
      category: "Web Application • AI Assistant",
      filterGroup: "web",
      client: "Universitas Asa Indonesia",
      year: "2026",
      impact: "Informasi resmi kampus melalui asisten AI dan avatar 3D",
      impactEn: "Official campus Q&A powered by grounded AI and 3D avatar",
      cvBadge: "Asisten AI Informasi Kampus",
      cvBadgeEn: "Campus AI Information Assistant",
      tagline:
        "Portal informasi kampus dengan asisten tanya jawab interaktif dan avatar 3D.",
      taglineEn:
        "Campus information portal featuring an interactive Q&A AI assistant and 3D avatar.",
      overview:
        "Portal kampus yang membantu calon mahasiswa memperoleh informasi resmi melalui asisten AI interaktif dan avatar 3D. Jawaban bersumber hanya dari data kampus yang telah disiapkan.",
      overviewEn:
        "Official campus portal helping prospective students retrieve verified university information via an interactive 3D avatar AI assistant strictly grounded in curated campus data.",
      problem:
        "Calon mahasiswa membutuhkan cara yang cepat dan mudah untuk memperoleh informasi seputar kampus.",
      problemEn:
        "Prospective students needed an instant, conversational way to find accurate official campus information.",
      solution:
        "Mengembangkan portal kampus dengan asisten AI interaktif berbasis tanya jawab dan avatar 3D. Jawaban dibatasi hanya pada data informasi kampus yang telah disiapkan, sehingga asisten tidak menjawab pertanyaan di luar topik kampus maupun tentang kampus lain.",
      solutionEn:
        "Built a guarded Q&A AI assistant with a 3D avatar strictly scoped to curated university datasets so responses remain accurate and on-topic.",
      results:
        "Membantu calon mahasiswa mendapatkan jawaban langsung atas pertanyaan seputar kampus sesuai data resmi yang tersedia.",
      resultsEn:
        "Enabled prospective students to get direct, reliable answers aligned with official university records.",
      technologies: [
        "PHP",
        "Laravel",
        "JavaScript",
        "HTML5/CSS3",
        "Bootstrap/Tailwind",
        "MySQL",
      ],
      role: "Web Developer dan System Maintainer",
      featured: true,
      url: "https://ai.asaindo.ac.id",
      image: "./assets/portal-ai-preview.jpg",
    },
    {
      id: "infrastruktur-it-kampus",
      index: "04",
      title: "Infrastruktur Jaringan dan Multimedia Kampus",
      titleEn: "Campus Network & Multimedia Infrastructure",
      category: "IT Support dan Network Engineering",
      filterGroup: "infra",
      client: "Laboratorium Komputer, Ruang Rapat & Aula",
      year: "2020 s.d. Sekarang",
      yearEn: "2020 to Present",
      impact: "Jaringan lab dan Wi-Fi stabil dengan downtime mendekati 0%",
      impactEn: "Stable lab & Wi-Fi network with near-zero downtime",
      cvBadge: "Mendukung Kampus Sejak 2019",
      cvBadgeEn: "Supporting Campus Since 2019",
      tagline:
        "Pemeliharaan puluhan PC, jaringan kampus, dan videotron untuk kelancaran operasional.",
      taglineEn:
        "Maintenance of dozens of lab PCs, campus networking, and LED videotron systems.",
      overview:
        "Pengelolaan menyeluruh infrastruktur teknologi fisik: pemeliharaan berkala puluhan unit komputer laboratorium, instalasi kabel LAN terstruktur, konfigurasi router MikroTik dan OpenWrt, hingga kalibrasi display LED Videotron untuk agenda formal universitas.",
      overviewEn:
        "End-to-end physical IT operations: preventive maintenance for dozens of lab PCs, structured LAN cabling, MikroTik & OpenWrt routing, and Novastar LED videotron calibration for formal campus events.",
      problem:
        "Beban lalu lintas jaringan yang tinggi saat ujian dan praktikum, perangkat keras komputer yang mulai aus, serta kebutuhan tampilan videotron beresolusi tinggi tanpa glitch.",
      problemEn:
        "High network load during exams and lab sessions, aging workstation hardware, and glitch-free high-resolution videotron requirements.",
      solution:
        "Menerapkan pembagian bandwidth (QoS) MikroTik, segregasi VLAN, pengamanan koneksi jarak jauh melalui Cloudflare Tunnel dan VPN, jadwal preventive maintenance PC, serta kalibrasi controller card Novastar.",
      solutionEn:
        "Configured MikroTik QoS bandwidth shaping, VLAN segmentation, remote access via Cloudflare Tunnel & VPN, preventive PC maintenance, and Novastar controller calibration.",
      results:
        "Jaringan lab dan Wi-Fi stabil dengan downtime mendekati 0%, puluhan PC praktikum terawat dengan baik, dan acara formal kampus berjalan lancar.",
      resultsEn:
        "Delivered near-zero downtime across computer labs and campus Wi-Fi while ensuring smooth execution of formal events.",
      technologies: [
        "MikroTik RouterOS",
        "OpenWrt",
        "Cloudflare Tunnel",
        "VLAN/VPN",
        "Novastar Videotron",
        "RJ45 Crimping",
      ],
      role: "Lead IT Support dan Network Technician",
      featured: true,
      image: "", // Opsional: isi path foto infrastruktur misal "./assets/infra-preview.jpg"
    },
  ];

  const EXPERIENCES = [
    {
      period: "2019 s.d. SEKARANG",
      periodEn: "2019 to PRESENT",
      role: "IT Support dan Teknisi IT",
      roleEn: "IT Support & IT Technician",
      organization: "Universitas Asa Indonesia",
      location: "DKI Jakarta, Indonesia",
      type: "Perguruan Tinggi",
      typeEn: "Higher Education",
      highlights: [
        "Memberikan dukungan teknis langsung kepada dosen, staf, dan mahasiswa dalam menyelesaikan kendala IT sehari-hari.",
        "Melakukan troubleshooting dan pemeliharaan komputer, laptop, printer, Smart TV, videotron, dan perangkat Wi-Fi.",
        "Menginstal sistem operasi Windows dan Linux, mengonfigurasi driver dan antivirus, serta menyeragamkan perangkat lunak kerja.",
        "Mengonfigurasi jaringan LAN dan Wi-Fi, alamat IP, DHCP, DNS, router, VLAN, VPN, port forwarding, dan Cloudflare Tunnel.",
        "Mengonfigurasi dan memperbaiki perangkat jaringan MikroTik dan OpenWrt, serta melakukan crimping kabel RJ45.",
        "Memelihara laboratorium komputer secara rutin demi kelancaran perkuliahan dan ujian praktikum.",
        "Memberikan dukungan teknis sekaligus bertugas sebagai operator siaran pada Zoom Meeting dan webinar resmi kampus.",
        "Mengganti dan memperbaiki komponen fisik (RAM, SSD/HDD, power supply), serta memperbaiki elektronika dengan soldering dan multimeter.",
        "Mengembangkan aplikasi web (Laravel + React) dan mobile (React Native) internal untuk digitalisasi kebutuhan operasional.",
      ],
      highlightsEn: [
        "Provide hands-on technical support to lecturers, staff, and students for daily IT issues.",
        "Troubleshoot and maintain desktops, laptops, printers, Smart TVs, LED videotron displays, and Wi-Fi access points.",
        "Deploy Windows and Linux operating systems, configure drivers/antivirus, and standardize workplace software.",
        "Configure LAN & Wi-Fi networks, IP addressing, DHCP, DNS, routers, VLANs, VPNs, port forwarding, and Cloudflare Tunnel.",
        "Configure and repair MikroTik and OpenWrt networking equipment, including structured RJ45 cabling.",
        "Maintain computer laboratories on a preventive schedule for classes and practical exams.",
        "Serve as technical support and live broadcast operator for official university Zoom meetings and webinars.",
        "Replace and repair PC hardware components (RAM, SSD/HDD, PSU) and perform electronics repair using soldering and multimeter diagnostics.",
        "Develop internal web (Laravel + React) and mobile (React Native) applications to digitalize campus operations.",
      ],
    },
  ];

  const EDUCATION = [
    {
      institution: "Universitas Asa Indonesia",
      degree: "S1 Teknologi Informasi",
      degreeEn: "B.Sc. in Information Technology",
      period: "2023 s.d. 2027",
      status: "Semester Akhir",
      statusEn: "Final Semester",
      location: "DKI Jakarta",
    },
    {
      institution: "SMK VIII PGRI",
      degree: "Sekolah Menengah Kejuruan",
      degreeEn: "Vocational High School",
      period: "2011 s.d. 2014",
      status: "Pendidikan Formal",
      statusEn: "Formal Education",
      location: "DKI Jakarta",
    },
  ];

  const LANGUAGES = [
    { name: "Bahasa Indonesia", level: "Bahasa ibu" },
    {
      name: "Bahasa Inggris",
      level: "Dasar (membaca teks teknis dan dokumentasi)",
    },
  ];

  const SKILL_GROUPS = [
    {
      id: "network",
      category: "Jaringan & Server",
      categoryEn: "Networking & Server",
      items: [
        "MikroTik RouterOS",
        "OpenWrt",
        "VLAN",
        "Cloudflare Tunnel",
        "DHCP / DNS",
        "VPN",
        "Crimping RJ45",
        "QoS Bandwidth",
      ],
    },
    {
      id: "hardware",
      category: "Hardware & Multimedia",
      categoryEn: "Hardware & Multimedia",
      items: [
        "Troubleshooting PC / Laptop",
        "Perakitan Komputer",
        "Perbaikan Printer",
        "Videotron NovaLCT",
        "Smart TV Display",
        "Soldering & Multimeter",
      ],
    },
    {
      id: "dev",
      category: "Aplikasi & Pemrograman",
      categoryEn: "Apps & Engineering",
      items: [
        "Laravel Framework",
        "React.js",
        "React Native (Mobile)",
        "PHP & JavaScript",
        "MySQL Relational DB",
        "RESTful API",
        "Pemrograman Berbantuan AI",
      ],
    },
    {
      id: "ops",
      category: "Sistem Operasi & Helpdesk",
      categoryEn: "OS & Helpdesk",
      items: [
        "Windows 10/11 & Linux",
        "Pemeliharaan Lab PC",
        "Remote AnyDesk / TeamViewer",
        "Operator Zoom & OBS Studio",
        "Dukungan Pengguna",
      ],
    },
  ];

  const SECTIONS = [
    { id: "hero", label: "Beranda", labelEn: "Home", num: "00" },
    { id: "about", label: "Profil", labelEn: "Profile", num: "01" },
    { id: "projects", label: "Proyek", labelEn: "Projects", num: "02" },
    { id: "experience", label: "Rekam Jejak", labelEn: "Track Record", num: "03" },
    { id: "contact", label: "Kontak", labelEn: "Contact", num: "04" },
  ];

  /* --------------------------------------------------------------------------
     Smooth Parallax & Section Observer Engine
     -------------------------------------------------------------------------- */
  function useParallaxAndReveal() {
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
      const revealVisibleOrPassed = () => {
        const vh = window.innerHeight || 800;
        revealEls.forEach((el) => {
          if (el.classList.contains("is-visible")) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= vh * 0.96) {
            el.classList.add("is-visible");
          }
        });
      };
      revealVisibleOrPassed();

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -16px 0px" }
      );
      revealEls.forEach((el) => {
        if (!el.classList.contains("is-visible")) revealObserver.observe(el);
      });

      let targetY = window.scrollY;
      let currentY = targetY;
      let rafId = null;

      const updateScrollVars = () => {
        const vh = window.innerHeight || 800;
        const docHeight = Math.max(
          1,
          document.documentElement.scrollHeight - vh
        );
        const progress = Math.min(1, Math.max(0, currentY / docHeight));
        const heroProgress = Math.min(1, Math.max(0, currentY / vh));

        document.documentElement.style.setProperty(
          "--scroll-p",
          progress.toFixed(4)
        );
        document.documentElement.style.setProperty(
          "--hero-p",
          heroProgress.toFixed(4)
        );

        if (!reducedMotion) {
          const parallaxNodes = document.querySelectorAll("[data-parallax]");
          for (let i = 0; i < parallaxNodes.length; i++) {
            const node = parallaxNodes[i];
            const rect = node.getBoundingClientRect();
            if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) continue;
            const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
            const normalized = Math.max(-1, Math.min(1, centerOffset / vh));
            node.style.setProperty("--p", normalized.toFixed(4));
          }
        }

        const focal = currentY + window.innerHeight * 0.36;
        let currentActive = "hero";
        for (let i = 0; i < SECTIONS.length; i++) {
          const secEl = document.getElementById(SECTIONS[i].id);
          if (secEl && secEl.offsetTop <= focal) {
            currentActive = SECTIONS[i].id;
          }
        }
        setActiveSection((prev) =>
          prev === currentActive ? prev : currentActive
        );
      };

      const tick = () => {
        const diff = targetY - currentY;
        if (Math.abs(diff) > 0.25) {
          currentY += diff * 0.14;
          updateScrollVars();
          rafId = requestAnimationFrame(tick);
        } else {
          currentY = targetY;
          updateScrollVars();
          rafId = null;
        }
      };

      const onScroll = () => {
        targetY = window.scrollY;
        revealVisibleOrPassed();
        if (reducedMotion) {
          currentY = targetY;
          updateScrollVars();
          return;
        }
        if (!rafId) rafId = requestAnimationFrame(tick);
      };

      const onResize = () => {
        targetY = window.scrollY;
        currentY = targetY;
        updateScrollVars();
      };

      updateScrollVars();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });

      return () => {
        revealObserver.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }, []);

    return activeSection;
  }

  function handleCardPointerMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--card-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--card-y", `${e.clientY - rect.top}px`);
  }

  /* --------------------------------------------------------------------------
     Custom Cursor
     -------------------------------------------------------------------------- */
  function CustomCursor() {
    const [pos, setPos] = useState({ x: -100, y: -100 });
    const [label, setLabel] = useState("");
    const [hovered, setHovered] = useState(false);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      if (
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia("(pointer: coarse)").matches
      ) {
        return;
      }

      const onMove = (e) => {
        setPos({ x: e.clientX, y: e.clientY });
        setVisible(true);
      };
      const onLeave = () => setVisible(false);
      const onEnter = () => setVisible(true);
      const onOver = (e) => {
        const target = e.target;
        if (!target || !target.getAttribute) return;
        const cursorTarget = target.closest("[data-cursor]");
        const cursorText =
          target.getAttribute("data-cursor") ||
          (cursorTarget ? cursorTarget.getAttribute("data-cursor") : "");
        if (cursorText) {
          setLabel(cursorText);
          setHovered(true);
        } else if (
          target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.closest("button") ||
          target.closest("a")
        ) {
          setLabel("");
          setHovered(true);
        } else {
          setLabel("");
          setHovered(false);
        }
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);
      document.addEventListener("mouseenter", onEnter);
      document.addEventListener("mouseover", onOver);

      return () => {
        window.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseleave", onLeave);
        document.removeEventListener("mouseenter", onEnter);
        document.removeEventListener("mouseover", onOver);
      };
    }, []);

    if (!visible) return null;

    return jsxs("div", {
      className:
        "no-print custom-cursor pointer-events-none fixed inset-0 z-50 overflow-hidden hidden md:block",
      children: [
        jsx("div", {
          className:
            "fixed top-0 left-0 w-2 h-2 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-75 ease-out glow-cursor-dot",
          style: {
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          },
        }),
        jsx("div", {
          className: `fixed top-0 left-0 rounded-full border pointer-events-none flex items-center justify-center transition-all duration-300 ease-out ${
            hovered
              ? label
                ? "w-24 h-24 bg-[#38BDF8]/15 border-[#38BDF8]/70 backdrop-blur-[2px]"
                : "w-12 h-12 bg-white/5 border-white/50 scale-110"
              : "w-8 h-8 border-white/30 opacity-45"
          }`,
          style: {
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          },
          children:
            label &&
            jsx("span", {
              className:
                "text-[10px] font-mono tracking-widest text-white uppercase font-bold px-1 select-none",
              children: label,
            }),
        }),
      ],
    });
  }

  /* --------------------------------------------------------------------------
     Side Depth Rail
     -------------------------------------------------------------------------- */
  function DepthRail({ activeSection, lang }) {
    return jsx("aside", {
      className: "depth-rail no-print",
      "aria-label": lang === "en" ? "Section Navigation" : "Navigasi Seksi",
      children: SECTIONS.map((sec) => {
        const isActive = activeSection === sec.id;
        return jsxs(
          "a",
          {
            href: `#${sec.id}`,
            className: `depth-rail-item group flex items-center gap-3 py-0.5 ${
              isActive ? "is-active" : ""
            }`,
            "aria-label": sec.label,
            children: [
              jsxs("span", {
                className: "depth-rail-label",
                children: [sec.num, " ", lang === "en" ? sec.labelEn : sec.label],
              }),
              jsx("span", { className: "depth-rail-dot" }),
            ],
          },
          sec.id
        );
      }),
    });
  }

  /* --------------------------------------------------------------------------
     Minimalist Glass Header with Bilingual Toggle
     -------------------------------------------------------------------------- */
  function Header({ onOpenCV, activeSection, lang, setLang }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [timeStr, setTimeStr] = useState("");

    useEffect(() => {
      const updateClock = () => {
        const now = new Date().toLocaleTimeString("id-ID", {
          timeZone: "Asia/Jakarta",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        setTimeStr(now);
      };
      updateClock();
      const timer = setInterval(updateClock, 1000);
      return () => clearInterval(timer);
    }, []);

    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 36);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const navItems = [
      { id: "about", label: lang === "en" ? "Profile" : "Profil", href: "#about" },
      { id: "projects", label: lang === "en" ? "Projects" : "Proyek", href: "#projects" },
      { id: "experience", label: lang === "en" ? "Track Record" : "Rekam Jejak", href: "#experience" },
      { id: "contact", label: lang === "en" ? "Contact" : "Kontak", href: "#contact" },
    ];

    return jsxs("header", {
      className: `site-header no-print ${
        scrolled ? "site-header--scrolled" : "site-header--top"
      }`,
      children: [
        jsxs("div", {
          className:
            "max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4",
          children: [
            jsxs("a", {
              href: "#hero",
              className: "group flex items-center space-x-3 shrink-0",
              title: "Iqbal Maulana",
              children: [
                jsxs("div", {
                  className:
                    "relative w-7 h-7 transition-transform group-hover:scale-105 duration-200",
                  children: [
                    jsx("div", {
                      className:
                        "absolute bottom-0 right-0 w-4 h-4 sm:w-5 sm:h-5 bg-white/20 border border-white/60 rounded-[2px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5",
                    }),
                    jsx("div", {
                      className:
                        "absolute top-0 left-0 w-4 h-4 sm:w-5 sm:h-5 bg-[#38BDF8] rounded-[2px] glow-brand-square transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5",
                    }),
                  ],
                }),
                jsx("span", {
                  className:
                    "font-mono text-xs font-bold tracking-widest text-white/95 hidden sm:block",
                  children: "IQBAL MAULANA",
                }),
              ],
            }),

            jsx("nav", {
              className:
                "hidden md:flex items-center space-x-1 px-1.5 py-1 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md",
              "aria-label": "Main Navigation",
              children: navItems.map((item) =>
                jsx(
                  "a",
                  {
                    href: item.href,
                    className: `nav-link-pill ${
                      activeSection === item.id ? "is-active" : ""
                    }`,
                    children: item.label,
                  },
                  item.id
                )
              ),
            }),

            jsxs("div", {
              className: "hidden md:flex items-center space-x-3 shrink-0",
              children: [
                jsxs("div", {
                  className: "text-right hidden lg:block mr-1",
                  children: [
                    jsx("div", {
                      className:
                        "text-xs font-medium text-white/90 tracking-tight leading-tight",
                      children: "Jakarta, Indonesia",
                    }),
                    jsxs("div", {
                      className:
                        "text-[10px] font-mono text-white/45 tracking-normal leading-tight mt-0.5",
                      children: [timeStr || "00:00:00", " WIB"],
                    }),
                  ],
                }),
                jsxs("div", {
                  className: "lang-toggle",
                  role: "group",
                  "aria-label": "Language Toggle",
                  children: [
                    jsx("button", {
                      onClick: () => setLang("id"),
                      className: `lang-toggle-btn ${lang === "id" ? "is-active" : ""}`,
                      children: "ID",
                    }),
                    jsx("button", {
                      onClick: () => setLang("en"),
                      className: `lang-toggle-btn ${lang === "en" ? "is-active" : ""}`,
                      children: "EN",
                    }),
                  ],
                }),
                jsx("button", {
                  onClick: onOpenCV,
                  "data-cursor": "RESUME",
                  className:
                    "px-3.5 py-2 rounded-full bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#05070B] text-[11px] font-mono uppercase tracking-wider font-bold transition-all shadow-md shadow-[#38BDF8]/25 active:scale-95",
                  title: "Curriculum Vitae",
                  children: lang === "en" ? "View CV" : "Lihat CV",
                }),
              ],
            }),

            jsxs("div", {
              className: "flex items-center space-x-2 md:hidden",
              children: [
                jsxs("div", {
                  className: "lang-toggle",
                  children: [
                    jsx("button", {
                      onClick: () => setLang("id"),
                      className: `lang-toggle-btn ${lang === "id" ? "is-active" : ""}`,
                      children: "ID",
                    }),
                    jsx("button", {
                      onClick: () => setLang("en"),
                      className: `lang-toggle-btn ${lang === "en" ? "is-active" : ""}`,
                      children: "EN",
                    }),
                  ],
                }),
                jsx("button", {
                  onClick: onOpenCV,
                  className:
                    "px-3 py-1.5 rounded-full bg-[#38BDF8] text-[#05070B] text-[10px] font-mono font-bold uppercase tracking-wider",
                  children: "CV",
                }),
                jsx("button", {
                  onClick: () => setMobileOpen(!mobileOpen),
                  className:
                    "p-2 rounded-lg border border-white/10 bg-white/5 text-mono-300 hover:text-white",
                  "aria-label": "Toggle menu",
                  children: mobileOpen
                    ? jsx(IconX, { className: "w-5 h-5" })
                    : jsx(IconMenu, { className: "w-5 h-5" }),
                }),
              ],
            }),
          ],
        }),

        mobileOpen &&
          jsxs("div", {
            className:
              "md:hidden bg-[#05070B]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 space-y-4 mt-2",
            children: [
              jsxs("div", {
                className:
                  "flex items-center justify-between text-[10px] font-mono text-mono-400 pb-3 border-b border-white/10",
                children: [
                  jsxs("span", {
                    className: "flex items-center gap-2",
                    children: [
                      jsx("span", {
                        className:
                          "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse",
                      }),
                      lang === "en"
                        ? "AVAILABLE FOR WORK"
                        : "TERSEDIA UNTUK PEKERJAAN",
                    ],
                  }),
                  jsxs("span", { children: [timeStr || "00:00", " WIB"] }),
                ],
              }),
              jsx("div", {
                className: "grid grid-cols-2 gap-2.5",
                children: navItems.map((item) =>
                  jsx(
                    "a",
                    {
                      href: item.href,
                      onClick: () => setMobileOpen(false),
                      className: `px-3 py-2.5 rounded-xl border text-xs font-mono uppercase tracking-wider text-center transition-colors ${
                        activeSection === item.id
                          ? "border-[#38BDF8]/50 bg-[#38BDF8]/15 text-white font-bold"
                          : "border-white/10 bg-white/[0.03] text-mono-300 hover:text-white"
                      }`,
                      children: item.label,
                    },
                    item.id
                  )
                ),
              }),
            ],
          }),
      ],
    });
  }

  /* --------------------------------------------------------------------------
     Hero Editorial Parallax Stage + Credibility Metrics Strip
     -------------------------------------------------------------------------- */
  function HeroSection({ onOpenCV, lang }) {
    const heroRef = useRef(null);
    const layerGridRef = useRef(null);
    const layerGlowRef = useRef(null);
    const layerPortraitRef = useRef(null);
    const layerTitleRef = useRef(null);
    const layerTagRef = useRef(null);

    useEffect(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      let targetMX = 0;
      let targetMY = 0;
      let mouseX = 0;
      let mouseY = 0;
      let scrollY = window.scrollY;
      let rafId = null;

      const applyTransforms = () => {
        const vh = window.innerHeight || 800;
        const isDesktop = window.innerWidth >= 1024;
        const s = Math.min(vh * 1.1, Math.max(0, scrollY));

        if (layerGridRef.current) {
          layerGridRef.current.style.transform = `translate3d(${(mouseX * -6).toFixed(2)}px, ${(s * 0.14 + mouseY * -6).toFixed(2)}px, 0)`;
        }
        if (layerGlowRef.current) {
          layerGlowRef.current.style.transform = `translate(-50%, -50%) translate3d(${(mouseX * 22).toFixed(2)}px, ${(s * 0.2 + mouseY * 18).toFixed(2)}px, 0)`;
        }
        if (layerPortraitRef.current) {
          const portraitY = isDesktop ? s * 0.08 + mouseY * 4 : 0;
          const portraitX = isDesktop ? mouseX * 6 : 0;
          layerPortraitRef.current.style.transform = `translate3d(${portraitX.toFixed(2)}px, ${portraitY.toFixed(2)}px, 0)`;
        }
        if (layerTagRef.current) {
          const tagX = isDesktop ? mouseX * 4 : 0;
          const tagY = isDesktop ? mouseY * 3 : 0;
          layerTagRef.current.style.transform = `translate3d(${tagX.toFixed(2)}px, ${tagY.toFixed(2)}px, 0)`;
        }
        if (layerTitleRef.current) {
          const titleY = isDesktop ? s * 0.02 + mouseY * 6 : 0;
          const titleX = isDesktop ? mouseX * 8 : 0;
          layerTitleRef.current.style.transform = `translate3d(${titleX.toFixed(2)}px, ${titleY.toFixed(2)}px, 0)`;
        }
      };

      const loop = () => {
        mouseX += (targetMX - mouseX) * 0.08;
        mouseY += (targetMY - mouseY) * 0.08;
        scrollY += (window.scrollY - scrollY) * 0.16;
        applyTransforms();
        if (
          Math.abs(targetMX - mouseX) > 0.001 ||
          Math.abs(targetMY - mouseY) > 0.001 ||
          Math.abs(window.scrollY - scrollY) > 0.4
        ) {
          rafId = requestAnimationFrame(loop);
        } else {
          rafId = null;
        }
      };

      const triggerLoop = () => {
        if (!rafId) rafId = requestAnimationFrame(loop);
      };

      const onMouseMove = (e) => {
        if (!heroRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        targetMX = Math.max(
          -1,
          Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2))
        );
        targetMY = Math.max(
          -1,
          Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2))
        );
        triggerLoop();
      };

      const onScroll = () => triggerLoop();

      applyTransforms();
      const heroEl = heroRef.current;
      if (heroEl) heroEl.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        if (heroEl) heroEl.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("scroll", onScroll);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }, []);

    return jsxs("section", {
      id: "hero",
      ref: heroRef,
      className:
        "hero-curtain w-full text-white flex flex-col justify-between items-center select-none pt-24 pb-8 border-b border-white/10",
      children: [
        jsx("div", {
          ref: layerGridRef,
          className:
            "hero-layer hero-subtle-grid pointer-events-none absolute inset-0",
        }),
        jsx("div", {
          ref: layerGlowRef,
          className: "hero-layer hero-studio-rim",
        }),

        jsxs("div", {
          className:
            "relative z-10 w-full max-w-5xl mx-auto flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 my-auto py-3 text-center",
          children: [
            // Centered Portrait Stage with Display Headline Anchored Directly at Chest Level
            jsxs("div", {
              className: "relative w-full flex items-center justify-center",
              children: [
                jsxs("div", {
                  ref: layerPortraitRef,
                  className: "hero-layer hero-portrait-box",
                  children: [
                    jsx("img", {
                      src: portraitUrl,
                      alt: "Iqbal Maulana",
                      className:
                        "w-full h-full object-cover object-top filter grayscale contrast-[1.1] brightness-95",
                      loading: "eager",
                    }),
                    jsx("div", {
                      ref: layerTagRef,
                      className: "hero-layer absolute z-20 pointer-events-none",
                      style: { top: "0.9rem", right: "0.9rem" },
                      children: jsxs("div", {
                        className:
                          "flex items-center gap-1.5 bg-[#0B1018]/90 border border-[#38BDF8]/50 text-[#38BDF8] text-[9px] sm:text-[10px] font-mono font-semibold tracking-wider px-2.5 py-1 rounded-md shadow-lg backdrop-blur-md",
                        children: [
                          jsx("span", {
                            className: "w-1.5 h-1.5 rounded-full bg-emerald-400",
                          }),
                          jsx("span", { children: "SYS.OPS // DEV" }),
                        ],
                      }),
                    }),
                  ],
                }),

                // Display Title positioned in front of the portrait, specifically at chest level
                jsx("div", {
                  ref: layerTitleRef,
                  className: "hero-layer hero-chest-overlay px-2",
                  children: jsxs("h1", {
                    className:
                      "font-extrabold hero-chest-title select-none hero-title-drop",
                    children: [
                      jsx("span", {
                        className: "block whitespace-nowrap",
                        style: {
                          backgroundImage:
                            "linear-gradient(180deg, #FFFFFF 28%, #E2E8F0 72%, #94A3B8 100%)",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          color: "transparent",
                        },
                        children: lang === "en" ? "Hi, I'm" : "Halo, saya",
                      }),
                      jsxs("span", {
                        className:
                          "inline-flex items-baseline justify-center whitespace-nowrap mt-1",
                        children: [
                          jsx("span", {
                            style: {
                              backgroundImage:
                                "linear-gradient(180deg, #FFFFFF 28%, #E2E8F0 72%, #94A3B8 100%)",
                              WebkitBackgroundClip: "text",
                              backgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                              color: "transparent",
                            },
                            children: "Iqbal",
                          }),
                          jsx("span", {
                            className:
                              "inline-block bg-[#38BDF8] rounded-[3px] ml-2 glow-hero-accent",
                            style: {
                              width: "clamp(0.6rem, 1.3vw, 1.15rem)",
                              height: "clamp(0.6rem, 1.3vw, 1.15rem)",
                              verticalAlign: "baseline",
                              marginBottom: "0.05em",
                            },
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),

            // Cleanly Centered Identity, Spec Strip & CTAs below Portrait
            jsxs("div", {
              className:
                "relative z-30 flex flex-col items-center text-center space-y-3 mt-4 sm:mt-5 max-w-2xl",
              children: [
                jsx("p", {
                  className:
                    "text-sm sm:text-base font-sans text-mono-200 tracking-tight leading-relaxed",
                  children:
                    lang === "en"
                      ? "Iqbal Maulana | IT Support, Network Technician & Web/Mobile Application Developer."
                      : "Iqbal Maulana | IT Support, Teknisi Jaringan & Pengembang Aplikasi Web serta Mobile.",
                }),
                jsxs("div", {
                  className:
                    "flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-mono text-white/50",
                  children: [
                    jsx("span", {
                      children:
                        lang === "en"
                          ? "Jakarta, Since 2019"
                          : "Jakarta, Sejak 2019",
                    }),
                    jsx("span", { className: "text-white/20", children: "/" }),
                    jsx("span", {
                      children:
                        lang === "en"
                          ? "4 Production Systems"
                          : "4 Karya Produksi",
                    }),
                    jsx("span", { className: "text-white/20", children: "/" }),
                    jsx("span", {
                      children: "MikroTik • Laravel • React Native",
                    }),
                  ],
                }),
                jsxs("div", {
                  className:
                    "flex flex-wrap items-center justify-center gap-3 pt-1.5",
                  children: [
                    jsxs("button", {
                      onClick: onOpenCV,
                      "data-cursor": "RESUME",
                      className:
                        "flex items-center space-x-2 px-5 py-2.5 rounded-full bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#05070B] text-xs font-mono font-bold tracking-wider transition-all shadow-lg shadow-[#38BDF8]/25 active:scale-95",
                      children: [
                        jsx(IconFileText, { className: "w-3.5 h-3.5" }),
                        jsx("span", {
                          children:
                            lang === "en"
                              ? "View Full CV (PDF)"
                              : "Lihat CV Lengkap (PDF)",
                        }),
                      ],
                    }),
                    jsxs("a", {
                      href: "#projects",
                      "data-cursor": "PROYEK",
                      className:
                        "flex items-center space-x-1.5 px-5 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/15 border border-white/15 text-white text-xs font-mono tracking-wider transition-all active:scale-95 backdrop-blur-md",
                      children: [
                        jsx("span", {
                          children:
                            lang === "en"
                              ? "Explore Case Studies"
                              : "Bukti Karya & Proyek",
                        }),
                        jsx(IconChevronDown, { className: "w-3.5 h-3.5" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),

        jsxs("div", {
          className:
            "relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between text-[11px] font-mono text-white/45 border-t border-white/10 pt-4 mt-4",
          children: [
            jsxs("div", {
              className: "flex items-center space-x-2",
              children: [
                jsx("span", {
                  className:
                    "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0",
                }),
                jsx("span", {
                  children:
                    lang === "en"
                      ? "OPEN FOR IT SUPPORT & APPLICATION DEVELOPMENT ROLES"
                      : "TERSEDIA UNTUK POSISI IT SUPPORT & PENGEMBANGAN APLIKASI",
                }),
              ],
            }),
            jsxs("a", {
              href: "#about",
              className:
                "hidden sm:flex items-center space-x-2 text-white/45 hover:text-white transition-colors shrink-0",
              children: [
                jsx("span", {
                  children:
                    lang === "en"
                      ? "SCROLL TO EXPLORE"
                      : "GULIR UNTUK MENJELAJAH",
                }),
                jsx(IconChevronDown, {
                  className: "w-3.5 h-3.5 animate-bounce",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }

  /* --------------------------------------------------------------------------
     Live 3D-Projected Parallax Depth Field Canvas (60fps, Scroll + Pointer)
     -------------------------------------------------------------------------- */
  function ParallaxDepthCanvas() {
    const canvasRef = useRef(null);

    useEffect(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let width = 0;
      let height = 0;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let rafId = null;
      let mouseX = 0.5;
      let mouseY = 0.5;
      let lastScroll = window.scrollY;
      let scrollVel = 0;

      const nodes = Array.from({ length: 56 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        z: 0.25 + (i % 5) * 0.18,
        r: 1 + (i % 3) * 0.55,
        hue: i % 3 === 0 ? "56, 189, 248" : i % 3 === 1 ? "52, 211, 153" : "255, 255, 255",
      }));

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const onMouseMove = (e) => {
        mouseX = e.clientX / Math.max(1, width);
        mouseY = e.clientY / Math.max(1, height);
      };

      const onScroll = () => {
        const nowScroll = window.scrollY;
        scrollVel = (nowScroll - lastScroll) * 0.25;
        lastScroll = nowScroll;
      };

      resize();
      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });

      const render = () => {
        ctx.clearRect(0, 0, width, height);
        const scrollRatio = window.scrollY / Math.max(1, height);
        scrollVel *= 0.9;

        const pxOffset = (mouseX - 0.5) * 44;
        const pyOffset = (mouseY - 0.5) * 32;

        const projected = nodes.map((n) => {
          const sx = ((n.x * width + pxOffset * n.z) % width + width) % width;
          const rawY = n.y * height - scrollRatio * 140 * n.z + pyOffset * n.z;
          const sy = ((rawY % height) + height) % height;
          return { ...n, sx, sy };
        });

        const pointerPxX = mouseX * width;
        const pointerPxY = mouseY * height;

        // Subtle connection lines near pointer & nearby peers
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i];
          const dxP = a.sx - pointerPxX;
          const dyP = a.sy - pointerPxY;
          const distP = Math.hypot(dxP, dyP);

          if (distP < 190) {
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(pointerPxX, pointerPxY);
            ctx.strokeStyle = `rgba(56, 189, 248, ${((1 - distP / 190) * 0.24).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }

          for (let j = i + 1; j < projected.length; j++) {
            const b = projected[j];
            const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (dist < 130) {
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.strokeStyle = `rgba(255, 255, 255, ${((1 - dist / 130) * 0.065).toFixed(3)})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(a.sx, a.sy, a.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${a.hue}, ${(0.28 + a.z * 0.45).toFixed(2)})`;
          ctx.fill();
        }

        rafId = requestAnimationFrame(render);
      };

      rafId = requestAnimationFrame(render);

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("scroll", onScroll);
      };
    }, []);

    return jsx("canvas", {
      ref: canvasRef,
      className: "depth-canvas no-print",
      "aria-hidden": "true",
    });
  }

  /* --------------------------------------------------------------------------
     Section 01: Profil Ringkas & Luminous Bento Grid (#about)
     -------------------------------------------------------------------------- */
  function AboutSection({ onOpenCV, lang }) {
    const stories = lang === "en" ? PROFILE.manifestoStoryEn : PROFILE.manifestoStory;

    return jsxs("section", {
      id: "about",
      className:
        "section-clip surface-elevated relative py-24 sm:py-32 border-b border-white/10",
      children: [
        // Dual Opposing Kinetic Display Bridge
        jsxs("div", {
          className: "kinetic-band mb-20 sm:mb-28 space-y-3",
          children: [
            jsx("div", {
              "data-parallax": "",
              style: { "--px": "-65px" },
              className:
                "parallax-inner-x whitespace-nowrap flex items-center justify-center gap-5 sm:gap-8 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase select-none",
              children: [
                { text: "I FIX THINGS", outline: false },
                { text: "•", accent: true },
                { text: "I BUILD THINGS", outline: true },
                { text: "•", accent: true },
                { text: "I CREATE THINGS", outline: false },
              ].map((item, idx) =>
                jsx(
                  "span",
                  {
                    className: item.accent
                      ? "text-[#38BDF8] text-xl sm:text-3xl"
                      : item.outline
                      ? "kinetic-outline"
                      : "text-white/90",
                    children: item.text,
                  },
                  idx
                )
              ),
            }),
            jsx("div", {
              "data-parallax": "",
              style: { "--px": "130px" },
              className:
                "parallax-inner-x whitespace-nowrap flex items-center justify-center gap-6 text-xs sm:text-sm font-mono tracking-[0.24em] uppercase text-white/45 select-none",
              children: [
                "MIKROTIK",
                "/",
                "OPENWRT",
                "/",
                "CLOUDFLARE TUNNEL",
                "/",
                "LARAVEL",
                "/",
                "REACT.JS",
                "/",
                "REACT NATIVE",
                "/",
                "VIDEOTRON",
              ].map((t, i) =>
                jsx(
                  "span",
                  {
                    className: t === "/" ? "text-[#38BDF8]" : "",
                    children: t,
                  },
                  i
                )
              ),
            }),
          ],
        }),

        jsxs("div", {
          className:
            "relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start",
          children: [
            jsxs("div", {
              className: "lg:col-span-5 sticky-editorial space-y-6",
              "data-reveal": "",
              children: [
                jsx("div", {
                  className:
                    "text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold",
                  children:
                    lang === "en" ? "[01] PROFILE SUMMARY" : "[01] PROFIL RINGKAS",
                }),
                jsxs("h2", {
                  className:
                    "text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.12]",
                  children:
                    lang === "en"
                      ? [
                          "Bridging physical infrastructure & ",
                          jsx(
                            "span",
                            {
                              className: "text-[#38BDF8]",
                              children: "software craft",
                            },
                            "en-hl"
                          ),
                          ".",
                        ]
                      : [
                          "Menjembatani infrastruktur fisik & ",
                          jsx(
                            "span",
                            {
                              className: "text-[#38BDF8]",
                              children: "rekayasa aplikasi",
                            },
                            "id-hl"
                          ),
                          ".",
                        ],
                }),
                jsx("p", {
                  className: "text-sm sm:text-base text-mono-300 leading-relaxed",
                  children: stories[0],
                }),
                jsx("p", {
                  className: "text-sm text-mono-400 leading-relaxed",
                  children: stories[1],
                }),
                jsx("p", {
                  className: "text-sm text-mono-400 leading-relaxed",
                  children: stories[2],
                }),
                jsxs("div", {
                  className: "pt-2 flex flex-wrap items-center gap-3",
                  children: [
                    jsxs("button", {
                      onClick: onOpenCV,
                      className:
                        "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-mono text-white transition-all",
                      children: [
                        jsx(IconFileText, {
                          className: "w-3.5 h-3.5 text-[#38BDF8]",
                        }),
                        jsx("span", {
                          children:
                            lang === "en"
                              ? "Open CV Summary"
                              : "Buka Ringkasan CV",
                        }),
                      ],
                    }),
                    jsxs("a", {
                      href: "#projects",
                      className:
                        "inline-flex items-center gap-1.5 text-xs font-mono text-[#38BDF8] hover:text-white transition-colors px-2 py-2",
                      children: [
                        jsx("span", {
                          children:
                            lang === "en" ? "See Live Demos" : "Lihat Demo Karya",
                        }),
                        jsx(IconArrowUpRight, { className: "w-3.5 h-3.5" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),

            // Right: Luminous 3-Card Bento Grid with Visual Telemetry
            jsxs("div", {
              className: "lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5",
              children: [
                // Wide Bento Card 01
                jsxs("div", {
                  onMouseMove: handleCardPointerMove,
                  "data-reveal": "",
                  className: "bento-card sm:col-span-2 p-7 sm:p-8 space-y-5",
                  children: [
                    jsxs("div", {
                      className:
                        "relative z-10 flex items-center justify-between text-[11px] font-mono",
                      children: [
                        jsxs("span", {
                          className: "text-[#38BDF8] font-bold tracking-wider",
                          children: [
                            "01 • ",
                            lang === "en"
                              ? "INFRASTRUCTURE & OPS"
                              : "OPERASIONAL & INFRASTRUKTUR",
                          ],
                        }),
                        jsx("span", {
                          className:
                            "px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px]",
                          children:
                            lang === "en"
                              ? "● Near-Zero Downtime"
                              : "● Downtime ~0%",
                        }),
                      ],
                    }),
                    jsxs("div", {
                      className:
                        "relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 items-center",
                      children: [
                        jsxs("div", {
                          className: "md:col-span-7 space-y-2",
                          children: [
                            jsx("h3", {
                              className:
                                "text-xl sm:text-2xl font-extrabold text-white tracking-tight",
                              children:
                                lang === "en"
                                  ? "7+ Years Campus IT Stability"
                                  : "7+ Tahun Stabilitas IT Kampus",
                            }),
                            jsx("p", {
                              className:
                                "text-sm text-mono-300 leading-relaxed",
                              children:
                                lang === "en"
                                  ? "Managing dozens of lab PCs, printers, Smart TVs, LED Videotron calibration, MikroTik & OpenWrt routers, plus Cloudflare Tunnel."
                                  : "Menangani puluhan PC lab, printer, Smart TV, kalibrasi LED Videotron, router MikroTik & OpenWrt, hingga Cloudflare Tunnel.",
                            }),
                          ],
                        }),
                        jsxs("div", {
                          className:
                            "md:col-span-5 p-3.5 rounded-2xl bg-black/50 border border-white/10 space-y-2",
                          children: [
                            jsxs("div", {
                              className:
                                "flex justify-between text-[10px] font-mono text-mono-400",
                              children: [
                                jsx("span", { children: "NET STABILITY" }),
                                jsx("span", {
                                  className: "text-emerald-400 font-bold",
                                  children: "99.9%",
                                }),
                              ],
                            }),
                            jsx("svg", {
                              viewBox: "0 0 180 42",
                              className: "w-full h-10",
                              children: [
                                jsx(
                                  "line",
                                  {
                                    x1: "0",
                                    y1: "14",
                                    x2: "180",
                                    y2: "14",
                                    stroke: "rgba(255,255,255,0.06)",
                                    strokeWidth: "1",
                                  },
                                  "g1"
                                ),
                                jsx(
                                  "line",
                                  {
                                    x1: "0",
                                    y1: "28",
                                    x2: "180",
                                    y2: "28",
                                    stroke: "rgba(255,255,255,0.06)",
                                    strokeWidth: "1",
                                  },
                                  "g2"
                                ),
                                jsx(
                                  "path",
                                  {
                                    d: "M0,30 L28,26 L54,28 L76,12 L104,22 L132,10 L156,16 L180,8 L180,42 L0,42 Z",
                                    fill: "rgba(52, 211, 153, 0.12)",
                                  },
                                  "area"
                                ),
                                jsx(
                                  "path",
                                  {
                                    d: "M0,30 L28,26 L54,28 L76,12 L104,22 L132,10 L156,16 L180,8",
                                    fill: "none",
                                    stroke: "#34d399",
                                    strokeWidth: "2",
                                    strokeLinecap: "round",
                                  },
                                  "wave"
                                ),
                                jsx(
                                  "circle",
                                  {
                                    cx: "180",
                                    cy: "8",
                                    r: "3.5",
                                    fill: "#38BDF8",
                                  },
                                  "dot"
                                ),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),

                // Bento Card 02
                jsxs("div", {
                  onMouseMove: handleCardPointerMove,
                  "data-reveal": "",
                  style: { "--reveal-delay": "80ms" },
                  className: "bento-card p-7 space-y-4",
                  children: [
                    jsxs("div", {
                      className:
                        "relative z-10 flex items-center justify-between text-[11px] font-mono",
                      children: [
                        jsx("span", {
                          className: "text-[#38BDF8] font-bold",
                          children: "02 • FULL-STACK",
                        }),
                        jsx("span", {
                          className: "text-white/45 text-[10px]",
                          children: "Web & Mobile",
                        }),
                      ],
                    }),
                    jsx("h3", {
                      className:
                        "relative z-10 text-xl font-extrabold text-white tracking-tight",
                      children:
                        lang === "en"
                          ? "End-to-End Production Apps"
                          : "Aplikasi Produksi",
                    }),
                    jsx("p", {
                      className:
                        "relative z-10 text-sm text-mono-300 leading-relaxed",
                      children:
                        lang === "en"
                          ? "Built SPMI web platform (Laravel + React), 3D AI portal, and anti-Fake GPS React Native app on Play Store & App Store."
                          : "Membangun sistem SPMI (Laravel + React), portal Asisten AI 3D, dan presensi React Native di Play Store & App Store.",
                    }),
                    jsxs("div", {
                      className:
                        "relative z-10 flex flex-wrap gap-1.5 pt-1 text-[10px] font-mono text-mono-300",
                      children: ["Laravel", "React", "React Native"].map((t) =>
                        jsx(
                          "span",
                          {
                            className:
                              "px-2.5 py-1 rounded-full bg-white/5 border border-white/10",
                            children: t,
                          },
                          t
                        )
                      ),
                    }),
                  ],
                }),

                // Bento Card 03
                jsxs("div", {
                  onMouseMove: handleCardPointerMove,
                  "data-reveal": "",
                  style: { "--reveal-delay": "140ms" },
                  className: "bento-card p-7 space-y-4",
                  children: [
                    jsxs("div", {
                      className:
                        "relative z-10 flex items-center justify-between text-[11px] font-mono",
                      children: [
                        jsx("span", {
                          className: "text-[#38BDF8] font-bold",
                          children: "03 • HARDWARE",
                        }),
                        jsx("span", {
                          className: "text-white/45 text-[10px]",
                          children: "Component → Cloud",
                        }),
                      ],
                    }),
                    jsx("h3", {
                      className:
                        "relative z-10 text-xl font-extrabold text-white tracking-tight",
                      children:
                        lang === "en"
                          ? "Field Tech + AI Dev"
                          : "Teknisi + AI Workflow",
                    }),
                    jsx("p", {
                      className:
                        "relative z-10 text-sm text-mono-300 leading-relaxed",
                      children:
                        lang === "en"
                          ? "From soldering, multimeter diagnostics, and RJ45 crimping to shipping clean software with AI-assisted workflows."
                          : "Dari soldering, multimeter, dan crimping RJ45 hingga merilis perangkat lunak secara efisien berbantuan AI.",
                    }),
                    jsxs("div", {
                      className:
                        "relative z-10 flex flex-wrap gap-1.5 pt-1 text-[10px] font-mono text-mono-300",
                      children: ["Soldering", "Linux", "AI-Assisted"].map((t) =>
                        jsx(
                          "span",
                          {
                            className:
                              "px-2.5 py-1 rounded-full bg-white/5 border border-white/10",
                            children: t,
                          },
                          t
                        )
                      ),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }

  /* --------------------------------------------------------------------------
     Interactive Live-Demo Sticky Stage Canvas (Playable Demos for All 4 Projects!)
     -------------------------------------------------------------------------- */
  function ProjectStageCanvas({ project, lang, onOpenCaseStudy }) {
    const stageRef = useRef(null);
    const [imgFailed, setImgFailed] = useState(false);
    const [stageMode, setStageMode] = useState("screenshot");
    const [spmiTab, setSpmiTab] = useState("FTI");
    const [gpsMode, setGpsMode] = useState("valid");
    const [aiPrompt, setAiPrompt] = useState("pmb");
    const [netNode, setNetNode] = useState("mikrotik");

    useEffect(() => {
      setImgFailed(false);
      setStageMode(project.image ? "screenshot" : "demo");
    }, [project.id, project.image]);

    const onPointerMove = (e) => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stageRef.current.style.setProperty("--rx", `${(-y * 5.5).toFixed(2)}deg`);
      stageRef.current.style.setProperty("--ry", `${(x * 6.5).toFixed(2)}deg`);
    };

    const onPointerLeave = () => {
      if (!stageRef.current) return;
      stageRef.current.style.setProperty("--rx", "0deg");
      stageRef.current.style.setProperty("--ry", "0deg");
    };

    const title = lang === "en" ? project.titleEn : project.title;
    const impact = lang === "en" ? project.impactEn : project.impact;
    const badge = lang === "en" ? project.cvBadgeEn : project.cvBadge;
    const hasScreenshot = Boolean(project.image && !imgFailed);

    const spmiStats = {
      FTI: { pct: 98, doc: "24/24", status: lang === "en" ? "Verified" : "Terverifikasi" },
      FEB: { pct: 94, doc: "22/24", status: lang === "en" ? "Audit Ready" : "Siap Audit" },
      FH: { pct: 100, doc: "24/24", status: lang === "en" ? "Accredited" : "Lengkap" },
    };

    const aiDialogs = {
      pmb: {
        q: lang === "en" ? "When does admission open?" : "Kapan jadwal pendaftaran dibuka?",
        a:
          lang === "en"
            ? "Official registration schedule & study programs are retrieved directly from Universitas Asa Indonesia records."
            : "Jadwal pendaftaran & syarat program studi dijawab langsung dari basis data resmi Universitas Asa Indonesia.",
      },
      biaya: {
        q: lang === "en" ? "How about tuition & scholarships?" : "Bagaimana info biaya & beasiswa?",
        a:
          lang === "en"
            ? "Tuition structure and official campus scholarship schemes are presented accurately without external guesses."
            : "Rincian biaya kuliah dan skema beasiswa resmi kampus ditampilkan sesuai dokumen institusi.",
      },
      guard: {
        q: lang === "en" ? "Compare with another university?" : "Bandingkan dengan kampus lain?",
        a:
          lang === "en"
            ? "Guardrail active: Assistant only answers topics grounded in Universitas Asa Indonesia official data."
            : "Guardrail aktif: Asisten hanya menjawab informasi resmi seputar Universitas Asa Indonesia.",
      },
    };

    const netNodeDetails = {
      tunnel: "Cloudflare Tunnel • Zero-Trust HTTPS Remote Access",
      mikrotik: "MikroTik RouterOS • QoS Bandwidth Shaping & VLAN Segregation",
      lab: "Dozens of Lab PCs • Preventive Maintenance & Imaging",
      wifi: "OpenWrt Wi-Fi • Campus Roaming & DHCP/DNS",
      led: "Novastar LED Videotron • Color & Resolution Calibration",
    };

    const renderCenterpiece = () => {
      if (project.id === "aplikasi-spmi") {
        const cur = spmiStats[spmiTab];
        return jsxs("div", {
          className: "demo-browser my-auto",
          children: [
            jsxs("div", {
              className:
                "flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.03]",
              children: [
                jsxs("div", {
                  className: "flex items-center gap-1.5",
                  children: [
                    jsx("span", { className: "w-2 h-2 rounded-full bg-rose-400/70" }),
                    jsx("span", { className: "w-2 h-2 rounded-full bg-amber-400/70" }),
                    jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-400/70" }),
                  ],
                }),
                jsx("span", {
                  className: "text-[10px] font-mono text-mono-400",
                  children: "spmi.asaindo.ac.id/dashboard",
                }),
                jsx("span", {
                  className: "text-[9px] font-mono text-emerald-400 font-bold",
                  children: "● LIVE",
                }),
              ],
            }),
            jsxs("div", {
              className: "p-5 space-y-4",
              children: [
                jsxs("div", {
                  className: "flex items-center justify-between gap-2",
                  children: [
                    jsx("span", {
                      className: "text-xs font-mono font-bold text-white",
                      children:
                        lang === "en" ? "Faculty Audit Status" : "Status Audit Fakultas",
                    }),
                    jsxs("div", {
                      className: "flex items-center gap-1",
                      children: ["FTI", "FEB", "FH"].map((f) =>
                        jsx(
                          "button",
                          {
                            onClick: (e) => {
                              e.stopPropagation();
                              setSpmiTab(f);
                            },
                            className: `px-2.5 py-0.5 rounded-full text-[10px] font-mono transition-colors ${
                              spmiTab === f
                                ? "bg-[#38BDF8] text-[#05070B] font-bold"
                                : "bg-white/5 text-mono-400 hover:text-white"
                            }`,
                            children: f,
                          },
                          f
                        )
                      ),
                    }),
                  ],
                }),
                jsxs("div", {
                  className: "grid grid-cols-3 gap-2.5",
                  children: [
                    [
                      { k: lang === "en" ? "Score" : "Capaian", v: `${cur.pct}%` },
                      { k: lang === "en" ? "Docs" : "Dokumen", v: cur.doc },
                      { k: "Status", v: cur.status },
                    ].map((cell, i) =>
                      jsxs(
                        "div",
                        {
                          className:
                            "p-3 rounded-xl bg-white/[0.03] border border-white/10",
                          children: [
                            jsx("div", {
                              className: "text-[10px] font-mono text-mono-400",
                              children: cell.k,
                            }),
                            jsx("div", {
                              className:
                                "text-sm font-mono font-bold text-white mt-0.5",
                              children: cell.v,
                            }),
                          ],
                        },
                        i
                      )
                    ),
                  ],
                }),
                jsxs("div", {
                  className: "space-y-1.5",
                  children: [
                    jsxs("div", {
                      className:
                        "flex justify-between text-[10px] font-mono text-mono-300",
                      children: [
                        jsx("span", {
                          children:
                            lang === "en"
                              ? "REST API Sync (Laravel → React)"
                              : "Sinkronisasi Audit (Laravel → React)",
                        }),
                        jsx("span", { children: `${cur.pct}%` }),
                      ],
                    }),
                    jsx("div", {
                      className: "h-2 rounded-full bg-white/10 overflow-hidden",
                      children: jsx("div", {
                        className:
                          "h-full rounded-full bg-[#38BDF8] transition-all duration-300",
                        style: { width: `${cur.pct}%` },
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }

      if (project.id === "aplikasi-absensi-mobile") {
        const isValid = gpsMode === "valid";
        return jsxs("div", {
          className: "demo-phone my-auto space-y-3",
          children: [
            jsxs("div", {
              className:
                "flex items-center justify-between text-[9px] font-mono text-mono-400 px-1",
              children: [
                jsx("span", { children: "08:00 WIB" }),
                jsx("span", {
                  className: isValid ? "text-emerald-400" : "text-rose-400",
                  children: isValid ? "GPS VALID" : "MOCK DETECTED",
                }),
              ],
            }),
            jsxs("div", {
              className:
                "relative h-28 rounded-2xl bg-black/50 border border-white/10 flex flex-col items-center justify-center overflow-hidden",
              children: [
                jsx("div", {
                  className: `radar-ring absolute w-20 h-20 rounded-full border ${
                    isValid ? "border-emerald-400/50" : "border-rose-500/30"
                  }`,
                }),
                jsx("div", {
                  className: `w-11 h-11 rounded-full border flex items-center justify-center ${
                    isValid
                      ? "bg-emerald-500/15 border-emerald-400/60 text-emerald-400"
                      : "bg-rose-500/15 border-rose-500/30 text-rose-400"
                  }`,
                  children: isValid
                    ? jsx(IconShieldCheck, { className: "w-5 h-5" })
                    : jsx(IconAlertCircle, { className: "w-5 h-5" }),
                }),
                jsx("span", {
                  className: `text-[10px] font-mono font-bold mt-2 ${
                    isValid ? "text-emerald-400" : "text-rose-400"
                  }`,
                  children: isValid
                    ? lang === "en"
                      ? "Check-In < 3s • Verified"
                      : "Check-In < 3 Detik • Sah"
                    : lang === "en"
                    ? "Fake GPS Blocked!"
                    : "Fake GPS Ditolak!",
                }),
              ],
            }),
            jsxs("div", {
              className: "grid grid-cols-2 gap-1.5 text-[10px] font-mono",
              children: [
                jsx("button", {
                  onClick: (e) => {
                    e.stopPropagation();
                    setGpsMode("valid");
                  },
                  className: `py-1.5 rounded-lg border transition-colors ${
                    isValid
                      ? "bg-emerald-500/20 border-emerald-400 text-white font-bold"
                      : "bg-white/5 border-white/10 text-mono-400"
                  }`,
                  children: lang === "en" ? "Test Valid" : "Uji Valid",
                }),
                jsx("button", {
                  onClick: (e) => {
                    e.stopPropagation();
                    setGpsMode("fake");
                  },
                  className: `py-1.5 rounded-lg border transition-colors ${
                    !isValid
                      ? "bg-rose-500/15 border-rose-500/30 text-rose-400 font-bold"
                      : "bg-white/5 border-white/10 text-mono-400"
                  }`,
                  children: "Fake GPS",
                }),
              ],
            }),
          ],
        });
      }

      if (project.id === "website-aplikasi-internal") {
        const dialog = aiDialogs[aiPrompt];
        return jsxs("div", {
          className: "demo-browser my-auto",
          children: [
            jsxs("div", {
              className:
                "flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.03]",
              children: [
                jsx("span", {
                  className: "text-[10px] font-mono text-mono-400",
                  children: "ai.asaindo.ac.id",
                }),
                jsx("span", {
                  className:
                    "text-[9px] font-mono px-2 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300",
                  children: "3D AI Assistant",
                }),
              ],
            }),
            jsxs("div", {
              className: "p-4 space-y-3.5",
              children: [
                jsxs("div", {
                  className: "flex items-center gap-3.5",
                  children: [
                    jsx("div", {
                      className:
                        "avatar-3d-orb w-12 h-12 rounded-full bg-gradient-to-br from-[#38BDF8]/25 to-emerald-500/20 border border-white/25 flex items-center justify-center text-xs font-mono font-bold text-white shrink-0",
                      children: "3D",
                    }),
                    jsxs("div", {
                      children: [
                        jsx("div", {
                          className: "text-xs font-bold text-white",
                          children:
                            lang === "en"
                              ? "Official Campus AI Avatar"
                              : "Asisten AI Avatar 3D Kampus",
                        }),
                        jsx("div", {
                          className: "text-[10px] font-mono text-emerald-400",
                          children:
                            lang === "en"
                              ? "● Grounded in Official Campus Data"
                              : "● Sumber Data Resmi Terbatas",
                        }),
                      ],
                    }),
                  ],
                }),
                jsxs("div", {
                  className: "space-y-2 text-[11px]",
                  children: [
                    jsx("div", {
                      className:
                        "px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-mono-300 font-mono",
                      children: `Q: ${dialog.q}`,
                    }),
                    jsx("div", {
                      className:
                        "px-3 py-2 rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-white leading-relaxed",
                      children: dialog.a,
                    }),
                  ],
                }),
                jsxs("div", {
                  className: "flex flex-wrap gap-1.5 pt-1",
                  children: [
                    { id: "pmb", label: "PMB" },
                    { id: "biaya", label: lang === "en" ? "Tuition" : "Biaya" },
                    { id: "guard", label: "Guardrail" },
                  ].map((chip) =>
                    jsx(
                      "button",
                      {
                        onClick: (e) => {
                          e.stopPropagation();
                          setAiPrompt(chip.id);
                        },
                        className: `px-2.5 py-1 rounded-full text-[10px] font-mono border transition-colors ${
                          aiPrompt === chip.id
                            ? "bg-white text-black border-white font-bold"
                            : "bg-white/5 text-mono-400 border-white/10 hover:text-white"
                        }`,
                        children: chip.label,
                      },
                      chip.id
                    )
                  ),
                }),
              ],
            }),
          ],
        });
      }

      // Project 04: Animated Network Topology Showcase
      return jsxs("div", {
        className: "demo-browser p-4 my-auto space-y-3",
        children: [
          jsxs("div", {
            className: "flex items-center justify-between text-[10px] font-mono",
            children: [
              jsx("span", {
                className: "text-[#38BDF8] font-bold uppercase",
                children:
                  lang === "en"
                    ? "Interactive Topology"
                    : "Topologi Jaringan Live",
              }),
              jsx("span", {
                className: "text-emerald-400",
                children: "● ~0% Downtime",
              }),
            ],
          }),
          jsxs("svg", {
            viewBox: "0 0 320 96",
            className: "w-full h-24",
            children: [
              jsx("line", {
                x1: "90",
                y1: "22",
                x2: "230",
                y2: "22",
                stroke: "#38bdf8",
                strokeWidth: "1.8",
                className: "net-flow-line",
              }),
              jsx("line", {
                x1: "230",
                y1: "36",
                x2: "56",
                y2: "68",
                stroke: "#60a5fa",
                strokeWidth: "1.4",
                className: "net-flow-line",
              }),
              jsx("line", {
                x1: "230",
                y1: "36",
                x2: "160",
                y2: "68",
                stroke: "#34d399",
                strokeWidth: "1.4",
                className: "net-flow-line",
              }),
              jsx("line", {
                x1: "230",
                y1: "36",
                x2: "264",
                y2: "68",
                stroke: "#38bdf8",
                strokeWidth: "1.4",
                className: "net-flow-line",
              }),
            ],
          }),
          jsxs("div", {
            className: "grid grid-cols-2 gap-2 text-[10px] font-mono",
            children: [
              jsx("button", {
                onClick: (e) => {
                  e.stopPropagation();
                  setNetNode("tunnel");
                },
                className: `p-2 rounded-lg border transition-colors ${
                  netNode === "tunnel"
                    ? "bg-white/15 border-white text-white font-bold"
                    : "bg-white/5 border-white/10 text-mono-300"
                }`,
                children: "Cloudflare Tunnel",
              }),
              jsx("button", {
                onClick: (e) => {
                  e.stopPropagation();
                  setNetNode("mikrotik");
                },
                className: `p-2 rounded-lg border transition-colors ${
                  netNode === "mikrotik"
                    ? "bg-[#38BDF8]/20 border-[#38BDF8]/70 text-white font-bold"
                    : "bg-white/5 border-white/10 text-mono-300"
                }`,
                children: "MikroTik QoS/VLAN",
              }),
            ],
          }),
          jsxs("div", {
            className: "grid grid-cols-3 gap-1.5 text-[10px] font-mono",
            children: [
              { id: "lab", label: "Lab PCs" },
              { id: "wifi", label: "OpenWrt" },
              { id: "led", label: "Videotron" },
            ].map((n) =>
              jsx(
                "button",
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    setNetNode(n.id);
                  },
                  className: `p-1.5 rounded-lg border transition-colors ${
                    netNode === n.id
                      ? "bg-blue-500/15 border-blue-400 text-white font-bold"
                      : "bg-white/[0.03] border-white/10 text-mono-400 hover:text-white"
                  }`,
                  children: n.label,
                },
                n.id
              )
            ),
          }),
          jsx("div", {
            className:
              "px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-[10px] font-mono text-mono-300",
            children: netNodeDetails[netNode],
          }),
        ],
      });
    };

    const glowColor =
      project.id === "aplikasi-absensi-mobile"
        ? "rgba(16, 185, 129, 0.45)"
        : project.id === "website-aplikasi-internal"
        ? "rgba(96, 165, 250, 0.45)"
        : "rgba(56, 189, 248, 0.45)";

    const stageYear =
      lang === "en" && project.yearEn ? project.yearEn : project.year;

    return jsxs("div", {
      ref: stageRef,
      onMouseMove: onPointerMove,
      onMouseLeave: onPointerLeave,
      className: "project-stage-panel specular-surface",
      children: [
        jsx("div", {
          className: "stage-glow-orb",
          style: { background: glowColor, top: "-60px", right: "-60px" },
        }),

        jsxs(
          "div",
          {
            className:
              "stage-swap-anim relative z-10 flex flex-col justify-between h-full space-y-5",
            children: [
              jsxs("div", {
                className:
                  "flex items-center justify-between gap-2 text-[11px] font-mono",
                children: [
                  jsxs("span", {
                    className: "text-[#38BDF8] font-bold",
                    children: [project.index, " // ", stageYear],
                  }),
                  hasScreenshot
                    ? jsxs("div", {
                        className: "lang-toggle",
                        role: "group",
                        "aria-label": "Preview Mode",
                        children: [
                          jsx("button", {
                            onClick: (e) => {
                              e.stopPropagation();
                              setStageMode("screenshot");
                            },
                            className: `lang-toggle-btn ${
                              stageMode === "screenshot" ? "is-active" : ""
                            }`,
                            children: "Screenshot",
                          }),
                          jsx("button", {
                            onClick: (e) => {
                              e.stopPropagation();
                              setStageMode("demo");
                            },
                            className: `lang-toggle-btn ${
                              stageMode === "demo" ? "is-active" : ""
                            }`,
                            children: lang === "en" ? "Live UI" : "Demo UI",
                          }),
                        ],
                      })
                    : badge &&
                      jsx("span", {
                        className: "text-white/60",
                        children: badge,
                      }),
                ],
              }),

              hasScreenshot && stageMode === "screenshot"
                ? jsxs("div", {
                    onClick: () => onOpenCaseStudy(project),
                    role: "button",
                    tabIndex: 0,
                    onKeyDown: (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onOpenCaseStudy(project);
                      }
                    },
                    className:
                      "demo-browser my-auto cursor-pointer group/img focus:outline-none",
                    title: lang === "en" ? "Click to inspect case study" : "Klik untuk lihat studi kasus",
                    children: [
                      jsxs("div", {
                        className:
                          "flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/[0.03]",
                        children: [
                          jsxs("div", {
                            className: "flex items-center gap-1.5",
                            children: [
                              jsx("span", { className: "w-2 h-2 rounded-full bg-rose-400/70" }),
                              jsx("span", { className: "w-2 h-2 rounded-full bg-amber-400/70" }),
                              jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-400/70" }),
                            ],
                          }),
                          jsx("span", {
                            className: "text-[10px] font-mono text-mono-400",
                            children: project.url
                              ? project.url.replace("https://", "")
                              : title,
                          }),
                          jsx("span", {
                            className: "text-[9px] font-mono text-emerald-400 font-bold",
                            children: "● REAL APP",
                          }),
                        ],
                      }),
                      jsx("div", {
                        className: "overflow-hidden bg-[#080a10]",
                        children: jsx("img", {
                          src: project.image,
                          alt: title,
                          onError: () => setImgFailed(true),
                          className:
                            "w-full h-auto block transition-transform duration-500 group-hover/img:scale-[1.02]",
                          loading: "lazy",
                        }),
                      }),
                    ],
                  })
                : renderCenterpiece(),

              jsxs("div", {
                className: "space-y-4 border-t border-white/10 pt-4",
                children: [
                  jsxs("div", {
                    className:
                      "text-xs font-mono text-emerald-400 flex items-center gap-2",
                    children: [
                      jsx("span", {
                        className:
                          "w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0",
                      }),
                      jsx("span", { children: impact }),
                    ],
                  }),
                  jsxs("div", {
                    className:
                      "flex flex-wrap items-center justify-between gap-3",
                    children: [
                      jsxs("button", {
                        onClick: () => onOpenCaseStudy(project),
                        className:
                          "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black hover:bg-[#38BDF8] hover:text-[#05070B] text-xs font-mono font-bold transition-colors",
                        children: [
                          jsx("span", {
                            children:
                              lang === "en"
                                ? "Open Case Study"
                                : "Buka Studi Kasus",
                          }),
                          jsx(IconArrowUpRight, { className: "w-3.5 h-3.5" }),
                        ],
                      }),
                      project.url &&
                        jsxs("a", {
                          href: project.url,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className:
                            "inline-flex items-center gap-1 text-xs font-mono text-white/70 hover:text-white underline",
                          children: [
                            jsx("span", {
                              children: project.url.replace("https://", ""),
                            }),
                            jsx(IconArrowUpRight, { className: "w-3.5 h-3.5" }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
            ],
          },
          project.id
        ),
      ],
    });
  }

  /* --------------------------------------------------------------------------
     Project Case Study Modal
     -------------------------------------------------------------------------- */
  function ProjectModal({ project, onClose, lang }) {
    if (!project) return null;

    const title = lang === "en" ? project.titleEn : project.title;
    const overview = lang === "en" ? project.overviewEn : project.overview;
    const problem = lang === "en" ? project.problemEn : project.problem;
    const solution = lang === "en" ? project.solutionEn : project.solution;
    const results = lang === "en" ? project.resultsEn : project.results;
    const availability = lang === "en" ? project.availabilityEn : project.availability;

    return jsx("div", {
      className:
        "fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": title,
      onClick: onClose,
      children: jsxs("div", {
        className:
          "modal-animate relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-mono-900 border border-white/15 p-6 sm:p-10 my-auto text-white shadow-2xl",
        onClick: (e) => e.stopPropagation(),
        children: [
          jsx("button", {
            onClick: onClose,
            className:
              "absolute top-6 right-6 p-2 rounded-full border border-white/10 bg-mono-950 text-mono-400 hover:text-white transition-colors",
            "aria-label": "Close Case Study",
            children: jsx(IconX, { className: "w-5 h-5" }),
          }),
          jsxs("div", {
            className: "space-y-4 mb-8 pr-12",
            children: [
              jsxs("div", {
                className:
                  "flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-mono-400",
                children: [
                  jsxs("span", {
                    className: "text-[#38BDF8] font-bold",
                    children: [
                      lang === "en" ? "CASE STUDY // " : "STUDI KASUS // ",
                      project.index,
                    ],
                  }),
                  jsx("span", { children: "•" }),
                  jsx("span", { children: project.category }),
                  jsx("span", { children: "•" }),
                  jsx("span", {
                    children:
                      lang === "en" && project.yearEn
                        ? project.yearEn
                        : project.year,
                  }),
                ],
              }),
              jsx("h3", {
                className:
                  "text-2xl sm:text-4xl font-extrabold tracking-tight uppercase",
                children: title,
              }),
              jsxs("p", {
                className: "text-sm font-mono text-mono-300",
                children: [
                  lang === "en" ? "Client / Context: " : "Konteks / Instansi: ",
                  project.client,
                  lang === "en" ? " | Role: " : " | Peran: ",
                  project.role,
                ],
              }),
            ],
          }),
          jsxs("div", {
            className:
              "space-y-8 border-t border-white/10 pt-8 text-sm sm:text-base leading-relaxed text-mono-300 font-normal",
            children: [
              project.image &&
                jsxs("div", {
                  className: "demo-browser",
                  children: [
                    jsxs("div", {
                      className:
                        "flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/[0.03]",
                      children: [
                        jsxs("div", {
                          className: "flex items-center gap-1.5",
                          children: [
                            jsx("span", { className: "w-2 h-2 rounded-full bg-rose-400/70" }),
                            jsx("span", { className: "w-2 h-2 rounded-full bg-amber-400/70" }),
                            jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-400/70" }),
                          ],
                        }),
                        jsx("span", {
                          className: "text-[10px] font-mono text-mono-400",
                          children: project.url
                            ? project.url.replace("https://", "")
                            : title,
                        }),
                        jsx("span", {
                          className: "text-[9px] font-mono text-emerald-400 font-bold",
                          children: "● SCREENSHOT",
                        }),
                      ],
                    }),
                    jsx("div", {
                      className: "overflow-hidden bg-[#080a10]",
                      children: jsx("img", {
                        src: project.image,
                        alt: title,
                        className: "w-full h-auto block",
                        loading: "lazy",
                      }),
                    }),
                  ],
                }),
              jsxs("div", {
                className: "space-y-2",
                children: [
                  jsx("h4", {
                    className:
                      "text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold",
                    children: lang === "en" ? "01 / OVERVIEW" : "01 / GAMBARAN UMUM",
                  }),
                  jsx("p", {
                    className: "text-mono-100",
                    children: overview,
                  }),
                ],
              }),
              jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                children: [
                  jsxs("div", {
                    className:
                      "p-6 rounded-2xl border border-white/10 bg-mono-950/70 space-y-3",
                    children: [
                      jsxs("div", {
                        className:
                          "flex items-center space-x-2 text-rose-400 font-mono text-xs uppercase font-bold",
                        children: [
                          jsx(IconAlertCircle, { className: "w-4 h-4" }),
                          jsx("span", {
                            children:
                              lang === "en"
                                ? "Challenge"
                                : "Tantangan & Kendala",
                          }),
                        ],
                      }),
                      jsx("p", {
                        className:
                          "text-xs sm:text-sm text-mono-300 leading-relaxed",
                        children: problem,
                      }),
                    ],
                  }),
                  jsxs("div", {
                    className:
                      "p-6 rounded-2xl border border-white/10 bg-mono-950/70 space-y-3",
                    children: [
                      jsxs("div", {
                        className:
                          "flex items-center space-x-2 text-[#38BDF8] font-mono text-xs uppercase font-bold",
                        children: [
                          jsx(IconCpu, { className: "w-4 h-4" }),
                          jsx("span", {
                            children:
                              lang === "en"
                                ? "Technical Solution"
                                : "Solusi & Implementasi Teknis",
                          }),
                        ],
                      }),
                      jsx("p", {
                        className:
                          "text-xs sm:text-sm text-mono-300 leading-relaxed",
                        children: solution,
                      }),
                    ],
                  }),
                ],
              }),
              jsxs("div", {
                className:
                  "p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 space-y-2",
                children: [
                  jsxs("div", {
                    className:
                      "flex items-center space-x-2 text-emerald-400 font-mono text-xs uppercase font-bold",
                    children: [
                      jsx(IconShieldCheck, { className: "w-4 h-4" }),
                      jsx("span", {
                        children:
                          lang === "en"
                            ? "Measurable Impact"
                            : "Dampak & Hasil Nyata",
                      }),
                    ],
                  }),
                  jsx("p", {
                    className: "text-xs sm:text-sm text-mono-100",
                    children: results,
                  }),
                ],
              }),
              jsxs("div", {
                className: "space-y-3",
                children: [
                  jsx("h4", {
                    className:
                      "text-xs font-mono uppercase tracking-wider text-mono-400 font-bold",
                    children:
                      lang === "en"
                        ? "Technologies & Hardware Applied"
                        : "Teknologi & Perangkat yang Diterapkan",
                  }),
                  jsx("div", {
                    className: "flex flex-wrap gap-2",
                    children: project.technologies.map((tech, idx) =>
                      jsx(
                        "span",
                        {
                          className:
                            "px-3 py-1 rounded-lg border border-white/10 bg-mono-950 text-xs font-mono text-mono-300",
                          children: tech,
                        },
                        idx
                      )
                    ),
                  }),
                ],
              }),
            ],
          }),
          jsxs("div", {
            className:
              "pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4",
            children: [
              jsxs("div", {
                className: "text-xs font-mono text-mono-300",
                children: [
                  project.url &&
                    jsxs("a", {
                      href: project.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white transition-all",
                      children: [
                        jsx("span", {
                          children: project.url.replace("https://", ""),
                        }),
                        jsx(IconArrowUpRight, { className: "w-3.5 h-3.5" }),
                      ],
                    }),
                  availability && jsx("p", { children: availability }),
                  !project.url &&
                    !availability &&
                    (lang === "en"
                      ? "Official project documentation."
                      : "Dokumentasi resmi proyek."),
                ],
              }),
              jsx("button", {
                onClick: onClose,
                className:
                  "px-5 py-2 rounded-full bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#05070B] font-mono text-xs font-bold uppercase transition-all shadow-md shadow-[#38BDF8]/20",
                children: lang === "en" ? "Close Case Study" : "Tutup Studi Kasus",
              }),
            ],
          }),
        ],
      }),
    });
  }

  /* --------------------------------------------------------------------------
     Section 02: Proyek Pilihan — Linear / Apple Sticky Visual Stage (#projects)
     -------------------------------------------------------------------------- */
  function ProjectsSection({ activeProject, setActiveProject, lang }) {
    const [filter, setFilter] = useState("all");
    const [selectedId, setSelectedId] = useState(PROJECTS[0].id);

    const filterTabs = [
      { id: "all", label: lang === "en" ? "All" : "Semua", count: PROJECTS.length },
      {
        id: "web",
        label: "Web & AI",
        count: PROJECTS.filter((p) => p.filterGroup === "web").length,
      },
      {
        id: "mobile",
        label: "Mobile App",
        count: PROJECTS.filter((p) => p.filterGroup === "mobile").length,
      },
      {
        id: "infra",
        label: lang === "en" ? "Infrastructure" : "Infrastruktur",
        count: PROJECTS.filter((p) => p.filterGroup === "infra").length,
      },
    ];

    const filteredProjects = useMemo(
      () =>
        filter === "all"
          ? PROJECTS
          : PROJECTS.filter((p) => p.filterGroup === filter),
      [filter]
    );

    useEffect(() => {
      if (filteredProjects.length > 0 && !filteredProjects.some((p) => p.id === selectedId)) {
        setSelectedId(filteredProjects[0].id);
      }
    }, [filteredProjects, selectedId]);

    const currentStageProject =
      filteredProjects.find((p) => p.id === selectedId) || filteredProjects[0] || PROJECTS[0];

    return jsxs("section", {
      id: "projects",
      className:
        "section-clip py-24 sm:py-32 relative border-b border-white/10 bg-[#05070B]",
      children: [
        jsx("div", {
          "data-parallax": "",
          style: {
            "--py": "-90px",
            top: "12%",
            right: "-10%",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(52,211,153,0.12) 50%, transparent 72%)",
          },
          className: "section-ambient-orb parallax-inner-y",
          "aria-hidden": "true",
        }),
        jsxs("div", {
          className:
            "relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12",
          children: [
            jsxs("div", {
              className:
                "flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2",
              "data-reveal": "",
              children: [
                jsxs("div", {
                  className: "space-y-2",
                  children: [
                    jsx("span", {
                      className:
                        "text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold block",
                      children:
                        lang === "en"
                          ? "[02] SELECTED WORK"
                          : "[02] KARYA & IMPLEMENTASI",
                    }),
                    jsxs("h2", {
                      className:
                        "text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white",
                      children:
                        lang === "en"
                          ? [
                              "Selected ",
                              jsx(
                                "span",
                                {
                                  className: "text-[#38BDF8]",
                                  children: "projects",
                                },
                                "en-p"
                              ),
                              ".",
                            ]
                          : [
                              "Proyek ",
                              jsx(
                                "span",
                                {
                                  className: "text-[#38BDF8]",
                                  children: "pilihan",
                                },
                                "id-p"
                              ),
                              ".",
                            ],
                    }),
                  ],
                }),
                jsx("div", {
                  className: "flex flex-wrap gap-2",
                  role: "tablist",
                  "aria-label": "Project Filters",
                  children: filterTabs.map((tab) => {
                    const active = filter === tab.id;
                    return jsxs(
                      "button",
                      {
                        onClick: () => setFilter(tab.id),
                        role: "tab",
                        "aria-selected": active,
                        className: `px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                          active
                            ? "bg-white text-black border-white font-bold"
                            : "bg-transparent border-white/10 text-mono-300 hover:text-white hover:border-white/25"
                        }`,
                        children: [
                          tab.label,
                          " ",
                          jsx("span", {
                            className: active ? "text-black/60" : "text-mono-400",
                            children: `(${tab.count})`,
                          }),
                        ],
                      },
                      tab.id
                    );
                  }),
                }),
              ],
            }),

            // 2-Column Interactive Split: Selector Rows (Left) + Sticky 3D Visual Stage (Right)
            jsxs("div", {
              className:
                "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start",
              children: [
                jsx("div", {
                  className: "lg:col-span-6",
                  children: filteredProjects.map((project) => {
                    const isSelected = project.id === currentStageProject.id;
                    const title = lang === "en" ? project.titleEn : project.title;
                    const problemText = lang === "en" ? project.problemEn : project.problem;
                    const displayYear =
                      lang === "en" && project.yearEn ? project.yearEn : project.year;

                    return jsxs(
                      "div",
                      {
                        role: "button",
                        tabIndex: 0,
                        "aria-pressed": isSelected,
                        onMouseEnter: () => setSelectedId(project.id),
                        onFocus: () => setSelectedId(project.id),
                        onKeyDown: (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedId(project.id);
                            setActiveProject(project);
                          }
                        },
                        onClick: () => {
                          setSelectedId(project.id);
                          setActiveProject(project);
                        },
                        "data-cursor": lang === "en" ? "VIEW" : "LIHAT",
                        className: `project-selector-row group space-y-2.5 ${
                          isSelected ? "is-selected" : ""
                        }`,
                        children: [
                          jsxs("div", {
                            className:
                              "flex items-center justify-between gap-3 text-xs font-mono text-white/50",
                            children: [
                              jsxs("span", {
                                children: [
                                  jsx("span", {
                                    className: isSelected
                                      ? "text-[#38BDF8] font-bold mr-2"
                                      : "text-white/45 mr-2",
                                    children: project.index,
                                  }),
                                  `${project.role} • ${project.category}`,
                                ],
                              }),
                              jsx("span", { className: "shrink-0", children: displayYear }),
                            ],
                          }),
                          jsx("h3", {
                            className: `text-xl sm:text-2xl font-extrabold tracking-tight transition-colors ${
                              isSelected ? "text-white" : "text-white/70 group-hover:text-white"
                            }`,
                            children: title,
                          }),
                          jsx("p", {
                            className: "text-sm text-mono-400 leading-relaxed",
                            children: problemText,
                          }),
                          // Mobile inline screenshot, impact & live URL preview (visible on < 1024px)
                          jsxs("div", {
                            className: "lg:hidden space-y-2.5 pt-1",
                            children: [
                              project.image &&
                                jsx("div", {
                                  className:
                                    "overflow-hidden rounded-xl border border-white/10 bg-[#080a10]",
                                  children: jsx("img", {
                                    src: project.image,
                                    alt: title,
                                    className: "w-full h-auto block",
                                    loading: "lazy",
                                  }),
                                }),
                              jsxs("div", {
                                className:
                                  "text-xs font-mono text-emerald-400 flex items-center gap-2",
                                children: [
                                  jsx("span", {
                                    className:
                                      "w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0",
                                  }),
                                  jsx("span", {
                                    children:
                                      lang === "en"
                                        ? project.impactEn
                                        : project.impact,
                                  }),
                                ],
                              }),
                              project.url &&
                                jsxs("a", {
                                  href: project.url,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  onClick: (e) => e.stopPropagation(),
                                  className:
                                    "inline-flex items-center gap-1 text-[11px] font-mono text-white/70 hover:text-white underline",
                                  children: [
                                    jsx("span", {
                                      children: project.url.replace(
                                        "https://",
                                        ""
                                      ),
                                    }),
                                    jsx(IconArrowUpRight, {
                                      className: "w-3 h-3",
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          jsxs("div", {
                            className:
                              "flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-white/45 pt-1",
                            children: [
                              ...project.technologies.slice(0, 3).map((t, i) =>
                                jsx("span", { children: i > 0 ? `• ${t}` : t }, i)
                              ),
                              jsxs("span", {
                                className:
                                  "ml-auto text-white/70 group-hover:text-[#38BDF8] transition-colors inline-flex items-center gap-1 lg:hidden",
                                children: [
                                  lang === "en" ? "Case Study" : "Studi Kasus",
                                  jsx(IconArrowUpRight, { className: "w-3 h-3" }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      project.id
                    );
                  }),
                }),

                jsx("div", {
                  className: "hidden lg:block lg:col-span-6 project-stage-sticky",
                  children: jsx(ProjectStageCanvas, {
                    project: currentStageProject,
                    lang,
                    onOpenCaseStudy: (p) => setActiveProject(p),
                  }),
                }),
              ],
            }),
          ],
        }),

        jsx(ProjectModal, {
          project: activeProject,
          onClose: () => setActiveProject(null),
          lang,
        }),
      ],
    });
  }

  /* --------------------------------------------------------------------------
     Section 03: Rekam Jejak, Full Highlights & Engineer Terminal (#experience)
     -------------------------------------------------------------------------- */
  function ExperienceSection({ lang }) {
    const [activeSkillGroup, setActiveSkillGroup] = useState("all");
    const [showAllDuties, setShowAllDuties] = useState(false);
    const [termTab, setTermTab] = useState("whoami");

    const exp = EXPERIENCES[0];
    const dutiesList = lang === "en" ? exp.highlightsEn : exp.highlights;
    const visibleDuties = showAllDuties ? dutiesList : dutiesList.slice(0, 4);

    const visibleSkillGroups = useMemo(
      () =>
        activeSkillGroup === "all"
          ? SKILL_GROUPS
          : SKILL_GROUPS.filter((g) => g.id === activeSkillGroup),
      [activeSkillGroup]
    );

    const terminalOutputs = {
      whoami: [
        "$ iqbal --profile",
        "Role   : IT Support + Full-Stack Developer",
        "Base   : DKI Jakarta (Universitas Asa Indonesia)",
        "Status : Open for full-time roles",
      ],
      network: [
        "$ iqbal --net-check",
        "Router : MikroTik RouterOS, OpenWrt",
        "Tunnel : Cloudflare Tunnel, VPN, VLAN",
        "Lab    : RJ45, DHCP/DNS, QoS, Videotron",
      ],
      dev: [
        "$ iqbal --build-stack",
        "Web    : Laravel REST API + React.js",
        "Mobile : React Native (Play Store & App Store)",
        "DB/AI  : MySQL + AI-Assisted Workflows",
      ],
    };

    return jsxs("section", {
      id: "experience",
      className:
        "section-clip surface-elevated py-24 sm:py-32 relative border-b border-white/10",
      children: [
        jsx("div", {
          "data-parallax": "",
          style: {
            "--py": "-80px",
            top: "18%",
            left: "-12%",
            background:
              "radial-gradient(circle, rgba(52,211,153,0.24) 0%, rgba(56,189,248,0.16) 55%, transparent 75%)",
          },
          className: "section-ambient-orb parallax-inner-y",
          "aria-hidden": "true",
        }),
        jsxs("div", {
          className:
            "relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16",
          children: [
            jsxs("div", {
              className:
                "flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2",
              "data-reveal": "",
              children: [
                jsxs("div", {
                  className: "space-y-2",
                  children: [
                    jsx("span", {
                      className:
                        "text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold block",
                      children:
                        lang === "en"
                          ? "[03] EXPERIENCE & COMPETENCIES"
                          : "[03] PENGALAMAN & KOMPETENSI",
                    }),
                    jsxs("h2", {
                      className:
                        "text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white",
                      children:
                        lang === "en"
                          ? [
                              "Track record & ",
                              jsx(
                                "span",
                                {
                                  className: "text-[#38BDF8]",
                                  children: "capabilities",
                                },
                                "en-e"
                              ),
                              ".",
                            ]
                          : [
                              "Rekam jejak & ",
                              jsx(
                                "span",
                                {
                                  className: "text-[#38BDF8]",
                                  children: "keahlian",
                                },
                                "id-e"
                              ),
                              ".",
                            ],
                    }),
                  ],
                }),
                jsx("span", {
                  className: "text-xs font-mono text-mono-400 shrink-0",
                  children:
                    lang === "en"
                      ? "Tested since 2019"
                      : "Teruji sejak 2019",
                }),
              ],
            }),

            // Luminous Bento Stat Cards
            jsx("div", {
              className: "grid grid-cols-2 md:grid-cols-4 gap-4",
              "data-reveal": "",
              children: [
                {
                  val: lang === "en" ? "Since 2019" : "Sejak 2019",
                  label: lang === "en" ? "Campus IT Support" : "IT Support Kampus",
                },
                {
                  val: "~0%",
                  label: lang === "en" ? "Lab & Wi-Fi Downtime" : "Downtime Lab & Wi-Fi",
                },
                {
                  val: "4",
                  label: lang === "en" ? "Production Systems" : "Sistem Produksi",
                },
                {
                  val: "S1 TI",
                  label: "Universitas Asa Indonesia",
                },
              ].map((stat, i) =>
                jsxs(
                  "div",
                  {
                    onMouseMove: handleCardPointerMove,
                    className: "bento-card p-6 space-y-2",
                    children: [
                      jsx("div", {
                        className:
                          "relative z-10 text-[10px] font-mono text-[#38BDF8] font-bold tracking-wider",
                        children: `0${i + 1}`,
                      }),
                      jsx("div", {
                        className:
                          "relative z-10 text-2xl sm:text-3xl font-extrabold text-white tracking-tight",
                        children: stat.val,
                      }),
                      jsx("div", {
                        className:
                          "relative z-10 text-[11px] font-mono text-mono-400",
                        children: stat.label,
                      }),
                    ],
                  },
                  i
                )
              ),
            }),

            // 2-Column Luminous Timeline Card + Parallax Terminal
            jsxs("div", {
              className:
                "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start",
              children: [
                jsx("div", {
                  className: "lg:col-span-7",
                  "data-reveal": "",
                  children: jsx("div", {
                    onMouseMove: handleCardPointerMove,
                    className: "bento-card p-7 sm:p-10",
                    children: jsxs("div", {
                      className: "relative z-10 timeline-spine space-y-6",
                      children: [
                        jsx("span", { className: "timeline-node" }),
                        jsxs("div", {
                          className: "space-y-2",
                          children: [
                            jsxs("div", {
                              className:
                                "flex flex-wrap items-center justify-between gap-2",
                              children: [
                                jsx("span", {
                                  className:
                                    "text-xs font-mono text-[#38BDF8] font-bold",
                                  children:
                                    lang === "en" ? exp.periodEn : exp.period,
                                }),
                                jsx("span", {
                                  className:
                                    "text-[11px] font-mono text-white/50",
                                  children:
                                    lang === "en" ? exp.typeEn : exp.type,
                                }),
                              ],
                            }),
                            jsx("h3", {
                              className:
                                "text-2xl sm:text-3xl font-extrabold text-white tracking-tight",
                              children: lang === "en" ? exp.roleEn : exp.role,
                            }),
                            jsx("div", {
                              className: "text-xs font-mono text-mono-400",
                              children: `${exp.organization} • DKI Jakarta`,
                            }),
                          ],
                        }),

                        jsx("ul", {
                          className:
                            "space-y-3 text-sm text-mono-300 leading-relaxed pt-2",
                          children: visibleDuties.map((item, idx) =>
                            jsxs(
                              "li",
                              {
                                className: "flex items-start gap-3",
                                children: [
                                  jsx("span", {
                                    className: "text-[#38BDF8] mt-0.5",
                                    children: "•",
                                  }),
                                  jsx("span", { children: item }),
                                ],
                              },
                              idx
                            )
                          ),
                        }),

                        jsxs("div", {
                          className:
                            "flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10",
                          children: [
                            jsx("button", {
                              onClick: () => setShowAllDuties(!showAllDuties),
                              className:
                                "text-xs font-mono text-[#38BDF8] hover:text-white transition-colors inline-flex items-center gap-1",
                              children: showAllDuties
                                ? lang === "en"
                                  ? "Show summary ↑"
                                  : "Tampilkan ringkas ↑"
                                : lang === "en"
                                ? `View all ${dutiesList.length} responsibilities ↓`
                                : `Lihat seluruh ${dutiesList.length} tanggung jawab ↓`,
                            }),
                            jsx("span", {
                              className: "text-[11px] font-mono text-white/45",
                              children:
                                lang === "en"
                                  ? "Dozens of PCs • Stable Lab & Wi-Fi"
                                  : "Puluhan PC Praktikum • Lab & Wi-Fi Stabil",
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),

                jsx("div", {
                  className: "lg:col-span-5",
                  "data-reveal": "",
                  style: { "--reveal-delay": "90ms" },
                  children: jsxs("div", {
                    "data-parallax": "",
                    style: { "--py": "-22px" },
                    className: "parallax-col-y space-y-6",
                    children: [
                      jsxs("div", {
                        onMouseMove: handleCardPointerMove,
                        className: "bento-card p-7 space-y-4",
                        children: [
                          jsx("span", {
                            className:
                              "relative z-10 text-xs font-mono text-[#38BDF8] font-bold uppercase tracking-widest block",
                            children:
                              lang === "en"
                                ? "FORMAL EDUCATION"
                                : "PENDIDIKAN FORMAL",
                          }),
                          jsx("div", {
                            className: "relative z-10 space-y-4",
                            children: EDUCATION.map((ed, i) =>
                              jsxs(
                                "div",
                                {
                                  className: `space-y-1 ${
                                    i > 0 ? "pt-3 border-t border-white/10" : ""
                                  }`,
                                  children: [
                                    jsx("div", {
                                      className:
                                        "text-base font-bold text-white",
                                      children: ed.institution,
                                    }),
                                    jsx("div", {
                                      className: "text-xs font-mono text-mono-300",
                                      children:
                                        lang === "en" ? ed.degreeEn : ed.degree,
                                    }),
                                    jsx("div", {
                                      className: "text-xs text-mono-400",
                                      children: `${ed.period} • ${
                                        lang === "en" ? ed.statusEn : ed.status
                                      }`,
                                    }),
                                  ],
                                },
                                ed.institution
                              )
                            ),
                          }),
                        ],
                      }),

                      // Interactive Engineer Diagnostic Terminal
                      jsxs("div", {
                        className: "terminal-card",
                        children: [
                          jsxs("div", {
                            className:
                              "flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.03]",
                            children: [
                              jsxs("div", {
                                className: "flex items-center gap-2.5",
                                children: [
                                  jsxs("div", {
                                    className: "flex items-center gap-1.5",
                                    children: [
                                      jsx("span", { className: "w-2 h-2 rounded-full bg-rose-400/70" }),
                                      jsx("span", { className: "w-2 h-2 rounded-full bg-amber-400/70" }),
                                      jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-400/70" }),
                                    ],
                                  }),
                                  jsx("span", {
                                    className:
                                      "text-[10px] font-mono text-mono-400",
                                    children: "iqbal@jakarta:~",
                                  }),
                                ],
                              }),
                              jsxs("div", {
                                className: "flex items-center gap-1",
                                children: ["whoami", "network", "dev"].map(
                                  (cmd) =>
                                    jsx(
                                      "button",
                                      {
                                        onClick: () => setTermTab(cmd),
                                        className: `px-2 py-0.5 rounded text-[9px] font-mono transition-colors ${
                                          termTab === cmd
                                            ? "bg-[#38BDF8] text-[#05070B] font-bold"
                                            : "text-mono-400 hover:text-white"
                                        }`,
                                        children: cmd,
                                      },
                                      cmd
                                    )
                                ),
                              }),
                            ],
                          }),
                          jsx("div", {
                            className:
                              "p-4 space-y-1.5 font-mono text-[11px] leading-relaxed",
                            children: terminalOutputs[termTab].map((line, i) =>
                              jsx(
                                "div",
                                {
                                  className:
                                    i === 0
                                      ? "text-[#38BDF8] font-bold"
                                      : "text-mono-300",
                                  children: line,
                                },
                                i
                              )
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),

            // 4-Column Luminous Bento Skill Cards
            jsxs("div", {
              className: "pt-4 space-y-6",
              "data-reveal": "",
              children: [
                jsxs("div", {
                  className:
                    "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
                  children: [
                    jsx("span", {
                      className:
                        "text-xs font-mono text-white/50 uppercase tracking-widest",
                      children:
                        lang === "en"
                          ? "TECHNICAL SPECIALIZATION MATRIX"
                          : "MATRIKS SPESIALISASI TEKNIS",
                    }),
                    jsxs("div", {
                      className: "flex flex-wrap gap-1.5",
                      children: [
                        jsx("button", {
                          onClick: () => setActiveSkillGroup("all"),
                          className: `px-3 py-1 rounded-full text-[11px] font-mono border transition-colors ${
                            activeSkillGroup === "all"
                              ? "bg-white text-black border-white font-bold"
                              : "bg-transparent text-mono-400 border-white/10 hover:text-white"
                          }`,
                          children: lang === "en" ? "All" : "Semua",
                        }),
                        ...SKILL_GROUPS.map((g) => {
                          const catLabel =
                            lang === "en" ? g.categoryEn : g.category;
                          return jsx(
                            "button",
                            {
                              onClick: () => setActiveSkillGroup(g.id),
                              className: `px-3 py-1 rounded-full text-[11px] font-mono border transition-colors ${
                                activeSkillGroup === g.id
                                  ? "bg-[#38BDF8] text-[#05070B] border-[#38BDF8] font-bold"
                                  : "bg-transparent text-mono-400 border-white/10 hover:text-white"
                              }`,
                              children: catLabel.split(" ")[0],
                            },
                            g.id
                          );
                        }),
                      ],
                    }),
                  ],
                }),

                jsx("div", {
                  className: `grid grid-cols-1 sm:grid-cols-2 ${
                    activeSkillGroup === "all"
                      ? "lg:grid-cols-4"
                      : "lg:grid-cols-1"
                  } gap-4`,
                  children: visibleSkillGroups.map((group) =>
                    jsxs(
                      "div",
                      {
                        onMouseMove: handleCardPointerMove,
                        className: "bento-card p-6 space-y-3.5",
                        children: [
                          jsx("h4", {
                            className:
                              "relative z-10 text-xs font-mono text-[#38BDF8] font-bold uppercase tracking-wider",
                            children:
                              lang === "en"
                                ? group.categoryEn
                                : group.category,
                          }),
                          jsx("div", {
                            className: "relative z-10 flex flex-wrap gap-1.5",
                            children: group.items.map((item, i) =>
                              jsx(
                                "span",
                                {
                                  className:
                                    "text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] text-mono-200 border border-white/10",
                                  children: item,
                                },
                                i
                              )
                            ),
                          }),
                        ],
                      },
                      group.id
                    )
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }

  /* --------------------------------------------------------------------------
     Social Icons
     -------------------------------------------------------------------------- */
  function GitHubIcon({ className = "w-4 h-4" }) {
    return jsx("svg", {
      className,
      fill: "currentColor",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      children: jsx("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
      }),
    });
  }

  function LinkedInIcon({ className = "w-4 h-4" }) {
    return jsx("svg", {
      className,
      fill: "currentColor",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      children: jsx("path", {
        d: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z",
      }),
    });
  }

  /* --------------------------------------------------------------------------
     Section 04: Kontak (#contact)
     -------------------------------------------------------------------------- */
  function ContactSection({ onOpenCV, lang }) {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = () => {
      navigator.clipboard.writeText(PROFILE.contacts.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    };

    const handleWhatsApp = () => {
      const text = encodeURIComponent(
        lang === "en"
          ? "Hello Iqbal Maulana,\nI would like to discuss a job opportunity or technical project with you."
          : "Halo Iqbal Maulana,\nSaya ingin mendiskusikan peluang kerja / proyek teknis bersama Anda."
      );
      window.open(
        `https://wa.me/${PROFILE.whatsappNumber}?text=${text}`,
        "_blank",
        "noopener,noreferrer"
      );
    };

    return jsxs("section", {
      id: "contact",
      className:
        "section-clip py-24 sm:py-32 relative border-b border-white/10 bg-[#05070B]",
      children: [
        jsx("div", {
          "data-parallax": "",
          style: {
            "--py": "-40px",
            bottom: "-6rem",
            width: "min(92vw, 760px)",
            height: "320px",
            opacity: 0.55,
            background:
              "radial-gradient(ellipse at center, rgba(56,189,248,0.22) 0%, rgba(52,211,153,0.10) 45%, transparent 72%)",
          },
          className:
            "parallax-inner-y pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full blur-[110px]",
          "aria-hidden": "true",
        }),

        jsxs("div", {
          className:
            "relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10",
          children: [
            jsxs("div", {
              className:
                "flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2",
              "data-reveal": "",
              children: [
                jsxs("div", {
                  className: "space-y-2",
                  children: [
                    jsx("span", {
                      className:
                        "text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold block",
                      children:
                        lang === "en"
                          ? "[04] GET IN TOUCH"
                          : "[04] HUBUNGI LANGSUNG",
                    }),
                    jsxs("h2", {
                      className:
                        "text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white",
                      children:
                        lang === "en"
                          ? [
                              "Let's ",
                              jsx(
                                "span",
                                {
                                  className: "text-[#38BDF8]",
                                  children: "connect",
                                },
                                "en-c"
                              ),
                              ".",
                            ]
                          : [
                              "Mari ",
                              jsx(
                                "span",
                                {
                                  className: "text-[#38BDF8]",
                                  children: "terhubung",
                                },
                                "id-c"
                              ),
                              ".",
                            ],
                    }),
                  ],
                }),
                jsx("span", {
                  className: "text-xs font-mono text-mono-400",
                  children:
                    lang === "en"
                      ? "Available for roles & collaboration"
                      : "Tersedia untuk peluang kerja & kolaborasi",
                }),
              ],
            }),

            jsx("p", {
              "data-reveal": "",
              className:
                "text-base sm:text-lg text-mono-300 max-w-2xl font-normal leading-relaxed",
              children:
                lang === "en"
                  ? "Open for full-time IT support, hardware & network engineering, and web/mobile application development roles."
                  : "Terbuka untuk posisi full-time IT support, pemeliharaan hardware & jaringan kampus/kantor, serta pengembangan aplikasi web dan mobile.",
            }),

            jsxs("div", {
              className: "grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4",
              children: [
                jsx("div", {
                  "data-reveal": "",
                  children: jsxs("button", {
                    onClick: handleWhatsApp,
                    onMouseMove: handleCardPointerMove,
                    "data-cursor": "CHAT",
                    className:
                      "bento-card w-full p-8 text-left group space-y-4",
                    children: [
                      jsxs("div", {
                        className:
                          "relative z-10 flex items-center justify-between text-xs font-mono text-white/50",
                        children: [
                          jsx("span", {
                            className:
                              "uppercase text-[11px] text-emerald-400 font-bold",
                            children:
                              lang === "en"
                                ? "OFFICIAL WHATSAPP"
                                : "WHATSAPP RESMI",
                          }),
                          jsx("div", {
                            className:
                              "w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-black transition-all",
                            children: jsx(IconArrowUpRight, {
                              className: "w-4 h-4",
                            }),
                          }),
                        ],
                      }),
                      jsxs("div", {
                        className: "relative z-10",
                        children: [
                          jsx("div", {
                            className:
                              "text-2xl sm:text-3xl font-extrabold text-white group-hover:text-emerald-400 transition-colors tracking-tight",
                            children: PROFILE.contacts.whatsapp,
                          }),
                          jsx("div", {
                            className: "text-xs font-mono text-mono-400 mt-1.5",
                            children:
                              lang === "en"
                                ? "Message directly on WhatsApp"
                                : "Kirim pesan langsung via WhatsApp",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),

                jsx("div", {
                  "data-reveal": "",
                  style: { "--reveal-delay": "90ms" },
                  children: jsxs("div", {
                    onMouseMove: handleCardPointerMove,
                    className:
                      "bento-card w-full p-8 text-left group space-y-4",
                    children: [
                      jsxs("div", {
                        className:
                          "relative z-10 flex items-center justify-between text-xs font-mono text-white/50",
                        children: [
                          jsx("span", {
                            className:
                              "uppercase text-[11px] text-[#38BDF8] font-bold",
                            children:
                              lang === "en" ? "EMAIL ADDRESS" : "ALAMAT EMAIL",
                          }),
                          jsxs("button", {
                            onClick: handleCopyEmail,
                            className:
                              "px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-mono-300 hover:text-white transition-all flex items-center gap-1.5",
                            title: "Copy Email",
                            children: [
                              copied
                                ? jsx(IconCheck, {
                                    className: "w-3.5 h-3.5 text-emerald-400",
                                  })
                                : jsx(IconCopy, { className: "w-3.5 h-3.5" }),
                              jsx("span", {
                                children: copied
                                  ? lang === "en"
                                    ? "Copied"
                                    : "Tersalin"
                                  : lang === "en"
                                  ? "Copy"
                                  : "Salin",
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsxs("div", {
                        className: "relative z-10",
                        children: [
                          jsx("a", {
                            href: `mailto:${PROFILE.contacts.email}`,
                            className:
                              "contact-email-text font-extrabold text-white group-hover:text-[#38BDF8] transition-colors block tracking-tight",
                            children: PROFILE.contacts.email,
                          }),
                          jsx("div", {
                            className: "text-xs font-mono text-mono-400 mt-1.5",
                            children:
                              lang === "en"
                                ? "Send an email directly"
                                : "Kirim surat elektronik langsung",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),

            jsxs("div", {
              className:
                "pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-mono-400",
              children: [
                jsxs("div", {
                  className: "flex items-center space-x-6",
                  children: [
                    jsxs("a", {
                      href: PROFILE.contacts.github,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "hover:text-white transition-colors flex items-center gap-2",
                      children: [
                        jsx(GitHubIcon, { className: "w-4 h-4" }),
                        jsx("span", { children: "GitHub" }),
                      ],
                    }),
                    jsx("span", { children: "•" }),
                    jsxs("a", {
                      href: PROFILE.contacts.linkedin,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "hover:text-white transition-colors flex items-center gap-2",
                      children: [
                        jsx(LinkedInIcon, { className: "w-4 h-4" }),
                        jsx("span", { children: "LinkedIn" }),
                      ],
                    }),
                  ],
                }),
                jsx("button", {
                  onClick: onOpenCV,
                  className:
                    "px-5 py-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white text-white hover:text-black font-mono text-xs font-bold uppercase transition-all",
                  children:
                    lang === "en"
                      ? "View Official ATS CV ↗"
                      : "Lihat CV Resmi (Standar ATS) ↗",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }

  /* --------------------------------------------------------------------------
     Footer
     -------------------------------------------------------------------------- */
  function Footer({ lang }) {
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return jsx("footer", {
      className:
        "py-16 border-t border-white/10 bg-[#05070B] text-mono-400 text-xs font-mono no-print",
      children: jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12",
        children: [
          jsxs("div", {
            className:
              "flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-white/5",
            children: [
              jsxs("div", {
                className: "space-y-2",
                children: [
                  jsxs("span", {
                    className:
                      "text-white font-bold tracking-widest text-sm uppercase flex items-center gap-2",
                    children: [
                      jsx("span", {
                        className: "w-2 h-2 rounded-[1px] bg-[#38BDF8]",
                      }),
                      PROFILE.name,
                    ],
                  }),
                  jsx("p", {
                    className: "text-mono-500 max-w-sm text-xs leading-relaxed",
                    children: PROFILE.manifestoHeadline,
                  }),
                ],
              }),
              jsx("div", {
                className: "flex flex-wrap items-center gap-4",
                children: jsxs("button", {
                  onClick: scrollToTop,
                  className:
                    "flex items-center space-x-1.5 px-4 py-2 rounded-full border border-white/10 hover:border-white/30 bg-white/[0.03] text-mono-300 hover:text-white transition-colors",
                  children: [
                    jsx("span", {
                      children: lang === "en" ? "Back to Top" : "Kembali ke Atas",
                    }),
                    jsx(IconArrowUp, { className: "w-3.5 h-3.5" }),
                  ],
                }),
              }),
            ],
          }),
          jsxs("div", {
            className:
              "flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-mono-500",
            children: [
              jsxs("div", {
                children: [
                  "© ",
                  new Date().getFullYear(),
                  " ",
                  PROFILE.name,
                  lang === "en"
                    ? ". All rights reserved."
                    : ". Seluruh hak cipta dilindungi.",
                ],
              }),
              jsxs("div", {
                className: "flex items-center space-x-4",
                children: [
                  jsx("span", {
                    children:
                      lang === "en" ? "BASED IN JAKARTA" : "BERBASIS DI JAKARTA",
                  }),
                  jsx("span", { children: "•" }),
                  jsx("span", {
                    className: "text-mono-400",
                    children:
                      lang === "en"
                        ? "DIGITAL PORTFOLIO & ATS CV"
                        : "PORTOFOLIO DIGITAL & CV RESMI",
                  }),
                ],
              }),
            ],
          }),
          jsx("div", {
            className:
              "footer-wordmark text-5xl sm:text-7xl lg:text-8xl text-center pt-6 overflow-hidden whitespace-nowrap",
            "aria-hidden": "true",
            children: "IQBAL MAULANA",
          }),
        ],
      }),
    });
  }

  /* --------------------------------------------------------------------------
     Bilingual ATS CV Modal (ID & EN)
     -------------------------------------------------------------------------- */
  function CVModal({ isOpen, onClose, lang, setLang }) {
    const [copied, setCopied] = useState(false);

    if (!isOpen) return null;

    const isEn = lang === "en";
    const headline = isEn
      ? "IT SUPPORT | IT TECHNICIAN | APPLICATION DEVELOPER"
      : PROFILE.headline;
    const summaryText = (isEn ? PROFILE.manifestoStoryEn : PROFILE.manifestoStory).join(" ");

    const handlePrint = async () => {
      if (document.fonts) await document.fonts.ready;
      window.print();
    };

    const handleCopyText = () => {
      const txt = isEn
        ? `
${PROFILE.name}
${headline}
Location: ${PROFILE.location} | WhatsApp: ${PROFILE.phone} | Email: ${PROFILE.email}
Portfolio: ${PROFILE.portfolioUrl}

PROFESSIONAL SUMMARY
${summaryText}

CORE COMPETENCIES
- IT & Technical Support: Hardware & Software Troubleshooting, PC & Laptop Maintenance, Printer Repair, Remote Troubleshooting (AnyDesk), User Support, Computer Lab Management.
- Networking: LAN, Wi-Fi, MikroTik, OpenWrt, TCP/IP, DHCP, DNS, VLAN, VPN, Port Forwarding, Cloudflare Tunnel, RJ45 Crimping, Printer & File Sharing.
- Hardware & Electronics: PC Assembly, RAM/SSD/HDD/PSU Replacement, Smart TV & Videotron Troubleshooting, Wi-Fi Devices, Basic Electronics, Soldering, Multimeter.
- Application Development: Laravel, React, React Native, Node.js, PHP, JavaScript, HTML, CSS, MySQL, Full-Stack & Mobile Development, GPS Geofencing & Anti-Fake GPS, AI-Assisted Development.

WORK EXPERIENCE
${EXPERIENCES.map(
  (exp) => `
${exp.roleEn} | ${exp.organization} (${exp.periodEn})
Location: ${exp.location} • Sector: ${exp.typeEn}
${exp.highlightsEn.map((h) => `• ${h}`).join("\n")}
`
).join("\n")}

KEY PROJECTS
${PROJECTS.map(
  (p) => `
${p.titleEn} (${p.yearEn || p.year})
• Category: ${p.category} | Role: ${p.role}
• Challenge: ${p.problemEn}
• Solution: ${p.solutionEn}
• Results: ${p.resultsEn}
• Technologies: ${p.technologies.join(", ")}
${p.url ? `• Link: ${p.url}` : ""}${
    p.availabilityEn ? `• Availability: ${p.availabilityEn}` : ""
  }
`
).join("\n")}

EDUCATION
${EDUCATION.map(
  (ed) => `
• ${ed.institution} | ${ed.degreeEn} (${ed.period}) [${ed.statusEn}]
`
).join("\n")}

LANGUAGES
• Indonesian (Native)
• English (Basic: Technical Documentation & Reading)
        `.trim()
        : `
${PROFILE.name}
${PROFILE.headline}
Lokasi: ${PROFILE.location} | WhatsApp: ${PROFILE.phone} | Email: ${PROFILE.email}
Portofolio: ${PROFILE.portfolioUrl}

PROFIL PROFESIONAL
${PROFILE.manifestoStory.join(" ")}

KOMPETENSI UTAMA
- IT Support: Troubleshooting Hardware & Software, Maintenance PC & Laptop, Perbaikan Printer, Remote Troubleshooting (AnyDesk), Dukungan Pengguna, Lab Komputer.
- Networking: LAN, Wi-Fi, MikroTik, OpenWrt, TCP/IP, DHCP, DNS, VLAN, VPN, Port Forwarding, Cloudflare Tunnel, Crimping RJ45, Printer & File Sharing.
- Hardware & Elektronika: Perakitan PC, Ganti RAM/SSD/HDD/PSU, Troubleshooting Smart TV, Videotron, Smartphone, Elektronika Dasar, Soldering, Multimeter.
- Pengembangan Aplikasi: Laravel, React, React Native, Node.js, PHP, JavaScript, HTML, CSS, MySQL, Full-Stack & Mobile Development, AI-Assisted Development.

PENGALAMAN KERJA
${EXPERIENCES.map(
  (exp) => `
${exp.role} | ${exp.organization} (${exp.period})
Lokasi: ${exp.location} • Sektor: ${exp.type}
${exp.highlights.map((h) => `• ${h}`).join("\n")}
`
).join("\n")}

PROYEK UNGGULAN
${PROJECTS.map(
  (p) => `
${p.title} (${p.year})
• Kategori: ${p.category} | Peran: ${p.role}
• Masalah: ${p.problem}
• Solusi: ${p.solution}
• Hasil: ${p.results}
• Teknologi: ${p.technologies.join(", ")}
${p.url ? `• Tautan: ${p.url}` : ""}${
    p.availability ? `• Ketersediaan: ${p.availability}` : ""
  }
`
).join("\n")}

PENDIDIKAN
${EDUCATION.map(
  (ed) => `
• ${ed.institution} | ${ed.degree} (${ed.period}) [${ed.status}]
`
).join("\n")}

BAHASA
${LANGUAGES.map((l) => `• ${l.name}: ${l.level}`).join("\n")}
        `.trim();

      navigator.clipboard.writeText(txt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    const competencies = isEn
      ? [
          {
            label: "IT & Technical Support:",
            desc: " Hardware & Software Troubleshooting, PC & Laptop Maintenance, Printer Repair, Remote Troubleshooting, Lecturer/Staff/Student Support, Computer Lab Operations.",
          },
          {
            label: "Networking:",
            desc: " LAN, Wi-Fi, MikroTik, OpenWrt, IP Addressing, DHCP, DNS, VLAN, VPN, Port Forwarding, Cloudflare Tunnel, RJ45 Crimping, Printer & File Sharing.",
          },
          {
            label: "Hardware & Electronics:",
            desc: " PC Assembly, RAM/SSD/HDD/PSU Replacement, Smart TV & Videotron Troubleshooting, Wi-Fi Equipment, Smartphones, Basic Electronics, Soldering, Multimeter.",
          },
          {
            label: "Application Development:",
            desc: " Laravel, React, React Native, Node.js, PHP, JavaScript, HTML, CSS, MySQL, Full-Stack Web & Mobile Development, GPS Validation & Anti-Fake GPS, AI-Assisted Development.",
          },
        ]
      : [
          {
            label: "IT & Technical Support:",
            desc: " Troubleshooting Hardware & Software, Maintenance Komputer & Laptop, Perbaikan Printer, Remote Troubleshooting, Dukungan Dosen/Staf/Mahasiswa, Lab Komputer.",
          },
          {
            label: "Networking:",
            desc: " LAN, Wi-Fi, MikroTik, OpenWrt, IP Address, DHCP, DNS, VLAN, VPN, Port Forwarding, Cloudflare Tunnel, Crimping RJ45, Printer & File Sharing.",
          },
          {
            label: "Hardware & Elektronika:",
            desc: " Perakitan PC, Ganti RAM/SSD/HDD/PSU, Troubleshooting Smart TV, Videotron, Perangkat Wi-Fi, Smartphone, Elektronika Dasar, Soldering, Multimeter.",
          },
          {
            label: "Pengembangan Aplikasi:",
            desc: " Laravel, React, React Native, Node.js, PHP, JavaScript, HTML, CSS, MySQL, Full-Stack Web & Mobile Development, Validasi Lokasi GPS & Anti-Fake GPS, Pemrograman Berbantuan AI.",
          },
        ];

    return jsx("div", {
      className:
        "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": isEn ? "Official Curriculum Vitae" : "Curriculum Vitae Resmi",
      onClick: onClose,
      children: jsxs("div", {
        className:
          "modal-animate relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-mono-900 border border-white/15 p-6 sm:p-10 my-auto text-white shadow-2xl flex flex-col",
        onClick: (e) => e.stopPropagation(),
        children: [
          jsxs("div", {
            className:
              "flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10 mb-6",
            children: [
              jsxs("div", {
                className: "flex items-center space-x-2",
                children: [
                  jsx(IconFileText, { className: "w-5 h-5 text-[#38BDF8]" }),
                  jsx("h3", {
                    className:
                      "text-base font-bold text-white font-mono uppercase tracking-wide",
                    children: isEn
                      ? "Official Curriculum Vitae • ATS Standard"
                      : "Curriculum Vitae Resmi • Standar ATS",
                  }),
                ],
              }),
              jsxs("div", {
                className: "flex flex-wrap items-center gap-2 sm:gap-3",
                children: [
                  jsxs("div", {
                    className: "lang-toggle",
                    children: [
                      jsx("button", {
                        onClick: () => setLang("id"),
                        className: `lang-toggle-btn ${!isEn ? "is-active" : ""}`,
                        children: "ID",
                      }),
                      jsx("button", {
                        onClick: () => setLang("en"),
                        className: `lang-toggle-btn ${isEn ? "is-active" : ""}`,
                        children: "EN",
                      }),
                    ],
                  }),
                  jsxs("button", {
                    onClick: handleCopyText,
                    className:
                      "flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs font-mono text-mono-300 hover:text-white transition-all",
                    children: [
                      copied
                        ? jsx(IconCheck, {
                            className: "w-3.5 h-3.5 text-emerald-400",
                          })
                        : jsx(IconCopy, { className: "w-3.5 h-3.5" }),
                      jsx("span", {
                        children: copied
                          ? isEn
                            ? "Copied"
                            : "Tersalin"
                          : isEn
                          ? "Copy Text"
                          : "Salin Teks",
                      }),
                    ],
                  }),
                  jsxs("button", {
                    onClick: handlePrint,
                    className:
                      "flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#05070B] text-xs font-mono font-bold uppercase transition-all shadow-sm",
                    children: [
                      jsx(IconPrinter, { className: "w-3.5 h-3.5" }),
                      jsx("span", {
                        children: isEn ? "Print / Save PDF" : "Cetak / Simpan PDF",
                      }),
                    ],
                  }),
                  jsx("button", {
                    onClick: onClose,
                    className:
                      "p-1.5 text-mono-400 hover:text-white transition-colors ml-1",
                    "aria-label": "Close CV Modal",
                    children: jsx(IconX, { className: "w-5 h-5" }),
                  }),
                ],
              }),
            ],
          }),
          jsxs("div", {
            className:
              "printable-sheet bg-white text-slate-900 p-6 sm:p-12 rounded-2xl shadow-inner font-sans text-xs leading-relaxed overflow-y-auto select-text",
            children: [
              jsxs("div", {
                className: "border-b-2 border-slate-900 pb-4 mb-4",
                children: [
                  jsx("h1", {
                    className:
                      "text-2xl font-black uppercase tracking-tight text-slate-950",
                    children: PROFILE.name,
                  }),
                  jsx("p", {
                    className:
                      "text-xs font-bold text-blue-700 tracking-wide mt-0.5 font-mono",
                    children: headline,
                  }),
                  jsxs("div", {
                    className:
                      "flex flex-wrap gap-x-3 text-[11px] text-slate-700 mt-2 font-mono",
                    children: [
                      jsxs("span", {
                        children: [
                          isEn ? "Location: " : "Lokasi: ",
                          PROFILE.location,
                        ],
                      }),
                      jsxs("span", { children: ["• WhatsApp: ", PROFILE.phone] }),
                      jsxs("span", { children: ["• Email: ", PROFILE.email] }),
                      jsxs("span", {
                        children: [
                          isEn ? "• Portfolio: " : "• Portofolio: ",
                          PROFILE.portfolioUrl,
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              jsxs("div", {
                className: "mb-4",
                children: [
                  jsx("h2", {
                    className:
                      "text-[11px] font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1 font-mono",
                    children: isEn ? "Professional Summary" : "Profil Profesional",
                  }),
                  jsx("p", {
                    className: "text-slate-700 leading-normal",
                    children: summaryText,
                  }),
                ],
              }),
              jsxs("div", {
                className: "mb-4",
                children: [
                  jsx("h2", {
                    className:
                      "text-[11px] font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1 font-mono",
                    children: isEn ? "Core Competencies" : "Kompetensi Utama",
                  }),
                  jsx("ul", {
                    className:
                      "list-disc list-outside ml-4 text-slate-700 space-y-0.5",
                    children: competencies.map((comp, i) =>
                      jsxs(
                        "li",
                        {
                          children: [
                            jsx("strong", { children: comp.label }),
                            comp.desc,
                          ],
                        },
                        i
                      )
                    ),
                  }),
                ],
              }),
              jsxs("div", {
                className: "mb-4",
                children: [
                  jsx("h2", {
                    className:
                      "text-[11px] font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-2 font-mono",
                    children: isEn ? "Work Experience" : "Pengalaman Kerja",
                  }),
                  jsx("div", {
                    className: "space-y-3",
                    children: EXPERIENCES.map((exp, idx) =>
                      jsxs(
                        "div",
                        {
                          className: "space-y-0.5",
                          children: [
                            jsxs("div", {
                              className:
                                "flex justify-between font-bold text-slate-950",
                              children: [
                                jsxs("span", {
                                  children: [
                                    isEn ? exp.roleEn : exp.role,
                                    " | ",
                                    exp.organization,
                                  ],
                                }),
                                jsxs("span", {
                                  className:
                                    "font-mono text-[10px] text-slate-600",
                                  children: [
                                    isEn ? exp.periodEn : exp.period,
                                    " | ",
                                    exp.location,
                                  ],
                                }),
                              ],
                            }),
                            jsx("ul", {
                              className:
                                "list-disc list-outside ml-4 text-slate-700 space-y-0.5",
                              children: (isEn
                                ? exp.highlightsEn
                                : exp.highlights
                              ).map((h, hIdx) => jsx("li", { children: h }, hIdx)),
                            }),
                          ],
                        },
                        idx
                      )
                    ),
                  }),
                ],
              }),
              jsxs("div", {
                className: "mb-4",
                children: [
                  jsx("h2", {
                    className:
                      "text-[11px] font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-2 font-mono",
                    children: isEn
                      ? "Application & Infrastructure Projects"
                      : "Proyek Aplikasi & Infrastruktur",
                  }),
                  jsx("div", {
                    className: "space-y-2",
                    children: PROJECTS.map((p, idx) => {
                      const avail = isEn ? p.availabilityEn : p.availability;
                      return jsxs(
                        "div",
                        {
                          children: [
                            jsxs("div", {
                              className: "font-bold text-slate-900",
                              children: [
                                isEn ? p.titleEn : p.title,
                                " (",
                                isEn ? p.yearEn || p.year : p.year,
                                ") | ",
                                jsx("span", {
                                  className: "font-normal italic",
                                  children: p.category,
                                }),
                              ],
                            }),
                            jsxs("div", {
                              className: "text-slate-700",
                              children: [isEn ? "Role: " : "Peran: ", p.role],
                            }),
                            jsxs("div", {
                              className: "text-slate-700",
                              children: [
                                "• ",
                                jsx("strong", {
                                  children: isEn ? "Challenge:" : "Masalah:",
                                }),
                                " ",
                                isEn ? p.problemEn : p.problem,
                              ],
                            }),
                            jsxs("div", {
                              className: "text-slate-700",
                              children: [
                                "• ",
                                jsx("strong", {
                                  children: isEn ? "Solution:" : "Solusi:",
                                }),
                                " ",
                                isEn ? p.solutionEn : p.solution,
                              ],
                            }),
                            jsxs("div", {
                              className: "text-slate-700",
                              children: [
                                "• ",
                                jsx("strong", {
                                  children: isEn ? "Results:" : "Hasil:",
                                }),
                                " ",
                                isEn ? p.resultsEn : p.results,
                              ],
                            }),
                            jsxs("div", {
                              className:
                                "text-[10px] font-mono text-slate-600",
                              children: [
                                isEn ? "Technologies: " : "Teknologi: ",
                                p.technologies.join(", "),
                              ],
                            }),
                            p.url &&
                              jsxs("div", {
                                children: [
                                  isEn ? "Link: " : "Tautan: ",
                                  jsx("a", {
                                    href: p.url,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "underline",
                                    children: p.url.replace("https://", ""),
                                  }),
                                ],
                              }),
                            avail &&
                              jsxs("div", {
                                children: [
                                  isEn ? "Availability: " : "Ketersediaan: ",
                                  avail,
                                ],
                              }),
                          ],
                        },
                        idx
                      );
                    }),
                  }),
                ],
              }),
              jsxs("div", {
                className: "mb-4",
                children: [
                  jsx("h2", {
                    className:
                      "text-[11px] font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-2 font-mono",
                    children: isEn ? "Education" : "Pendidikan",
                  }),
                  jsx("div", {
                    className: "space-y-1",
                    children: EDUCATION.map((ed, idx) =>
                      jsxs(
                        "div",
                        {
                          className: "flex justify-between text-slate-700",
                          children: [
                            jsxs("span", {
                              children: [
                                jsx("strong", { children: ed.institution }),
                                " | ",
                                isEn ? ed.degreeEn : ed.degree,
                                " (",
                                isEn ? ed.statusEn : ed.status,
                                ")",
                              ],
                            }),
                            jsxs("span", {
                              className: "font-mono text-[10px]",
                              children: [ed.period, " | ", ed.location],
                            }),
                          ],
                        },
                        idx
                      )
                    ),
                  }),
                ],
              }),
              jsxs("div", {
                children: [
                  jsx("h2", {
                    className:
                      "text-[11px] font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1 font-mono",
                    children: isEn ? "Languages" : "Bahasa",
                  }),
                  jsx("p", {
                    className: "text-slate-700",
                    children: isEn
                      ? "Indonesian (Native) • English (Basic: Reading Technical Documentation)"
                      : "Bahasa Indonesia (Bahasa Ibu) • Bahasa Inggris (Dasar: Pemahaman Dokumentasi Teknis)",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  }

  /* --------------------------------------------------------------------------
     Root Application Shell
     -------------------------------------------------------------------------- */
  function App() {
    const [cvOpen, setCvOpen] = useState(false);
    const [activeProject, setActiveProject] = useState(null);
    const [lang, setLang] = useState("id");
    const activeSection = useParallaxAndReveal();

    useEffect(() => {
      document.documentElement.lang = lang;
    }, [lang]);

    useEffect(() => {
      const onKeyDown = (e) => {
        if (e.key === "Escape") {
          setCvOpen(false);
          setActiveProject(null);
        }
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    useEffect(() => {
      document.body.style.overflow = cvOpen || activeProject ? "hidden" : "";
      return () => {
        document.body.style.overflow = "";
      };
    }, [cvOpen, activeProject]);

    return jsxs("div", {
      className:
        "relative min-h-screen bg-[#05070B] text-[#EDEDF2] selection:bg-[#38BDF8] selection:text-[#05070B]",
      children: [
        jsx("div", { className: "film-grain no-print", "aria-hidden": "true" }),
        jsx("div", {
          className: "scroll-progress-track no-print",
          "aria-hidden": "true",
          children: jsx("div", { className: "scroll-progress-bar" }),
        }),
        jsx(CustomCursor, {}),
        jsx(DepthRail, { activeSection, lang }),
        jsx(Header, {
          onOpenCV: () => setCvOpen(true),
          activeSection,
          lang,
          setLang,
        }),
        jsxs("main", {
          children: [
            jsx(HeroSection, { onOpenCV: () => setCvOpen(true), lang }),
            jsxs("div", {
              className: "content-curtain",
              children: [
                jsx(ParallaxDepthCanvas, {}),
                jsx(AboutSection, { onOpenCV: () => setCvOpen(true), lang }),
                jsx(ProjectsSection, { activeProject, setActiveProject, lang }),
                jsx(ExperienceSection, { lang }),
                jsx(ContactSection, { onOpenCV: () => setCvOpen(true), lang }),
                jsx(Footer, { lang }),
              ],
            }),
          ],
        }),
        jsx(CVModal, {
          isOpen: cvOpen,
          onClose: () => setCvOpen(false),
          lang,
          setLang,
        }),
      ],
    });
  }

  ReactDOM.createRoot(document.getElementById("root")).render(
    jsx(React.StrictMode, { children: jsx(App, {}) })
  );
}
