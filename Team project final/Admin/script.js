(function () {
  "use strict";

  function el(id) {
    return document.getElementById(id);
  }
  function navigateTo(page) {
    var loc = window.location;
    var base = loc.pathname.substring(0, loc.pathname.lastIndexOf("/") + 1);
    loc.href = loc.origin + base + page;
  }

  var BRANCHES = ["AIML", "CSE", "ECE", "EEE", "CIVIL", "MECH"];
  var branchBadge = {
    AIML: "badge-indigo",
    CSE: "badge-cyan",
    ECE: "badge-amber",
    EEE: "badge-emerald",
    CIVIL: "badge-purple",
    MECH: "badge-red",
  };
  var branchColor = {
    AIML: "#1B3A5C",
    CSE: "#0E4D64",
    ECE: "#9A7B1F",
    EEE: "#1E8449",
    CIVIL: "#6B3D9D",
    MECH: "#C0392B",
  };
  var branchGrad = {
    AIML: "linear-gradient(135deg,#1B3A5C,#2A5080)",
    CSE: "linear-gradient(135deg,#0E4D64,#148B9E)",
    ECE: "linear-gradient(135deg,#7D5A00,#D4A843)",
    EEE: "linear-gradient(135deg,#145A32,#1E8449)",
    CIVIL: "linear-gradient(135deg,#6B3D9D,#8E5CC0)",
    MECH: "linear-gradient(135deg,#922B21,#C0392B)",
  };
  var PALETTE = [
    "#1B3A5C",
    "#0E4D64",
    "#D4A843",
    "#1E8449",
    "#6B3D9D",
    "#C0392B",
  ];

  var SUBJECTS = [
    "Data Structures",
    "Machine Learning",
    "Digital Electronics",
    "Power Systems",
    "Thermodynamics",
    "Structural Analysis",
    "Operating Systems",
    "Database Systems",
    "Computer Networks",
    "Signal Processing",
    "Control Systems",
    "Fluid Mechanics",
    "Compiler Design",
    "Deep Learning",
    "Software Engineering",
    "Cloud Computing",
    "Cyber Security",
    "IoT Systems",
  ];

  /* Faculty images */
  var FACULTY_IMAGES = [
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=240&h=240&fit=crop&crop=face",
    "https://plus.unsplash.com/premium_photo-1682432745857-a02753448943?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1463453091185-61582044d556?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=240&h=240&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=240&h=240&fit=crop&crop=face",
  ];

  var STUDENT_NAMES = [
    "Rahul Sharma",
    "Priya Patel",
    "Amit Kumar",
    "Sneha Reddy",
    "Vikram Singh",
    "Ananya Gupta",
    "Rohit Verma",
    "Kavya Nair",
    "Arjun Mehta",
    "Divya Iyer",
    "Sanjay Joshi",
    "Pooja Desai",
    "Manish Tiwari",
    "Ritu Saxena",
    "Karan Malhotra",
    "Neha Kapoor",
    "Rajesh Pandey",
    "Swati Jain",
    "Akhil Reddy",
    "Meera Krishnan",
    "Deepak Chauhan",
    "Anjali Mishra",
    "Suresh Yadav",
    "Shreya Bhatt",
    "Nikhil Agarwal",
    "Pallavi Das",
    "Rahul Dubey",
    "Simran Kaur",
    "Arun Sharma",
    "Nisha Pillai",
    "Vishal Gupta",
    "Tanvi Sharma",
    "Manoj Kumar",
    "Sunita Verma",
    "Pradeep Singh",
    "Anita Patel",
    "Rajiv Kapoor",
    "Kavita Joshi",
    "Sanjeev Kumar",
    "Rekha Gupta",
    "Harsh Vardhan",
    "Isha Mehra",
    "Tarun Bhatia",
    "Lavanya Raman",
    "Gaurav Hegde",
    "Preeti Luthra",
    "Dhruv Saxena",
    "Bhavna Kohli",
    "Siddharth Rao",
    "Nidhi Choudhary",
    "Varun Khanna",
    "Rashi Tyagi",
    "Kunal Shukla",
    "Aditi Ranganathan",
    "Pranav Kulkarni",
  ];

  var TEACHER_NAMES = [
    "Dr. Anil Deshmukh",
    "Dr. Sunita Rao",
    "Dr. Ramesh Nair",
    "Dr. Priti Sharma",
    "Dr. Vikas Bhatt",
    "Dr. Kavitha Subramaniam",
    "Dr. Suresh Menon",
    "Dr. Meena Iyer",
    "Dr. Arvind Joshi",
    "Dr. Lakshmi Krishnan",
    "Dr. Rajan Pillai",
    "Dr. Neeta Kulkarni",
    "Dr. Harish Chandra",
    "Dr. Sandhya Verma",
    "Dr. Prakash Hegde",
    "Dr. Uma Rathi",
    "Dr. Kiran Patil",
    "Dr. Ashok Wadhwa",
  ];

  var DB_VER = "v10";
  if (localStorage.getItem("dbVersion") !== DB_VER) {
    localStorage.removeItem("students");
    localStorage.removeItem("teachers");
    localStorage.removeItem("notices");
    localStorage.setItem("dbVersion", DB_VER);
  }

  if (!localStorage.getItem("students")) {
    var st = [];
    var branchCounters = {};
    for (var i = 0; i < 55; i++) {
      var b = BRANCHES[i % 6];
      if (!branchCounters[b]) branchCounters[b] = 0;
      branchCounters[b]++;
      st.push({
        id: i + 1,
        name: STUDENT_NAMES[i],
        rollNo: b + String(branchCounters[b]).padStart(3, "0"),
        branch: b,
        semester: Math.floor(Math.random() * 8) + 1,
        email: STUDENT_NAMES[i].split(" ")[0].toLowerCase() + "@sas.edu.in",
        password: "pass123",
        phone: "9876543" + String(i).padStart(4, "0"),
        cgpa: (Math.random() * 4 + 6).toFixed(1),
        attendance: Math.floor(Math.random() * 30 + 70),
        behaviour: ["Excellent", "Good", "Average"][
          Math.floor(Math.random() * 3)
        ],
        skills: ["Java", "Python", "React", "ML", "Cloud", "C++", "JavaScript"],
        avatar: "",
        marks: {
          sem1: Math.floor(Math.random() * 20 + 80),
          sem2: Math.floor(Math.random() * 20 + 80),
          sem3: Math.floor(Math.random() * 20 + 80),
          sem4: Math.floor(Math.random() * 20 + 80),
          sem5: Math.floor(Math.random() * 20 + 80),
        },
      });
    }
    localStorage.setItem("students", JSON.stringify(st));
  }

  if (!localStorage.getItem("teachers")) {
    var tc = [];
    for (var j = 0; j < 18; j++) {
      tc.push({
        id: j + 1,
        name: TEACHER_NAMES[j],
        tid: "T" + String(j + 1).padStart(3, "0"),
        branch: BRANCHES[j % 6],
        subject: SUBJECTS[j % SUBJECTS.length],
        experience: Math.floor(Math.random() * 18) + 2 + " Years",
        avatar: FACULTY_IMAGES[j] || "",
      });
    }
    localStorage.setItem("teachers", JSON.stringify(tc));
  }

  /* Sync Avatars */
  (function () {
    try {
      var existing = JSON.parse(localStorage.getItem("teachers")) || [];
      var needsUpdate = false;
      for (var k = 0; k < existing.length; k++) {
        var expectedAvatar = FACULTY_IMAGES[k] || "";
        if (existing[k].avatar !== expectedAvatar) {
          existing[k].avatar = expectedAvatar;
          needsUpdate = true;
        }
      }
      if (needsUpdate) {
        localStorage.setItem("teachers", JSON.stringify(existing));
      }
    } catch (e) { }
  })();

  (function () {
    try {
      var existing = JSON.parse(localStorage.getItem("students")) || [];
      var needsUpdate = false;
      for (var k = 0; k < existing.length; k++) {
        if (existing[k].avatar === undefined) {
          existing[k].avatar = "";
          needsUpdate = true;
        }
      }
      if (needsUpdate) {
        localStorage.setItem("students", JSON.stringify(existing));
      }
    } catch (e) { }
  })();

  if (!localStorage.getItem("notices")) {
    var dn = [
      {
        id: 1,
        title: "End Semester Examination Schedule Released",
        content:
          "End semester examinations for all branches will commence from May 15, 2025. Students must collect hall tickets from the admin office before May 10.",
        date: "2025-04-20",
        priority: "high",
      },
      {
        id: 2,
        title: "Annual Sports Meet 2025 Registration",
        content:
          "Registration for the Annual Sports Meet is now open. Last date to register is April 30, 2025. Contact the Sports Department for details.",
        date: "2025-04-18",
        priority: "medium",
      },
      {
        id: 3,
        title: "Campus Placement Drive — Tier-1 Companies",
        content:
          "Major companies including Google, Microsoft, and Amazon will be visiting SAS campus for placement drives starting June 2025.",
        date: "2025-04-15",
        priority: "high",
      },
      {
        id: 4,
        title: "Library Hours Extended During Exams",
        content:
          "The central library will remain open from 7 AM to 11 PM during the examination period. Digital resources are available 24/7.",
        date: "2025-04-12",
        priority: "low",
      },
      {
        id: 5,
        title: "Workshop on AI and Machine Learning",
        content:
          "A two-day workshop on recent advances in AI and ML organized by the CSE department. Open to all branches.",
        date: "2025-04-10",
        priority: "medium",
      },
    ];
    localStorage.setItem("notices", JSON.stringify(dn));
  }

  function getStudents() {
    return JSON.parse(localStorage.getItem("students")) || [];
  }
  function getTeachers() {
    return JSON.parse(localStorage.getItem("teachers")) || [];
  }
  function getNotices() {
    return JSON.parse(localStorage.getItem("notices")) || [];
  }
  function saveStudents(d) {
    localStorage.setItem("students", JSON.stringify(d));
  }
  function saveTeachers(d) {
    localStorage.setItem("teachers", JSON.stringify(d));
  }
  function saveNotices(d) {
    localStorage.setItem("notices", JSON.stringify(d));
  }

  function showToast(msg) {
    var t = el("toast"),
      m = el("toastMsg");
    if (!t || !m) return;
    m.textContent = msg;
    t.classList.add("show");
    setTimeout(function () {
      t.classList.remove("show");
    }, 3000); 
  }
  function openModal(id) {
    var m = el(id);
    if (m) m.classList.add("active");
  }
  function closeModal(id) {
    var m = el(id);
    if (m) m.classList.remove("active");
  }

  /* Photo Viewer */
  function openPhotoViewer(person) {
    var viewer = el("photoViewer");
    var inner = el("photoViewerInner");
    var nameEl = el("photoViewerName");
    var rollEl = el("photoViewerRoll");
    if (!viewer || !inner) return;

    var initials = person.name
      .split(" ")
      .map(function (n) {
        return n[0];
      })
      .join("");

    if (person.avatar) {
      inner.innerHTML =
        '<img class="photo-viewer-img" src="' +
        person.avatar +
        '" alt="' +
        person.name +
        '">';
    } else {
      inner.innerHTML =
        '<div class="photo-viewer-initials">' + initials + "</div>";
    }

    nameEl.textContent = person.name;
    rollEl.textContent = person.subtitle || "";

    viewer.classList.remove("dismissing");
    viewer.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closePhotoViewer() {
    var viewer = el("photoViewer");
    if (!viewer || !viewer.classList.contains("active")) return;

    viewer.classList.add("dismissing");
    setTimeout(function () {
      viewer.classList.remove("active");
      viewer.classList.remove("dismissing");
      document.body.style.overflow = "";
    }, 300);
  }

  /* Chart.js */
  var chartInstances = {};
  function destroyChart(key) {
    if (chartInstances[key]) {
      chartInstances[key].destroy();
      delete chartInstances[key];
    }
  }

  function renderBarChartCJS(canvasId, labels, data, opts) {
    if (typeof Chart === "undefined") return;
    destroyChart(canvasId);
    var ctx = document.getElementById(canvasId);
    if (!ctx) return;
    opts = opts || {};
    var colors = opts.colors || PALETTE;
    chartInstances[canvasId] = new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: opts.label || "Value",
            data: data,
            backgroundColor: colors.map(function (c) {
              return c + "BB";
            }),
            borderColor: colors,
            borderWidth: 2,
            borderRadius: 6,
            borderSkipped: false,
            hoverBackgroundColor: colors,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 1000, easing: "easeOutQuart" },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#0D1B2A",
            titleFont: { family: "Inter", weight: "600", size: 12 },
            bodyFont: { family: "Inter", size: 11 },
            padding: 10,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label: function (c) {
                return opts.suffix ? c.parsed.y + opts.suffix : c.parsed.y;
              },
            },
          },
        },
        scales: {
          y: {
            beginAtZero: false,
            min: opts.min,
            max: opts.max,
            grid: { color: "rgba(148,163,184,0.1)", drawBorder: false },
            ticks: {
              font: { family: "Inter", size: 11 },
              color: "#8BA3C1",
              callback: function (v) {
                return opts.suffix ? v + opts.suffix : v;
              },
            },
            border: { display: false },
          },
          x: {
            grid: { display: false },
            ticks: {
              font: { family: "Inter", size: 11, weight: "600" },
              color: "#64748B",
            },
            border: { display: false },
          },
        },
      },
    });
  }

  function renderDoughnutCJS(canvasId, labels, data, opts) {
    if (typeof Chart === "undefined") return;
    destroyChart(canvasId);
    var ctx = document.getElementById(canvasId);
    if (!ctx) return;
    var colors = (opts && opts.colors) || PALETTE;
    chartInstances[canvasId] = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: labels,
        datasets: [
          {
            data: data,
            backgroundColor: colors.map(function (c) {
              return c + "CC";
            }),
            borderColor: "#fff",
            borderWidth: 3,
            hoverBackgroundColor: colors,
            hoverOffset: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "65%",
        animation: {
          animateRotate: true,
          duration: 1200,
          easing: "easeOutQuart",
        },
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              padding: 14,
              usePointStyle: true,
              pointStyle: "circle",
              font: { family: "Inter", size: 11, weight: "500" },
              color: "#64748B",
            },
          },
          tooltip: {
            backgroundColor: "#0D1B2A",
            titleFont: { family: "Inter", weight: "600" },
            bodyFont: { family: "Inter" },
            padding: 10,
            cornerRadius: 8,
          },
        },
      },
    });
  }

  /* Auth */
  function checkAuth() {
    var page = document.body.getAttribute("data-page");
    var logged = localStorage.getItem("isAdminLoggedIn") === "true";
    if (page !== "login" && !logged) {
      navigateTo("login.html");
      return false;
    }
    if (page === "login" && logged) {
      navigateTo("dashboard.html");
      return false;
    }
    return true;
  }
  function initAuth() {
    if (el("loginForm")) {
      el("loginForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var u = el("username").value,
          p = el("password").value,
          btn = el("loginBtn"),
          err = el("loginError");
        btn.classList.add("loading");
        setTimeout(function () {
          if (u === "admin" && p === "admin123") {
            localStorage.setItem("isAdminLoggedIn", "true");
            navigateTo("dashboard.html");
          } else {
            err.style.display = "block";
            btn.classList.remove("loading");
          }
        }, 600);
      });
    }

    var pwdToggle = document.querySelector(".pwd-toggle");
    var pwdInput = el("password");
    if (pwdToggle && pwdInput) {
      pwdToggle.addEventListener("click", function () {
        var icon = this.querySelector("i");
        if (pwdInput.type === "password") {
          pwdInput.type = "text";
          icon.className = "fas fa-eye-slash";
        } else {
          pwdInput.type = "password";
          icon.className = "fas fa-eye";
        }
      });
    }

    if (el("logoutBtn"))
      el("logoutBtn").addEventListener("click", function () {
        localStorage.removeItem("isAdminLoggedIn");
        navigateTo("login.html");
      });
  }

  function initTheme() {
    var dark = localStorage.getItem("theme") === "dark";
    if (dark) document.body.classList.add("dark-theme");
    var btn = el("themeToggle");
    if (!btn) return;
    updateThemeIcon(dark);
    btn.addEventListener("click", function () {
      document.body.classList.toggle("dark-theme");
      var isDark = document.body.classList.contains("dark-theme");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      updateThemeIcon(isDark);
      var page = document.body.getAttribute("data-page");
      if (page === "dashboard") initDashboard();
      if (page === "attendance") initAttendance();
      if (page === "marks") initMarks();
    });
  }
  
  function updateThemeIcon(isDark) {
    var btn = el("themeToggle");
    if (!btn) return;
    var moon = btn.querySelector(".icon-moon"),
      sun = btn.querySelector(".icon-sun");
    if (moon && sun) {
      moon.style.display = isDark ? "none" : "inline-block";
      sun.style.display = isDark ? "inline-block" : "none";
    }
  }

  /* Sidebar */
  function initSidebar() {
    var toggle = el("mobileToggle"),
      sidebar = el("sidebar"),
      overlay = el("overlay");
    if (toggle && sidebar && overlay) {
      toggle.addEventListener("click", function () {
        sidebar.classList.toggle("show");
        overlay.classList.toggle("show");
      });
      overlay.addEventListener("click", function () {
        sidebar.classList.remove("show");
        overlay.classList.remove("show");
      });
    }
  }

  var editIcon = '<i class="fas fa-pen"></i>';
  var deleteIcon = '<i class="fas fa-trash"></i>';

  /* Dashboard */
  function initDashboard() {
    if (document.body.getAttribute("data-page") !== "dashboard") return;
    var students = getStudents(),
      teachers = getTeachers();
    var totalS = students.length,
      totalT = teachers.length;
    var avgAtt = (
      students.reduce(function (s, st) {
        return s + st.attendance;
      }, 0) / totalS
    ).toFixed(1);
    var avgCgpa = (
      students.reduce(function (s, st) {
        return s + parseFloat(st.cgpa);
      }, 0) / totalS
    ).toFixed(2);
    el("statsCards").innerHTML =
      '<div class="stat-card stat-card-indigo"><div class="stat-details"><span class="stat-label">Total Students</span><span class="stat-value">' +
      totalS +
      '</span></div><div class="stat-icon-box"><i class="fas fa-users"></i></div></div><div class="stat-card stat-card-cyan"><div class="stat-details"><span class="stat-label">Total Teachers</span><span class="stat-value">' +
      totalT +
      '</span></div><div class="stat-icon-box"><i class="fas fa-user-tie"></i></div></div><div class="stat-card stat-card-emerald"><div class="stat-details"><span class="stat-label">Avg Attendance</span><span class="stat-value">' +
      avgAtt +
      '%</span></div><div class="stat-icon-box"><i class="fas fa-clipboard-check"></i></div></div><div class="stat-card stat-card-amber"><div class="stat-details"><span class="stat-label">Avg CGPA</span><span class="stat-value">' +
      avgCgpa +
      '</span></div><div class="stat-icon-box"><i class="fas fa-chart-line"></i></div></div>';
    var barData = BRANCHES.map(function (b) {
      var bs = students.filter(function (s) {
        return s.branch === b;
      });
      return bs.length
        ? (
          bs.reduce(function (s, st) {
            return s + st.attendance;
          }, 0) / bs.length
        ).toFixed(1)
        : 0;
    });
    renderBarChartCJS("perfChart", BRANCHES, barData, {
      colors: PALETTE,
      label: "Avg Attendance %",
      min: 60,
      max: 100,
      suffix: "%",
    });
    var dData = BRANCHES.map(function (b) {
      return students.filter(function (s) {
        return s.branch === b;
      }).length;
    });
    renderDoughnutCJS("branchChart", BRANCHES, dData, { colors: PALETTE });
  }

  /* Students */
  function initStudents() {
    if (document.body.getAttribute("data-page") !== "students") return;
    var currentPage = 1,
      rowsPerPage = 10,
      searchText = "",
      branchFilter = "";

    var photoViewer = el("photoViewer");
    if (photoViewer) {
      photoViewer.addEventListener("click", function (e) {
        if (
          e.target === photoViewer ||
          e.target.closest(".photo-viewer-close") ||
          e.target.closest(".photo-viewer-info")
        ) {
          closePhotoViewer();
        }
      });
      var photoClose = el("photoViewerClose");
      if (photoClose) {
        photoClose.addEventListener("click", function (e) {
          e.stopPropagation();
          closePhotoViewer();
        });
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && photoViewer.classList.contains("active")) {
          closePhotoViewer();
        }
      });
    }

    function renderTable() {
      var students = getStudents();
      if (branchFilter)
        students = students.filter(function (s) {
          return s.branch === branchFilter;
        });
      if (searchText)
        students = students.filter(function (s) {
          return (
            s.name.toLowerCase().includes(searchText.toLowerCase()) ||
            s.rollNo.toLowerCase().includes(searchText.toLowerCase())
          );
        });
      var totalPages = Math.ceil(students.length / rowsPerPage);
      if (currentPage > totalPages) currentPage = Math.max(1, totalPages);
      var pag = students.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage,
      );
      var html = "";
      pag.forEach(function (s) {
        var attClass =
          s.attendance >= 75
            ? "badge-present"
            : s.attendance >= 60
              ? "badge-late"
              : "badge-absent";

        var initials = s.name
          .split(" ")
          .map(function (n) {
            return n[0];
          })
          .join("");
        var avatarHtml = s.avatar
          ? '<img class="student-avatar clickable-avatar" data-student-id="' +
          s.id +
          '" src="' +
          s.avatar +
          '" alt="' +
          s.name +
          '" title="Tap to view photo">'
          : '<div class="student-avatar clickable-avatar" data-student-id="' +
          s.id +
          '" title="Tap to view photo">' +
          initials +
          "</div>";

        html +=
          "<tr><td>" +
          avatarHtml +
          "</td><td><strong>" +
          s.rollNo +
          "</strong></td><td>" +
          s.name +
          '</td><td><span class="badge ' +
          branchBadge[s.branch] +
          '">' +
          s.branch +
          "</span></td><td>Sem " +
          s.semester +
          "</td><td><strong>" +
          s.cgpa +
          '</strong></td><td><span class="badge ' +
          attClass +
          '">' +
          s.attendance +
          '%</span></td><td><button class="btn btn-ghost btn-sm edit-student" data-id="' +
          s.id +
          '">' +
          editIcon +
          '</button> <button class="btn btn-ghost btn-sm delete-student" data-id="' +
          s.id +
          '" style="color:var(--danger)">' +
          deleteIcon +
          "</button></td></tr>";
      });
      el("studentTableBody").innerHTML = html;
      var pagHtml = "";
      for (var i = 1; i <= totalPages; i++)
        pagHtml +=
          '<button class="btn ' +
          (i === currentPage ? "btn-primary" : "btn-ghost") +
          ' btn-sm" data-page="' +
          i +
          '">' +
          i +
          "</button>";
      el("pagination").innerHTML = pagHtml;
    }
    renderTable();
    el("searchStudent").addEventListener("input", function (e) {
      searchText = e.target.value;
      currentPage = 1;
      renderTable();
    });
    el("filterBranch").addEventListener("change", function (e) {
      branchFilter = e.target.value;
      currentPage = 1;
      renderTable();
    });
    el("pagination").addEventListener("click", function (e) {
      if (e.target.dataset.page) {
        currentPage = parseInt(e.target.dataset.page);
        renderTable();
      }
    });

    el("addStudentBtn").addEventListener("click", function () {
      el("studentForm").reset();
      el("editStudentId").value = "";
      el("modalTitle").textContent = "Add Student";
      openModal("studentModal");
    });
    el("closeStudentModal").addEventListener("click", function () {
      closeModal("studentModal");
    });
    el("studentModal").addEventListener("click", function (e) {
      if (e.target === el("studentModal")) closeModal("studentModal");
    });
    el("studentForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var students = getStudents(),
        editId = el("editStudentId").value;
      var data = {
        name: el("sName").value,
        rollNo: el("sRoll").value,
        branch: el("sBranch").value,
        semester: parseInt(el("sSem").value),
        email:
          el("sName").value.split(" ")[0].toLowerCase() + "@sascollege.edu.in",
        password: el("sPass") ? el("sPass").value : "pass123",
        phone: el("sPhone") ? el("sPhone").value : "0000000000",
        cgpa: parseFloat(el("sCgpa").value).toFixed(1),
        attendance: parseInt(el("sAtt").value),
        behaviour: "Good",
        skills: [],
        marks: { sem1: 0, sem2: 0, sem3: 0, sem4: 0, sem5: 0 },
      };
      if (editId) {
        var idx = students.findIndex(function (s) {
          return s.id === parseInt(editId);
        });
        if (idx !== -1) {
          data.id = parseInt(editId);
          data.password = students[idx].password || data.password;
          data.phone = students[idx].phone || data.phone;
          data.email = students[idx].email || data.email;
          data.behaviour = students[idx].behaviour || data.behaviour;
          data.skills = students[idx].skills || data.skills;
          data.marks = students[idx].marks || data.marks;
          data.avatar = students[idx].avatar || "";
          students[idx] = Object.assign(students[idx], data);
        }
        showToast("Student record updated");
      } else {
        data.id =
          students.length > 0
            ? Math.max.apply(
              null,
              students.map(function (s) {
                return s.id;
              }),
            ) + 1
            : 1;
        data.avatar = "";
        students.push(data);
        showToast(
          "Student added successfully (Password: " + data.password + ")",
        );
      }
      saveStudents(students);
      closeModal("studentModal");
      renderTable();
    });
    el("studentTableBody").addEventListener("click", function (e) {
      if (e.target.closest(".clickable-avatar")) {
        var avatarEl = e.target.closest(".clickable-avatar");
        var studentId = parseInt(avatarEl.dataset.studentId);
        var student = getStudents().find(function (s) {
          return s.id === studentId;
        });
        if (student) {
          openPhotoViewer({
            name: student.name,
            avatar: student.avatar || "",
            subtitle: student.rollNo + "  \u2022  " + student.branch,
          });
        }
        return;
      }
      if (e.target.closest(".edit-student")) {
        var id = parseInt(e.target.closest(".edit-student").dataset.id);
        var st = getStudents().find(function (s) {
          return s.id === id;
        });
        if (st) {
          el("editStudentId").value = st.id;
          el("sName").value = st.name;
          el("sRoll").value = st.rollNo;
          el("sBranch").value = st.branch;
          el("sSem").value = st.semester;
          el("sCgpa").value = st.cgpa;
          el("sAtt").value = st.attendance;
          el("modalTitle").textContent = "Edit Student";
          openModal("studentModal");
        }
      }
      if (e.target.closest(".delete-student")) {
        var id = parseInt(e.target.closest(".delete-student").dataset.id);
        if (confirm("Delete this student record?")) {
          saveStudents(
            getStudents().filter(function (s) {
              return s.id !== id;
            }),
          );
          renderTable();
          showToast("Student deleted");
        }
      }
    });
  }

  /* Teachers */
  function initTeachers() {
    if (document.body.getAttribute("data-page") !== "teachers") return;
    var searchText = "";

    var photoViewer = el("photoViewer");
    if (photoViewer) {
      photoViewer.addEventListener("click", function (e) {
        if (
          e.target === photoViewer ||
          e.target.closest(".photo-viewer-close") ||
          e.target.closest(".photo-viewer-info")
        ) {
          closePhotoViewer();
        }
      });
      var photoClose = el("photoViewerClose");
      if (photoClose) {
        photoClose.addEventListener("click", function (e) {
          e.stopPropagation();
          closePhotoViewer();
        });
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && photoViewer.classList.contains("active")) {
          closePhotoViewer();
        }
      });
    }

    function renderTable() {
      var teachers = getTeachers();
      if (searchText)
        teachers = teachers.filter(function (t) {
          return t.name.toLowerCase().includes(searchText.toLowerCase());
        });
      var html = "";
      teachers.forEach(function (t) {
        var initials = t.name
          .split(" ")
          .map(function (n) {
            return n[0];
          })
          .join("");
        var avatarHtml = t.avatar
          ? '<img class="student-avatar clickable-avatar" data-teacher-id="' +
          t.id +
          '" src="' +
          t.avatar +
          '" alt="' +
          t.name +
          '" title="Tap to view photo">'
          : '<div class="student-avatar clickable-avatar" data-teacher-id="' +
          t.id +
          '" title="Tap to view photo">' +
          initials +
          "</div>";

        html +=
          "<tr><td>" +
          avatarHtml +
          "</td><td><strong>" +
          t.tid +
          "</strong></td><td>" +
          t.name +
          '</td><td><span class="badge ' +
          branchBadge[t.branch] +
          '">' +
          t.branch +
          "</span></td><td>" +
          t.subject +
          "</td><td>" +
          t.experience +
          '</td><td><button class="btn btn-ghost btn-sm edit-teacher" data-id="' +
          t.id +
          '">' +
          editIcon +
          '</button> <button class="btn btn-ghost btn-sm delete-teacher" data-id="' +
          t.id +
          '" style="color:var(--danger)">' +
          deleteIcon +
          "</button></td></tr>";
      });
      el("teacherTableBody").innerHTML = html;
    }
    renderTable();
    el("searchTeacher").addEventListener("input", function (e) {
      searchText = e.target.value;
      renderTable();
    });
    el("addTeacherBtn").addEventListener("click", function () {
      el("teacherForm").reset();
      el("editTeacherId").value = "";
      el("teacherModalTitle").textContent = "Add Teacher";
      openModal("teacherModal");
    });
    el("closeTeacherModal").addEventListener("click", function () {
      closeModal("teacherModal");
    });
    el("teacherModal").addEventListener("click", function (e) {
      if (e.target === el("teacherModal")) closeModal("teacherModal");
    });
    el("teacherForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var teachers = getTeachers(),
        editId = el("editTeacherId").value;
      var data = {
        name: el("tName").value,
        tid: el("tId").value,
        branch: el("tBranch").value,
        subject: el("tSubject").value,
        experience: el("tExperience").value,
      };
      if (editId) {
        var idx = teachers.findIndex(function (t) {
          return t.id === parseInt(editId);
        });
        if (idx !== -1) {
          data.id = parseInt(editId);
          data.avatar = teachers[idx].avatar || "";
          teachers[idx] = Object.assign(teachers[idx], data);
        }
        showToast("Teacher record updated");
      } else {
        data.id =
          teachers.length > 0
            ? Math.max.apply(
              null,
              teachers.map(function (t) {
                return t.id;
              }),
            ) + 1
            : 1;
        data.avatar =
          FACULTY_IMAGES[teachers.length % FACULTY_IMAGES.length] || "";
        teachers.push(data);
        showToast("Faculty added successfully");
      }
      saveTeachers(teachers);
      closeModal("teacherModal");
      renderTable();
    });
    el("teacherTableBody").addEventListener("click", function (e) {
      if (e.target.closest(".clickable-avatar")) {
        var avatarEl = e.target.closest(".clickable-avatar");
        var teacherId = parseInt(avatarEl.dataset.teacherId);
        var teacher = getTeachers().find(function (t) {
          return t.id === teacherId;
        });
        if (teacher) {
          openPhotoViewer({
            name: teacher.name,
            avatar: teacher.avatar || "",
            subtitle:
              teacher.tid +
              "  \u2022  " +
              teacher.branch +
              "  \u2022  " +
              teacher.subject,
          });
        }
        return;
      }
      if (e.target.closest(".edit-teacher")) {
        var id = parseInt(e.target.closest(".edit-teacher").dataset.id);
        var t = getTeachers().find(function (tc) {
          return tc.id === id;
        });
        if (t) {
          el("editTeacherId").value = t.id;
          el("tName").value = t.name;
          el("tId").value = t.tid;
          el("tBranch").value = t.branch;
          el("tSubject").value = t.subject;
          el("tExperience").value = t.experience;
          el("teacherModalTitle").textContent = "Edit Teacher";
          openModal("teacherModal");
        }
      }
      if (e.target.closest(".delete-teacher")) {
        var id = parseInt(e.target.closest(".delete-teacher").dataset.id);
        if (confirm("Remove this faculty record?")) {
          saveTeachers(
            getTeachers().filter(function (t) {
              return t.id !== id;
            }),
          );
          renderTable();
          showToast("Faculty removed");
        }
      }
    });
  }

  /* Notices */
  function initNotices() {
    if (document.body.getAttribute("data-page") !== "notices") return;
    var searchText = "";
    var pBadge = {
      high: "badge-red",
      medium: "badge-amber",
      low: "badge-emerald",
    };
    function renderCards() {
      var notices = getNotices();
      if (searchText)
        notices = notices.filter(function (n) {
          return n.title.toLowerCase().includes(searchText.toLowerCase());
        });
      var html = "";
      notices.forEach(function (n) {
        html +=
          '<div class="notice-card priority-' +
          n.priority +
          '"><div class="notice-card-header"><div class="notice-card-title">' +
          n.title +
          '</div><span class="badge ' +
          pBadge[n.priority] +
          '">' +
          n.priority.toUpperCase() +
          '</span></div><div class="notice-card-content">' +
          n.content +
          '</div><div class="notice-card-footer"><div class="notice-card-date"><i class="far fa-calendar-alt"></i>' +
          n.date +
          '</div><div class="notice-actions"><button class="btn btn-ghost btn-sm edit-notice" data-id="' +
          n.id +
          '">' +
          editIcon +
          '</button><button class="btn btn-ghost btn-sm delete-notice" data-id="' +
          n.id +
          '" style="color:var(--danger)">' +
          deleteIcon +
          "</button></div></div></div>";
      });
      el("noticeCards").innerHTML = html;
    }
    renderCards();
    el("searchNotice").addEventListener("input", function (e) {
      searchText = e.target.value;
      renderCards();
    });
    el("addNoticeBtn").addEventListener("click", function () {
      el("noticeForm").reset();
      el("editNoticeId").value = "";
      el("nDate").value = new Date().toISOString().split("T")[0];
      el("noticeModalTitle").textContent = "Add Notice";
      openModal("noticeModal");
    });
    el("closeNoticeModal").addEventListener("click", function () {
      closeModal("noticeModal");
    });
    el("noticeModal").addEventListener("click", function (e) {
      if (e.target === el("noticeModal")) closeModal("noticeModal");
    });
    el("noticeForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var notices = getNotices(),
        editId = el("editNoticeId").value;
      var data = {
        title: el("nTitle").value,
        content: el("nContent").value,
        date: el("nDate").value,
        priority: el("nPriority").value,
      };
      if (editId) {
        var idx = notices.findIndex(function (n) {
          return n.id === parseInt(editId);
        });
        if (idx !== -1) {
          data.id = parseInt(editId);
          notices[idx] = Object.assign(notices[idx], data);
        }
        showToast("Notice updated");
      } else {
        data.id =
          notices.length > 0
            ? Math.max.apply(
              null,
              notices.map(function (n) {
                return n.id;
              }),
            ) + 1
            : 1;
        notices.push(data);
        showToast("Notice published");
      }
      saveNotices(notices);
      closeModal("noticeModal");
      renderCards();
    });
    el("noticeCards").addEventListener("click", function (e) {
      if (e.target.closest(".edit-notice")) {
        var id = parseInt(e.target.closest(".edit-notice").dataset.id);
        var n = getNotices().find(function (nt) {
          return nt.id === id;
        });
        if (n) {
          el("editNoticeId").value = n.id;
          el("nTitle").value = n.title;
          el("nContent").value = n.content;
          el("nDate").value = n.date;
          el("nPriority").value = n.priority;
          el("noticeModalTitle").textContent = "Edit Notice";
          openModal("noticeModal");
        }
      }
      if (e.target.closest(".delete-notice")) {
        var id = parseInt(e.target.closest(".delete-notice").dataset.id);
        if (confirm("Delete this notice?")) {
          saveNotices(
            getNotices().filter(function (n) {
              return n.id !== id;
            }),
          );
          renderCards();
          showToast("Notice removed");
        }
      }
    });
  }

  /* Attendance */
  function initAttendance() {
    if (document.body.getAttribute("data-page") !== "attendance") return;
    var students = getStudents();
    var totalPresent = students.filter(function (s) {
      return s.attendance >= 75;
    }).length;
    var totalLow = students.filter(function (s) {
      return s.attendance < 60;
    }).length;
    var avgAtt = (
      students.reduce(function (s, st) {
        return s + st.attendance;
      }, 0) / students.length
    ).toFixed(1);
    el("attStats").innerHTML =
      '<div class="stat-card stat-card-emerald"><div class="stat-details"><span class="stat-label">Students Above 75%</span><span class="stat-value">' +
      totalPresent +
      '</span></div><div class="stat-icon-box"><i class="fas fa-user-check"></i></div></div><div class="stat-card stat-card-amber"><div class="stat-details"><span class="stat-label">Avg Attendance</span><span class="stat-value">' +
      avgAtt +
      '%</span></div><div class="stat-icon-box"><i class="fas fa-chart-area"></i></div></div><div class="stat-card stat-card-indigo"><div class="stat-details"><span class="stat-label">Below 60% (At Risk)</span><span class="stat-value">' +
      totalLow +
      '</span></div><div class="stat-icon-box"><i class="fas fa-exclamation-triangle"></i></div></div>';
    var avgs = BRANCHES.map(function (b) {
      var bs = students.filter(function (s) {
        return s.branch === b;
      });
      return bs.length
        ? (
          bs.reduce(function (s, st) {
            return s + st.attendance;
          }, 0) / bs.length
        ).toFixed(1)
        : 0;
    });
    renderBarChartCJS("attendanceChart", BRANCHES, avgs, {
      colors: PALETTE,
      label: "Avg Attendance %",
      min: 60,
      max: 100,
      suffix: "%",
    });
    var html = "";
    students.slice(0, 20).forEach(function (s) {
      var status =
        s.attendance >= 75 ? "Present" : s.attendance >= 60 ? "Late" : "Absent";
      var statusClass =
        s.attendance >= 75
          ? "badge-present"
          : s.attendance >= 60
            ? "badge-late"
            : "badge-absent";
      var barColor =
        s.attendance >= 75
          ? "#1E8449"
          : s.attendance >= 60
            ? "#D4A843"
            : "#C0392B";
      html +=
        "<tr><td><strong>" +
        s.rollNo +
        "</strong></td><td>" +
        s.name +
        '</td><td><span class="badge ' +
        branchBadge[s.branch] +
        '">' +
        s.branch +
        '</span></td><td><div style="display:flex;align-items:center;gap:7px"><div class="progress-bar" style="width:70px"><div class="progress-fill" style="width:' +
        Math.min(s.attendance, 100) +
        "%;background:" +
        barColor +
        '"></div></div><span style="font-size:.76rem;font-weight:600">' +
        s.attendance +
        '%</span></div></td><td><span class="badge ' +
        statusClass +
        '">' +
        status +
        "</span></td></tr>";
    });
    el("attendanceTableBody").innerHTML = html;
  }

  /* Marks */
  function initMarks() {
    if (document.body.getAttribute("data-page") !== "marks") return;
    var students = getStudents();
    var avgs = BRANCHES.map(function (b) {
      var bs = students.filter(function (s) {
        return s.branch === b;
      });
      return bs.length
        ? (
          bs.reduce(function (s, st) {
            return s + parseFloat(st.cgpa);
          }, 0) / bs.length
        ).toFixed(2)
        : 0;
    });
    renderBarChartCJS("marksChart", BRANCHES, avgs, {
      colors: PALETTE,
      label: "Avg CGPA",
      min: 6,
      max: 10,
      suffix: "",
    });
    function getGrade(cgpa) {
      if (cgpa >= 9) return "A+";
      if (cgpa >= 8) return "A";
      if (cgpa >= 7) return "B+";
      if (cgpa >= 6) return "B";
      if (cgpa >= 5) return "C";
      return "F";
    }
    function getGradeClass(g) {
      if (g === "A+" || g === "A") return "badge-emerald";
      if (g === "B+") return "badge-cyan";
      if (g === "B") return "badge-amber";
      return "badge-red";
    }
    var html = "";
    students.slice(0, 25).forEach(function (s) {
      var cgpa = parseFloat(s.cgpa);
      var grade = getGrade(cgpa);
      var gradeClass = getGradeClass(grade);
      var barColor =
        cgpa >= 8
          ? "#1E8449"
          : cgpa >= 7
            ? "#0E4D64"
            : cgpa >= 6
              ? "#D4A843"
              : "#C0392B";
      html +=
        "<tr><td><strong>" +
        s.rollNo +
        "</strong></td><td>" +
        s.name +
        '</td><td><span class="badge ' +
        branchBadge[s.branch] +
        '">' +
        s.branch +
        '</span></td><td><div style="display:flex;align-items:center;gap:7px"><div class="progress-bar" style="width:90px"><div class="progress-fill" style="width:' +
        (cgpa / 10) * 100 +
        "%;background:" +
        barColor +
        '"></div></div><span style="font-size:.8rem;font-weight:700">' +
        s.cgpa +
        '</span></div></td><td><span class="badge ' +
        gradeClass +
        '">' +
        grade +
        "</span></td></tr>";
    });
    el("marksTableBody").innerHTML = html;
  }

  /* Branches */
  function initBranches() {
    if (document.body.getAttribute("data-page") !== "branches") return;
    var students = getStudents(),
      teachers = getTeachers();
    var html = "";
    BRANCHES.forEach(function (b) {
      var bs = students.filter(function (s) {
        return s.branch === b;
      }),
        bt = teachers.filter(function (t) {
          return t.branch === b;
        });
      var avgAtt = bs.length
        ? (
          bs.reduce(function (s, st) {
            return s + st.attendance;
          }, 0) / bs.length
        ).toFixed(1)
        : "0.0";
      var avgCgpa = bs.length
        ? (
          bs.reduce(function (s, st) {
            return s + parseFloat(st.cgpa);
          }, 0) / bs.length
        ).toFixed(2)
        : "0.00";
      html +=
        '<div class="branch-card"><div class="branch-card-header" style="background:' +
        branchGrad[b] +
        '"><div class="branch-card-icon">' +
        b.charAt(0) +
        "</div><h3>" +
        b +
        '</h3></div><div class="branch-card-body"><div class="branch-stat"><span class="branch-stat-label">Students</span><span class="branch-stat-value">' +
        bs.length +
        '</span></div><div class="branch-stat"><span class="branch-stat-label">Faculty</span><span class="branch-stat-value">' +
        bt.length +
        '</span></div><div class="branch-stat"><span class="branch-stat-label">Avg Attendance</span><span class="branch-stat-value">' +
        avgAtt +
        '%</span></div><div class="branch-stat"><span class="branch-stat-label">Avg CGPA</span><span class="branch-stat-value">' +
        avgCgpa +
        "</span></div></div></div>";
    });
    el("branchCards").innerHTML = html;
  }

  function init() {
    window.addEventListener("pageshow", function (e) {
      if (e.persisted && !localStorage.getItem("isAdminLoggedIn"))
        navigateTo("login.html");
    });
    if (!checkAuth()) return;
    initTheme();
    initSidebar();
    var page = document.body.getAttribute("data-page");
    if (page === "login") {
      initAuth();
    } else {
      initAuth();
      initDashboard();
      initStudents();
      initTeachers();
      initNotices();
      initAttendance();
      initMarks();
      initBranches();
    }
  }
  init();
})();
