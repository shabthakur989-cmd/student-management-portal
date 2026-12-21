// ===== INITIAL SUBJECTS & TEACHERS DATA =====
const DEFAULT_SUBJECTS = [
  // Computer Science
  { id: "sub1", code: "CS501", name: "Design & Analysis of Algorithms", teacher: "Dr. Vikram Rao", dept: "Computer Science", sem: "Sem 5", credits: 4 },
  { id: "sub2", code: "CS502", name: "Operating Systems", teacher: "Prof. Sneha Kapoor", dept: "Computer Science", sem: "Sem 5", credits: 4 },
  { id: "sub3", code: "CS503", name: "Database Management Systems", teacher: "Dr. Arvind Menon", dept: "Computer Science", sem: "Sem 5", credits: 3 },
  { id: "sub4", code: "CS301", name: "Data Structures in C++", teacher: "Prof. Neha Kulkarni", dept: "Computer Science", sem: "Sem 3", credits: 4 },

  // Data Science & AI
  { id: "sub5", code: "AI301", name: "Machine Learning Foundations", teacher: "Dr. Priya Deshmukh", dept: "Data Science & AI", sem: "Sem 3", credits: 4 },
  { id: "sub6", code: "AI302", name: "Statistical Modeling & Python", teacher: "Prof. Siddharth Joshi", dept: "Data Science & AI", sem: "Sem 3", credits: 4 },
  { id: "sub7", code: "AI101", name: "Linear Algebra & Calculus", teacher: "Dr. Ritu Chatterjee", dept: "Data Science & AI", sem: "Sem 1", credits: 4 },
  { id: "sub8", code: "AI102", name: "Programming for AI", teacher: "Prof. Siddharth Joshi", dept: "Data Science & AI", sem: "Sem 1", credits: 3 },

  // Electronics
  { id: "sub9", code: "EC501", name: "VLSI Circuit Design", teacher: "Dr. Rajeshwar Iyer", dept: "Electronics", sem: "Sem 5", credits: 4 },
  { id: "sub10", code: "EC502", name: "Digital Signal Processing", teacher: "Prof. Kavita Nair", dept: "Electronics", sem: "Sem 5", credits: 4 },
  { id: "sub11", code: "EC503", name: "Embedded Microcontrollers", teacher: "Prof. Amitabh Sen", dept: "Electronics", sem: "Sem 5", credits: 3 },

  // Business Analytics
  { id: "sub12", code: "BA701", name: "Predictive Business Modeling", teacher: "Dr. Shalini Verma", dept: "Business Analytics", sem: "Sem 7", credits: 4 },
  { id: "sub13", code: "BA702", name: "Financial & Risk Analytics", teacher: "Prof. Manish Tiwari", dept: "Business Analytics", sem: "Sem 7", credits: 3 },

  // Mechanical
  { id: "sub14", code: "ME301", name: "Thermodynamics & Heat Transfer", teacher: "Dr. Suresh Bhat", dept: "Mechanical", sem: "Sem 3", credits: 4 },
  { id: "sub15", code: "ME302", name: "Fluid Mechanics & CAD", teacher: "Prof. Deepak Chawla", dept: "Mechanical", sem: "Sem 3", credits: 4 }
];

// ===== INITIAL DEMO STUDENTS DATA (WITH SEM, YEAR & FEES) =====
const DEFAULT_STUDENTS = [
  {
    id: "s1",
    name: "Aarav Sharma",
    roll: "CS2026-001",
    email: "aarav.sharma@edupulse.edu",
    phone: "+91 98765 41021",
    dept: "Computer Science",
    year: "3rd Year",
    semester: "Sem 5",
    gpa: 9.2,
    attendance: 94,
    semFee: 65000,
    yearFee: 130000,
    feePaid: 130000,
    todayStatus: "present"
  },
  {
    id: "s2",
    name: "Diya Patel",
    roll: "AI2026-014",
    email: "diya.patel@edupulse.edu",
    phone: "+91 98112 33098",
    dept: "Data Science & AI",
    year: "2nd Year",
    semester: "Sem 3",
    gpa: 8.8,
    attendance: 91,
    semFee: 70000,
    yearFee: 140000,
    feePaid: 70000,
    todayStatus: "present"
  },
  {
    id: "s3",
    name: "Rohan Verma",
    roll: "EC2026-029",
    email: "rohan.verma@edupulse.edu",
    phone: "+91 99201 77412",
    dept: "Electronics",
    year: "3rd Year",
    semester: "Sem 5",
    gpa: 6.1,
    attendance: 68,
    semFee: 60000,
    yearFee: 120000,
    feePaid: 30000,
    todayStatus: "absent"
  },
  {
    id: "s4",
    name: "Meera Nair",
    roll: "BA2026-007",
    email: "meera.nair@edupulse.edu",
    phone: "+91 97400 12889",
    dept: "Business Analytics",
    year: "4th Year",
    semester: "Sem 7",
    gpa: 9.5,
    attendance: 96,
    semFee: 58000,
    yearFee: 116000,
    feePaid: 116000,
    todayStatus: "present"
  },
  {
    id: "s5",
    name: "Kabir Malhotra",
    roll: "ME2026-042",
    email: "kabir.m@edupulse.edu",
    phone: "+91 98330 55210",
    dept: "Mechanical",
    year: "2nd Year",
    semester: "Sem 3",
    gpa: 7.4,
    attendance: 71,
    semFee: 55000,
    yearFee: 110000,
    feePaid: 0,
    todayStatus: null
  },
  {
    id: "s6",
    name: "Ananya Iyer",
    roll: "AI2026-019",
    email: "ananya.iyer@edupulse.edu",
    phone: "+91 98450 88721",
    dept: "Data Science & AI",
    year: "1st Year",
    semester: "Sem 1",
    gpa: 8.4,
    attendance: 86,
    semFee: 70000,
    yearFee: 140000,
    feePaid: 140000,
    todayStatus: "present"
  }
];

