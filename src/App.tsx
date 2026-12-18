
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen, Brain, Menu, X, Home, GraduationCap,
  SpellCheck, CalendarDays, Sun, Moon, Plus,
  Trash2, ChevronRight, CheckCircle2, FileText,
  ClipboardList, MonitorCheck, ArrowLeft
} from "lucide-react";

import {
  classes,
  subjects,
  sampleWords,
  type Department
} from "./data";

type Module = "Overview" | "Lesson Notes" | "Quiz" | "CBT";

type Page =
  | "Dashboard"
  | "Departments"
  | "AI Tutor"
  | "Spelling Bee"
  | "Study Planner"
  | "Learning Area";

type Profile = {
  name: string;
  department: Department;
  schoolClass: string;
  selected: string[];
};

const starter: Profile = {
  name: "Learner",
  department: "Primary",
  schoolClass: "Primary 1",
  selected: []
};

function readProfile(): Profile {
  try {
    return {
      ...starter,
      ...JSON.parse(localStorage.getItem("sl-profile") || "{}")
    };
  } catch {
    return starter;
  }
}

export default function App() {
  const [profile, setProfile] = useState<Profile>(readProfile);
  const [page, setPage] = useState<Page>("Dashboard");
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(
    localStorage.getItem("sl-theme") !== "light"
  );
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  const [name, setName] = useState(profile.name);
  const [department, setDepartment] = useState<Department>(
    profile.department
  );
  const [schoolClass, setSchoolClass] = useState(profile.schoolClass);
  const [chosen, setChosen] = useState<string[]>(profile.selected);
  const [subject, setSubject] = useState(profile.selected[0] || "");
  const [module, setModule] = useState<Module>("Overview");

  const [tutorQuestion, setTutorQuestion] = useState("");
  const [tutorAnswer, setTutorAnswer] = useState(
    "Choose a subject and ask a question. I can help you organise your learning."
  );

  const [wordIndex, setWordIndex] = useState(0);
  const [spelling, setSpelling] = useState("");
  const [spellResult, setSpellResult] = useState("");

  const [plan, setPlan] = useState(
    localStorage.getItem("sl-plan") || ""
  );
  const [tasks, setTasks] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("sl-tasks") || "[]");
    } catch {
      return [];
    }
  });
  const [newTask, setNewTask] = useState("");

  const currentWords = useMemo(
    () => sampleWords[wordIndex % sampleWords.length],
    [wordIndex]
  );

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
    setPage("Dashboard");
  }

  function openLearningArea(selectedSubject: string, selectedModule: Module = "Overview") {
    setSubject(selectedSubject);
    setModule(selectedModule);
    setPage("Learning Area");
    setMenu(false);
  }

  function askTutor() {
    const question = tutorQuestion.trim();
    if (!question) return;

    setTutorAnswer(
      `Let's work through "${question}". First, identify the key idea. For ${
        subject || "your subject"
      }, write down what you already know and break the question into smaller steps. This built-in helper currently provides programmed study guidance, not live AI answers.`
    );
    setTutorQuestion("");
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

  function nav(nextPage: Page) {
    setPage(nextPage);
    setMenu(false);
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
        <button
          className="iconbtn mobile"
          onClick={() => setMenu(true)}
          aria-label="Open menu"
        >
          <Menu />
        </button>

        <div className="brandmark">S</div>
        <div className="brand">
          SMART <span>LEARN</span>
          <small>Learn at your pace</small>
        </div>

        <div className="top-actions">
          <button
            className="iconbtn"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun /> : <Moon />}
          </button>

          {installPrompt && (
            <button
              className="install"
              onClick={async () => {
                await installPrompt.prompt();
                setInstallPrompt(null);
              }}
            >
              Install app
            </button>
          )}
        </div>
      </header>

      <div className="layout">
        {menu && (
          <button
            className="scrim"
            aria-label="Close menu"
            onClick={() => setMenu(false)}
          />
        )}

        <aside className={`sidebar ${menu ? "open" : ""}`}>
          <div className="side-head">
            <b>Menu</b>
            <button
              className="iconbtn"
              onClick={() => setMenu(false)}
              aria-label="Close menu"
            >
              <X />
            </button>
          </div>

          {navItems.map(({ page: item, icon: Icon }) => (
            <button
              key={item}
              className={`navitem ${page === item ? "active" : ""}`}
              onClick={() => nav(item)}
            >
              <Icon size={19} />
              {item}
              <ChevronRight className="navarrow" size={16} />
            </button>
          ))}

          <div className="side-note">
            Your learning space
            <br />
            <small>Saved on this device</small>
          </div>
        </aside>

        <main className="main">
          {page === "Dashboard" && (
            <>
              <section className="welcome">
                <div>
                  <p className="eyebrow">YOUR PERSONAL LEARNING SPACE</p>
                  <h1>Welcome, {profile.name}!</h1>
                  <p>Small steps every day lead to big progress.</p>
                </div>
                <div className="welcome-icon">
                  <GraduationCap size={42} />
                </div>
              </section>

              <section className="section">
                <div className="section-title">
                  <div>
                    <h2>Continue learning</h2>
                    <p>Choose where you want to begin.</p>
                  </div>
                </div>

                <div className="feature-grid">
                  <button className="feature tutor" onClick={() => nav("AI Tutor")}>
                    <span className="feature-icon"><Brain /></span>
                    <b>AI Tutor</b>
                    <small>Get help understanding topics</small>
                    <span className="feature-link">
                      Open tutor <ChevronRight size={16} />
                    </span>
                  </button>

                  <button className="feature spelling" onClick={() => nav("Spelling Bee")}>
                    <span className="feature-icon"><SpellCheck /></span>
                    <b>Spelling Bee</b>
                    <small>Practise spelling and meanings</small>
                    <span className="feature-link">
                      Start practice <ChevronRight size={16} />
                    </span>
                  </button>
                </div>
              </section>

              <section className="section">
                <div className="section-title">
                  <div>
                    <h2>My subjects</h2>
                    <p>Your selected learning subjects.</p>
                  </div>
                  <button className="textbtn" onClick={() => nav("Departments")}>
                    <Plus size={16} /> Manage
                  </button>
                </div>

                {profile.selected.length ? (
                  <div className="subject-grid">
                    {profile.selected.map((item) => (
                      <button
                        className={`subject-card ${subject === item ? "selected" : ""}`}
                        key={item}
                        onClick={() => openLearningArea(item)}
                      >
                        <BookOpen />
                        <b>{item}</b>
                        <small>Open learning area</small>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="empty">
                    <GraduationCap size={30} />
                    <b>No subjects selected yet</b>
                    <p>Choose your department, class and the subjects you want to study.</p>
                    <button className="primary" onClick={() => nav("Departments")}>
                      Choose subjects
                    </button>
                  </div>
                )}
              </section>
            </>
          )}

          {page === "Learning Area" && (
            <>
              <div className="page-heading">
                <button className="textbtn" onClick={() => nav("Dashboard")}>
                  <ArrowLeft size={17} /> Back to dashboard
                </button>
                <p className="eyebrow">YOUR PERSONAL LEARNING SPACE</p>
                <h1>{subject}</h1>
                <p>{profile.schoolClass} · {profile.department}</p>
              </div>

              <section className="panel">
                <h2>{subject} learning area</h2>
                <p className="muted">
                  Choose how you want to study this subject. Your learning
                  selections are saved on this device.
                </p>

                <div className="feature-grid">
                  <button className="feature" onClick={() => setModule("Lesson Notes")}>
                    <span className="feature-icon"><FileText /></span>
                    <b>Lesson Notes</b>
                    <small>Read learning materials and explanations.</small>
                    <span className="feature-link">Open notes <ChevronRight size={16} /></span>
                  </button>

                  <button className="feature" onClick={() => setModule("Quiz")}>
                    <span className="feature-icon"><ClipboardList /></span>
                    <b>Practice Quiz</b>
                    <small>Test your understanding with practice questions.</small>
                    <span className="feature-link">Start quiz <ChevronRight size={16} /></span>
                  </button>

                  <button className="feature" onClick={() => setModule("CBT")}>
                    <span className="feature-icon"><MonitorCheck /></span>
                    <b>CBT Practice</b>
                    <small>Practise in a computer-based test format.</small>
                    <span className="feature-link">Open CBT <ChevronRight size={16} /></span>
                  </button>
                </div>

                {module !== "Overview" && (
                  <div className="subject-panel" style={{ marginTop: 22 }}>
                    <div>
                      <b>{module}</b>
                      <p>{subject} · {profile.schoolClass}</p>
                    </div>
                    <button className="textbtn" onClick={() => setModule("Overview")}>
                      <ArrowLeft size={16} /> Back
                    </button>
                  </div>
                )}

                {module === "Lesson Notes" && (
                  <div className="answer">
                    <b>Lesson Notes Library</b>
                    <p>
                      This is the {subject} notes section for {profile.schoolClass}.
                      Structured topic-by-topic lessons will be added here in the
                      next content update. We will label reviewed curriculum
                      materials clearly rather than presenting unverified notes
                      as official.
                    </p>
                  </div>
                )}

                {module === "Quiz" && (
                  <div className="answer">
                    <b>Practice Quiz</b>
                    <p>
                      The quiz engine will use questions matched to {subject}
                      and {profile.schoolClass}. The question bank is the next
                      module to build, so no scores are being invented here.
                    </p>
                  </div>
                )}

                {module === "CBT" && (
                  <div className="answer">
                    <b>CBT Practice</b>
                    <p>
                      This area is reserved for timed practice exams, answer
                      selection, automatic scoring and result feedback. The
                      exam engine and verified question bank are the next
                      development step.
                    </p>
                  </div>
                )}
              </section>
            </>
          )}

          {page === "Departments" && (
            <>
              <div className="page-heading">
                <p className="eyebrow">PERSONALISE YOUR LEARNING</p>
                <h1>My departments & subjects</h1>
                <p>Select your school level, class and only the subjects you want to study.</p>
              </div>

              <section className="panel">
                <label>
                  Your name
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                  />
                </label>

                <div className="formrow">
                  <label>
                    Department
                    <select
                      value={department}
                      onChange={(event) => {
                        const selectedDepartment = event.target.value as Department;
                        setDepartment(selectedDepartment);
                        setSchoolClass(classes[selectedDepartment][0]);
                        setChosen([]);
                      }}
                    >
                      {Object.keys(classes).map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Class
                    <select
                      value={schoolClass}
                      onChange={(event) => setSchoolClass(event.target.value)}
                    >
                      {classes[department].map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="subject-pick-head">
                  <div>
                    <h3>Available subjects</h3>
                    <p>Select the subjects you want. You can change these later.</p>
                  </div>
                  <span>{chosen.length} selected</span>
                </div>

                <div className="pick-grid">
                  {subjects[department].map((item) => (
                    <label
                      className={`pick ${chosen.includes(item) ? "checked" : ""}`}
                      key={item}
                    >
                      <input
                        type="checkbox"
                        checked={chosen.includes(item)}
                        onChange={(event) => {
                          setChosen(
                            event.target.checked
                              ? [...chosen, item]
                              : chosen.filter((value) => value !== item)
                          );
                        }}
                      />
                      <span>{item}</span>
                      {chosen.includes(item) && <CheckCircle2 size={17} />}
                    </label>
                  ))}
                </div>

                <button className="primary save" onClick={saveSubjects}>
                  Save my subjects
                </button>
              </section>
            </>
          )}

          {page === "AI Tutor" && (
            <>
              <div className="page-heading">
                <p className="eyebrow">LEARN WITH GUIDANCE</p>
                <h1>AI Tutor</h1>
                <p>A simple built-in study helper for getting started.</p>
              </div>

              <section className="panel tutor-panel">
                <div className="tutor-avatar"><Brain /></div>
                <div className="answer">
                  <b>Study helper</b>
                  <p>{tutorAnswer}</p>
                </div>

                <label>
                  Subject
                  <select value={subject} onChange={(event) => setSubject(event.target.value)}>
                    <option value="">Choose a subject</option>
                    {profile.selected.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>

                <label>
                  Your question
                  <textarea
                    value={tutorQuestion}
                    onChange={(event) => setTutorQuestion(event.target.value)}
                    placeholder="Type a topic or question..."
                    rows={3}
                  />
                </label>

                <button className="primary" onClick={askTutor}>Get study guidance</button>
                <small className="muted">This version uses programmed guidance, not a live AI model.</small>
              </section>
            </>
          )}

          {page === "Spelling Bee" && (
            <>
              <div className="page-heading">
                <p className="eyebrow">WORDS BUILD KNOWLEDGE</p>
                <h1>Spelling Bee</h1>
                <p>Practise spelling, pronunciation and word meanings.</p>
              </div>

              <section className="panel spelling-panel">
                <div className="word-top">
                  <span className="pill">{currentWords.level} level</span>
                  <span>{(wordIndex % sampleWords.length) + 1} of {sampleWords.length}</span>
                </div>

                <div className="word-hint">Listen to the word, then type its spelling.</div>

                <button
                  className="listen"
                  onClick={() => {
                    if ("speechSynthesis" in window) {
                      speechSynthesis.cancel();
                      speechSynthesis.speak(new SpeechSynthesisUtterance(currentWords.word));
                    }
                  }}
                >
                  🔊 Hear word
                </button>

                <input
                  className="spell-input"
                  value={spelling}
                  onChange={(event) => setSpelling(event.target.value)}
                  onKeyDown={(event) => event.key === "Enter" && checkSpelling()}
                  placeholder="Type the spelling here"
                />

                <button className="primary" onClick={checkSpelling}>Check spelling</button>

                {spellResult && <div className="result">{spellResult}</div>}

                <button
                  className="textbtn next"
                  onClick={() => {
                    setWordIndex((index) => index + 1);
                    setSpelling("");
                    setSpellResult("");
                  }}
                >
                  Next word <ChevronRight size={16} />
                </button>

                <p className="muted">Meaning: {currentWords.meaning}</p>
              </section>
            </>
          )}

          {page === "Study Planner" && (
            <>
              <div className="page-heading">
                <p className="eyebrow">BUILD A STUDY ROUTINE</p>
                <h1>Study Planner</h1>
                <p>Keep a simple study plan saved on this device.</p>
              </div>

              <section className="panel">
                <label>
                  Today's study focus
                  <textarea
                    rows={2}
                    value={plan}
                    onChange={(event) => {
                      setPlan(event.target.value);
                      localStorage.setItem("sl-plan", event.target.value);
                    }}
                    placeholder="What would you like to study today?"
                  />
                </label>

                <div className="subject-pick-head">
                  <h3>Study tasks</h3>
                </div>

                <div className="task-add">
                  <input
                    value={newTask}
                    onChange={(event) => setNewTask(event.target.value)}
                    onKeyDown={(event) => event.key === "Enter" && addTask()}
                    placeholder="Add a study task"
                  />
                  <button className="primary" onClick={addTask}>
                    <Plus size={17} /> Add
                  </button>
                </div>

                {tasks.map((task, index) => (
                  <div className="task" key={`${task}-${index}`}>
                    <span>{task}</span>
                    <button
                      className="iconbtn danger"
                      onClick={() => {
                        const next = tasks.filter((_, itemIndex) => itemIndex !== index);
                        setTasks(next);
                        localStorage.setItem("sl-tasks", JSON.stringify(next));
                      }}
                      aria-label="Delete task"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))}
              </section>
            </>
          )}

          <footer>
            SMART LEARN <span>•</span> Your progress and selections are saved on this device.
          </footer>
        </main>
      </div>
    </div>
  );
}
