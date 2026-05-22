(function () {
  "use strict";

  var DB_VERSION = "v12";
  var BRANCHES = ["AIML", "CSE", "ECE", "EEE", "CIVIL", "MECH"];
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

  var DEFAULT_NOTICES = [
    {
      id: 1,
      title: "Semester Examination Schedule Released",
      content:
        "End semester examinations for all branches will commence from May 15, 2025. Download the detailed schedule from the examination portal.",
      date: "2025-04-20",
      priority: "high",
    },
    {
      id: 2,
      title: "Annual Sports Meet Registration",
      content:
        "Registration for the Annual Sports Meet 2025 is now open. Interested students can register through the sports department before April 30.",
      date: "2025-04-18",
      priority: "medium",
    },
    {
      id: 3,
      title: "Campus Placement Drive - Tech Giants",
      content:
        "Major tech companies including Google, Microsoft, and Amazon will be visiting campus for placement drives in the first week of May.",
      date: "2025-04-15",
      priority: "high",
    },
    {
      id: 4,
      title: "Workshop on AI & Machine Learning",
      content:
        "A 3-day hands-on workshop on Advanced AI & ML techniques will be conducted by industry experts from April 25-27.",
      date: "2025-04-12",
      priority: "medium",
    },
    {
      id: 5,
      title: "Library Extended Hours During Exams",
      content:
        "The central library will remain open until 11 PM during the examination period to facilitate student preparation.",
      date: "2025-04-10",
      priority: "low",
    },
    {
      id: 6,
      title: "Fee Payment Deadline Extended",
      content:
        "The last date for semester fee payment has been extended to May 5, 2025. Late fees will apply after this date.",
      date: "2025-04-08",
      priority: "high",
    },
  ];

  var branchData = [
    {
      name: "AIML",
      full: "Artificial Intelligence & Machine Learning",
      seats: 60,
      icon: "fa-brain",
      color: "#4338CA",
    },
    {
      name: "CSE",
      full: "Computer Science & Engineering",
      seats: 120,
      icon: "fa-laptop-code",
      color: "#4338CA",
    },
    {
      name: "ECE",
      full: "Electronics & Communication Engineering",
      seats: 120,
      icon: "fa-microchip",
      color: "#F97316",
    },
    {
      name: "EEE",
      full: "Electrical & Electronics Engineering",
      seats: 60,
      icon: "fa-bolt",
      color: "#10B981",
    },
    {
      name: "CIVIL",
      full: "Civil Engineering",
      seats: 60,
      icon: "fa-building",
      color: "#EC4899",
    },
    {
      name: "MECH",
      full: "Mechanical Engineering",
      seats: 60,
      icon: "fa-gears",
      color: "#EF4444",
    },
  ];

  if (localStorage.getItem("dbVersion") !== DB_VERSION) {
    localStorage.removeItem("students");
    localStorage.removeItem("teachers");
    localStorage.removeItem("notices");
    localStorage.setItem("dbVersion", DB_VERSION);
  }

  if (!localStorage.getItem("students")) {
    let students = [];
    let branchCounters = {};
    for (let i = 0; i < 55; i++) {
      let br = BRANCHES[i % 6];
      if (!branchCounters[br]) branchCounters[br] = 0;
      branchCounters[br]++;
      students.push({
        id: i + 1,
        name: STUDENT_NAMES[i],
        rollNo: br + String(branchCounters[br]).padStart(3, "0"),
        branch: br,
        semester: Math.floor(Math.random() * 6) + 1,
        email: STUDENT_NAMES[i].split(" ")[0].toLowerCase() + "@sascollege.edu.in",
        password: "pass123",
        phone: "9876543" + String(i).padStart(3, "0"),
        cgpa: (Math.random() * 3.5 + 6.5).toFixed(1),
        attendance: Math.floor(Math.random() * 25 + 75),
        behaviour: ["Excellent", "Good", "Average"][
          Math.floor(Math.random() * 3)
        ],
        skills: ["Java", "Python", "React", "ML", "Cloud", "C++", "JavaScript"],
        avatar: "",
          marks: {
            sem1: Math.floor(Math.random() * 20 + 78),
            sem2: Math.floor(Math.random() * 20 + 80),
            sem3: Math.floor(Math.random() * 20 + 76),
            sem4: Math.floor(Math.random() * 20 + 79),
            sem5: Math.floor(Math.random() * 18 + 82),
          },
      });
    }
    localStorage.setItem("students", JSON.stringify(students));
  }

  if (!localStorage.getItem("teachers")) {
    let teachers = [];
    for (let j = 0; j < 18; j++) {
      teachers.push({
        id: j + 1,
        name: TEACHER_NAMES[j],
        tid: "T" + String(j + 1).padStart(3, "0"),
        branch: BRANCHES[j % 6],
        subject: SUBJECTS[j],
        qualification: "Ph.D",
        experience: Math.floor(Math.random() * 18) + 2 + " Years",
      });
    }
    localStorage.setItem("teachers", JSON.stringify(teachers));
  }

  if (!localStorage.getItem("notices")) {
    localStorage.setItem("notices", JSON.stringify(DEFAULT_NOTICES));
  }

  function getStudents() {
    try {
      return JSON.parse(localStorage.getItem("students")) || [];
    } catch (e) {
      return [];
    }
  }
  function getTeachers() {
    try {
      return JSON.parse(localStorage.getItem("teachers")) || [];
    } catch (e) {
      return [];
    }
  }
  function getNotices() {
    try {
      return JSON.parse(localStorage.getItem("notices")) || [];
    } catch (e) {
      return [];
    }
  }
  function el(id) {
    return document.getElementById(id);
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
  function getInitials(name) {
    var parts = name.split(" ");
    return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
  }
  function getGrade(m) {
    if (m >= 90) return { text: "A+", cls: "grade-a" };
    if (m >= 80) return { text: "A", cls: "grade-a" };
    if (m >= 70) return { text: "B+", cls: "grade-b" };
    if (m >= 60) return { text: "B", cls: "grade-b" };
    return { text: "C", cls: "grade-c" };
  }
  function formatDate(dateStr) {
    var d = new Date(dateStr);
    var months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return { day: d.getDate(), month: months[d.getMonth()] };
  }
  function getPriorityColor(priority) {
    switch (priority) {
      case "high":
        return "var(--danger)";
      case "medium":
        return "var(--accent)";
      default:
        return "var(--gray)";
    }
  }
  function buildNoticeCard(n, truncate) {
    var fd = formatDate(n.date);
    var content = truncate ? n.content.substring(0, 120) + "..." : n.content;
    return (
      '<div class="notice-card"><div class="notice-date"><div class="day">' +
      fd.day +
      '</div><div class="month">' +
      fd.month +
      '</div></div><div class="notice-content"><h4><span style="color:' +
      getPriorityColor(n.priority) +
      ';font-size:10px;margin-right:6px;">\u25CF</span>' +
      n.title +
      "</h4><p>" +
      content +
      "</p></div></div>"
    );
  }

  var page = document.body.getAttribute("data-page") || "";
  var studentSession = null;
  try {
    studentSession = JSON.parse(localStorage.getItem("studentSession"));
  } catch (e) {}

  var publicActions = el("publicActions");
  var studentActions = el("studentActions");
  if (publicActions && studentActions) {
    if (studentSession && studentSession.id) {
      publicActions.style.display = "none";
      studentActions.style.display = "flex";
    } else {
      publicActions.style.display = "flex";
      studentActions.style.display = "none";
    }
  }

  // Global Logout Logic
  function handleLogout() {
    localStorage.removeItem("studentSession");
    showToast("Logged out successfully");
    window.location.href = "index.html";
  }
  var headerLogoutBtn = el("headerLogoutBtn");
  var dashLogoutBtn = el("dashLogoutBtn");
  if (headerLogoutBtn) headerLogoutBtn.addEventListener("click", handleLogout);
  if (dashLogoutBtn) dashLogoutBtn.addEventListener("click", handleLogout);

  // Mobile Menu Toggle
  var mobileMenuBtn = el("mobileMenuBtn");
  var navList = el("navList");
  if (mobileMenuBtn && navList) {
    mobileMenuBtn.addEventListener("click", function () {
      navList.classList.toggle("open");
      var icon = mobileMenuBtn.querySelector("i");
      if (icon)
        icon.className = navList.classList.contains("open")
          ? "fas fa-times"
          : "fas fa-bars";
    });
    navList.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navList.classList.remove("open");
        if (mobileMenuBtn.querySelector("i"))
          mobileMenuBtn.querySelector("i").className = "fas fa-bars";
      });
    });
  }

  // --- HOME PAGE ---
  if (page === "home") {
    var statsAnimated = false;
    var counters = document.querySelectorAll("[data-count]");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            counters.forEach(function (cel) {
              var target = parseInt(cel.getAttribute("data-count"));
              var current = 0;
              var step = Math.ceil(target / 60);
              var timer = setInterval(function () {
                current += step;
                if (current >= target) {
                  current = target;
                  clearInterval(timer);
                }
                cel.textContent =
                  current.toLocaleString() + (target === 95 ? "%" : "+");
              }, 20);
            });
          }
        });
      },
      { threshold: 0.3 },
    );
    var statsSection = document.querySelector(".stats-bar");
    if (statsSection) observer.observe(statsSection);

    var notices = getNotices().slice(0, 3);
    var html = "";
    for (var i = 0; i < notices.length; i++)
      html += buildNoticeCard(notices[i], true);
    var homeNotices = el("homeNotices");
    if (homeNotices) homeNotices.innerHTML = html;
  }

  // --- LOGIN PAGE ---
  if (page === "login") {
    var loginError = el("loginError");
    if (loginError) loginError.style.display = "none";

    // Password Toggle
    var sPassToggle = el("sPassToggle");
    if (sPassToggle) {
      sPassToggle.addEventListener("click", function () {
        var passInput = el("sPass");
        var icon = this.querySelector("i");
        if (passInput.type === "password") {
          passInput.type = "text";
          icon.className = "fas fa-eye-slash";
        } else {
          passInput.type = "password";
          icon.className = "fas fa-eye";
        }
      });
    }

    // Form Submit
    var form = el("studentLoginForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var rollInput = el("rollNo"),
          passInput = el("sPass");
        if (!rollInput || !passInput) return;

        var roll = rollInput.value.trim().toUpperCase();
        var pass = passInput.value.trim();
        var students = getStudents(),
          student = null;

        for (var i = 0; i < students.length; i++) {
          if (students[i].rollNo === roll && students[i].password === pass) {
            student = students[i];
            break;
          }
        }

        if (student) {
          localStorage.setItem( "studentSession", JSON.stringify({ id: student.id }));
          showToast("Welcome, " + student.name.split(" ")[0] + "!");
          window.location.href = "dashboard.html";
        } else {
          if (loginError) {
            loginError.style.display = "block";
            setTimeout(function () {
              loginError.style.display = "none";
            }, 3000);
          }
        }
      });
    }
  }

  // --- DASHBOARD PAGE ---
  if (page === "dashboard") {
    if (!studentSession || !studentSession.id) {
      window.location.href = "login.html";
      return;
    }
    var allStudents = getStudents(),
      sd = null;
    for (var i = 0; i < allStudents.length; i++) {
      if (allStudents[i].id === studentSession.id) {
        sd = allStudents[i];
        break;
      }
    }
    if (!sd) {
      localStorage.removeItem("studentSession");
      window.location.href = "login.html";
      return;
    }

    // Profile Header
    var sdAvatar = el("sdAvatar"),
      sdAvatarImg = el("sdAvatarImg");
    if (sd.avatar) {
      sdAvatarImg.src = sd.avatar;
      sdAvatarImg.style.display = "block";
      sdAvatar.style.display = "none";
    } else {
      sdAvatarImg.style.display = "none";
      sdAvatar.style.display = "flex";
      sdAvatar.textContent = getInitials(sd.name);
    }

    // Avatar Upload
    var avatarUpload = el("avatarUpload");
    if (avatarUpload) {
      avatarUpload.addEventListener("change", function (e) {
        var file = e.target.files[0];
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) {
          showToast("Image size should be less than 2MB");
          return;
        }
        var reader = new FileReader();
        reader.onload = function (event) {
          var img = new Image();
          img.onload = function () {
            var canvas = document.createElement("canvas");
            var ctx = canvas.getContext("2d");
            var maxSize = 200;
            var size = Math.max(img.width, img.height);
            canvas.width =
              size > maxSize ? (img.width / size) * maxSize : img.width;
            canvas.height =
              size > maxSize ? (img.height / size) * maxSize : img.height;
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            var dataUrl = canvas.toDataURL("image/jpeg", 0.8);
            var students = getStudents();
            for (var i = 0; i < students.length; i++) {
              if (students[i].id === sd.id) {
                students[i].avatar = dataUrl;
                break;
              }
            }
            localStorage.setItem("students", JSON.stringify(students));
            sdAvatarImg.src = dataUrl;
            sdAvatarImg.style.display = "block";
            sdAvatar.style.display = "none";
            showToast("Profile picture updated!");
          };
          img.src = event.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    // Basic Info
    if (el("sdName")) el("sdName").textContent = sd.name;
    if (el("sdRoll")) el("sdRoll").textContent = sd.rollNo + " | " + sd.branch;

    // Cards
    if (el("sdCards")) {
      el("sdCards").innerHTML =
        '<div class="sd-card"><h4>CGPA</h4><h2>' +
        sd.cgpa +
        " / 10</h2></div>" +
        '<div class="sd-card"><h4>Attendance</h4><h2>' +
        sd.attendance +
        "%</h2></div>" +
        '<div class="sd-card"><h4>Semester</h4><h2>' +
        sd.semester +
        "</h2></div>" +
        '<div class="sd-card"><h4>Behaviour</h4><h2>' +
        sd.behaviour +
        "</h2></div>";
    }

    // Charts (Chart.js)
    if (typeof Chart !== "undefined") {
      var perfCanvas = el("sdPerfChart");
      if (perfCanvas) {
        var semLabels = [],
          semValues = [],
          mk = Object.keys(sd.marks);
        for (var k = 0; k < mk.length; k++) {
          semLabels.push(mk[k].toUpperCase());
          semValues.push(sd.marks[mk[k]]);
        }
        new Chart(perfCanvas, {
          type: "line",
          data: {
            labels: semLabels,
            datasets: [
              {
                label: "Marks",
                data: semValues,
                borderColor: "#6366F1",
                backgroundColor: "rgba(99,102,241,0.1)",
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: "#F97316",
                pointBorderColor: "#fff",
                pointBorderWidth: 2,
              },
            ],
          },
          options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
              y: { min: 50, max: 100 },
              x: { grid: { display: false } },
            },
          },
        });
      }

      var attCanvas = el("sdAttChart");
      if (attCanvas) {
        new Chart(attCanvas, {
          type: "doughnut",
          data: {
            labels: ["Present", "Absent"],
            datasets: [
              {
                data: [sd.attendance, 100 - sd.attendance],
                backgroundColor: [
                  sd.attendance >= 75 ? "#10B981" : "#EF4444",
                  "rgba(255,255,255,0.06)",
                ],
                borderWidth: 0,
              },
            ],
          },
          options: {
            responsive: true,
            cutout: "70%",
            plugins: { legend: { position: "bottom" } },
          },
        });
      }
    }

    // Marks Table
    var sdMarksBody = el("sdMarksBody");
    if (sdMarksBody) {
      var mHtml = "",
        mk = Object.keys(sd.marks);
      for (var m = 0; m < mk.length; m++) {
        var key = mk[m],
          val = sd.marks[key],
          g = getGrade(val);
        mHtml +=
          "<tr><td>" +
          key.toUpperCase() +
          '</td><td style="font-weight:600;">' +
          val +
          ' / 100</td><td><span class="grade-badge ' +
          g.cls +
          '">' +
          g.text +
          "</span></td></tr>";
      }
      sdMarksBody.innerHTML = mHtml;
    }

    // Profile Details
    var sdProfileDetails = el("sdProfileDetails");
    if (sdProfileDetails) {
      sdProfileDetails.innerHTML =
        '<div class="profile-item"><label>Full Name</label><span>' +
        sd.name +
        "</span></div>" +
        '<div class="profile-item"><label>Roll Number</label><span>' +
        sd.rollNo +
        "</span></div>" +
        '<div class="profile-item"><label>Branch</label><span>' +
        sd.branch +
        "</span></div>" +
        '<div class="profile-item"><label>Semester</label><span>' +
        sd.semester +
        "</span></div>" +
        '<div class="profile-item"><label>Email</label><span>' +
        sd.email +
        "</span></div>" +
        '<div class="profile-item"><label>Phone</label><span>' +
        sd.phone +
        "</span></div>" +
        '<div class="profile-item"><label>CGPA</label><span>' +
        sd.cgpa +
        "</span></div>" +
        '<div class="profile-item"><label>Attendance</label><span>' +
        sd.attendance +
        "%</span></div>" +
        '<div class="profile-item"><label>Behaviour</label><span>' +
        sd.behaviour +
        "</span></div>" +
        '<div class="profile-item profile-item-full"><label>Skills</label><span>' +
        sd.skills.join(", ") +
        "</span></div>";
    }

    // Tabs
    document.querySelectorAll(".sd-menu-item").forEach(function (item) {
      item.addEventListener("click", function () {
        document.querySelectorAll(".sd-tab").forEach(function (t) {
          t.classList.remove("active");
        });
        document.querySelectorAll(".sd-menu-item").forEach(function (mi) {
          mi.classList.remove("active");
        });
        var tabId = this.getAttribute("data-tab");
        var tabEl = el(tabId);
        if (tabEl) tabEl.classList.add("active");
        this.classList.add("active");
        if (window.innerWidth <= 767 && el("sdSidebar"))
          el("sdSidebar").classList.remove("open");
      });
    });

    // Mobile Sidebar Toggle
    var sdMobileToggle = el("sdMobileToggle");
    var sdSidebar = el("sdSidebar");
    if (sdMobileToggle && sdSidebar) {
      sdMobileToggle.addEventListener("click", function () {
        sdSidebar.classList.toggle("open");
      });
    }
  }

  // --- COURSES PAGE ---
  if (page === "courses") {
    var students = getStudents();
    var html = "";
    for (var i = 0; i < branchData.length; i++) {
      var b = branchData[i];
      var stuCount = 0;
      for (var j = 0; j < students.length; j++)
        if (students[j].branch === b.name) stuCount++;
      html +=
        '<div class="branch-card"><div class="branch-icon" style="background:' +
        b.color +
        ';"><i class="fas ' +
        b.icon +
        '"></i></div><h3>' +
        b.name +
        "</h3><p>" +
        b.full +
        '</p><p class="branch-seats"><i class="fas fa-users" style="margin-right:6px;"></i>' +
        b.seats +
        " Seats &middot; " +
        stuCount +
        " Enrolled</p></div>";
    }
    var branchGrid = el("branchGrid");
    if (branchGrid) branchGrid.innerHTML = html;
  }

  // --- FACULTY PAGE ---
  if (page === "faculty") {
    var teachers = getTeachers();
    var html = "";
    for (var i = 0; i < teachers.length; i++) {
      var t = teachers[i];
      html +=
        '<div class="faculty-card"><img class="faculty-avatar" src="' +
        (FACULTY_IMAGES[i] || "") +
        '" alt="' +
        t.name +
        '" loading="lazy"><div class="faculty-info"><h3>' +
        t.name +
        '</h3><p class="subject">' +
        t.subject +
        '</p><p class="dept">' +
        t.branch +
        " Department &middot; " +
        t.qualification +
        " &middot; " +
        t.experience +
        "</p></div></div>";
    }
    var facultyGrid = el("facultyGrid");
    if (facultyGrid) facultyGrid.innerHTML = html;
  }

  // --- NOTICES PAGE ---
  if (page === "notices") {
    var notices = getNotices();
    var html = "";
    for (var i = 0; i < notices.length; i++)
      html += buildNoticeCard(notices[i], false);
    if (notices.length === 0)
      html =
        '<p style="text-align:center;color:var(--gray);padding:40px;">No notices available.</p>';
    var allNotices = el("allNotices");
    if (allNotices) allNotices.innerHTML = html;
  }

  // --- CONTACT PAGE ---
  if (page === "contact") {
    var contactForm = el("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        showToast("Message sent successfully!");
        contactForm.reset();
      });
    }
  }
})();