const STORAGE_KEY = "edupulse_students_v2";
const SUBJECTS_KEY = "edupulse_subjects_v1";
const THEME_KEY = "edupulse_theme_v1";

let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(DEFAULT_STUDENTS);
let subjects = JSON.parse(localStorage.getItem(SUBJECTS_KEY)) || structuredClone(DEFAULT_SUBJECTS);
let searchQuery = "";

// ===== HELPERS =====
function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function saveSubjects() {
  localStorage.setItem(SUBJECTS_KEY, JSON.stringify(subjects));
}

function formatINR(amount) {
  return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function getStudentStatus(s) {
  if (s.attendance < 75 || s.gpa < 6.5) return "At-Risk";
  if (s.gpa >= 9.0 && s.attendance >= 85) return "Honor Roll";
  return "Active";
}

function getFeeStatus(s) {
  const due = Math.max(0, (s.yearFee || 0) - (s.feePaid || 0));
  if (due === 0 && (s.yearFee || 0) > 0) return "Paid";
  if ((s.feePaid || 0) > 0 && due > 0) return "Partial";
  return "Due";
}

function getFeeBadge(feeStatus) {
  if (feeStatus === "Paid") return `<span class="status-badge status-honor">✓ Paid</span>`;
  if (feeStatus === "Partial") return `<span class="status-badge status-partial">◐ Partial</span>`;
  return `<span class="status-badge status-risk">! Due</span>`;
}

function getStatusBadge(status) {
  if (status === "Honor Roll") return `<span class="status-badge status-honor">★ Honor Roll</span>`;
  if (status === "At-Risk") return `<span class="status-badge status-risk">▲ At-Risk</span>`;
  return `<span class="status-badge status-active">● Active</span>`;
}

function getStudentSubjects(student) {
  const exact = subjects.filter(sub => sub.dept === student.dept && sub.sem === student.semester);
  if (exact.length) return exact;
  return subjects.filter(sub => sub.dept === student.dept);
}

function getAvatarColor(name) {
  const palette = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6"];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return palette[Math.abs(hash) % palette.length];
}

function getInitials(name) {
  return name.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
}

function animateNumber(el, target, suffix = "", decimals = 0, prefix = "") {
  const duration = 550;
  const startTime = performance.now();
  const numericText = el.textContent.replace(/[^0-9.-]/g, "");
  const startVal = parseFloat(numericText) || 0;

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = startVal + (target - startVal) * eased;
    const formatted = decimals === 0
      ? Math.round(current).toLocaleString("en-IN")
      : current.toFixed(decimals);
    el.textContent = prefix + formatted + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 250);
  }, 2800);
}

// ===== VIEW NAVIGATION =====
function switchView(viewName) {
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  document.querySelectorAll(".view").forEach(sec => {
    sec.classList.toggle("active", sec.id === `view-${viewName}`);
  });
  closeMobileSidebar();
  renderAll();
}

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

// ===== MOBILE SIDEBAR =====
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("open");
});

function closeMobileSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("open");
}
sidebarOverlay.addEventListener("click", closeMobileSidebar);

// ===== THEME TOGGLE =====
const savedTheme = localStorage.getItem(THEME_KEY) || "light";
document.documentElement.setAttribute("data-theme", savedTheme);

document.getElementById("themeToggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
});

