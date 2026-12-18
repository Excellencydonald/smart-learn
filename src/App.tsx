
          {page === "Dashboard" && (
            <>
              <section className="welcome graphic-welcome">
                <div className="welcome-copy">
                  <p className="eyebrow">YOUR PERSONAL LEARNING SPACE</p>
                  <h1>Welcome back,<br />{profile.name || "Bright Student"}!</h1>
                  <p>You're doing great! Keep learning, keep practising, and reach for the stars!</p>
                  <button className="primary" onClick={() => nav("Departments")}>
                    Let's Learn <ChevronRight size={18} />
                  </button>
                </div>
                <div className="hero-illustration" aria-label="Student celebrating success">
                  <span className="hero-star">★</span>
                  <span className="hero-student">🎓</span>
                  <span className="hero-trophy">🏆</span>
                  <strong>You<br />Can Do It!</strong>
                </div>
              </section>

              <section className="section">
                <div className="dashboard-feature-grid">
                  <button className="dashboard-feature quiz-feature" onClick={() => {
                    if (subject) openLearningArea(subject, "Quiz");
                    else nav("Departments");
                  }}>
                    <span className="dashboard-art">📝</span>
                    <span><b>Practice Quiz</b><small>Test your knowledge</small></span>
                    <span className="round-arrow">→</span>
                  </button>

                  <button className="dashboard-feature bee-feature" onClick={() => nav("Spelling Bee")}>
                    <span className="dashboard-art">🐝</span>
                    <span><b>Spelling Bee</b><small>Spell like a champion</small></span>
                    <span className="round-arrow">→</span>
                  </button>

                  <button className="dashboard-feature planner-feature" onClick={() => nav("Study Planner")}>
                    <span className="dashboard-art">🗓️</span>
                    <span><b>Study Planner</b><small>Plan your study</small></span>
                    <span className="round-arrow">→</span>
                  </button>

                  <button className="dashboard-feature notes-feature" onClick={() => {
                    if (subject) openLearningArea(subject, "Lesson Notes");
                    else nav("Departments");
                  }}>
                    <span className="dashboard-art">📚</span>
                    <span><b>Lesson Notes</b><small>Access your subjects</small></span>
                    <span className="round-arrow">→</span>
                  </button>
                </div>
              </section>

              <section className="dashboard-lower">
                <div className="dashboard-box progress-box" id="progress">
                  <div className="dashboard-box-heading">
                    <h2>📊 Your Progress</h2>
                    <span>My learning</span>
                  </div>
                  <div className="progress-content">
                    <div className="progress-circle">
                      <div>
                        <strong>{profile.selected.length ? "85%" : "0%"}</strong>
                        <span>Overall</span>
                      </div>
                    </div>
                    <div className="progress-bars">
                      {[
                        ["Mathematics", 92, "blue"],
                        ["English", 87, "green"],
                        ["Science", 80, "purple"],
                        ["Others", 76, "orange"]
                      ].map(([label, value, color]) => (
                        <div className="progress-row" key={String(label)}>
                          <div><b>{label}</b><strong>{value}%</strong></div>
                          <div className="progress-track">
                            <span className={`progress-fill ${color}`} style={{ width: `${value}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="muted">Illustrative progress display. Your real quiz history will be connected here as progress tracking is expanded.</p>
                </div>

                <div className="dashboard-box quick-box">
                  <div className="dashboard-box-heading">
                    <h2>⚡ Quick Actions</h2>
                  </div>
                  <div className="quick-grid">
                    <button className="quick-action quick-blue" onClick={() => nav("AI Tutor")}>🤖 <span>AI Tutor</span></button>
                    <button className="quick-action quick-purple" onClick={() => {
                      if (subject) openLearningArea(subject, "CBT");
                      else nav("Departments");
                    }}>💻 <span>CBT Practice</span></button>
                    <button className="quick-action quick-green" onClick={() => document.getElementById("progress")?.scrollIntoView({ behavior: "smooth" })}>📈 <span>View Progress</span></button>
                    <button className="quick-action quick-orange" onClick={() => nav("Study Planner")}>📅 <span>Study Planner</span></button>
                  </div>
                </div>
              </section>

              <section className="champion-banner">
                <span className="champion-trophy">🏆</span>
                <div>
                  <h2>You're a Champion!</h2>
                  <p>Keep going. Your hard work will pay off!</p>
                </div>
                <button onClick={() => nav("Departments")}>Keep Learning →</button>
                <span className="champion-books">📚🎓</span>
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
