// ResumeIQ Lab V2 — redesigned AI Resume Analyzer.
// Dark violet/lime design, no cartoon character, animated score ring,
// JD keyword match, roadmap, bullet improver, cover letter, interview
// questions, history chart, report download, and footer social media.

const HISTORY_KEY = "resumeiq-lab-v2-history";
const THEME_KEY = "resumeiq-lab-v2-theme";
const $ = id => document.getElementById(id);

const SKILLS = [
  "Java","Python","C","C++","JavaScript","TypeScript","HTML","CSS","React","Angular","Vue",
  "Node.js","Express","Spring Boot","Flask","Django","REST API","MySQL","MongoDB","PostgreSQL",
  "Git","GitHub","Docker","Kubernetes","AWS","Azure","Linux","DSA","OOPs","DBMS","Operating System",
  "Computer Networks","Machine Learning","Deep Learning","TensorFlow","PyTorch","Scikit-learn",
  "Pandas","NumPy","OpenCV","YOLOv8","NLP","Data Analysis","Excel","Power BI","Tableau","SQL",
  "Cybersecurity","Networking","CI/CD","Jenkins","Firebase","Tailwind CSS","Bootstrap","Postman",
  "VS Code","Agile","Testing","Selenium","Figma","Communication","Problem Solving"
];

const ROLES = {
  fullstack: { name:"Full Stack Developer", skills:["Java","JavaScript","HTML","CSS","React","Spring Boot","Node.js","REST API","MySQL","MongoDB","Git","GitHub"] },
  java: { name:"Java Developer", skills:["Java","Spring Boot","DSA","OOPs","DBMS","MySQL","REST API","Git","GitHub","Postman"] },
  frontend: { name:"Frontend Developer", skills:["HTML","CSS","JavaScript","TypeScript","React","Tailwind CSS","Git","GitHub","Figma","REST API"] },
  python: { name:"Python Developer", skills:["Python","Flask","Django","REST API","MySQL","MongoDB","Git","GitHub","DSA","OOPs"] },
  aiml: { name:"AI / Machine Learning", skills:["Python","Machine Learning","Deep Learning","TensorFlow","PyTorch","Scikit-learn","Pandas","NumPy","OpenCV","SQL"] },
  data: { name:"Data Analyst", skills:["Python","SQL","Excel","Pandas","NumPy","Power BI","Tableau","Data Analysis","MySQL","Communication"] },
  devops: { name:"DevOps Engineer", skills:["Linux","Docker","Kubernetes","AWS","CI/CD","Jenkins","Git","GitHub","Python","Networking"] },
  cyber: { name:"Cybersecurity", skills:["Cybersecurity","Networking","Linux","Python","Operating System","Computer Networks","SQL","Communication","Problem Solving","Git"] }
};

const SECTIONS = [
  ["Summary", ["summary","objective","profile","about me"]],
  ["Education", ["education","b.e","bachelor","college","university"]],
  ["Skills", ["skills","technical skills","technologies"]],
  ["Projects", ["projects","project"]],
  ["Experience / Internship", ["experience","internship","intern","work history"]],
  ["Certifications", ["certification","certifications","certificate","nptel"]]
];

const ACTION_VERBS = ["built","developed","created","designed","implemented","improved","optimized","automated","led","managed","delivered","launched","reduced","increased","analyzed","integrated","deployed","engineered","collaborated","achieved"];
const WEAK_WORDS = ["responsible for","worked on","helped","did","made","good","hardworking","team player","various","etc"];
const STOP_WORDS = new Set("the and for with from this that have has are was were will would can could should into using used use work working project projects experience skills resume student developer development application applications system systems".split(" "));