// ===== RENDER ENGINE =====
function renderAll() {
  const total = students.length;
  const avgAtt = total ? students.reduce((sum, s) => sum + Number(s.attendance), 0) / total : 0;
  const avgGpa = total ? students.reduce((sum, s) => sum + Number(s.gpa), 0) / total : 0;
  const atRiskList = students.filter(s => getStudentStatus(s) === "At-Risk");

  const totalAnnualFees = students.reduce((sum, s) => sum + Number(s.yearFee || 0), 0);
  const totalPaidFees = students.reduce((sum, s) => sum + Number(s.feePaid || 0), 0);
  const feePct = totalAnnualFees ? Math.round((totalPaidFees / totalAnnualFees) * 100) : 0;
  const feeDueCount = students.filter(s => getFeeStatus(s) !== "Paid").length;

  // KPIs
  animateNumber(document.getElementById("kpiTotal"), total, "", 0);
  animateNumber(document.getElementById("kpiAttendance"), avgAtt, "%", 1);
  animateNumber(document.getElementById("kpiFeesCollected"), totalPaidFees, "", 0, "₹");
  document.getElementById("kpiFeesTrend").textContent = `${feePct}% of ${formatINR(totalAnnualFees)} annual target`;
  animateNumber(document.getElementById("kpiAtRisk"), atRiskList.length, "", 0);
  document.getElementById("kpiGpaSub").textContent = `Avg CGPA: ${avgGpa.toFixed(2)} / 10.0`;

  document.getElementById("navRiskCount").textContent = atRiskList.length;
  document.getElementById("navFeeDueCount").textContent = feeDueCount;

  renderDeptChart();
  renderDashboardAlerts(atRiskList);
  renderDashboardSnapshot();
  renderDirectoryTable();
  renderSubjectsView();
  renderFeesView(totalAnnualFees, totalPaidFees);
  renderAttendanceCards();
  renderRiskInsights(atRiskList);
}

function renderDeptChart() {
  const container = document.getElementById("deptChartContainer");
  const depts = [...new Set(students.map(s => s.dept))];

  if (!depts.length) {
    container.innerHTML = `<p class="card-sub">No department data available.</p>`;
    return;
  }

  container.innerHTML = depts.map(dept => {
    const group = students.filter(s => s.dept === dept);
    const avgGpa = (group.reduce((a, b) => a + b.gpa, 0) / group.length).toFixed(1);
    const avgAtt = Math.round(group.reduce((a, b) => a + b.attendance, 0) / group.length);
    return `
      <div class="dept-bar-item">
        <div class="dept-meta">
          <span>${dept} (${group.length})</span>
          <span>CGPA ${avgGpa} • ${avgAtt}% Att.</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" data-width="${avgAtt}%"></div>
        </div>
      </div>
    `;
  }).join("");

  requestAnimationFrame(() => {
    container.querySelectorAll(".progress-fill").forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
  });
}

function renderDashboardAlerts(atRiskList) {
  const container = document.getElementById("dashboardAlertsList");
  if (!atRiskList.length) {
    container.innerHTML = `<div class="alert-pill" style="border-color: var(--emerald)">
      <span>All students meet attendance &amp; GPA thresholds!</span>
    </div>`;
    return;
  }

  container.innerHTML = atRiskList.slice(0, 3).map(s => `
    <div class="alert-pill" onclick="openProfile('${s.id}')">
      <div>
        <strong>${s.name}</strong>
        <div style="font-size:0.76rem;color:var(--text-muted)">
          ${s.attendance < 75 ? `Low Attendance (${s.attendance}%)` : `Low CGPA (${s.gpa})`} • ${s.semester}
        </div>
      </div>
      <span style="color:var(--rose);font-weight:700">Inspect →</span>
    </div>
  `).join("");
}

function getFilteredStudents() {
  const deptFilter = document.getElementById("filterDept").value;
  const statusFilter = document.getElementById("filterStatus").value;
  const sortBy = document.getElementById("sortBy").value;

  let list = students.filter(s => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      s.name.toLowerCase().includes(q) ||
      s.roll.toLowerCase().includes(q) ||
      s.dept.toLowerCase().includes(q) ||
      (s.semester || "").toLowerCase().includes(q);
    const matchesDept = deptFilter === "all" || s.dept === deptFilter;
    const matchesStatus = statusFilter === "all" || getStudentStatus(s) === statusFilter;
    return matchesSearch && matchesDept && matchesStatus;
  });

  if (sortBy === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === "gpa-desc") list.sort((a, b) => b.gpa - a.gpa);
  if (sortBy === "att-asc") list.sort((a, b) => a.attendance - b.attendance);

  return list;
}

