import { useEffect, useMemo, useState } from "react";
import {
  BookOpen, Brain, Menu, X, Home, GraduationCap,
  SpellCheck, CalendarDays, Sun, Moon, Plus,
  Trash2, ChevronRight, CheckCircle2, FileText,
  ClipboardList, MonitorCheck, ArrowLeft, Award,
  RotateCcw, Volume2, Target, Sparkles
} from "lucide-react";

import { classes, subjects, sampleWords, type Department } from "./data";

type Module = "Overview" | "Lesson Notes" | "Quiz" | "CBT";
type Page = "Dashboard" | "Departments" | "AI Tutor" | "Spelling Bee" | "Study Planner" | "Learning Area";

type Profile = {
  name: string;
  department: Department;
  schoolClass: string;
  selected: string[];
};

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

const starter: Profile = {
  name: "Learner",
  department: "Primary",
  schoolClass: "Primary 1",
  selected: []
};

const questionBank: Record<string, Question[]> = {
  "Mathematics": [
    { question: "What is 25 + 17?", options: ["32", "42", "52", "40"], answer: 1, explanation: "25 + 17 = 42." },
    { question: "What is 8 × 7?", options: ["54", "56", "64", "48"], answer: 1, explanation: "8 multiplied by 7 is 56." },
    { question: "What is half of 90?", options: ["40", "35", "45", "50"], answer: 2, explanation: "90 divided by 2 is 45." },
    { question: "Which is an even number?", options: ["13", "17", "21", "24"], answer: 3, explanation: "24 is divisible by 2." },
    { question: "What is 100 - 36?", options: ["64", "74", "66", "54"], answer: 0, explanation: "100 - 36 = 64." }
  ],
  "English Studies": [
    { question: "Which word is a noun?", options: ["Quickly", "Beautiful", "Teacher", "Run"], answer: 2, explanation: "A noun names a person, place, animal or thing." },
    { question: "Choose the plural of child.", options: ["Childs", "Children", "Childes", "Childrens"], answer: 1, explanation: "Children is the plural of child." },
    { question: "What is the opposite of ancient?", options: ["Old", "Historic", "Modern", "Past"], answer: 2, explanation: "Modern is the opposite of ancient." },
    { question: "Choose the correct spelling.", options: ["Beautiful", "Beutiful", "Beautifull", "Beautifal"], answer: 0, explanation: "Beautiful is the correct spelling." },
    { question: "Which punctuation ends a direct question?", options: ["Full stop", "Comma", "Question mark", "Colon"], answer: 2, explanation: "A question mark ends a direct question." }
  ],
  "English Language": [
    { question: "Which word is a noun?", options: ["Quickly", "Beautiful", "Teacher", "Run"], answer: 2, explanation: "A noun names a person, place, animal or thing." },
    { question: "Choose the plural of child.", options: ["Childs", "Children", "Childes", "Childrens"], answer: 1, explanation: "Children is the plural of child." },
    { question: "What is the opposite of ancient?", options: ["Old", "Historic", "Modern", "Past"], answer: 2, explanation: "Modern is the opposite of ancient." },
    { question: "Choose the correct spelling.", options: ["Beautiful", "Beutiful", "Beautifull", "Beautifal"], answer: 0, explanation: "Beautiful is the correct spelling." },
    { question: "Which punctuation ends a direct question?", options: ["Full stop", "Comma", "Question mark", "Colon"], answer: 2, explanation: "A question mark ends a direct question." }
  ],
  "Biology": [
    { question: "What is the basic unit of life?", options: ["Tissue", "Organ", "Cell", "System"], answer: 2, explanation: "The cell is the basic structural and functional unit of life." },
    { question: "Which organelle carries out photosynthesis?", options: ["Nucleus", "Chloroplast", "Ribosome", "Mitochondrion"], answer: 1, explanation: "Photosynthesis takes place in chloroplasts." },
    { question: "Which blood cells fight infection?", options: ["Red cells", "White cells", "Platelets", "Plasma"], answer: 1, explanation: "White blood cells help defend the body." },
    { question: "Which process produces similar daughter cells?", options: ["Mitosis", "Meiosis", "Fertilisation", "Pollination"], answer: 0, explanation: "Mitosis produces two genetically similar daughter cells." },
    { question: "Which gas do plants absorb for photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2, explanation: "Plants absorb carbon dioxide." }
  ],
  "Chemistry": [
    { question: "What is the chemical symbol for oxygen?", options: ["Ox", "O", "Og", "On"], answer: 1, explanation: "The chemical symbol for oxygen is O." },
    { question: "What is the pH of a neutral solution?", options: ["1", "5", "7", "14"], answer: 2, explanation: "A neutral solution has a pH of 7 at room temperature." },
    { question: "Which particle has a negative charge?", options: ["Proton", "Neutron", "Electron", "Nucleus"], answer: 2, explanation: "Electrons have a negative electrical charge." },
    { question: "What is the formula for water?", options: ["CO2", "H2O", "O2", "NaCl"], answer: 1, explanation: "Water is H2O." },
    { question: "Which is a noble gas?", options: ["Sodium", "Chlorine", "Neon", "Calcium"], answer: 2, explanation: "Neon is a noble gas." }
  ],
  "Physics": [
    { question: "What is the SI unit of force?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1, explanation: "Force is measured in newtons." },
    { question: "Which instrument measures temperature?", options: ["Barometer", "Thermometer", "Ammeter", "Voltmeter"], answer: 1, explanation: "A thermometer measures temperature." },
    { question: "Which form of energy is stored in a stretched spring?", options: ["Chemical", "Elastic potential", "Sound", "Nuclear"], answer: 1, explanation: "A stretched spring stores elastic potential energy." },
    { question: "What is the SI unit of electric current?", options: ["Volt", "Ohm", "Ampere", "Watt"], answer: 2, explanation: "Electric current is measured in amperes." },
    { question: "Which instrument measures electric current?", options: ["Ammeter", "Thermometer", "Barometer", "Ruler"], answer: 0, explanation: "An ammeter measures electric current." }
  ],
  "Geography": [
    { question: "What is the largest continent?", options: ["Africa", "Europe", "Asia", "Australia"], answer: 2, explanation: "Asia is the largest continent." },
    { question: "Which line divides Earth into two hemispheres?", options: ["Prime Meridian", "Equator", "Tropic of Cancer", "Arctic Circle"], answer: 1, explanation: "The Equator divides Earth into Northern and Southern Hemispheres." },
    { question: "What is the capital of Nigeria?", options: ["Lagos", "Kano", "Abuja", "Ibadan"], answer: 2, explanation: "Abuja is Nigeria's capital." },
    { question: "Which instrument measures rainfall?", options: ["Rain gauge", "Thermometer", "Wind vane", "Compass"], answer: 0, explanation: "A rain gauge measures rainfall." },
    { question: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3, explanation: "The Pacific is the largest ocean." }
  ],
  "Economics": [
    { question: "What is the economic problem caused by limited resources?", options: ["Scarcity", "Inflation", "Trade", "Production"], answer: 0, explanation: "Scarcity occurs because resources are limited." },
    { question: "What is the reward for labour?", options: ["Rent", "Wages", "Interest", "Profit"], answer: 1, explanation: "Wages are the reward for labour." },
    { question: "Which institution commonly issues a country's currency?", options: ["Central bank", "School", "Hospital", "Market union"], answer: 0, explanation: "The central bank is generally responsible for issuing currency." },
    { question: "What is demand?", options: ["A wish only", "Willingness and ability to buy", "Only supply", "Production cost"], answer: 1, explanation: "Demand includes willingness and ability to buy." },
    { question: "Which is a factor of production?", options: ["Land", "Shopping", "Advertising", "Consumption"], answer: 0, explanation: "Land is a traditional factor of production." }
  ],
  "Government": [
    { question: "Which arm of government makes laws?", options: ["Executive", "Legislature", "Judiciary", "Civil service"], answer: 1, explanation: "The legislature makes laws." },
    { question: "Which arm interprets laws?", options: ["Judiciary", "Executive", "Legislature", "Electoral commission"], answer: 0, explanation: "The judiciary interprets laws." },
    { question: "What is a constitution?", options: ["Basic legal framework", "Shopping list", "Timetable", "Sports rulebook"], answer: 0, explanation: "A constitution sets out a country's basic legal framework." },
    { question: "What is a feature of democracy?", options: ["Public participation", "No elections", "No laws", "One permanent ruler"], answer: 0, explanation: "Public participation is important in democracy." },
    { question: "Which level of government is closest to communities?", options: ["Federal", "State", "Local", "International"], answer: 2, explanation: "Local government is closest to communities." }
  ],
  "Basic Science": [
    { question: "Which organ pumps blood around the body?", options: ["Lungs", "Heart", "Kidney", "Stomach"], answer: 1, explanation: "The heart pumps blood around the body." },
    { question: "Which is a source of light?", options: ["Stone", "Moon", "Sun", "Book"], answer: 2, explanation: "The Sun produces its own light." },
    { question: "Which state of matter has a fixed shape?", options: ["Gas", "Liquid", "Solid", "Vapour"], answer: 2, explanation: "A solid has a definite shape." },
    { question: "Which planet is called the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answer: 1, explanation: "Mars is called the Red Planet." },
    { question: "What do plants need for photosynthesis?", options: ["Sunlight", "Plastic", "Petrol", "Sand only"], answer: 0, explanation: "Plants use sunlight, water and carbon dioxide." }
  ],
  "Computer Studies": [
    { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Utility", "Central Program User", "Control Power Unit"], answer: 0, explanation: "CPU means Central Processing Unit." },
    { question: "Which device enters text?", options: ["Monitor", "Keyboard", "Speaker", "Projector"], answer: 1, explanation: "A keyboard is an input device." },
    { question: "Which is an operating system?", options: ["Windows", "Keyboard", "Mouse", "Printer"], answer: 0, explanation: "Windows is an operating system." },
    { question: "What does URL mean?", options: ["Uniform Resource Locator", "Universal Reading Link", "User Record List", "Unified Resource Level"], answer: 0, explanation: "URL means Uniform Resource Locator." },
    { question: "Which device displays visual output?", options: ["Microphone", "Scanner", "Monitor", "Keyboard"], answer: 2, explanation: "A monitor displays visual output." }
  ],
  "Civic Education": [
    { question: "What is the supreme law of a country?", options: ["School rule", "Constitution", "Newspaper", "Poster"], answer: 1, explanation: "The constitution is the supreme law of a country." },
    { question: "Which is a responsibility of a citizen?", options: ["Breaking laws", "Obeying the law", "Destroying property", "Ignoring rights"], answer: 1, explanation: "Citizens are expected to obey the law." },
    { question: "What does democracy mean?", options: ["Rule by the people", "Rule by one person", "Rule by the army", "Rule without laws"], answer: 0, explanation: "Democracy is rule by the people." },
    { question: "Which value encourages truthfulness?", options: ["Dishonesty", "Integrity", "Violence", "Selfishness"], answer: 1, explanation: "Integrity includes honesty." },
    { question: "What is the purpose of voting?", options: ["Choose representatives", "Avoid duties", "Stop education", "Break laws"], answer: 0, explanation: "Voting lets eligible citizens choose representatives." }
  ]
};

function readProfile(): Profile {
  try {
    return { ...starter, ...JSON.parse(localStorage.getItem("sl-profile") || "{}") };
  } catch {
    return starter;
  }
}

export default function App() {
  const [profile, setProfile] = useState<Profile>(readProfile);
  const [page, setPage] = useState<Page>("Dashboard");
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(localStorage.getItem("sl-theme") !== "light");
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  const [name, setName] = useState(profile.name);
  const [department, setDepartment] = useState<Department>(profile.department);
  const [schoolClass, setSchoolClass] = useState(profile.schoolClass);
  const [chosen, setChosen] = useState<string[]>(profile.selected);
  const [subject, setSubject] = useState(profile.selected[0] || "");
  const [module, setModule] = useState<Module>("Overview");

  const [tutorQuestion, setTutorQuestion] = useState("");
  const [tutorAnswer, setTutorAnswer] = useState("Choose a subject and ask a question. I can help you organise your learning.");
  const [tutorLoading, setTutorLoading] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [spelling, setSpelling] = useState("");
  const [spellResult, setSpellResult] = useState("");
  const [plan, setPlan] = useState(localStorage.getItem("sl-plan") || "");
  const [tasks, setTasks] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("sl-tasks") || "[]"); }
    catch { return []; }
  });
  const [newTask, setNewTask] = useState("");
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const currentWords = useMemo(() => sampleWords[wordIndex % sampleWords.length], [wordIndex]);
  const quizQuestions = questionBank[subject] || [];
  const quizScore = quizQuestions.reduce((total, q, i) => total + (quizAnswers[i] === q.answer ? 1 : 0), 0);
  const allAnswered = quizQuestions.every((_, i) => quizAnswers[i] !== undefined);

  useEffect(() => {
    localStorage.setItem("sl-profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("sl-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const handler = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  function nav(next: Page) {
    setPage(next);
    setMenu(false);
  }

  function resetQuiz() {
    setQuizAnswers({});
    setQuizStarted(false);
    setQuizSubmitted(false);
  }

  function openLearningArea(selectedSubject: string, selectedModule: Module = "Overview") {
    setSubject(selectedSubject);
    setModule(selectedModule);
    resetQuiz();
    nav("Learning Area");
  }

  function saveSubjects() {
    const next: Profile = {
      ...profile,
      name: name.trim() || "Learner",
      department,
      schoolClass,
      selected: chosen
    };
    setProfile(next);
    setSubject(chosen[0] || "");
    nav("Dashboard");
  }

  async function askTutor() {
    const question = tutorQuestion.trim();
    if (!question || tutorLoading) return;

    setTutorLoading(true);
    setTutorAnswer("Thinking…");

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question,
          subject: subject || "General"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setTutorAnswer(
          data?.error ||
          "The free AI service is busy or unavailable. Please try again shortly."
        );
        return;
      }

      if (typeof data.answer === "string" && data.answer.trim()) {
        setTutorAnswer(data.answer.trim());
        setTutorQuestion("");
      } else {
        setTutorAnswer("The free AI service is busy or unavailable. Please try again shortly.");
      }
    } catch {
      setTutorAnswer("The free AI service is busy or unavailable. Please try again shortly.");
    } finally {
      setTutorLoading(false);
    }
  }

  function checkSpelling() {
    setSpellResult(
      spelling.trim().toLowerCase() === currentWords.word.toLowerCase()
        ? "Correct! Well done."
        : `Not quite. The correct spelling is ${currentWords.word}. ${currentWords.meaning}`
    );
  }

  function addTask() {
    if (!newTask.trim()) return;
    const next = [...tasks, newTask.trim()];
    setTasks(next);
    localStorage.setItem("sl-tasks", JSON.stringify(next));
    setNewTask("");
  }

  function startQuiz() {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizStarted(true);
  }

  const navItems = [
    { page: "Dashboard" as Page, icon: Home },
    { page: "Departments" as Page, icon: GraduationCap },
    { page: "AI Tutor" as Page, icon: Brain },
    { page: "Spelling Bee" as Page, icon: SpellCheck },
    { page: "Study Planner" as Page, icon: CalendarDays }
  ];

  return (
    <div className="app">
      <header className="topbar">
        <button className="iconbtn mobile" onClick={() => setMenu(true)} aria-label="Open menu">
          <Menu />
        </button>
        <div className="brandmark">S</div>
        <div className="brand">SMART <span>LEARN</span><small>Learn at your pace</small></div>
        <div className="top-actions">
          <button className="iconbtn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? <Sun /> : <Moon />}
          </button>
          {installPrompt && (
            <button className="install" onClick={async () => {
              await installPrompt.prompt();
              setInstallPrompt(null);
            }}>Install app</button>
          )}
        </div>
      </header>

      <div className="layout">
        {menu && <button className="scrim" aria-label="Close menu" onClick={() => setMenu(false)} />}
        <aside className={`sidebar ${menu ? "open" : ""}`}>
          <div className="side-head">
            <b>Menu</b>
            <button className="iconbtn" onClick={() => setMenu(false)} aria-label="Close menu"><X /></button>
          </div>
          {navItems.map(({ page: item, icon: Icon }) => (
            <button key={item} className={`navitem ${page === item ? "active" : ""}`} onClick={() => nav(item)}>
              <Icon size={19} />{item}<ChevronRight className="navarrow" size={16} />
            </button>
          ))}
          <div className="side-note">Your learning space<br /><small>Saved on this device</small></div>
        </aside>

        <main className="main">
          {page === "Dashboard" && (
            <>
              <section className="graphic-welcome">
                <div className="welcome-copy">
                  <span className="hero-label">YOUR PERSONAL LEARNING SPACE</span>
                  <h1>Welcome, {profile.name}!</h1>
                  <p>Learn smarter. Grow faster. Achieve more.</p>
                  <button className="hero-button" onClick={() =>
                    profile.selected.length ? openLearningArea(profile.selected[0]) : nav("Departments")
                  }>
                    Start Learning <ChevronRight size={18} />
                  </button>
                  <div className="hero-decoration"><span>✦</span><span>✧</span><span>✦</span></div>
                </div>
                <div className="hero-illustration">
                  <div className="hero-circle" />
                  <div className="hero-book hero-book-one">📘</div>
                  <div className="hero-book hero-book-two">📚</div>
                  <div className="hero-student">🧑‍🎓</div>
                  <div className="hero-trophy">🏆</div>
                  <div className="hero-light">💡</div>
                  <div className="hero-star hero-star-one">⭐</div>
                  <div className="hero-star hero-star-two">✨</div>
                </div>
              </section>

              <section className="section">
                <div className="section-title">
                  <div><h2>Continue learning</h2><p>Choose where you want to begin.</p></div>
                </div>
                <div className="feature-grid">
                  <button className="feature tutor" onClick={() => nav("AI Tutor")}>
                    <span className="feature-icon"><Brain /></span>
                    <b>AI Tutor</b><small>Get help understanding topics</small>
                    <span className="feature-link">Open tutor <ChevronRight size={16} /></span>
                  </button>
                  <button className="feature spelling" onClick={() => nav("Spelling Bee")}>
                    <span className="feature-icon"><SpellCheck /></span>
                    <b>Spelling Bee</b><small>Practise spelling and meanings</small>
                    <span className="feature-link">Start practice <ChevronRight size={16} /></span>
                  </button>
                  <button className="feature planner" onClick={() => nav("Study Planner")}>
                    <span className="feature-icon"><CalendarDays /></span>
                    <b>Study Planner</b><small>Organise your study routine and tasks</small>
                    <span className="feature-link">Open planner <ChevronRight size={16} /></span>
                  </button>
                  <button className="feature notes" onClick={() =>
                    profile.selected.length
                      ? openLearningArea(profile.selected[0], "Lesson Notes")
                      : nav("Departments")
                  }>
                    <span className="feature-icon"><FileText /></span>
                    <b>Lesson Notes</b><small>Open notes for your selected subjects</small>
                    <span className="feature-link">Explore notes <ChevronRight size={16} /></span>
                  </button>
                </div>
              </section>

              <section className="dashboard-progress section">
                <div className="section-title">
                  <div><h2>Your learning snapshot</h2><p>A quick look at your learning setup on this device.</p></div>
                </div>
                <div className="snapshot-grid">
                  <div className="snapshot-card">
                    <span className="snapshot-icon"><BookOpen /></span>
                    <div><strong>{profile.selected.length}</strong><small>Subjects selected</small></div>
                  </div>
                  <div className="snapshot-card">
                    <span className="snapshot-icon"><ClipboardList /></span>
                    <div><strong>{tasks.length}</strong><small>Study tasks saved</small></div>
                  </div>
                  <div className="snapshot-card">
                    <span className="snapshot-icon"><Target /></span>
                    <div><strong>{profile.selected.length ? "Ready" : "Start"}</strong><small>Learning setup</small></div>
                  </div>
                </div>
                <div className="snapshot-progress">
                  <div className="snapshot-progress-head">
                    <b>Subject setup</b><span>{profile.selected.length ? "Complete" : "Not started"}</span>
                  </div>
                  <div className="progress-track">
                    <span style={{ width: profile.selected.length ? "100%" : "8%" }} />
                  </div>
                  <p>{profile.selected.length
                    ? "Your subjects are saved. Choose one to continue learning."
                    : "Choose your department and subjects to personalise your dashboard."}</p>
                </div>
                <div className="quick-actions">
                  <button onClick={() => nav("Departments")}><Plus size={17} /> Manage subjects</button>
                  <button onClick={() => nav("Study Planner")}><CalendarDays size={17} /> Plan study</button>
                  <button onClick={() => nav("Spelling Bee")}><SpellCheck size={17} /> Practise spelling</button>
                </div>
              </section>

              <section className="section">
                <div className="section-title">
                  <div><h2>My subjects</h2><p>Your selected learning subjects.</p></div>
                  <button className="textbtn" onClick={() => nav("Departments")}><Plus size={16} /> Manage</button>
                </div>
                {profile.selected.length ? (
                  <div className="subject-grid">
                    {profile.selected.map(item => (
                      <button className={`subject-card ${subject === item ? "selected" : ""}`} key={item} onClick={() => openLearningArea(item)}>
                        <BookOpen /><b>{item}</b><small>Open learning area</small>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="empty">
                    <GraduationCap size={30} /><b>No subjects selected yet</b>
                    <p>Choose your department, class and the subjects you want to study.</p>
                    <button className="primary" onClick={() => nav("Departments")}>Choose subjects</button>
                  </div>
                )}
              </section>

              <section className="champion-banner">
                <div className="champion-symbol"><Award size={34} /></div>
                <div>
                  <span>KEEP MOVING FORWARD</span>
                  <h2>Every lesson is a step towards success.</h2>
                  <p>Build a steady routine, practise regularly and celebrate your progress.</p>
                </div>
                <Sparkles className="champion-sparkle" />
              </section>
            </>
          )}

          {page === "Departments" && (
            <>
              <div className="page-heading">
                <p className="eyebrow">PERSONALISE YOUR LEARNING</p>
                <h1>My departments &amp; subjects</h1>
                <p>Select your school level, class and the subjects you want to study.</p>
              </div>
              <section className="panel">
                <label>Your name
                  <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" />
                </label>
                <div className="formrow">
                  <label>Department
                    <select value={department} onChange={e => {
                      const next = e.target.value as Department;
                      setDepartment(next);
                      setSchoolClass(classes[next][0]);
                      setChosen([]);
                    }}>
                      {Object.keys(classes).map(item => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                  <label>Class
                    <select value={schoolClass} onChange={e => setSchoolClass(e.target.value)}>
                      {classes[department].map(item => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                </div>
                <div className="subject-pick-head">
                  <div><h3>Available subjects</h3><p>Select the subjects you want. You can change these later.</p></div>
                  <span>{chosen.length} selected</span>
                </div>
                <div className="pick-grid">
                  {subjects[department].map(item => (
                    <label className={`pick ${chosen.includes(item) ? "checked" : ""}`} key={item}>
                      <input type="checkbox" checked={chosen.includes(item)} onChange={e =>
                        setChosen(e.target.checked ? [...chosen, item] : chosen.filter(v => v !== item))
                      } />
                      <span>{item}</span>{chosen.includes(item) && <CheckCircle2 size={17} />}
                    </label>
                  ))}
                </div>
                <button className="primary save" onClick={saveSubjects}>Save my subjects</button>
              </section>
            </>
          )}

          {page === "AI Tutor" && (
            <>
              <div className="page-heading">
                <p className="eyebrow">LEARN WITH GUIDANCE</p><h1>AI Tutor</h1>
                <p>Ask a question about your subject and get clear, step-by-step help.</p>
              </div>
              <section className="panel tutor-panel">
                <div className="tutor-avatar"><Brain /></div>
                <div className="answer">
                  <b>Study helper</b>
                  <p>{tutorLoading ? "Thinking…" : tutorAnswer}</p>
                </div>
                <label>Subject
                  <select
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                    disabled={tutorLoading}
                  >
                    <option value="">Choose a subject</option>
                    {profile.selected.map(item => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label>Your question
                  <textarea
                    value={tutorQuestion}
                    onChange={e => setTutorQuestion(e.target.value)}
                    placeholder="Type a topic or question..."
                    rows={3}
                    disabled={tutorLoading}
                  />
                </label>
                <button
                  className="primary"
                  onClick={askTutor}
                  disabled={tutorLoading || !tutorQuestion.trim()}
                >
                  {tutorLoading ? "Thinking…" : "Get study guidance"}
                </button>
                <small className="muted">
                  Answers are generated by a free AI service. Please try again if the service is busy.
                </small>
              </section>
            </>
          )}

          {page === "Spelling Bee" && (
            <>
              <div className="page-heading">
                <p className="eyebrow">WORDS BUILD KNOWLEDGE</p><h1>Spelling Bee</h1>
                <p>Practise spelling, pronunciation and word meanings.</p>
              </div>
              <section className="panel spelling-panel">
                <div className="word-top"><span className="pill">{currentWords.level} level</span><span>{(wordIndex % sampleWords.length) + 1} of {sampleWords.length}</span></div>
                <div className="word-hint">Listen to the word, then type its spelling.</div>
                <button className="listen" onClick={() => {
                  if ("speechSynthesis" in window) {
                    speechSynthesis.cancel();
                    speechSynthesis.speak(new SpeechSynthesisUtterance(currentWords.word));
                  }
                }}><Volume2 size={17} /> Hear word</button>
                <input className="spell-input" value={spelling} onChange={e => setSpelling(e.target.value)} onKeyDown={e => e.key === "Enter" && checkSpelling()} placeholder="Type the spelling here" />
                <button className="primary" onClick={checkSpelling}>Check spelling</button>
                {spellResult && <div className="result">{spellResult}</div>}
                <button className="textbtn next" onClick={() => {
                  setWordIndex(index => index + 1);
                  setSpelling("");
                  setSpellResult("");
                }}>Next word <ChevronRight size={16} /></button>
                <p className="muted">Meaning: {currentWords.meaning}</p>
              </section>
            </>
          )}

          {page === "Study Planner" && (
            <>
              <div className="page-heading">
                <p className="eyebrow">BUILD A STUDY ROUTINE</p><h1>Study Planner</h1>
                <p>Keep a simple study plan saved on this device.</p>
              </div>
              <section className="panel">
                <label>Today's study focus
                  <textarea rows={2} value={plan} onChange={e => {
                    setPlan(e.target.value);
                    localStorage.setItem("sl-plan", e.target.value);
                  }} placeholder="What would you like to study today?" />
                </label>
                <div className="subject-pick-head"><h3>Study tasks</h3></div>
                <div className="task-add">
                  <input value={newTask} onChange={e => setNewTask(e.target.value)} onKeyDown={e => e.key === "Enter" && addTask()} placeholder="Add a study task" />
                  <button className="primary" onClick={addTask}><Plus size={17} /> Add</button>
                </div>
                {tasks.map((task, index) => (
                  <div className="task" key={`\( {task}- \){index}`}>
                    <span>{task}</span>
                    <button className="iconbtn danger" onClick={() => {
                      const next = tasks.filter((_, i) => i !== index);
                      setTasks(next);
                      localStorage.setItem("sl-tasks", JSON.stringify(next));
                    }} aria-label="Delete task"><Trash2 size={17} /></button>
                  </div>
                ))}
                {!tasks.length && <p className="muted">Your saved study tasks will appear here.</p>}
              </section>
            </>
          )}

          {page === "Learning Area" && (
            <>
              <div className="page-heading">
                <button className="textbtn" onClick={() => nav("Dashboard")}><ArrowLeft size={17} /> Back to dashboard</button>
                <p className="eyebrow">YOUR PERSONAL LEARNING SPACE</p>
                <h1>{subject}</h1><p>{profile.schoolClass} · {profile.department}</p>
              </div>
              <section className="panel">
                {module === "Overview" && <>
                  <h2>{subject} learning area</h2>
                  <p className="muted">Choose how you want to study this subject.</p>
                  <div className="feature-grid">
                    <button className="feature notes" onClick={() => setModule("Lesson Notes")}>
                      <span className="feature-icon"><FileText /></span><b>Lesson Notes</b><small>Read learning materials and explanations.</small>
                      <span className="feature-link">Open notes <ChevronRight size={16} /></span>
                    </button>
                    <button className="feature tutor" onClick={() => { setModule("Quiz"); resetQuiz(); }}>
                      <span className="feature-icon"><ClipboardList /></span><b>Practice Quiz</b><small>Test your understanding with practice questions.</small>
                      <span className="feature-link">Start quiz <ChevronRight size={16} /></span>
                    </button>
                    <button className="feature spelling" onClick={() => { setModule("CBT"); resetQuiz(); }}>
                      <span className="feature-icon"><MonitorCheck /></span><b>CBT Practice</b><small>Practise in a computer-based test format.</small>
                      <span className="feature-link">Open CBT <ChevronRight size={16} /></span>
                    </button>
                  </div>
                </>}
                {module !== "Overview" && (
                  <div className="subject-panel">
                    <div><b>{module}</b><p>{subject} · {profile.schoolClass}</p></div>
                    <button className="textbtn" onClick={() => { setModule("Overview"); resetQuiz(); }}><ArrowLeft size={16} /> Back</button>
                  </div>
                )}
                {module === "Lesson Notes" && (
                  <div className="answer">
                    <b>Lesson Notes Library</b>
                    <p>This is the {subject} notes section for {profile.schoolClass}. Structured topic-by-topic lessons will be added in a separate content update. Materials will be identified clearly so that unverified notes are not presented as official.</p>
                  </div>
                )}
                {(module === "Quiz" || module === "CBT") && (
                  <div>
                    <div className="answer">
                      <b>{module === "CBT" ? "CBT Practice Mode" : "Practice Quiz"}</b>
                      <p>Practise {subject} questions for {profile.schoolClass}. Select an answer for every question, submit your work and review your explanations.</p>
                      <small>Starter practice questions. These are not official past questions.</small>
                    </div>
                    {!quizQuestions.length && <div className="empty"><BookOpen size={30} /><b>Question bank coming soon</b><p>Starter questions have not yet been added for {subject}.</p></div>}
                    {quizQuestions.length > 0 && !quizStarted && (
                      <div className="empty">
                        <ClipboardList size={34} /><h3>{quizQuestions.length} practice questions</h3>
                        <p>Subject: {subject}<br />Class: {profile.schoolClass}<br />Mode: {module === "CBT" ? "CBT practice" : "Practice quiz"}</p>
                        <button className="primary" onClick={startQuiz}>Start {module === "CBT" ? "CBT" : "quiz"}</button>
                      </div>
                    )}
                    {quizStarted && (
                      <div style={{ display: "grid", gap: 18, marginTop: 20 }}>
                        <div className="subject-pick-head">
                          <div><h3>{quizSubmitted ? "Your results" : "Answer the questions"}</h3><p>{quizSubmitted ? "Review each answer and its explanation." : `${Object.keys(quizAnswers).length} of ${quizQuestions.length} answered`}</p></div>
                          <span>{quizQuestions.length} questions</span>
                        </div>
                        {quizQuestions.map((q, index) => {
                          const selected = quizAnswers[index];
                          const correct = selected === q.answer;
                          return (
                            <div className="answer" key={`\( {subject}- \){index}`}>
                              <b>Question {index + 1} of {quizQuestions.length}</b>
                              <p style={{ fontSize: 16, fontWeight: 700 }}>{q.question}</p>
                              <div style={{ display: "grid", gap: 9 }}>
                                {q.options.map((option, optionIndex) => {
                                  const isSelected = selected === optionIndex;
                                  const isCorrect = q.answer === optionIndex;
                                  return (
                                    <button key={optionIndex} disabled={quizSubmitted} onClick={() => setQuizAnswers(previous => ({ ...previous, [index]: optionIndex }))} style={{
                                      width: "100%", textAlign: "left", padding: "13px 14px",
                                      borderRadius: 12, border: `1px solid ${quizSubmitted && isCorrect ? "#16a34a" : isSelected ? "var(--accent)" : "var(--line)"}`,
                                      background: quizSubmitted && isCorrect ? "rgba(22,163,74,.1)" : isSelected ? "rgba(22,133,255,.1)" : "transparent",
                                      color: "inherit", display: "flex", alignItems: "center", gap: 10,
                                      cursor: quizSubmitted ? "default" : "pointer", font: "inherit"
                                    }}>
                                      <b>{String.fromCharCode(65 + optionIndex)}.</b><span>{option}</span>
                                      {quizSubmitted && isCorrect && <CheckCircle2 color="#16a34a" size={18} />}
                                      {quizSubmitted && isSelected && !isCorrect && <X color="#dc2626" size={18} />}
                                    </button>
                                  );
                                })}
                              </div>
                              {quizSubmitted && <p><b style={{ color: correct ? "#16a34a" : "#dc2626" }}>{correct ? "Correct answer" : "Not quite"}</b><br />{q.explanation}</p>}
                            </div>
                          );
                        })}
                        {!quizSubmitted && <button className="primary" disabled={!allAnswered} onClick={() => setQuizSubmitted(true)}>Submit answers</button>}
                        {!quizSubmitted && !allAnswered && <p className="muted">Answer all questions before submitting.</p>}
                        {quizSubmitted && (
                          <div className="answer" style={{ textAlign: "center", padding: 22 }}>
                            <Award size={38} color="#1685ff" />
                            <h2>{quizScore} / {quizQuestions.length}</h2>
                            <p>Your score: {Math.round(quizScore / quizQuestions.length * 100)}%</p>
                            <h3>{quizScore / quizQuestions.length >= .8 ? "Excellent work!" : quizScore / quizQuestions.length >= .5 ? "Good effort! Keep improving." : "Keep learning. You can improve with practice."}</h3>
                            <button className="primary" onClick={startQuiz}><RotateCcw size={17} /> Try again</button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </section>
            </>
          )}

          <footer>SMART LEARN <span>•</span> Your progress and selections are saved on this device.</footer>
        </main>
      </div>
    </div>
  );
}