let latestResult = null;
let history = loadHistory();

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function normalize(text) { return " " + text.toLowerCase().replace(/[^a-z0-9+#.]+/g, " ") + " "; }
function hasSkill(text, skill) {
  const cleanText = normalize(text);
  const cleanSkill = normalize(skill).trim();
  return cleanText.includes(" " + cleanSkill + " ") ||
    cleanText.includes(" " + cleanSkill + ".") ||
    text.toLowerCase().includes(skill.toLowerCase());
}
function wordsOf(text) { return text.trim().split(/\s+/).filter(Boolean); }
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3600);
}

// ---------- Theme ----------
function setTheme(light) {
  document.body.classList.toggle("light", light);
  $("themeToggle").textContent = light ? "🌙 Dark" : "☀️ Light";
  try { localStorage.setItem(THEME_KEY, light ? "light" : "dark"); } catch (e) {}
}
setTheme(localStorage.getItem(THEME_KEY) === "light");
$("themeToggle").addEventListener("click", () =>
  setTheme(!document.body.classList.contains("light")));

// ---------- Sample resume ----------
const SAMPLE_RESUME = `SACHIN YADAV
Lucknow, Uttar Pradesh | +91 6387605916 | seemasachin979@gmail.com
GitHub: github.com/Sachin-yadav979 | LinkedIn: linkedin.com/in/sachin-yadav-322698309
Portfolio: sachin-yadav979.github.io/PORTFOLIO

SUMMARY
Motivated Computer Science Engineering student with hands-on experience in Java, Python, Spring Boot, React, Flask, MySQL, MongoDB, and AI tools. Built 11 student web projects and completed industrial training in EDP, CNC programming, and production planning.

EDUCATION
Gnanamani College of Technology, Namakkal, Tamil Nadu
B.E. Computer Science and Engineering, 2023-2027, CGPA 8.7
City Convent School, Lucknow
Class XII 81%, Class X 78%

SKILLS
Java, Python, C, JavaScript, HTML, CSS, React, Spring Boot, Flask, REST API, MySQL, MongoDB, Git, GitHub, Postman, VS Code, DSA, OOPs, DBMS, Computer Vision, YOLOv8, OpenCV, Machine Learning

PROJECTS
Smart Xerox and Print Management System
- Built a print order system with token generation, automatic price calculation, live order tracking, coupon discount, analytics, and kanban operator board.
- Implemented responsive HTML, CSS, and JavaScript interface with localStorage and CSV export.
AI Resume Analyzer
- Developed a resume scoring tool with skill matching, missing-skill detection, section checklist, and improvement suggestions.
- Integrated PDF.js to extract resume text directly in the browser.
Spam SMS Detector
- Implemented Multinomial Naive Bayes machine learning model in JavaScript with 60 training messages.
- Achieved clear spam and safe classification with probability and suspicious-word explanation.
Plant Disease Detection using AI
- Created canvas-based leaf image analysis to detect disease type, confidence, severity, and treatment steps.

INTERNSHIP
Trainee Intern, Banaras Locomotive Works, Varanasi, Jul 2026 - Aug 2026
- Learned Electronic Data Processing, CNC programming, computerized production planning, machine scheduling, and quality assurance.

CERTIFICATIONS
- NPTEL Cloud Computing, 78%
- NPTEL Understanding Incubation and Entrepreneurship, 87%
- AI Agents Intensive by Google and Kaggle
- IIRS ISRO AI/ML for Hydro-Informatics

ACHIEVEMENTS
- Built and deployed portfolio website on GitHub Pages.
- Created animated Hindi comedy videos for YouTube and Instagram.
- Improved project presentation skills by preparing README and viva questions for every project.`;

function loadSample() {
  $("resumeText").value = SAMPLE_RESUME;
  $("jobDescription").value =
    "We are hiring a Full Stack Developer Intern with Java, Spring Boot, React, JavaScript, HTML, CSS, REST API, MySQL, Git, GitHub, DSA, OOPs, DBMS, problem solving, and communication skills. Experience with MongoDB, Docker, AWS, and testing will be an advantage.";
  updateWordCounter();
  showToast("Sample resume and job description loaded. Click Analyze.");
  document.getElementById("analyzer").scrollIntoView({ behavior:"smooth" });
}
$("sampleBtn").addEventListener("click", loadSample);
$("heroSampleBtn").addEventListener("click", loadSample);
$("clearBtn").addEventListener("click", () => {
  $("resumeText").value = "";
  $("jobDescription").value = "";
  $("resumeFile").value = "";
  $("fileInfo").textContent = "Your resume stays in your browser. Nothing is uploaded to a server.";
  updateWordCounter();
  showToast("Resume input cleared.");
});

function updateWordCounter() {
  $("wordCounter").textContent = wordsOf($("resumeText").value).length + " words";
}
$("resumeText").addEventListener("input", updateWordCounter);

// ---------- File upload + drag drop ----------
const dropZone = $("dropZone");
["dragenter","dragover"].forEach(name => dropZone.addEventListener(name, event => {
  event.preventDefault(); dropZone.classList.add("dragging");
}));
["dragleave","drop"].forEach(name => dropZone.addEventListener(name, event => {
  event.preventDefault(); dropZone.classList.remove("dragging");
}));
dropZone.addEventListener("drop", event => {
  const file = event.dataTransfer.files[0];
  if (file) readResumeFile(file);
});
$("resumeFile").addEventListener("change", event => {
  const file = event.target.files[0];
  if (file) readResumeFile(file);
});

async function readResumeFile(file) {
  $("fileInfo").textContent = `Reading ${file.name}...`;
  try {
    if (file.name.toLowerCase().endsWith(".txt")) {
      $("resumeText").value = await file.text();
    } else if (file.name.toLowerCase().endsWith(".pdf")) {
      if (!window.pdfjsLib) throw new Error("PDF.js not loaded. Please connect internet or paste resume text.");
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
      let text = "";
      for (let pageNo = 1; pageNo <= pdf.numPages; pageNo++) {
        const page = await pdf.getPage(pageNo);
        const content = await page.getTextContent();
        text += content.items.map(item => item.str).join(" ") + "\n";
      }
      $("resumeText").value = text.trim();
    } else {
      throw new Error("Please upload PDF or TXT file.");
    }
    updateWordCounter();
    $("fileInfo").textContent = `✅ ${file.name} loaded. ${wordsOf($("resumeText").value).length} words extracted.`;
    showToast("Resume file loaded successfully.");
  } catch (error) {
    $("fileInfo").textContent = "❌ " + error.message;
    showToast(error.message);
  }
}

// ---------- Analysis engine ----------
$("analyzeBtn").addEventListener("click", analyzeResume);

function analyzeResume() {
  const text = $("resumeText").value.trim();
  if (wordsOf(text).length < 40) {
    showToast("Please paste a longer resume or load the sample resume.");
    return;
  }
  const roleKey = $("targetRole").value;
  const role = ROLES[roleKey];
  const jd = $("jobDescription").value.trim();
  const lower = text.toLowerCase();
  const wordList = wordsOf(text);
  const wordCount = wordList.length;

  const matched = role.skills.filter(skill => hasSkill(text, skill));
  const missing = role.skills.filter(skill => !hasSkill(text, skill));
  const skillScore = Math.round(matched.length / role.skills.length * 35);

  const jdSkills = jd ? SKILLS.filter(skill => hasSkill(jd, skill)) : [];
  const jdMatched = jdSkills.filter(skill => hasSkill(text, skill));
  const jdScore = jdSkills.length
    ? Math.round(jdMatched.length / jdSkills.length * 15)
    : Math.round(matched.length / role.skills.length * 15);

  const sectionResults = SECTIONS.map(([name, keywords]) => ({
    name, ok: keywords.some(keyword => lower.includes(keyword))
  }));
  const sectionScore = Math.round(sectionResults.filter(s => s.ok).length / SECTIONS.length * 20);

  const contactResults = [
    ["Email address", /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)],
    ["Phone number", /(\+?\d[\d\s-]{8,}\d)/.test(text)],
    ["LinkedIn link", lower.includes("linkedin")],
    ["GitHub link", lower.includes("github")],
    ["Portfolio / website", /(portfolio|github\.io|https?:\/\/|www\.)/i.test(text)]
  ];
  const contactScore = Math.round(contactResults.filter(c => c[1]).length / contactResults.length * 10);

  const bullets = (text.match(/(^|\n)\s*[-•]/g) || []).length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 3);
  const avgSentence = sentences.length ? Math.round(wordCount / sentences.length) : wordCount;
  let qualityScore = 0;
  if (wordCount >= 350 && wordCount <= 900) qualityScore += 4;
  else if (wordCount >= 220 && wordCount <= 1100) qualityScore += 2;
  if (bullets >= 8) qualityScore += 3; else if (bullets >= 4) qualityScore += 2;
  if (avgSentence >= 8 && avgSentence <= 24) qualityScore += 3;
  else if (avgSentence <= 32) qualityScore += 1;
  qualityScore = Math.min(10, qualityScore);

  const actionCount = ACTION_VERBS.filter(verb => lower.includes(verb)).length;
  const numberCount = (text.match(/\b\d+(\.\d+)?%?\b/g) || []).length;
  const weakCount = WEAK_WORDS.filter(word => lower.includes(word)).length;
  let impactScore = Math.min(5, actionCount) + Math.min(5, Math.floor(numberCount / 2));
  if (weakCount >= 4) impactScore = Math.max(0, impactScore - 2);
  impactScore = Math.min(10, impactScore);

  const total = skillScore + jdScore + sectionScore + contactScore + qualityScore + impactScore;
  const topKeywords = keywordFrequency(text);

  latestResult = {
    total, role: role.name, roleKey, matched, missing, jdSkills, jdMatched,
    sectionResults, contactResults, wordCount, bullets, avgSentence,
    actionCount, numberCount, weakCount, topKeywords,
    scores: { skills:skillScore, jd:jdScore, sections:sectionScore, contact:contactScore, quality:qualityScore, impact:impactScore },
    maxScores: { skills:35, jd:15, sections:20, contact:10, quality:10, impact:10 },
    date: new Date().toLocaleString("en-IN")
  };

  renderResult(latestResult);
  saveHistory(latestResult);
  showToast(`Analysis complete. Your ATS score is ${total}/100.`);
  document.getElementById("results").scrollIntoView({ behavior:"smooth", block:"center" });
}