function renderDashboardSnapshot() {
  const tbody = document.getElementById("dashboardTableBody");
  const filtered = students.filter(s => {
    const q = searchQuery.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q) || s.dept.toLowerCase().includes(q);
  }).slice(0, 5);

  tbody.innerHTML = filtered.map(s => `
    <tr onclick="openProfile('${s.id}')">
      <td>
        <div class="student-cell">
          <div class="avatar" style="background:${getAvatarColor(s.name)}">${getInitials(s.name)}</div>
          <div>
            <span class="student-name">${s.name}</span>
            <span class="student-email">${s.roll}</span>
          </div>
        </div>
      </td>
      <td>${s.dept}<br><span class="student-email">${s.year} • ${s.semester}</span></td>
      <td><strong>${s.attendance}%</strong></td>
      <td><strong>${s.gpa.toFixed(1)}</strong></td>
      <td>${getFeeBadge(getFeeStatus(s))}</td>
      <td>${getStatusBadge(getStudentStatus(s))}</td>
    </tr>
  `).join("");
}

function renderDirectoryTable() {
  const tbody = document.getElementById("studentsTableBody");
  const list = getFilteredStudents();
  document.getElementById("directoryCount").textContent = `${list.length} student${list.length !== 1 ? "s" : ""}`;

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--text-muted)">No matching students found.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(s => `
    <tr onclick="openProfile('${s.id}')">
      <td>
        <div class="student-cell">
          <div class="avatar" style="background:${getAvatarColor(s.name)}">${getInitials(s.name)}</div>
          <div>
            <span class="student-name">${s.name}</span>
            <span class="student-email">${s.email}</span>
          </div>
        </div>
      </td>
      <td><code>${s.roll}</code></td>
      <td>${s.dept}<br><span class="student-email">${s.year} • ${s.semester}</span></td>
      <td><strong>${s.attendance}%</strong></td>
      <td><strong>${s.gpa.toFixed(1)}</strong></td>
      <td>${getFeeBadge(getFeeStatus(s))}</td>
      <td>${getStatusBadge(getStudentStatus(s))}</td>
      <td class="text-right" onclick="event.stopPropagation()">
        <div class="action-btns">
          <button class="mini-btn" onclick="openEditModal('${s.id}')">Edit</button>
          <button class="mini-btn danger" onclick="deleteStudent('${s.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join("");
}

// ===== SUBJECTS & FACULTY VIEW =====
function renderSubjectsView() {
  const dept = document.getElementById("subjectDeptFilter").value;
  const sem = document.getElementById("subjectSemFilter").value;
  const q = searchQuery.toLowerCase();

  const filtered = subjects.filter(sub => {
    const matchDept = dept === "all" || sub.dept === dept;
    const matchSem = sem === "all" || sub.sem === sem;
    const matchSearch =
      sub.name.toLowerCase().includes(q) ||
      sub.teacher.toLowerCase().includes(q) ||
      sub.code.toLowerCase().includes(q) ||
      sub.dept.toLowerCase().includes(q);
    return matchDept && matchSem && matchSearch;
  });

  document.getElementById("subjectsCount").textContent = `${filtered.length} subject${filtered.length !== 1 ? "s" : ""}`;
  const grid = document.getElementById("subjectsGrid");

  if (!filtered.length) {
    grid.innerHTML = `<div class="card"><p class="card-sub">No subjects found matching the selected filters.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map((sub, i) => `
    <div class="subject-card" style="animation-delay:${Math.min(i * 0.04, 0.3)}s">
      <div class="subject-top">
        <span class="subject-code">${sub.code}</span>
        <span class="subject-credits">${sub.credits} Credits • ${sub.sem}</span>
      </div>
      <div class="subject-title">${sub.name}</div>
      <div class="teacher-chip">
        <div class="teacher-avatar">${getInitials(sub.teacher.replace(/^(Dr\.|Prof\.)\s*/i, ""))}</div>
        <div>
          <div style="font-weight:700">${sub.teacher}</div>
          <div style="font-size:0.74rem;color:var(--text-muted)">Assigned Faculty</div>
        </div>
      </div>
      <div class="subject-meta-footer">
        <span>${sub.dept}</span>
        <button class="mini-btn danger" onclick="deleteSubject('${sub.id}')">Remove</button>
      </div>
    </div>
  `).join("");
}

// ===== FEES & BILLING VIEW =====
function renderFeesView(totalAnnualFees, totalPaidFees) {
  const totalPending = Math.max(0, totalAnnualFees - totalPaidFees);
  const collectionPct = totalAnnualFees ? Math.round((totalPaidFees / totalAnnualFees) * 100) : 0;

  document.getElementById("feeSummaryGrid").innerHTML = `
    <div class="fee-stat-card">
      <span class="kpi-label">Total Annual Fee Target</span>
      <div class="kpi-value">${formatINR(totalAnnualFees)}</div>
      <span class="kpi-trend">Combined for ${students.length} students</span>
    </div>
    <div class="fee-stat-card">
      <span class="kpi-label">Total Fees Collected</span>
      <div class="kpi-value" style="color:var(--emerald)">${formatINR(totalPaidFees)}</div>
      <div class="progress-track" style="margin-top:8px;">
        <div class="progress-fill emerald" style="width:${collectionPct}%"></div>
      </div>
    </div>
    <div class="fee-stat-card">
      <span class="kpi-label">Pending Balance Due</span>
      <div class="kpi-value" style="color:var(--rose)">${formatINR(totalPending)}</div>
      <span class="kpi-trend negative">${students.filter(s => getFeeStatus(s) !== "Paid").length} students have dues</span>
    </div>
  `;

  const feeFilter = document.getElementById("feeStatusFilter").value;
  const q = searchQuery.toLowerCase();

  const list = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q);
    const matchFee = feeFilter === "all" || getFeeStatus(s) === feeFilter;
    return matchSearch && matchFee;
  });

  const tbody = document.getElementById("feesTableBody");
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:30px;color:var(--text-muted)">No fee records match this filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(s => {
    const balance = Math.max(0, (s.yearFee || 0) - (s.feePaid || 0));
    const feeStatus = getFeeStatus(s);
    return `
      <tr onclick="openProfile('${s.id}')">
        <td>
          <div class="student-cell">
            <div class="avatar" style="background:${getAvatarColor(s.name)}">${getInitials(s.name)}</div>
            <div>
              <span class="student-name">${s.name}</span>
              <span class="student-email">${s.roll} • ${s.dept}</span>
            </div>
          </div>
        </td>
        <td><strong>${s.year}</strong><br><span class="student-email">${s.semester}</span></td>
        <td>${formatINR(s.semFee)}</td>
        <td><strong>${formatINR(s.yearFee)}</strong></td>
        <td style="color:var(--emerald);font-weight:700">${formatINR(s.feePaid)}</td>
        <td style="color:${balance > 0 ? 'var(--rose)' : 'var(--text-muted)'};font-weight:700">${formatINR(balance)}</td>
        <td>${getFeeBadge(feeStatus)}</td>
        <td class="text-right" onclick="event.stopPropagation()">
          ${balance > 0
            ? `<button class="mini-btn pay" onclick="recordFeePayment('${s.id}')">+ Pay Sem/Full</button>`
            : `<span style="font-size:0.78rem;color:var(--emerald);font-weight:700">Cleared</span>`}
        </td>
      </tr>
    `;
  }).join("");
}

function recordFeePayment(id) {
  const s = students.find(item => item.id === id);
  if (!s) return;
  const balance = Math.max(0, s.yearFee - s.feePaid);
  if (balance === 0) return;

  const input = prompt(
    `${s.name} (${s.year} - ${s.semester})\nAnnual Fee: ${formatINR(s.yearFee)}\nPaid: ${formatINR(s.feePaid)}\nPending Balance: ${formatINR(balance)}\n\nEnter payment amount to record (₹):`,
    Math.min(balance, s.semFee)
  );
  if (input === null) return;
  const amount = parseInt(input, 10);
  if (isNaN(amount) || amount <= 0) {
    showToast("Please enter a valid payment amount.");
    return;
  }

  s.feePaid = Math.min(s.yearFee, (s.feePaid || 0) + amount);
  saveStudents();
  renderAll();
  showToast(`Recorded ${formatINR(amount)} fee payment for ${s.name}`);
}

function renderAttendanceCards() {
  const grid = document.getElementById("attendanceGrid");
  const list = students.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.roll.toLowerCase().includes(searchQuery.toLowerCase())
  );

  grid.innerHTML = list.map(s => `
    <div class="att-card">
      <div class="student-cell">
        <div class="avatar" style="background:${getAvatarColor(s.name)}">${getInitials(s.name)}</div>
        <div>
          <span class="student-name">${s.name}</span>
          <span class="student-email">${s.roll} • ${s.semester} • <strong>${s.attendance}%</strong></span>
        </div>
      </div>
      <div class="att-actions">
        <button class="att-btn present ${s.todayStatus === 'present' ? 'marked' : ''}" onclick="markAttendance('${s.id}', 'present')">✓ Present</button>
        <button class="att-btn absent ${s.todayStatus === 'absent' ? 'marked' : ''}" onclick="markAttendance('${s.id}', 'absent')">✕ Absent</button>
      </div>
    </div>
  `).join("");
}

function renderRiskInsights(atRiskList) {
  const grid = document.getElementById("insightsGrid");
  if (!atRiskList.length) {
    grid.innerHTML = `<div class="card"><h3>Zero At-Risk Students</h3><p class="card-sub">Every student is maintaining healthy academic standing.</p></div>`;
    return;
  }

  grid.innerHTML = atRiskList.map(s => {
    const reasons = [];
    if (s.attendance < 75) reasons.push(`Attendance dropped to ${s.attendance}% (below 75% policy)`);
    if (s.gpa < 6.5) reasons.push(`CGPA at ${s.gpa.toFixed(1)} (needs academic tutoring)`);

    return `
      <div class="card" style="border-top: 4px solid var(--rose); margin-bottom:0;">
        <div class="student-cell" style="margin-bottom:12px;">
          <div class="avatar" style="background:${getAvatarColor(s.name)}">${getInitials(s.name)}</div>
          <div>
            <span class="student-name">${s.name}</span>
            <span class="student-email">${s.dept} • ${s.semester}</span>
          </div>
        </div>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:14px;">
          <strong>AI Diagnosis:</strong> ${reasons.join(" &amp; ")}.
        </p>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-primary" style="flex:1;justify-content:center;padding:8px;" onclick="notifyMentor('${s.name}')">Notify Mentor</button>
          <button class="btn btn-secondary" style="padding:8px 12px;" onclick="openProfile('${s.id}')">Profile</button>
        </div>
      </div>
    `;
  }).join("");
}

// ===== INTERACTIONS & CRUD =====
function markAttendance(id, status) {
  const student = students.find(s => s.id === id);
  if (!student) return;

  if (student.todayStatus !== status) {
    student.todayStatus = status;
    student.attendance = status === "present"
      ? Math.min(100, student.attendance + 1)
      : Math.max(0, student.attendance - 2);
    saveStudents();
    renderAll();
    showToast(`${student.name} marked ${status.toUpperCase()} (${student.attendance}%)`);
  }
}

document.getElementById("markAllPresentBtn").addEventListener("click", () => {
  students.forEach(s => {
    if (s.todayStatus !== "present") {
      s.todayStatus = "present";
      s.attendance = Math.min(100, s.attendance + 1);
    }
  });
  saveStudents();
  renderAll();
  showToast("All students marked Present for today!");
});

function notifyMentor(name) {
  showToast(`Automated counseling alert sent for ${name}`);
}

// Student Modal Logic
const modal = document.getElementById("studentModal");
const form = document.getElementById("studentForm");

document.getElementById("openAddModalBtn").addEventListener("click", () => {
  document.getElementById("modalTitle").textContent = "Enroll New Student";
  form.reset();
  document.getElementById("studentId").value = "";
  document.getElementById("fSemFee").value = 65000;
  document.getElementById("fYearFee").value = 130000;
  document.getElementById("fFeePaid").value = 65000;
  modal.classList.add("open");
});

document.getElementById("fSemFee").addEventListener("input", e => {
  if (!document.getElementById("studentId").value) {
    document.getElementById("fYearFee").value = (parseInt(e.target.value, 10) || 0) * 2;
  }
});

function openEditModal(id) {
  const s = students.find(item => item.id === id);
  if (!s) return;
  document.getElementById("modalTitle").textContent = "Edit Student Record";
  document.getElementById("studentId").value = s.id;
  document.getElementById("fName").value = s.name;
  document.getElementById("fRoll").value = s.roll;
  document.getElementById("fEmail").value = s.email;
  document.getElementById("fPhone").value = s.phone || "";
  document.getElementById("fDept").value = s.dept;
  document.getElementById("fYear").value = s.year;
  document.getElementById("fSemester").value = s.semester || "Sem 1";
  document.getElementById("fGpa").value = s.gpa;
  document.getElementById("fAttendance").value = s.attendance;
  document.getElementById("fSemFee").value = s.semFee ?? 65000;
  document.getElementById("fYearFee").value = s.yearFee ?? 130000;
  document.getElementById("fFeePaid").value = s.feePaid ?? 0;
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

form.addEventListener("submit", e => {
  e.preventDefault();
  const id = document.getElementById("studentId").value;
  const payload = {
    id: id || "s" + Date.now(),
    name: document.getElementById("fName").value.trim(),
    roll: document.getElementById("fRoll").value.trim(),
    email: document.getElementById("fEmail").value.trim(),
    phone: document.getElementById("fPhone").value.trim() || "Not provided",
    dept: document.getElementById("fDept").value,
    year: document.getElementById("fYear").value,
    semester: document.getElementById("fSemester").value,
    gpa: parseFloat(document.getElementById("fGpa").value),
    attendance: parseInt(document.getElementById("fAttendance").value, 10),
    semFee: parseInt(document.getElementById("fSemFee").value, 10) || 0,
    yearFee: parseInt(document.getElementById("fYearFee").value, 10) || 0,
    feePaid: parseInt(document.getElementById("fFeePaid").value, 10) || 0,
    todayStatus: null
  };

  if (id) {
    const idx = students.findIndex(s => s.id === id);
    if (idx > -1) {
      payload.todayStatus = students[idx].todayStatus;
      students[idx] = payload;
      showToast(`Updated ${payload.name}'s profile`);
    }
  } else {
    students.unshift(payload);
    showToast(`Enrolled ${payload.name} successfully!`);
  }

  saveStudents();
  closeModal();
  renderAll();
});