function keywordFrequency(text) {
  const counts = {};
  text.toLowerCase().replace(/[^a-z0-9+#. ]/g, " ").split(/\s+/).forEach(word => {
    if (word.length < 3 || STOP_WORDS.has(word)) return;
    counts[word] = (counts[word] || 0) + 1;
  });
  return Object.entries(counts).sort((a,b) => b[1] - a[1]).slice(0, 8);
}

function animateNumber(element, target) {
  const start = performance.now();
  const duration = 1000;
  function frame(now) {
    const progress = Math.min(1, (now - start) / duration);
    element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function renderResult(result) {
  animateNumber($("scoreNumber"), result.total);
  const circumference = 477.5;
  $("ringValue").style.strokeDashoffset = circumference - circumference * result.total / 100;
  $("scoreGrade").textContent =
    result.total >= 85 ? "Excellent" : result.total >= 70 ? "Strong" :
    result.total >= 55 ? "Improving" : "Needs work";
  $("scoreMessage").textContent =
    result.total >= 85 ? "Excellent resume. Focus on job-specific keywords and interview preparation." :
    result.total >= 70 ? "Strong resume. Add missing skills and more measurable project impact." :
    result.total >= 55 ? "Good base. Improve sections, keywords, and strong action bullets." :
    "Start with missing sections, contact links, core skills, and project bullets.";

  Object.keys(result.scores).forEach(key => {
    document.querySelector(`[data-score="${key}"]`).textContent =
      `${result.scores[key]}/${result.maxScores[key]}`;
    document.querySelector(`[data-bar="${key}"]`).style.width =
      (result.scores[key] / result.maxScores[key] * 100) + "%";
  });

  $("matchedCount").textContent = result.matched.length;
  $("missingCount").textContent = result.missing.length;
  $("matchedSkills").innerHTML = result.matched.length
    ? result.matched.map((skill,i) => `<span class="skill-chip matched" style="animation-delay:${i*45}ms">✓ ${escapeHtml(skill)}</span>`).join("")
    : `<span class="empty-chip">No target skills matched yet.</span>`;
  $("missingSkills").innerHTML = result.missing.length
    ? result.missing.map((skill,i) => `<button class="skill-chip missing" style="animation-delay:${i*45}ms" onclick="showRoadmap('${escapeHtml(skill)}')">+ ${escapeHtml(skill)}</button>`).join("")
    : `<span class="empty-chip">🎉 No missing target skills.</span>`;

  $("sectionChecklist").innerHTML = result.sectionResults.map(item =>
    `<li class="${item.ok ? "ok" : "bad"}"><span>${item.ok ? "✓" : "!"}</span>${item.name}</li>`).join("");
  $("contactChecklist").innerHTML = result.contactResults.map(([name,ok]) =>
    `<li class="${ok ? "ok" : "bad"}"><span>${ok ? "✓" : "!"}</span>${name}</li>`).join("");

  const jdPercent = result.jdSkills.length
    ? Math.round(result.jdMatched.length / result.jdSkills.length * 100) : 0;
  $("writingMetrics").innerHTML = [
    ["Words", result.wordCount], ["Bullet points", result.bullets],
    ["Avg sentence", result.avgSentence + " words"], ["Action verbs", result.actionCount],
    ["Numbers / metrics", result.numberCount], ["JD keyword match", result.jdSkills.length ? jdPercent + "%" : "No JD"]
  ].map(([label,value]) => `<div><small>${label}</small><strong>${value}</strong></div>`).join("");

  const maxKeyword = Math.max(1, ...result.topKeywords.map(item => item[1]));
  $("keywordChart").innerHTML = result.topKeywords.map(([word,count]) => `
    <div class="keyword-row"><span>${escapeHtml(word)}</span>
      <div class="keyword-track"><div class="keyword-fill" style="width:${count/maxKeyword*100}%"></div></div>
      <b>${count}</b></div>`).join("");

  renderImprovementPlan(result);
}

function renderImprovementPlan(result) {
  const tasks = [];
  result.missing.slice(0, 4).forEach(skill =>
    tasks.push([`Learn and add ${skill}`, `Build one small project or feature using ${skill}, then add it honestly to Skills and Projects.`, "high"]));
  result.sectionResults.filter(s => !s.ok).forEach(section =>
    tasks.push([`Add ${section.name} section`, "ATS software and recruiters look for clear standard headings.", "high"]));
  result.contactResults.filter(c => !c[1]).forEach(([name]) =>
    tasks.push([`Add ${name}`, "Make it easy for recruiters to contact and verify your work.", "medium"]));
  if (result.numberCount < 6)
    tasks.push(["Add measurable results", "Add numbers like project count, score, users, time saved, accuracy, or performance improvement.", "medium"]);
  if (result.bullets < 8)
    tasks.push(["Use more bullet points", "Write project and internship work in short achievement bullets.", "medium"]);
  if (result.wordCount < 350)
    tasks.push(["Add more project detail", "Explain technology, your role, features, and result for each project.", "low"]);
  if (result.wordCount > 900)
    tasks.push(["Shorten the resume", "Keep the strongest projects and remove repeated or weak lines.", "low"]);
  if (!tasks.length)
    tasks.push(["Tailor for every job", "Update keywords from each job description before applying.", "low"]);

  $("improvementPlan").innerHTML = tasks.map(([title,desc,priority],i) => `
    <label class="plan-task">
      <input type="checkbox" onchange="updatePlanProgress()">
      <span><strong>${i+1}. ${escapeHtml(title)}</strong><small>${escapeHtml(desc)}</small></span>
      <span class="priority ${priority}">${priority.toUpperCase()}</span>
    </label>`).join("");
  updatePlanProgress();
}
window.updatePlanProgress = function () {
  const boxes = [...document.querySelectorAll(".plan-task input")];
  boxes.forEach(box => box.closest(".plan-task").classList.toggle("done", box.checked));
  const percent = boxes.length ? Math.round(boxes.filter(b => b.checked).length / boxes.length * 100) : 0;
  $("planProgress").textContent = percent + "%";
  $("planProgressBar").style.width = percent + "%";
};

// ---------- Missing skill roadmap ----------
window.showRoadmap = function (skill) {
  const box = $("roadmapBox");
  box.classList.remove("hidden");
  box.innerHTML = `
    <strong>🗺️ 7-day roadmap: ${escapeHtml(skill)}</strong>
    <ol>
      <li>Day 1–2: Learn core concepts and syntax.</li>
      <li>Day 3: Follow one complete beginner tutorial.</li>
      <li>Day 4–5: Build a small project using ${escapeHtml(skill)}.</li>
      <li>Day 6: Upload the project to GitHub with README.</li>
      <li>Day 7: Add ${escapeHtml(skill)} to resume and practise 10 interview questions.</li>
    </ol>`;
  box.scrollIntoView({ behavior:"smooth", block:"center" });
};

// ---------- Report actions ----------
function reportText() {
  if (!latestResult) return "";
  const r = latestResult;
  return `ResumeIQ Lab Report
Date: ${r.date}
Target Role: ${r.role}
ATS Score: ${r.total}/100

Score Breakdown
Skill Match: ${r.scores.skills}/35
JD Keywords: ${r.scores.jd}/15
Sections: ${r.scores.sections}/20
Contact & Links: ${r.scores.contact}/10
Writing Quality: ${r.scores.quality}/10
Impact & Metrics: ${r.scores.impact}/10

Matched Skills: ${r.matched.join(", ") || "None"}
Missing Skills: ${r.missing.join(", ") || "None"}
JD Matched Skills: ${r.jdMatched.join(", ") || "No job description"}
Words: ${r.wordCount}
Bullet Points: ${r.bullets}
Action Verbs: ${r.actionCount}
Numbers / Metrics: ${r.numberCount}

Next Steps
1. Learn missing skills and build small projects.
2. Add measurable results to project bullets.
3. Tailor keywords for every job description.
4. Practise explaining every project in simple words.`;
}
$("downloadReportBtn").addEventListener("click", () => {
  if (!latestResult) { showToast("Analyze a resume first."); return; }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([reportText()], { type:"text/plain" }));
  link.download = "resumeiq-report.txt";
  link.click();
  URL.revokeObjectURL(link.href);
  showToast("Resume report downloaded.");
});
$("copySummaryBtn").addEventListener("click", async () => {
  if (!latestResult) { showToast("Analyze a resume first."); return; }
  try {
    await navigator.clipboard.writeText(reportText());
    showToast("Resume summary copied.");
  } catch (e) { showToast("Copy failed. Download the report instead."); }
});
$("printReportBtn").addEventListener("click", () => {
  if (!latestResult) { showToast("Analyze a resume first."); return; }
  window.print();
});

// ---------- Bullet improver ----------
$("improveBulletBtn").addEventListener("click", () => {
  const weak = $("weakBullet").value.trim();
  const skill = $("bulletSkill").value.trim() || "modern web technologies";
  if (!weak) { showToast("Write your weak bullet first."); return; }
  const clean = weak.replace(/^[-•\s]+/, "").replace(/\.$/, "");
  const bullets = [
    `Developed ${clean.charAt(0).toLowerCase() + clean.slice(1)} using ${skill}, focusing on clean design, fast performance, and user-friendly workflow.`,
    `Implemented key features with ${skill}, including responsive interface, data handling, validation, and clear status tracking for end users.`,
    `Improved project quality by adding documentation, testing important flows, and preparing the application for GitHub deployment and demo presentation.`
  ];
  $("bulletResult").innerHTML = bullets.map(bullet => `
    <div class="result-card">• ${escapeHtml(bullet)}
      <br><button type="button" onclick="copyText(this)">Copy bullet</button>
    </div>`).join("");
});
window.copyText = async function (button) {
  const text = button.parentElement.textContent.replace("Copy bullet","").trim();
  try { await navigator.clipboard.writeText(text); showToast("Copied successfully."); }
  catch (e) { showToast("Copy failed in this browser."); }
};

// ---------- Cover letter ----------
$("coverLetterBtn").addEventListener("click", () => {
  const name = $("candidateName").value.trim() || "Sachin Yadav";
  const company = $("companyName").value.trim() || "your company";
  const role = ROLES[$("targetRole").value].name;
  const skills = latestResult?.matched.slice(0, 6).join(", ") ||
    "Java, Python, JavaScript, React, Spring Boot, and MySQL";
  const letter =
`Dear Hiring Team,

I am ${name}, a B.E. Computer Science Engineering student at Gnanamani College of Technology. I am excited to apply for the ${role} Intern opportunity at ${company}.

My technical skills include ${skills}. I have built practical student projects such as Smart Xerox & Print Management System, AI Resume Analyzer, Spam SMS Detector, and Plant Disease Detection using AI. These projects helped me learn software development, problem solving, GitHub deployment, documentation, and project presentation.

I also completed industrial training at Banaras Locomotive Works in Electronic Data Processing, CNC Programming, and Production Planning. I am a quick learner, I enjoy building real projects, and I am ready to contribute with sincerity and discipline.

I would be grateful for an opportunity to discuss how I can contribute to ${company}. Thank you for your time and consideration.

Sincerely,
${name}
seemasachin979@gmail.com
GitHub: github.com/Sachin-yadav979`;
  $("coverLetterResult").innerHTML =
    `<div class="result-card">${escapeHtml(letter)}<br><button type="button" onclick="copyText(this)">Copy cover letter</button></div>`;
});

// ---------- Interview questions ----------
$("interviewBtn").addEventListener("click", () => {
  if (!latestResult) {
    showToast("Analyze your resume first for personalized questions.");
    return;
  }
  const questions = [
    "Tell me about yourself in one minute.",
    `Why do you want the ${latestResult.role} role?`,
    "Explain your best project, your role, technology used, and final result.",
    ...latestResult.matched.slice(0, 4).map(skill => `What are the most important concepts in ${skill}? Give one project example.`),
    ...latestResult.missing.slice(0, 3).map(skill => `You are learning ${skill}. What have you studied and what small project will you build?`),
    "What is the difference between a project demo and a production application?",
    "How do you debug an error when your code does not work?",
    "Why should we select you for this internship?"
  ];
  $("interviewResult").innerHTML = questions.map((q,i) =>
    `<div class="result-card"><strong>Q${i+1}.</strong> ${escapeHtml(q)}</div>`).join("");
});

// ---------- History ----------
function loadHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; }
  catch (e) { return []; }
}
function saveHistory(result) {
  history.unshift({ score:result.total, role:result.role, date:result.date });
  history = history.slice(0, 12);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  renderHistory();
}
function renderHistory() {
  $("historyCount").textContent = history.length;
  $("bestScore").textContent = history.length ? Math.max(...history.map(h => h.score)) : 0;
  $("scoreChange").textContent = history.length >= 2
    ? ((history[0].score - history[1].score >= 0 ? "+" : "") + (history[0].score - history[1].score))
    : "—";
  if (!history.length) {
    $("historyChart").innerHTML = `<p class="empty-text">No analysis history yet.</p>`;
    $("historyList").innerHTML = "";
    return;
  }
  const chronological = [...history].reverse();
  $("historyChart").innerHTML = chronological.map(item => `
    <div class="history-bar-wrap">
      <strong>${item.score}</strong>
      <div class="history-bar" style="height:${Math.max(10,item.score*1.55)}px"></div>
      <small>${escapeHtml(item.role.split(" ")[0])}</small>
    </div>`).join("");
  $("historyList").innerHTML = history.map(item => `
    <div class="history-item"><strong>${item.score}/100 · ${escapeHtml(item.role)}</strong><span>${escapeHtml(item.date)}</span></div>`).join("");
}
$("clearHistoryBtn").addEventListener("click", () => {
  if (!history.length) return;
  if (!confirm("Clear all resume score history?")) return;
  history = [];
  localStorage.removeItem(HISTORY_KEY);
  renderHistory();
  showToast("Score history cleared.");
});

// ---------- Initial checklists + reveal ----------
$("sectionChecklist").innerHTML = SECTIONS.map(([name]) =>
  `<li class="bad"><span>!</span>${name}</li>`).join("");
$("contactChecklist").innerHTML =
  ["Email address","Phone number","LinkedIn link","GitHub link","Portfolio / website"]
    .map(name => `<li class="bad"><span>!</span>${name}</li>`).join("");
$("writingMetrics").innerHTML =
  ["Words","Bullet points","Avg sentence","Action verbs","Numbers / metrics","JD keyword match"]
    .map(label => `<div><small>${label}</small><strong>—</strong></div>`).join("");

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold:0.08 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

updateWordCounter();
renderHistory();