function deleteStudent(id) {
  const s = students.find(item => item.id === id);
  if (!s) return;
  if (confirm(`Remove ${s.name} (${s.roll}) from the portal?`)) {
    students = students.filter(item => item.id !== id);
    saveStudents();
    renderAll();
    showToast(`Removed ${s.name}`);
  }
}

// Subject & Teacher Modal Logic
const subjectModal = document.getElementById("subjectModal");
const subjectForm = document.getElementById("subjectForm");

document.getElementById("openSubjectModalBtn").addEventListener("click", () => {
  subjectForm.reset();
  subjectModal.classList.add("open");
});

function closeSubjectModal() {
  subjectModal.classList.remove("open");
}
document.getElementById("closeSubjectModalBtn").addEventListener("click", closeSubjectModal);
document.getElementById("cancelSubjectModalBtn").addEventListener("click", closeSubjectModal);
subjectModal.addEventListener("click", e => { if (e.target === subjectModal) closeSubjectModal(); });

subjectForm.addEventListener("submit", e => {
  e.preventDefault();
  const newSub = {
    id: "sub" + Date.now(),
    code: document.getElementById("subCode").value.trim().toUpperCase(),
    credits: parseInt(document.getElementById("subCredits").value, 10) || 4,
    name: document.getElementById("subName").value.trim(),
    teacher: document.getElementById("subTeacher").value.trim(),
    dept: document.getElementById("subDept").value,
    sem: document.getElementById("subSem").value
  };
  subjects.unshift(newSub);
  saveSubjects();
  closeSubjectModal();
  renderAll();
  showToast(`Added ${newSub.name} (${newSub.teacher})`);
});

function deleteSubject(id) {
  const sub = subjects.find(item => item.id === id);
  if (!sub) return;
  if (confirm(`Remove ${sub.code} - ${sub.name}?`)) {
    subjects = subjects.filter(item => item.id !== id);
    saveSubjects();
    renderAll();
    showToast(`Removed ${sub.name}`);
  }
}

// 360° Profile Drawer (Includes Subjects + Teachers + Sem/Year Fees)
const drawerBackdrop = document.getElementById("profileDrawerBackdrop");

function openProfile(id) {
  const s = students.find(item => item.id === id);
  if (!s) return;

  const status = getStudentStatus(s);
  const feeStatus = getFeeStatus(s);
  const balance = Math.max(0, (s.yearFee || 0) - (s.feePaid || 0));
  const feePct = s.yearFee ? Math.min(100, Math.round((s.feePaid / s.yearFee) * 100)) : 100;
  const studentSubjects = getStudentSubjects(s);

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (s.attendance / 100) * circumference;
  const ringColor = s.attendance >= 75 ? "var(--emerald)" : "var(--rose)";

  const subjectsHtml = studentSubjects.length
    ? studentSubjects.map(sub => `
        <div class="drawer-subject-item">
          <div>
            <strong>${sub.name}</strong>
            <div class="student-email">${sub.code} • ${sub.credits} Credits</div>
          </div>
          <div style="text-align:right">
            <span style="font-weight:700;color:var(--primary)">${sub.teacher}</span>
          </div>
        </div>
      `).join("")
    : `<p class="card-sub">No subjects mapped yet for ${s.dept} (${s.semester}).</p>`;

  document.getElementById("drawerContent").innerHTML = `
    <div class="student-cell" style="margin-bottom:14px;">
      <div class="avatar" style="width:54px;height:54px;font-size:1.1rem;background:${getAvatarColor(s.name)}">${getInitials(s.name)}</div>
      <div>
        <h2 style="font-size:1.25rem;">${s.name}</h2>
        <span class="student-email">${s.roll} • ${s.dept} (${s.year} / ${s.semester})</span>
      </div>
    </div>

    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      ${getStatusBadge(status)}
      ${getFeeBadge(feeStatus)}
    </div>

    <div class="ring-wrap">
      <svg class="ring-svg" width="84" height="84" viewBox="0 0 84 84">
        <circle cx="42" cy="42" r="${radius}" fill="none" stroke="var(--border-color)" stroke-width="8"/>
        <circle class="ring-progress" cx="42" cy="42" r="${radius}" fill="none" stroke="${ringColor}" stroke-width="8"
          stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}"
          transform="rotate(-90 42 42)"/>
        <text x="42" y="47" text-anchor="middle" fill="var(--text-main)" font-weight="800" font-size="14">${s.attendance}%</text>
      </svg>
      <div>
        <div style="font-weight:700;">Attendance &amp; CGPA (${s.gpa.toFixed(2)})</div>
        <p style="font-size:0.82rem;color:var(--text-muted);">
          ${s.attendance >= 75 ? "Meets minimum 75% university requirement." : "Critical: Below 75% eligibility threshold."}
        </p>
      </div>
    </div>

    <div class="drawer-section-title">Semester &amp; Annual Fee Breakdown</div>
    <div class="card" style="padding:14px;margin-bottom:14px;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:0.86rem;margin-bottom:10px;">
        <div><span class="student-email">Semester Fee (${s.semester})</span><br><strong>${formatINR(s.semFee)}</strong></div>
        <div><span class="student-email">Annual Fee (${s.year})</span><br><strong>${formatINR(s.yearFee)}</strong></div>
        <div><span class="student-email">Paid Amount</span><br><strong style="color:var(--emerald)">${formatINR(s.feePaid)}</strong></div>
        <div><span class="student-email">Balance Due</span><br><strong style="color:${balance > 0 ? 'var(--rose)' : 'var(--emerald)'}">${formatINR(balance)}</strong></div>
      </div>
      <div class="progress-track">
        <div class="progress-fill emerald" style="width:${feePct}%"></div>
      </div>
    </div>

    <div class="drawer-section-title">Enrolled Subjects &amp; Teachers</div>
    <div style="margin-bottom:16px;">
      ${subjectsHtml}
    </div>

    <div class="card" style="padding:14px;margin-bottom:16px;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:0.85rem;">
        <div><span class="student-email">Contact</span><br><strong>${s.phone || "N/A"}</strong></div>
        <div><span class="student-email">Campus Email</span><br><strong>${s.email}</strong></div>
      </div>
    </div>

    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <button class="btn btn-primary" style="flex:1;justify-content:center;" onclick="closeDrawer(); openEditModal('${s.id}')">Edit Record</button>
      ${balance > 0 ? `<button class="btn btn-secondary" onclick="closeDrawer(); recordFeePayment('${s.id}')">Pay Fee</button>` : ""}
      <button class="btn btn-secondary" onclick="notifyMentor('${s.name}')">Notify</button>
    </div>
  `;

  drawerBackdrop.classList.add("open");

  requestAnimationFrame(() => {
    const circle = drawerBackdrop.querySelector(".ring-progress");
    if (circle) circle.style.strokeDashoffset = offset;
  });
}

function closeDrawer() {
  drawerBackdrop.classList.remove("open");
}
document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", e => { if (e.target === drawerBackdrop) closeDrawer(); });

// Search & Filter Listeners
document.getElementById("globalSearch").addEventListener("input", e => {
  searchQuery = e.target.value;
  renderAll();
});

["filterDept", "filterStatus", "sortBy"].forEach(id => {
  document.getElementById(id).addEventListener("change", renderDirectoryTable);
});

["subjectDeptFilter", "subjectSemFilter"].forEach(id => {
  document.getElementById(id).addEventListener("change", renderSubjectsView);
});

document.getElementById("feeStatusFilter").addEventListener("change", () => {
  const totalAnnualFees = students.reduce((sum, s) => sum + Number(s.yearFee || 0), 0);
  const totalPaidFees = students.reduce((sum, s) => sum + Number(s.feePaid || 0), 0);
  renderFeesView(totalAnnualFees, totalPaidFees);
});

// CSV Export (Now includes Semester, Fees & Subjects/Teachers)
document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const rows = [[
    "Name", "Roll No", "Email", "Department", "Year", "Semester",
    "CGPA", "Attendance %", "Semester Fee", "Annual Fee", "Fee Paid", "Fee Status",
    "Subjects & Teachers", "Academic Status"
  ]];

  getFilteredStudents().forEach(s => {
    const subStr = getStudentSubjects(s).map(sub => `${sub.name} (${sub.teacher})`).join(" | ");
    rows.push([
      s.name, s.roll, s.email, s.dept, s.year, s.semester,
      s.gpa, s.attendance, s.semFee, s.yearFee, s.feePaid, getFeeStatus(s),
      subStr || "None mapped", getStudentStatus(s)
    ]);
  });

  const csvContent = rows.map(r => r.map(v => `"${v}"`).join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `EduPulse_Full_Report_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  showToast("Exported complete student, subject & fee roster to CSV");
});

// Reset Demo Data
document.getElementById("resetDataBtn").addEventListener("click", () => {
  if (confirm("Restore default demo students, subjects, teachers, and fees?")) {
    students = structuredClone(DEFAULT_STUDENTS);
    subjects = structuredClone(DEFAULT_SUBJECTS);
    saveStudents();
    saveSubjects();
    renderAll();
    showToast("All demo data restored");
  }
});

// Set Current Date & Initial Render
document.getElementById("currentDateChip").textContent = new Date().toLocaleDateString("en-US", {
  weekday: "short", month: "short", day: "numeric", year: "numeric"
});
renderAll();